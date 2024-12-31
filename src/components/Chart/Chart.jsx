import { Box, Paper, useColorScheme } from "@mui/material"
import { createChart } from "lightweight-charts"
import PropTypes from "prop-types"
import { memo, useEffect, useMemo, useRef, useState } from "react"
import filterByTimeStamp from "../../utils/filterByTimeStamp"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"
import ChartHeader from "./ChartHeader"
import * as options from "./options"
import * as series from "./series"
import { addToolTip, moveToolTip } from "./toolTip"

/** NOT FINISHED */
const Chart = ({ symbolsDetails, loading, fromDate, toDate }) => {
    const chartContainerRef = useRef(null)
    const chartRef = useRef(null)
    const toolTip = useRef(null)
    const [error, setError] = useState(null)

    const [savedFormatted, setSavedFormatted] = useState({})
    const [savedFiltered, setSavedFiltered] = useState({})

    const { mode: theme } = useColorScheme()

    const seriesFormatted = useMemo(() => {
        return symbolsDetails.map((symbolData) => {
            const key = symbolData.metaData.symbol + symbolData.metaData.lastRefreshed

            const saved = savedFormatted[key]
            if (saved) return saved.formatted

            const formatted = series.formatter(symbolData)

            setSavedFormatted((prev) => {
                const toBeSaved = {}
                toBeSaved[key] = {
                    lastRefreshed: symbolData.metaData.lastRefreshed,
                    formatted: formatted,
                }
                return { ...prev, ...toBeSaved }
            })

            return formatted
        })
    }, [symbolsDetails, savedFormatted])

    const seriesData = useMemo(() => {
        if (seriesFormatted.length === 0) return []
        if (!fromDate || !toDate) return seriesFormatted
        return seriesFormatted.map((data) => {
            // Here fromDate and toDate are the dates from date pickers - based on user choice
            // Every time the symbols change fromDate and toDate get the minimum and maximum date across all selected symbols
            // Those things mean that the key below is different almost every time
            // This means that the saved results that will be reused is quite low
            // and the total saved results will be a lot
            // It will look like a memory leak - is this OK ???

            // The symbol prop is always the same
            const key = data[0].symbol + fromDate + toDate
            const saved = savedFiltered[key]

            if (saved) return saved.filtered

            const filtered = filterByTimeStamp(data, fromDate, toDate)

            setSavedFiltered((prev) => {
                const toBeSaved = {}
                toBeSaved[key] = { fromDate, toDate, filtered }
                return { ...prev, ...toBeSaved }
            })

            return filtered
        })
    }, [seriesFormatted, fromDate, toDate, savedFiltered])

    useEffect(() => {
        //scrollToTop()
    }, [symbolsDetails])

    useEffect(() => {
        // On initial render, create the table, without data and append the toolTip
        if (chartContainerRef.current && !chartRef.current) {
            const chart = createChart(chartContainerRef.current, {
                width: chartContainerRef.current.offsetWidth,
                height: 100,
            })

            // Adding a window resize event handler to resize the chart when the window size changes.
            window.addEventListener("resize", () => {
                chart.resize(chartContainerRef.current.offsetWidth, 400)
                // Adjust the scroll position, so that the data fit's the window
                chart.timeScale().fitContent()
            })

            chartRef.current = chart
        }
    }, [])

    useEffect(() => {
        // const chart = createChart()
        // chart.applyOptions({
        //     autoSize: true,
        // })

        if (chartRef.current && theme) {
            chartRef.current.applyOptions(options.applyTheme(theme))

            // Setting the border color for the vertical axis
            // chartRef.current.priceScale("right").applyOptions({
            //     borderColor: "red",
            // })

            // Apply the custom priceFormatter to the chart
            chartRef.current.applyOptions(options.priceFormatter("USD"))

            // Customizing the Crosshair
            chartRef.current.applyOptions(options.crosshair)
        }
    }, [theme])

    useEffect(() => {
        if (!seriesData.length > 0 && !chartRef.current) return

        if (seriesData.length === 0 && chartRef.current && !loading) {
            chartRef.current.applyOptions(options.noData)
            return
        }

        if (seriesData.length === 0 && chartRef.current && loading) {
            chartRef.current.applyOptions(options.loading)
            return
        }

        chartRef.current.applyOptions({ watermark: { visible: false } })

        // Demos: https://www.tradingview.com/lightweight-charts/
        ///////////////////////////////////////
        // const chart = createChart(chartContainerRef.current)
        // const test = chart.addLineSeries()
        ///////////////////////////////////////

        const seriesRefs = []
        const seriesMap = new Map()
        if (seriesData.length === 1) {
            const candlestickSeries = chartRef.current.addCandlestickSeries()
            candlestickSeries.setData(seriesData[0])
            seriesRefs.push({ mapIndex: 0, series: candlestickSeries })
        } else {
            seriesData.forEach((symbol, index) => {
                const colors = ["#2962FF", "rgb(225, 87, 90)", "rgb(242, 142, 44)"]

                const areaSeries = chartRef.current.addAreaSeries({ ...series.areaSeries, lineColor: colors[index] })
                areaSeries.setData(symbol)

                addToolTip(chartContainerRef.current, toolTip.current)

                seriesRefs.push({ mapIndex: index, series: areaSeries })
                seriesMap.set(index, { symbol: symbolsDetails[index].metaData.symbol })
            })
            moveToolTip(chartContainerRef.current, toolTip.current, chartRef.current, seriesRefs, seriesMap)
        }

        // Adjust the scroll position, so that the data fit's the window
        chartRef.current.timeScale().fitContent()

        return () => {
            seriesRefs.forEach((seriesRef) => {
                chartRef.current.removeSeries(seriesRef.series)
            })
        }
    }, [seriesData, loading, symbolsDetails])

    return (
        <Box sx={{ width: "100%" }}>
            <ChartHeader symbolsDetails={symbolsDetails} />
            <Paper sx={{ width: "100%", mb: 2, position: "relative" }}>
                <div ref={chartContainerRef} style={{ width: "100%", height: "fit-content" }} />
                <div ref={toolTip} />
            </Paper>
        </Box>
    )
}

Chart.propTypes = {
    symbolsDetails: PropTypes.arrayOf(symbolDataFormatterResType),
    loading: PropTypes.bool,
    fromDate: PropTypes.string,
    toDate: PropTypes.string,
}

export default memo(Chart)
