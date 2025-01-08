import { useCallback, useMemo, useState } from "react"

/**
 * Why saved is implemented?
 * In Home component a user select's a symbol from the Table. That creates a state update and the component rerenders with a new selectedSymbols array.
 * That triggers useGetSymbolsData, which dispatches getSymbolsData. On resolve it will update the state with immer, which will trigger a state update.
 * That will update the data for the selectSymbolsData selector which means that useGetSymbolsData will return a new reference.
 * So in Home, the new reference of symbolsDetails will trigger a new update, which will be passed to Chart which will pass it directly here (useFormattedSeries).
 * In short, regardless of content of the symbolsDetails prop, the reference will always be different.
 * The 'formatter' function is considered expensive, since the data inside symbolsDetails is at least 300 rows for the monthly version.
 *
 * In the case of Intraday, this will be useless because lastRefreshed is in format YYYY-MM-DD HH:MM:SS
 * Because of that we are skipping it and do the formatting every time
 * Could refactor it, to update only the new data. In case of (5min), check the last timestamp, slice the new ones and format only them.
 */
const useFormattedSeries = (symbolsDetails, formatter) => {
    const [savedFormatted, setSavedFormatted] = useState({})

    // lastRefreshed is in format YYYY-MM-DD, so that cache will be valid for the whole day
    const keyGenerator = useCallback((symbolData) => symbolData.metaData.symbol + symbolData.metaData.lastRefreshed + symbolData.metaData.frequency, [])

    const isIntraday = useCallback((symbolData) => symbolData.metaData.information.includes("Intraday"), [])

    const { newSymbols, saved } = symbolsDetails.reduce(
        (acc, symbolData) => {
            const key = keyGenerator(symbolData)
            const isSaved = savedFormatted[key]

            if (!isSaved || isIntraday(symbolData)) {
                acc.newSymbols.push(symbolData)
            } else {
                acc.saved.push(isSaved)
            }
            return acc
        },
        { newSymbols: [], saved: [] },
    )

    const seriesFormatted = useMemo(() => {
        return newSymbols.map((symbolData) => {
            const key = keyGenerator(symbolData)

            // Expensive function
            const formatted = formatter(symbolData)

            setSavedFormatted((prev) => ({ ...prev, [key]: formatted }))

            return formatted
        })
    }, [newSymbols, keyGenerator, formatter])

    return [...seriesFormatted, ...Object.values(saved)]
}

export default useFormattedSeries
