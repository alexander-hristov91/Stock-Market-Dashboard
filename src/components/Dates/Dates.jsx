import { Box } from "@mui/material"
import { DatePicker } from "@mui/x-date-pickers"
import dayjs from "dayjs"
import PropTypes from "prop-types"
import React, { memo, useCallback, useMemo } from "react"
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
const Dates = ({ fromDate = null, toDate = null, min = null, max = null, onDatesChange }) => {
    const onFromDateChange = useCallback(
        (newFromDateValue) => {
            const formattedDate = newFromDateValue.format(DATE_FORMAT)
            onDatesChange(formattedDate, toDate)
        },
        [onDatesChange, toDate],
    )

    const onToDateChange = useCallback(
        (newToDateValue) => {
            const formattedDate = newToDateValue.format(DATE_FORMAT)
            onDatesChange(fromDate, formattedDate)
        },
        [onDatesChange, fromDate],
    )

    const objectFromDate = useMemo(() => (fromDate ? dayjs(fromDate) : null), [fromDate])
    const objectToDate = useMemo(() => (toDate ? dayjs(toDate) : null), [toDate])

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "fit-content", gap: "1rem" }}>
            <DatePicker format={DATE_FORMAT} onChange={(newValue) => onFromDateChange(newValue)} minDate={dayjs(min)} maxDate={objectToDate} label="From:" value={objectFromDate} />
            <DatePicker format={DATE_FORMAT} onChange={(newValue) => onToDateChange(newValue)} minDate={objectFromDate} maxDate={dayjs(max)} label="To:" value={objectToDate} />
        </Box>
    )
}
Dates.propTypes = {
    fromDate: PropTypes.string,
    toDate: PropTypes.string,
    min: PropTypes.string,
    max: PropTypes.string,
    onDatesChange: PropTypes.func.isRequired,
}
export default memo(Dates)
