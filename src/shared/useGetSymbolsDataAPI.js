import _ from "lodash"
import { useCallback, useEffect, useState } from "react"
import getTotalMaxAndMinDates from "../utils/getTotalMaxAndMinDates"
import { useGetSymbolDataQuery } from "./dataApiSlice"
import { isAPIFrequencyValid, isSymbolValid } from "./validations"

const useGetSymbolsDataAPI = (selectedSymbols, frequency) => {
    const [localSelectedSymbols, setLocalSelectedSymbols] = useState([])
    const [newSymbol, setNewSymbol] = useState(null)
    const [prevSymbol, setPrevSymbol] = useState(null)
    const [cachedSymbols, setCachedSymbols] = useState({})
    const [decoratedData, setDecoratedData] = useState(null)

    const response = useGetSymbolDataQuery(
        { symbol: newSymbol ? newSymbol : prevSymbol, frequency },
        { skip: !isSymbolValid(newSymbol ? newSymbol : prevSymbol) || !isAPIFrequencyValid(frequency) },
    )

    const getCashKey = useCallback((symbol, frequency) => `${symbol}-${frequency}`, [])

    // To get the new selected symbol
    useEffect(() => {
        let newSymbol = null
        selectedSymbols.forEach((symbol) => {
            if (!localSelectedSymbols.includes(symbol)) newSymbol = symbol
        })
        const key = getCashKey(newSymbol, frequency)
        setNewSymbol(!cachedSymbols[key] ? newSymbol : null)
        setPrevSymbol((prev) => (newSymbol ? newSymbol : prev))
        setLocalSelectedSymbols(selectedSymbols)
    }, [selectedSymbols, localSelectedSymbols, cachedSymbols, frequency, getCashKey])

    useEffect(() => {
        const currentSymbol = newSymbol ? newSymbol : prevSymbol
        if (response.isSuccess && response.data && currentSymbol) {
            setCachedSymbols((prev) => {
                const newCache = { ...prev }
                const key = getCashKey(currentSymbol, frequency)
                newCache[key] = response.data
                return newCache
            })
            setNewSymbol(null)
        }
    }, [response.isSuccess, response.data, newSymbol, prevSymbol, frequency, getCashKey])

    useEffect(() => {
        const cachedKeys = Object.keys(cachedSymbols)
        const allSymbolsHaveData = _.every(selectedSymbols, (element) => _.includes(cachedKeys, getCashKey(element, frequency)))
        if (!allSymbolsHaveData) return

        const selectedCachedSymbols = selectedSymbols.map((selected) => {
            const key = getCashKey(selected, frequency)
            return cachedSymbols[key]
        })
        let withTotalMaxAndMin = null
        if (selectedCachedSymbols.length > 0) {
            withTotalMaxAndMin = getTotalMaxAndMinDates(selectedCachedSymbols)
        }
        setDecoratedData(withTotalMaxAndMin)
    }, [cachedSymbols, selectedSymbols, frequency, getCashKey])

    return { ...response, data: decoratedData }
}

export default useGetSymbolsDataAPI
