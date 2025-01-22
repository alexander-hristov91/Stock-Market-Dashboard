import { useTheme } from "@emotion/react"
import { IconButton } from "@mui/material"
import PropTypes from "prop-types"
import React, { memo } from "react"

/**
 * Reusable component to display a single icon button.
 * @param {Object} props - The properties passed to the component.
 * @param {string} props.type - The type or name of the button.
 * @param {object} props.Icon - The icon that will be displayed. Should be a valid React component.
 * @param {string} props.selected - A string that is the same as prop 'type', to indicated the currently selected button.
 * @param {boolean} props.disabled - To disable the buttons if needed.
 * @param {Function} props.onButtonClick - What happens on button click. Will receive the "type".
 * @returns {JSX.Element} A React element that renders the buttons.
 * @example
 * <ButtonGroupOptions selected={chartType} options={chartTypeButtonsOptions} onButtonClick={handleChartTypeClick} disabled={symbols.length !== 1} />
 */
const ButtonGroupOption = ({ type, Icon, selected, disabled, onButtonClick }) => {
    const theme = useTheme()

    const selectedColor = theme.palette.primary.main
    const disabledColor = theme.palette.action.disabledBackground
    const idle = "transparent"
    const backgroundColor = selected === type ? selectedColor : idle

    let htmlColor = selected === type ? "white" : "primary"
    if (disabled) htmlColor += disabledColor

    return (
        <IconButton
            disabled={disabled}
            size="small"
            sx={{ border: "1px solid", borderRadius: "5px", mb: "1px", backgroundColor: backgroundColor }}
            onClick={() => onButtonClick(type)}
        >
            <Icon htmlColor={htmlColor} />
        </IconButton>
    )
}

ButtonGroupOption.propTypes = {
    type: PropTypes.string,
    Icon: PropTypes.elementType,
    selected: PropTypes.string,
    disabled: PropTypes.bool,
    onButtonClick: PropTypes.func.isRequired,
}

export default memo(ButtonGroupOption)
