import { Box, Typography } from "@mui/material"
import PropTypes from "prop-types"
import React, { memo, useMemo } from "react"
import { CURRENCY } from "../../app/constants"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"
import DataCard from "../DataCard/DataCard"
import EnhancedTable from "../DataTable/EnhancedTable"
import { calculateMetrics } from "./metrics"
import { tableFormatter } from "./tableFormatter"

const SymbolAnalysis = ({ symbolDetails }) => {
    const { metaData, data: stockData } = useMemo(() => {
        const values = symbolDetails[0]
        if (values) return values
        return { metaData: null, data: null }
    }, [symbolDetails])

    const { totalDataPoints, totalVolume, averageVolume, averageClosePrice, maxHighPrice, minLowPrice, highestVolume, lowestVolume, priceChange, percentageChange } =
        useMemo(() => {
            if (!stockData) return {}
            return calculateMetrics(stockData)
        }, [stockData])

    const { headCells, rows } = useMemo(() => (stockData ? tableFormatter(stockData) : { headCells: null, rows: null }), [stockData])

    if (!metaData || !stockData) {
        return <Typography>No Data</Typography>
    }

    const metaDataMetrics = [
        { key: "1", size: 3, label: "Stock Symbol:", value: metaData.symbol },
        { key: "2", size: 3, label: "Latest update at:", value: metaData.lastRefreshed },
        { key: "3", size: 3, label: "Range:", value: `${metaData.minDate} - ${metaData.maxDate}` },
        { key: "4", size: 3, label: "Frequency:", value: metaData.frequency },
    ]

    const stockMetrics = [
        { key: "1", size: 3, label: "Number of Data Points:", value: totalDataPoints },
        { key: "2", size: 3, label: "Total Volume:", value: totalVolume.toLocaleString() },
        { key: "3", size: 3, label: "Average Volume:", value: averageVolume.toLocaleString() },
        { key: "4", size: 3, label: "Average Close Price:", value: `${CURRENCY} ` + averageClosePrice.toFixed(2) },
        { key: "5", size: 3, label: "Highest High Price:", value: `${CURRENCY} ` + maxHighPrice.toFixed(2) },
        { key: "6", size: 3, label: "Lowest Low Price:", value: `${CURRENCY} ` + minLowPrice.toFixed(2) },
        { key: "7", size: 3, label: "Highest Volume:", value: highestVolume.toLocaleString() },
        { key: "8", size: 3, label: "Lowest Volume:", value: lowestVolume.toLocaleString() },
        { key: "9", size: 3, label: "Price Change:", value: `${CURRENCY} ` + priceChange.toFixed(2) },
        { key: "10", size: 3, label: "Percentage Change:", value: percentageChange.toFixed(2) + "%" },
    ]

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <DataCard label="Information" entries={metaDataMetrics} />
            <Box sx={{ display: "flex", flexDirection: "row", gap: "1rem" }}>
                <DataCard label="Stock Metrics" entries={stockMetrics} />
            </Box>
            <EnhancedTable headCells={headCells} rows={rows} skeleton={{ cols: 6, rows: 5 }} defaultSortColumn="timeStamp" />
        </Box>
    )
}

SymbolAnalysis.propTypes = {
    symbolDetails: PropTypes.arrayOf(symbolDataFormatterResType),
}

export default memo(SymbolAnalysis)
