import dayjs from "dayjs"
import _ from "lodash"
import { useCallback, useEffect, useMemo, useState } from "react"
import { TIME_SERIES } from "../../app/constants"
import { symbolDataFormatter } from "../../utils/symbolDataFormatter"
import { getTimeSeriesMonthly } from "../api.service"

/**
 * Custom hook to fetch data from the specified endpoint with a parameter.
 *
 * @param {string} symbol - The parameter to include in the API request.
 * @returns {{ data: any, error: string | null, loading: boolean }}
 */
const useGetSymbolData = (symbol, fromDate, toDate) => {
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [response, setResponse] = useState(null)

    const filterByDate = useCallback((data, fromDate, toDate) => {
        const clone = _.cloneDeep(data)
        const filteredData = clone.data.filter((item) => {
            const timeStamp = dayjs(item.timeStamp)
            const from = dayjs(fromDate)
            const to = dayjs(toDate)

            // Parameter 4 is a string with two characters; '[' means inclusive, '(' exclusive
            // '()' excludes start and end date (default)
            // '[]' includes start and end date
            // '[)' includes the start date but excludes the stop
            // Granularity offers the precision on start and end inclusive checks.
            // For example including the start date on day precision you should use 'day' as 3rd parameter.
            return timeStamp.isValid() && timeStamp.isBetween(from, to, "day", "[]")
        })
        clone.data = filteredData
        return clone
    }, [])

    // Add it after you make the chart work
    // const filteredStocks = useMemo(() => filterByDate(formattedData, fromDate, toDate), [filterByDate, fromDate, toDate, formattedData])

    const formattedData = useMemo(() => {
        if (!response) return null
        return symbolDataFormatter(response, TIME_SERIES.TIME_SERIES_MONTHLY)
    }, [response])

    const data = useMemo(() => {
        if (!formattedData) return null
        if (!fromDate && !toDate) return formattedData
        return filterByDate(formattedData, fromDate, toDate)
    }, [formattedData, fromDate, toDate, filterByDate])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const res = await getTimeSeriesMonthly(symbol)
                setResponse(res)

                // const formattedData = symbolDataFormatter(res, TIME_SERIES.TIME_SERIES_MONTHLY)
                // console.log("formattedData: ", formattedData)
                // const filteredStocks = filterStocks(formattedData, symbol) // Remove when using real API
            } catch (err) {
                console.error("Error fetching data:", err)
                setError("Failed to fetch data.")
            }
        }

        if (symbol) {
            fetchData()
        } else {
            setLoading(false)
        }
    }, [symbol])

    return { data, error, loading }
}

export default useGetSymbolData
