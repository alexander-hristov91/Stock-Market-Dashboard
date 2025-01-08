import { useMemo } from "react"

const useFilteredSeries = (seriesFormatted, fromDate, toDate, filterByTimeStamp) => {
    const seriesData = useMemo(() => {
        if (seriesFormatted.length === 0) return []
        if (!fromDate || !toDate) return seriesFormatted

        return seriesFormatted.map((data) => filterByTimeStamp(data, fromDate, toDate))
    }, [seriesFormatted, fromDate, toDate, filterByTimeStamp])

    return seriesData
}

export default useFilteredSeries
