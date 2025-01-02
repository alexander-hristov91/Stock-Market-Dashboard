import { ButtonGroup } from "@mui/material"
import PropTypes from "prop-types"
import { memo } from "react"
import { chartSizeButtonsOptions } from "../types"
import ChartSizeButton from "./ChartSizeButton"

const ChartSizeButtons = ({ chartSize = "mid", onChartSizeClick }) => {
    return (
        <ButtonGroup variant="contained" aria-label="chart-size-buttons">
            <ChartSizeButton type="small" chartSize={chartSize} onChartSizeClick={() => onChartSizeClick("small")} />
            <ChartSizeButton type="mid" chartSize={chartSize} onChartSizeClick={() => onChartSizeClick("mid")} />
            <ChartSizeButton type="large" chartSize={chartSize} onChartSizeClick={() => onChartSizeClick("large")} />
        </ButtonGroup>
    )
}

ChartSizeButtons.propTypes = {
    chartSize: PropTypes.oneOf(chartSizeButtonsOptions),
    onChartSizeClick: PropTypes.func.isRequired,
}

export default memo(ChartSizeButtons)
