import { ButtonGroup } from "@mui/material"
import PropTypes from "prop-types"
import React from "react"
import ButtonGroupOption from "./ButtonGroupOption"

/**
 * Reusable component to display a single icon button.
 * @param {Object} props - The properties passed to the component.
 * @param {string} props.selected - A string that is the same as prop 'type', to indicated the currently selected button.
 * @param {Array<Object>} props.options - An array of objects. Each object must look like this: { type: "Short description like 'on'", icon: "A valid icon React component." }
 * @param {boolean} props.disabled - To disable the buttons if needed.
 * @param {Function} props.onButtonClick - What happens on button click. Will receive the "type".
 * @returns {JSX.Element} A React element that renders the buttons.
 * @example
 * <ButtonGroupOptions selected={chartType} options={chartTypeButtonsOptions} onButtonClick={handleChartTypeClick} disabled={symbols.length !== 1} />
 */
const ButtonGroupOptions = ({ selected, options, disabled = false, onButtonClick }) => {
    return (
        <ButtonGroup variant="contained" aria-label="button-group-options" disabled={disabled}>
            {options.map(({ type, icon }) => {
                return <ButtonGroupOption key={type} type={type} Icon={icon} selected={selected} disabled={disabled} onButtonClick={() => onButtonClick(type)} />
            })}
        </ButtonGroup>
    )
}

ButtonGroupOptions.propTypes = {
    selected: PropTypes.string,
    options: PropTypes.arrayOf(
        PropTypes.shape({
            type: PropTypes.string,
            icon: PropTypes.object,
        }),
    ),
    onButtonClick: PropTypes.func.isRequired,
    disabled: PropTypes.bool,
}

export default ButtonGroupOptions
