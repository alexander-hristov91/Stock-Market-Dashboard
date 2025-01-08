import { Box, Chip } from "@mui/material"
import PropTypes from "prop-types"
import { memo, useCallback, useEffect, useMemo, useState } from "react"

const TimeRanges = ({ span, onChange }) => {
    const [range, setRange] = useState("all")

    useEffect(() => {
        setRange(span)
    }, [span])

    const handleRangeClick = useCallback(
        (val) => {
            setRange(val)
            onChange(val)
        },
        [onChange],
    )

    const ranges = useMemo(
        () => [
            {
                key: "1day",
                text: "1 Day",
            },
            {
                key: "1week",
                text: "1 Week",
            },
            {
                key: "1month",
                text: "1 Month",
            },
            {
                key: "1year",
                text: "1 Year",
            },
            {
                key: "all",
                text: "All",
            },
        ],
        [],
    )

    const rangeButtons = useMemo(() => {
        return ranges.map(({ key, text }) => {
            return (
                <Chip key={key} label={text} color={range === key ? "primary" : "default"} variant={range === key ? "filled" : "outlined"} onClick={() => handleRangeClick(key)} />
            )
        })
    }, [ranges, range, handleRangeClick])

    return <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "1rem" }}>{rangeButtons}</Box>
}

TimeRanges.propTypes = {
    span: PropTypes.string,
    onChange: PropTypes.func,
}

export default memo(TimeRanges)
