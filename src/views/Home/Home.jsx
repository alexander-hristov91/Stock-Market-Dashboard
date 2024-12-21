import { Box } from "@mui/material"
import React, { useCallback, useMemo, useState } from "react"
import Chart from "../../components/Chart/Chart"
import EnhancedTable from "../../components/DataTable/EnhancedTable"
import { homeTableFormatter } from "../../components/DataTable/Formatters/homeFormatter"
import Dates from "../../components/Dates/Dates"
import Search from "../../components/Search/Search"
import useGetSymbolData from "../../services/hooks/useGetSymbolData"
import useGetSymbols from "../../services/hooks/useGetSymbols"

const Home = () => {
    const [searchInput, setSearchInput] = useState("")
    const [selectedSymbol, setSelectedSymbol] = useState(null)

    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)

    const { data: symbolsData, error: errorLoadingSymbols, loading: loadingSymbols } = useGetSymbols(searchInput)
    const { data: symbolData, error: errorLoadingSymbol, loading: loadingSymbol } = useGetSymbolData(selectedSymbol, fromDate, toDate)
    const { headCells, rows } = useMemo(() => (symbolsData ? homeTableFormatter(symbolsData) : { headCells: null, rows: null }), [symbolsData])

    const handleDateChange = useCallback((from, to) => {
        setFromDate(from)
        setToDate(to)
    }, [])

    const handleRowSelect = useCallback((id) => {
        setSelectedSymbol(id)
    }, [])

    const handleSearchEvent = (event) => {
        setSearchInput(event.target.value)
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", width: "90vw", gap: "1rem", marginTop: "1rem" }}>
            <Dates max={symbolData ? symbolData.metaData.maxDate : null} min={symbolData ? symbolData.metaData.minDate : null} onDatesChange={handleDateChange} />
            <Chart symbolData={symbolData} />
            <Search label="Search stocks" onChange={handleSearchEvent} delay={500} />
            <EnhancedTable headCells={headCells} rows={rows} onRowSelect={handleRowSelect} loading={loadingSymbols} skeleton={{ cols: 9, rows: 5 }} />
        </Box>
    )
}

export default Home
