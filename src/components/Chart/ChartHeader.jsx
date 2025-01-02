import { Box, Chip, Typography } from "@mui/material"
import PropTypes from "prop-types"
import { memo, useCallback, useMemo } from "react"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"
import ChartSizeButtons from "./ChartSizeButtons/ChartSizeButtons"
import { chartSizeButtonsOptions } from "./types"

const ChartHeader = ({ symbolsDetails, onChipClick, chartSize = "mid", onChartSizeClick }) => {
    const symbols = useMemo(() => symbolsDetails.map(({ metaData }) => metaData.symbol), [symbolsDetails])

    const chipClicked = useCallback((clickedSymbol) => onChipClick(clickedSymbol), [onChipClick])

    const handleDelete = useCallback((symbol) => chipClicked(symbol), [chipClicked])

    const handleClick = useCallback((symbol) => chipClicked(symbol), [chipClicked])

    const handleChartSizeClick = useCallback((size) => onChartSizeClick(size), [onChartSizeClick])

    const symbolsButtons = useMemo(() => {
        return symbols.map((symbol) => {
            return <Chip key={symbol} label={symbol} color="primary" onDelete={() => handleDelete(symbol)} onClick={() => handleClick(symbol)} />
        })
    }, [handleClick, handleDelete, symbols])

    if (!symbolsDetails || !Array.isArray(symbolsDetails) || symbolsDetails.length === 0) return null

    return (
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "1rem", justifyContent: "space-between" }}>
            <Box sx={{ alignSelf: "flex-start", display: "flex", alignItems: "flex-end", gap: "1rem" }}>
                {symbolsButtons}
                <Typography>{`Monthly records Updated at: ${symbolsDetails[0].metaData.lastRefreshed} ${symbolsDetails[0].metaData.timeZone}`}</Typography>
            </Box>

            <ChartSizeButtons chartSize={chartSize} onChartSizeClick={handleChartSizeClick} />
        </Box>
    )
}

ChartHeader.propTypes = {
    symbolsDetails: PropTypes.arrayOf(symbolDataFormatterResType).isRequired,
    onChipClick: PropTypes.func.isRequired,
    chartSize: PropTypes.oneOf(chartSizeButtonsOptions),
    onChartSizeClick: PropTypes.func.isRequired,
}

export default memo(ChartHeader)
