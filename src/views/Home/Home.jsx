import { Box } from "@mui/material"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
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
        const symbol = symbolsDetails.data[0].metaData.symbol
        navigate(`/symbolDetails/${symbol}`)
    }, [navigate, symbolsDetails])

    return (
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "90vw", gap: "1rem", marginTop: "1rem" }}>
            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "1rem" }}>
                <Dates
                    max={symbolsDetails.metaData ? symbolsDetails.metaData.maxDate : null}
                    min={symbolsDetails.metaData ? symbolsDetails.metaData.minDate : null}
                    onDatesChange={handleDateChange}
                />
                <ButtonControls selectedSymbols={selectedSymbols} />
                <ButtonControl text="Details" disabled={!(symbolsDetails.data && symbolsDetails.data.length === 1)} onClick={handleGoToDetails} />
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
