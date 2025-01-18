import { Box } from "@mui/material"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DEFAULT_FREQUENCY, SEARCH_DELAY } from "../../app/constants"
import ButtonControl from "../../components/ButtonControls/ButtonControl"
import Chart from "../../components/Chart/Chart"
import EnhancedTable from "../../components/DataTable/EnhancedTable"
import Dates from "../../components/Dates/Dates"
import Search from "../../components/Search/Search"
// import { useSearchSymbolsQuery } from "../../shared/dataApiSlice"
// import useGetSymbolsDataAPI from "../../shared/useGetSymbolsDataAPI"
// import { isSearchInputValid } from "../../shared/validations"
import useGetSymbolsData from "../../shared/useGetSymbolsData"
import useSearchSymbols from "../../shared/useSearchSymbols"
import scrollToTop from "../../utils/scrollToTop"
import { tableFormatter } from "./tableFormatter"

/**
 * Home component displays a dashboard for stock data.
 *
 * This component allows users to search for stock symbols, view their details in a chart and table format,
 * select specific stocks, and set date ranges for data visualization.
 */
const Home = () => {
    const [searchInput, setSearchInput] = useState("")
    const [selectedSymbols, setSelectedSymbols] = useState([])

    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)

    const navigate = useNavigate()

    // Old version - uses the redux store
    const { data: symbols, loading: loadingSymbols, error: errorLoadingSymbols } = useSearchSymbols(searchInput)
    const { data: symbolsDetails, loading: loadingSymbolsDetails } = useGetSymbolsData(selectedSymbols, DEFAULT_FREQUENCY)

    // New version - uses the RTK Query - taking advantage of the auto caching
    // const { data: symbols, isLoading: loadingSymbols } = useSearchSymbolsQuery(searchInput, { skip: !isSearchInputValid(searchInput) })
    // const { data: symbolsDetails, isLoading: loadingSymbolsDetails } = useGetSymbolsDataAPI(selectedSymbols, DEFAULT_FREQUENCY)

    const { headCells, rows } = useMemo(() => (symbols ? tableFormatter(symbols) : { headCells: null, rows: null }), [symbols])

    useEffect(() => {
        if (symbolsDetails) {
            setFromDate(symbolsDetails.metaData.minDate)
            setToDate(symbolsDetails.metaData.maxDate)
        }
    }, [symbolsDetails])

    const handleDateChange = useCallback((from, to) => {
        setFromDate(from)
        setToDate(to)
    }, [])

    useEffect(() => {
        scrollToTop()
    }, [loadingSymbolsDetails])

    const handleRowSelect = useCallback((selectedSymbol) => {
        setSelectedSymbols((prev) => {
            const hasIndex = prev.includes(selectedSymbol)
            return !hasIndex ? [...prev, selectedSymbol] : prev.filter((inId) => inId !== selectedSymbol)
        })
    }, [])

    const handleSearchEvent = useCallback((event) => {
        setSearchInput(event.target.value)
    }, [])

    const handleGoToDetails = useCallback(() => {
        const symbol = symbolsDetails.data[0].metaData.symbol
        navigate(`/symbolDetails/${symbol}`)
    }, [navigate, symbolsDetails])

    return (
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "90vw", gap: "1rem", marginTop: "1rem" }}>
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "1rem" }}>
                <Dates
                    fromDate={fromDate}
                    toDate={toDate}
                    max={symbolsDetails ? symbolsDetails.metaData.maxDate : null}
                    min={symbolsDetails ? symbolsDetails.metaData.minDate : null}
                    onDatesChange={handleDateChange}
                />
                <ButtonControl text="Details" disabled={symbolsDetails ? symbolsDetails.data.length !== 1 : true} onClick={handleGoToDetails} />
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
