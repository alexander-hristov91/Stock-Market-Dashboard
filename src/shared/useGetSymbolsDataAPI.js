import _ from "lodash"
import { useCallback, useEffect, useState } from "react"
import getTotalMaxAndMinDates from "../utils/getTotalMaxAndMinDates"
import { useGetSymbolDataQuery } from "./dataApiSlice"
import { isAPIFrequencyValid, isSymbolValid } from "./validations"

/*

Review again tomorrow

The main reason these hook and caching exist is because the selectedSymbols is an array of symbols.
A lot of logic that is present in Chart and DataTable depend on that fact and utilizes it to support multiple data entires which is beneficial.

Since selectedSymbols is an array, the newSymbol is found by getting the extra symbol compared to localSelectedSymbols. That way a future sorting will not break it.
In the case that the symbol does not change, the previous value is stored in prevSymbol. Can I avoid this by not setting newSymbol to null???

cachedSymbols stores the 

can I rework that so that the useGetSymbolDataQuery is called multiple times for each symbol and storing the data inside a state array?

I don't like the way the caching and is structured and the way the hook is. It is horribly complicated and hard to understand. 
I need to redo it in a way that is easily understandable and scalable. !!!!!!!!!!!!!!!!!
*/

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
