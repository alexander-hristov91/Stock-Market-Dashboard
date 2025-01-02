import { Box } from "@mui/material"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import { ROW_SELECT_DELAY, SEARCH_DELAY } from "../../app/constants"
import ButtonControl from "../../components/ButtonControls/ButtonControl"
import ButtonControls from "../../components/ButtonControls/ButtonControls"
import Chart from "../../components/Chart/Chart"
import EnhancedTable from "../../components/DataTable/EnhancedTable"
import { homeTableFormatter } from "../../components/DataTable/Formatters/homeFormatter"
import Dates from "../../components/Dates/Dates"
import Search from "../../components/Search/Search"
import useGetSymbolsData from "../../shared/useGetSymbolsData"
import useSearchSymbols from "../../shared/useSearchSymbols"
import scrollToTop from "../../utils/scrollToTop"
import useTimeout from "../../utils/useTimeout"

/*

Validate all responses and show the errors with pop-up modal(with middleware) and snackbar

Optimize the error response handling process

Validated inputs

Develop a way to find the max minData and max maxDate [0] is not good enough !!!!!!!!!!!!!!!

Optimized the chart to save the formatting and filtering of responses

Fix the chart's series colors, to be more readable

Add more information inside the chart

After you are done with all the details, implement the testing

The small chart in the details screen is called sparkline

*/
const Home = () => {
    const [searchInput, setSearchInput] = useState("")
    const [selectedSymbols, setSelectedSymbols] = useState([])

    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)

    const { data: symbols, loading: loadingSymbols, error: errorLoadingSymbols } = useSearchSymbols(searchInput)

    const { data: symbolsDetails, loading: loadingSymbolsDetails, error: errorSymbolsDetails } = useGetSymbolsData(selectedSymbols)

    const { headCells, rows } = useMemo(() => (symbols ? homeTableFormatter(symbols) : { headCells: null, rows: null }), [symbols])

    const handleDateChange = useCallback((from, to) => {
        setFromDate(from)
        setToDate(to)
    }, [])

    useEffect(() => {
        scrollToTop()
    }, [loadingSymbolsDetails])

    const handleRowSelect = useTimeout((selectedSymbol) => {
        setSelectedSymbols((prev) => {
            const hasIndex = prev.includes(selectedSymbol)
            return !hasIndex ? [...prev, selectedSymbol] : prev.filter((inId) => inId !== selectedSymbol)
        })
    }, ROW_SELECT_DELAY)

    const handleSearchEvent = (event) => {
        setSearchInput(event.target.value)
    }

    const handleGoToDetails = useCallback(() => {
        // Go to details
        console.log("details")
    }, [])

    return (
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "90vw", gap: "1rem", marginTop: "1rem" }}>
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "1rem" }}>
                <Dates
                    max={symbolsDetails.metaData ? symbolsDetails.metaData.maxDate : null}
                    min={symbolsDetails.metaData ? symbolsDetails.metaData.minDate : null}
                    onDatesChange={handleDateChange}
                />
                <ButtonControls selectedSymbols={selectedSymbols} />
                <ButtonControl text="Details" disabled={!symbolsDetails || symbolsDetails.length !== 1} onClick={handleGoToDetails} />
            </Box>
            <Chart symbolsDetails={symbolsDetails ? symbolsDetails.data : []} loading={loadingSymbolsDetails} fromDate={fromDate} toDate={toDate} onSymbolClick={handleRowSelect} />
            <Search label="Search stocks" onChange={handleSearchEvent} delay={SEARCH_DELAY} />
            <EnhancedTable
                headCells={headCells}
                rows={rows}
                selected={selectedSymbols}
                onRowSelect={handleRowSelect}
                loading={loadingSymbols || loadingSymbolsDetails}
                skeleton={{ cols: 9, rows: 5 }}
                defaultSortColumn="matchScore"
            />
        </Box>
    )
}

export default Home
