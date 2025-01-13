import { FormControl, InputLabel, MenuItem, Select } from "@mui/material"
import PropTypes from "prop-types"
import React, { memo, useCallback } from "react"

const DropDownSelect = ({ value, notSelected, options, onSelect, label, CustomComponent }) => {
    const handleIntervalSelect = useCallback(
        (event) => {
            onSelect(event.target.value)
        },
        [onSelect],
    )
    return (
        <FormControl>
            <InputLabel id="intervals-select-label">{label}</InputLabel>
            <Select labelId="intervals-select-label" id="intervals-select" value={value} label={label} onChange={handleIntervalSelect}>
                {notSelected && (
                    <MenuItem key={notSelected} value={notSelected}>
                        {notSelected}
                    </MenuItem>
                )}
                {options.map((params) => {
                    const { key, text, accountId } = params
                    if (CustomComponent) {
                        return (
                            <MenuItem key={key} value={accountId}>
                                <CustomComponent key={key} params={params} />
                            </MenuItem>
                        )
                    } else {
                        return (
                            <MenuItem key={key} value={key}>
                                {text}
                            </MenuItem>
                        )
                    }
                })}
            </Select>
        </FormControl>
    )
}

DropDownSelect.propTypes = {
    value: PropTypes.string,
    notSelected: PropTypes.string,
    label: PropTypes.string,
    options: PropTypes.arrayOf(
        PropTypes.shape({
            key: PropTypes.string,
            text: PropTypes.string,
        }),
    ),
    onSelect: PropTypes.func,
    CustomComponent: PropTypes.elementType,
}

export default memo(DropDownSelect)
