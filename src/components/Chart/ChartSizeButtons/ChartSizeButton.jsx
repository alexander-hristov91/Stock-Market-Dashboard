import { useTheme } from "@emotion/react"
import { Fullscreen, FullscreenExit, Remove } from "@mui/icons-material"
import { IconButton } from "@mui/material"
import PropTypes from "prop-types"
import { memo } from "react"
import { chartSizeButtonsOptions } from "../types"

const ChartSizeButton = ({ type, chartSize = "mid", onChartSizeClick }) => {
    const theme = useTheme()

    const selectedColor = theme.palette.primary.main
    const idle = "transparent"

    return (
        <IconButton
            size="small"
            sx={{ border: "1px solid", borderRadius: "5px", mb: "1px", backgroundColor: chartSize === type ? selectedColor : idle }}
            onClick={() => onChartSizeClick("small")}
        >
            {type === "small" ? <Remove htmlColor={chartSize === "small" ? "white" : "primary"} /> : null}
            {type === "mid" ? <FullscreenExit htmlColor={chartSize === "mid" ? "white" : "primary"} /> : null}
            {type === "large" ? <Fullscreen htmlColor={chartSize === "large" ? "white" : "primary"} /> : null}
        </IconButton>
    )
}

ChartSizeButton.propTypes = {
    type: PropTypes.oneOf(chartSizeButtonsOptions),
    chartSize: PropTypes.oneOf(chartSizeButtonsOptions),
    onChartSizeClick: PropTypes.func.isRequired,
}

export default memo(ChartSizeButton)
