import dayjs from "dayjs"
import { createChart } from "lightweight-charts"
import { useEffect, useMemo, useRef, useState } from "react"

const OldChart = () => {
    const chartContainerRef = useRef(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const sampleData = useMemo(() => {
        return [
            // { time: 1697596800, open: 207.5, high: 208.5, low: 206.8, close: 207.8 },
            // { time: 1697600400, open: 207.8, high: 208.9, low: 207.2, close: 208.6 },
            // { time: 1697604000, open: 208.6, high: 209.4, low: 208.0, close: 209.0 },
            // { time: 1697607600, open: 209.0, high: 209.5, low: 208.2, close: 208.7 },

            { time: "2025-01-03 19:56:00", open: 209.0, high: 209.5, low: 208.2, close: 208.7 },
            { time: "2025-01-03 19:57:00", open: 208.6, high: 209.4, low: 208.0, close: 209.0 },
            { time: "2025-01-03 19:58:00", open: 207.8, high: 208.9, low: 207.2, close: 208.6 },
            { time: "2025-01-03 19:59:00", open: 207.5, high: 208.5, low: 206.8, close: 207.8 },
        ].map((el) => {
            console.log("before seconds", el.time)

            const stringToSec = dayjs(el.time).unix()

            const formattedDate = dayjs.unix(stringToSec).format("YYYY-MM-DD HH:mm:ss")
            console.log("formattedDate", formattedDate)

            const seconds = dayjs(formattedDate).unix()
            console.log("seconds", seconds)

            // const formattedDateToDate = dayjs.unix(seconds).format("YYYY-MM-DD HH:mm:ss")
            // console.log("formattedDateToDate", formattedDateToDate)
            const test = new Date(seconds * 1000)
            console.log("test", test)

            el.time = seconds
            // console.log("before", el.time)
            // el.time = dayjs(el.time * 1000).unix()
            // console.log("after", el.time)

            return el
        })
    }, [])

    // 2025-01-03 19:59:00
    // 2025-01-03 19:58:00
    // 2025-01-03 19:57:00
    // 2025-01-03 19:56:00

    // 2023-10-18 - 1697607600

    // const newDate = new Date(1697607600 * 1000)
    // console.log("newDate", newDate)

    useEffect(() => {
        const chart = createChart(chartContainerRef.current, {
            width: 600,
            height: 400,
        })

        const candlestickSeries = chart.addCandlestickSeries()
        candlestickSeries.setData(sampleData)

        setLoading(false)

        return () => chart.remove() // Cleanup
    }, [sampleData])

    return (
        <div>
            {loading && <p>Loading...</p>}
            <div ref={chartContainerRef} style={{ width: "100%", height: "400px" }} />
        </div>
    )
}

export default OldChart
