import { Box, Typography } from "@mui/material"
import PropTypes from "prop-types"
import React, { memo, useMemo } from "react"
import { CURRENCY } from "../../app/constants"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"
import DataCard from "../DataCard/DataCard"
import EnhancedTable from "../DataTable/EnhancedTable"
import { calculateMetrics, getMetaDataMetrics, getStockMetrics } from "./metrics"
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

    const metaDataMetrics = getMetaDataMetrics(metaData)

    const stockMetrics = getStockMetrics(
        totalDataPoints,
        totalVolume,
        averageVolume,
        CURRENCY,
        averageClosePrice,
        maxHighPrice,
        minLowPrice,
        highestVolume,
        lowestVolume,
        priceChange,
        percentageChange,
    )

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
