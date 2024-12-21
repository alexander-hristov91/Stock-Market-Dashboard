import _ from "lodash"
import { useCallback, useEffect, useState } from "react"
import { objectKeysFormatter } from "../../utils/objectKeysFormatter"
import { getSymbolSearch } from "../api.service"
/**
 * Custom hook to fetch data from the specified endpoint with a parameter.
 *
 * @param {string} symbol - The parameter to include in the API request.
 * @returns {{ data: any, error: string | null, loading: boolean }}
 */
const useGetSymbols = (symbol) => {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    const filterStocks = useCallback((data, filterValue) => {
        const filterData = _.cloneDeep(data)
        const filteredData = filterData.filter((stock) => {
            const stockUpperSymbol = stock.symbol.toUpperCase()
            const valueUpper = filterValue.toUpperCase()
            return stockUpperSymbol.includes(valueUpper)
        })

        return filteredData
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)

                const response = await getSymbolSearch(symbol)
                const formattedData = objectKeysFormatter(response)

                const filteredStocks = filterStocks(formattedData, symbol) // Remove when using real API

                // Include when using real API
                // setData(filteredStocks)
                // setLoading(false)

                // Remove when using real API
                setTimeout(() => {
                    setData(filteredStocks)
                    setLoading(false)
                }, 1000)
            } catch (err) {
                console.error("Error fetching data:", err)
                setError("Failed to fetch data.")
            } finally {
                //setLoading(false) // Include when using real API
            }
        }

        if (symbol) {
            fetchData()
        } else {
            setLoading(false)
        }
    }, [symbol, filterStocks])

    return { data, error, loading }
}

export default useGetSymbols
