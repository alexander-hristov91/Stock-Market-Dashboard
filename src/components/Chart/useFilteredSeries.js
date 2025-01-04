import { useMemo, useState } from "react"

const useFilteredSeries = (seriesFormatted, fromDate, toDate, filterByTimeStamp) => {
    const [savedFiltered, setSavedFiltered] = useState({})

    const seriesData = useMemo(() => {
        if (seriesFormatted.length === 0) return []
        // console.log("useFilteredSeries")
        if (!fromDate || !toDate) return seriesFormatted

        return seriesFormatted.map((data) => {
            // Here fromDate and toDate are the dates from date pickers - based on user choice
            // Every time the symbols change fromDate and toDate get the minimum and maximum date across all selected symbols
            // Those things mean that the key below is different almost every time
            // This means that the saved results that will be reused is quite low
            // and the total saved results will be a lot
            // It will look like a memory leak - is this OK ???

            // The symbol prop is always the same
            const key = data[0].symbol + fromDate + toDate
            const saved = savedFiltered[key]
            if (saved) return saved.filtered

            const filtered = filterByTimeStamp(data, fromDate, toDate)

            setSavedFiltered((prev) => {
                const toBeSaved = { [key]: { fromDate, toDate, filtered } }
                return { ...prev, ...toBeSaved }
            })

            return filtered
        })
    }, [seriesFormatted, fromDate, toDate, savedFiltered, filterByTimeStamp])

    return seriesData
}

export default useFilteredSeries
