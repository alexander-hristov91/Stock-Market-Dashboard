import { Button } from "@mui/material"
import PropTypes from "prop-types"
import React from "react"

const ButtonControl = ({ text, errorText, error, disabled, onClick }) => {
    return (
        <Button variant="contained" color={error ? "error" : "primary"} disabled={disabled} onClick={onClick}>
            {error ? errorText : text}
        </Button>
    )
}

ButtonControl.propTypes = {
    text: PropTypes.string,
    errorText: PropTypes.string,
    error: PropTypes.bool,
    disabled: PropTypes.bool,
    onClick: PropTypes.func,
}

export default ButtonControl
