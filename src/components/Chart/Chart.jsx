import { Box, Paper, useColorScheme } from "@mui/material"
import { createChart } from "lightweight-charts"
import PropTypes from "prop-types"
import { memo, useCallback, useEffect, useRef, useState } from "react"
import { CURRENCY } from "../../app/constants"
import filterByTimeStamp from "../../utils/filterByTimeStamp"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"
import ChartHeader from "./ChartHeader"
import { formatter } from "./formatter"
import { addLegend, addLegendContainer, removeOldLegend, updateLegend } from "./legend"
import * as options from "./options"
import * as series from "./series"
import { addToolTip, moveToolTip, removeOldToolTips } from "./toolTip"
import { chartSizeButtonsOptions, chartTypeButtonsOptions } from "./types"
import useFilteredSeries from "./useFilteredSeries"
import useFormattedSeries from "./useFormattedSeries"

/**
 * A React component that renders a stock chart using the Lightweight Charts library.
 *
 * @param {Object} props - The properties passed to the component.
 * @param {Array<Object>} props.symbolsDetails - An array of objects representing details of the symbols to be displayed on the chart.
 * @param {boolean} props.loading - A flag indicating whether the chart is in a loading state.
 * @param {string} props.fromDate - The start date for filtering the chart data (ISO 8601 format).
 * @param {string} props.toDate - The end date for filtering the chart data (ISO 8601 format).
 * @param {string} props.defaultSize - The height of the chart.
 * @param {Function} props.onSymbolClick - Callback function triggered when a symbol is clicked.
 * @returns {JSX.Element} A React element that renders the stock chart and related UI.
 */
const Chart = ({ symbolsDetails, loading = false, fromDate, toDate, defaultSize = "mid", defaultType = "candles", onSymbolClick = () => {} }) => {
    const chartContainerRef = useRef(null)
    const chartRef = useRef(null)
    const toolTipRefs = useRef([])
    const legendContainerRef = useRef(null)
    const legendRefs = useRef([])
    const { mode: theme } = useColorScheme()
    const [chartSize, setChartSize] = useState(defaultSize)
    const [chartType, setChartType] = useState(defaultType)

    const seriesFormatted = useFormattedSeries(symbolsDetails, formatter)

    const seriesData = useFilteredSeries(seriesFormatted, fromDate, toDate, filterByTimeStamp)

    // Create the chart and apply settings
    useEffect(() => {
        // On initial render, create the table, without data
        if (chartContainerRef.current && !chartRef.current) {
            const chart = createChart(chartContainerRef.current, {
                width: chartContainerRef.current.offsetWidth,
                height: 100,
            })

            // Apply the custom priceFormatter to the chart
            chart.applyOptions(options.priceFormatter(CURRENCY))

            // Customizing the Crosshair
            chart.applyOptions(options.crosshair)

            legendContainerRef.current = addLegendContainer(chartContainerRef.current)

            // Adding a window resize event handler to resize the chart when the window size changes.
            window.addEventListener("resize", () => {
                chart.resize(chartContainerRef.current.offsetWidth, chartContainerRef.current.offsetHeight)
                // Adjust the scroll position, so that the data fit's the window
                chart.timeScale().fitContent()
            })

            chartRef.current = chart
        }
    }, [])

    useEffect(() => {
        if (chartRef.current && theme) {
            chartRef.current.applyOptions(options.applyTheme(theme))
        }
    }, [theme])

    // Change the size of the chart small, mid, large
    useEffect(() => {
        if (chartRef.current) {
            chartRef.current.applyOptions(options[`${chartSize}Chart`])
        }
    }, [chartSize])

    useEffect(() => {
        if (seriesData.length === 0 && !chartRef.current) return
        if (seriesData.length === 0 && chartRef.current && !loading) {
            chartRef.current.applyOptions(options.noData)
            return
        }

        // Hide the noData and loading watermarks
        chartRef.current.applyOptions({ watermark: { visible: false } })

        const seriesRefs = []

        // These steps are needed because we don't know which are the symbols in the new useEffect update
        // We could cache such info, but the complexity would be too great
        removeOldToolTips(toolTipRefs) // Remove the created elements, before we clear them from toolTipRefs

        removeOldLegend(legendRefs) // Remove the created elements, before we clear them from legendRefs

        // It works, but it's not needed for now
        if (seriesData.length === 1 && chartType === "candles") {
            const candlestickSeries = chartRef.current.addCandlestickSeries()
            candlestickSeries.setData(seriesData[0])
            seriesRefs.push({ seriesIndex: 0, series: candlestickSeries })
        } else if (seriesData.length > 0) {
            seriesData.forEach((symbol, index) => {
                const symbolName = symbolsDetails[index].metaData.symbol

                const currentColors = series[series.colors[index]]

                const areaSeries = chartRef.current.addAreaSeries({ ...currentColors })
                areaSeries.setData(symbol)

                const toolTipRef = addToolTip(chartContainerRef.current, currentColors)
                toolTipRefs.current.push({ name: symbolName, ref: toolTipRef })

                const legendRef = addLegend(legendContainerRef.current, symbolName, currentColors)
                legendRefs.current.push({ name: symbolName, ref: legendRef })

                // Can't add metData to the areaSeries because it's directly fed to the seriesAPI
                // so we use this object to pass more data
                seriesRefs.push({ seriesIndex: index, symbol: symbolName, currency: CURRENCY, colors: currentColors, series: areaSeries })
            })
            // After the series are filled with data and we have created the toolTips and legend rows for them
            // we attach a subscribeCrosshairMove event listener, so we update them based on mouse position
            moveToolTip(chartContainerRef.current, chartRef.current, seriesRefs, toolTipRefs.current)
            updateLegend(chartContainerRef.current, chartRef.current, seriesRefs, legendRefs.current)
        }

        // Adjust the scroll position, so that the data fit's the window
        chartRef.current.timeScale().fitContent()

        return () => {
            seriesRefs.forEach((seriesRef) => {
                // On each new render, if we don't remove the old series, they will not disappear
                chartRef.current.removeSeries(seriesRef.series)
            })
        }
    }, [seriesData, loading, chartType, symbolsDetails])

    // It has to be at the bottom, so that is the last useEffect, thus controlling the loading
    useEffect(() => {
        if (chartRef.current && loading) {
            chartRef.current.applyOptions({ ...options.loading, ...options[`${chartSize}Chart`] })
        }
    }, [loading, chartSize])

    const handleChartSizeChange = useCallback((size) => {
        setChartSize(size)
    }, [])

    const handleChartTypeChange = useCallback((type) => {
        setChartType(type)
    }, [])

    return (
        <Box sx={{ width: "100%" }}>
            <ChartHeader
                symbolsDetails={symbolsDetails}
                onChipClick={onSymbolClick}
                chartType={chartType}
                chartSize={chartSize}
                onChartSizeClick={handleChartSizeChange}
                onChartTypeClick={handleChartTypeChange}
            />
            <Paper sx={{ width: "100%", mb: 2, position: "relative" }}>
                <div ref={chartContainerRef} style={{ width: "100%", height: "fit-content" }} />
            </Paper>
        </Box>
    )
}

Chart.propTypes = {
    symbolsDetails: PropTypes.arrayOf(symbolDataFormatterResType),
    loading: PropTypes.bool,
    fromDate: PropTypes.string,
    toDate: PropTypes.string,
    defaultType: PropTypes.oneOf(chartTypeButtonsOptions),
    defaultSize: PropTypes.oneOf(chartSizeButtonsOptions),
    onSymbolClick: PropTypes.func,
}

export default memo(Chart)
