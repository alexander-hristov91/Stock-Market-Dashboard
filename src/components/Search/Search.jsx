import SearchIcon from "@mui/icons-material/Search"
import { FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput } from "@mui/material"
import PropTypes from "prop-types"
import { useCallback } from "react"

/**
 * Search component for handling input with a debounce effect.
 *
 * @param {Object} props - The props for the Search component.
 * @param {string} props.label - The label for the input field.
 * @param {function} props.onChange - Callback function to handle the input change event.
 * @param {number} [props.delay=0] - The debounce delay in milliseconds.
 *
 * @returns {JSX.Element} The Search component.
 */
const Search = ({ label, onChange, delay = 0 }) => {
    const handleSearchEvent = useCallback(() => {
        let debounceTimer
        return (event) => {
            clearTimeout(debounceTimer) // Clear any previous timer
            debounceTimer = setTimeout(() => {
                onChange(event)
            }, delay)
        }
    }, [onChange, delay])

    return (
        <FormControl fullWidth variant="outlined">
            <InputLabel htmlFor="search">{label}</InputLabel>
            <OutlinedInput
                id="search"
                type={"text"}
                onChange={handleSearchEvent()}
                endAdornment={
                    <InputAdornment position="start">
                        <IconButton edge="end">
                            <SearchIcon />
                        </IconButton>
                    </InputAdornment>
                }
                label={label}
            />
        </FormControl>
    )
}

Search.propTypes = {
    label: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    delay: PropTypes.number,
}

export default Search
