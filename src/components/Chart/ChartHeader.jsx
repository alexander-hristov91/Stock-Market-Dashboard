import { Box, Chip, Typography } from "@mui/material"
import PropTypes from "prop-types"
import { memo, useCallback, useMemo } from "react"
import { FREQUENCIES } from "../../app/constants"
import { symbolDataFormatterResType } from "../../utils/symbolDataFormatter"
import ButtonControls from "../ButtonControls/ButtonControls"
import ButtonGroupOptions from "../ButtonGroupOptions/ButtonGroupOptions"
import { chartSizeButtonsOptions, chartTypeButtonsOptions } from "./types"

const ChartHeader = ({ symbolsDetails, onChipClick, chartSize = "mid", chartType = "candles", onChartSizeClick, onChartTypeClick }) => {
    const symbols = useMemo(() => symbolsDetails.map(({ metaData }) => metaData.symbol), [symbolsDetails])

    const chipClicked = useCallback((clickedSymbol) => onChipClick(clickedSymbol), [onChipClick])

    const handleDelete = useCallback((symbol) => chipClicked(symbol), [chipClicked])

    const handleClick = useCallback((symbol) => chipClicked(symbol), [chipClicked])

    const handleChartSizeClick = useCallback((size) => onChartSizeClick(size), [onChartSizeClick])

    const handleChartTypeClick = useCallback((size) => onChartTypeClick(size), [onChartTypeClick])

    const symbolsButtons = useMemo(() => {
        if (symbols.length < 2) return []
        return symbols.map((symbol) => {
            return <Chip key={symbol} label={symbol} color="primary" onDelete={() => handleDelete(symbol)} onClick={() => handleClick(symbol)} />
        })
    }, [handleClick, handleDelete, symbols])

    if (!symbolsDetails || !Array.isArray(symbolsDetails) || symbolsDetails.length === 0) return null

    let headerText = ""
    if (symbolsDetails[0].metaData.frequency === FREQUENCIES.DAILY) headerText = "Daily records"
    if (symbolsDetails[0].metaData.frequency === FREQUENCIES.WEEKLY) headerText = "Weekly records"
    if (symbolsDetails[0].metaData.frequency === FREQUENCIES.MONTHLY) headerText = "Monthly records"

    return (
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "1rem", justifyContent: "space-between" }}>
            <Box sx={{ alignSelf: "flex-start", display: "flex", alignItems: "flex-end", gap: "1rem" }}>
                {symbolsButtons}
                <Typography>{`${headerText} Updated at: ${symbolsDetails[0].metaData.lastRefreshed} ${symbolsDetails[0].metaData.timeZone}`}</Typography>
                <ButtonControls selectedSymbols={symbols} />
            </Box>
            <Box sx={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}>
                <ButtonGroupOptions selected={chartType} options={chartTypeButtonsOptions} onButtonClick={handleChartTypeClick} disabled={symbols.length !== 1} />
                <ButtonGroupOptions selected={chartSize} options={chartSizeButtonsOptions} onButtonClick={handleChartSizeClick} />
            </Box>
        </Box>
    )
}

ChartHeader.propTypes = {
    symbolsDetails: PropTypes.arrayOf(symbolDataFormatterResType).isRequired,
    onChipClick: PropTypes.func.isRequired,
    chartSize: PropTypes.string,
    chartType: PropTypes.string,
    onChartSizeClick: PropTypes.func.isRequired,
    onChartTypeClick: PropTypes.func.isRequired,
}

export default memo(ChartHeader)
