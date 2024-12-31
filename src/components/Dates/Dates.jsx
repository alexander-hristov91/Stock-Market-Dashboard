import { Box } from "@mui/material"
import { DatePicker } from "@mui/x-date-pickers"
import dayjs from "dayjs"
import PropTypes from "prop-types"
import React, { memo, useEffect, useState } from "react"
import { DATE_FORMAT } from "../../app/constants"

/**
 * A React component that provides two date pickers for selecting a range of dates.
 * The component automatically manages the state for the selected dates and invokes a callback
 * whenever the date range changes.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {string} [props.min] - The minimum date (YYYY-MM-DD) allowed for selection.
 *                               If provided, this sets the lower limit for the "From" date picker.
 * @param {string} [props.max] - The maximum date (YYYY-MM-DD) allowed for selection.
 *                               If provided, this sets the upper limit for the "To" date picker.
 * @param {function} props.onDatesChange - Callback function triggered whenever the date range changes.
 *                                         Receives two arguments:
 *                                         - `fromDate` (Date|null): The selected "From" date, or `null` if not set.
 *                                         - `toDate` (Date|null): The selected "To" date, or `null` if not set.
 *
 * @returns {JSX.Element} A container with two date pickers.
 *
 * @example
 * <Dates
 *   min="2023-01-01"
 *   max="2023-12-31"
 *   onDatesChange={(fromDate, toDate) => console.log({ fromDate, toDate })}
 * />
 */
const Dates = ({ min, max, onDatesChange }) => {
    // When using ref values, DatePicker can't use maxDate/minDate from other refs
    // I can't say, fromDate, can't be bigger than the current value of toDate

    // Here we don't set the min value directly, because it should allow for null values
    // If we set it directly, to update it automatically, it would require those props to be filled with state values
    // That requires the parent to put those values in useState and not pass them dynamically from a response
    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)

    // When the dates are not longer null, set them
    useEffect(() => {
        setFromDate(min ? dayjs(min) : null)
        setToDate(max ? dayjs(max) : null)
    }, [min, max])

    useEffect(() => {
        const formattedFromDate = fromDate ? fromDate.format("YYYY-MM-DD") : null
        const formattedToDate = toDate ? toDate.format("YYYY-MM-DD") : null
        onDatesChange(formattedFromDate, formattedToDate)
    }, [onDatesChange, fromDate, toDate])

    // TODO: Make the DatePicker in to a reusable component
    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "fit-content", gap: "1rem" }}>
            <DatePicker format={DATE_FORMAT} onChange={(newValue) => setFromDate(newValue)} minDate={dayjs(min)} maxDate={toDate} label="From:" value={fromDate} />
            <DatePicker format={DATE_FORMAT} onChange={(newValue) => setToDate(newValue)} minDate={fromDate} maxDate={dayjs(max)} label="To:" value={toDate} />
        </Box>
    )
}
Dates.propTypes = {
    min: PropTypes.string,
    max: PropTypes.string,
    onDatesChange: PropTypes.func.isRequired,
}
export default memo(Dates)
