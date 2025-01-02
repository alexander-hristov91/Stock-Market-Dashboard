import { useMemo, useState } from "react"

const useFormattedSeries = (symbolsDetails, formatter) => {
    const [savedFormatted, setSavedFormatted] = useState({})

    const seriesFormatted = useMemo(() => {
        return symbolsDetails.map((symbolData) => {
            const key = symbolData.metaData.symbol + symbolData.metaData.lastRefreshed

            const saved = savedFormatted[key]
            if (saved) return saved.formatted

            const formatted = formatter(symbolData)

            setSavedFormatted((prev) => {
                const toBeSaved = {}
                toBeSaved[key] = {
                    lastRefreshed: symbolData.metaData.lastRefreshed,
                    formatted: formatted,
                }
                return { ...prev, ...toBeSaved }
            })

            return formatted
        })
    }, [symbolsDetails, savedFormatted, formatter])

    return seriesFormatted
}

export default useFormattedSeries
