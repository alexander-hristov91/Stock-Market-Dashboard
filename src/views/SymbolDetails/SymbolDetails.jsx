import { Box } from "@mui/material"
import dayjs from "dayjs"
import { useCallback, useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { DATE_FORMAT, DEFAULT_FREQUENCY, DEFAULT_SPAN } from "../../app/constants"
import Chart from "../../components/Chart/Chart"
import Dates from "../../components/Dates/Dates"
import SymbolAnalysis from "../../components/SymbolAnalysis/SymbolAnalysis"

// import useGetSymbolsData from "../../shared/useGetSymbolsData"
import useGetSymbolsDataAPI from "../../shared/useGetSymbolsDataAPI"
import Frequencies from "./Frequencies"
import TimeRanges from "./TimeRanges"

const SymbolDetails = () => {
    let { symbol } = useParams()

    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)
    const [span, setSpan] = useState(DEFAULT_SPAN) // Hardcoded because API always returns all data

    const [frequency, setFrequency] = useState(DEFAULT_FREQUENCY)

    // On each new render, useParams returns a new value. If we don't memo it, infinite rerender.
    const memoSymbol = useMemo(() => [symbol], [symbol])

    // Old version - uses the redux store
    // const { data: symbolsDetails, loading: loadingSymbolsDetails, error: errorSymbolsDetails } = useGetSymbolsData(memoSymbol, frequency)

    // New version - uses the RTK Query - taking advantage of the auto caching
    const { data: symbolsDetails, isLoading: loadingSymbolsDetails } = useGetSymbolsDataAPI(memoSymbol, frequency)

    useEffect(() => {
        if (!symbolsDetails || !fromDate || !toDate) return
        const allowed = ["1day", "1week", "1month", "1year", "all"]
        if (!allowed.includes(span)) return

        const objectDate = dayjs(toDate)
        let subtracted = ""
        if (span === "1day") subtracted = toDate
        if (span === "1week") subtracted = objectDate.subtract(7, "day").format(DATE_FORMAT)
        if (span === "1month") subtracted = objectDate.subtract(1, "month").format(DATE_FORMAT)
        if (span === "1year") subtracted = objectDate.subtract(1, "year").format(DATE_FORMAT)
        if (span === "all") subtracted = symbolsDetails.metaData.minDate

        // If the date is out of existing range, set it within the min/max date range
        if (dayjs(subtracted).isBefore(dayjs(symbolsDetails.metaData.minDate))) subtracted = symbolsDetails.metaData.minDate

        setFromDate(subtracted)
        setToDate(toDate)
    }, [span, fromDate, toDate, symbolsDetails])

    useEffect(() => {
        if (symbolsDetails) {
            setFromDate(symbolsDetails.metaData.minDate)
            setToDate(symbolsDetails.metaData.maxDate)
        }
    }, [symbolsDetails])

    const handleDateChange = useCallback((from, to) => {
        setFromDate(from)
        setToDate(to)
        setSpan(null)
    }, [])

    const handleTimeRangeChange = useCallback((val) => {
        setSpan(val)
    }, [])

    const handleFrequencyChange = useCallback((val) => {
        setFrequency(val)
        setSpan("all")
    }, [])

    return (
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "90vw", gap: "1rem", marginTop: "1rem" }}>
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "1rem" }}>
                <Frequencies frequency={frequency} onChange={handleFrequencyChange} />

                <Dates
                    fromDate={fromDate}
                    toDate={toDate}
                    max={symbolsDetails ? symbolsDetails.metaData.maxDate : null}
                    min={symbolsDetails ? symbolsDetails.metaData.minDate : null}
                    onDatesChange={handleDateChange}
                />

                <TimeRanges span={span} onChange={handleTimeRangeChange} />
            </Box>
            <Chart symbolsDetails={symbolsDetails ? symbolsDetails.data : []} loading={loadingSymbolsDetails} fromDate={fromDate} toDate={toDate} />
            <SymbolAnalysis symbolDetails={symbolsDetails ? symbolsDetails.data : []} />
        </Box>
    )
}

export default SymbolDetails
