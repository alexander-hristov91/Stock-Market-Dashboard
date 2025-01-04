export function transformData(rawData) {
    const timeSeries = rawData["Time Series (5min)"]
    return Object.entries(timeSeries).map(([time, values]) => ({
        time,
        open: parseFloat(values["1. open"]),
        high: parseFloat(values["2. high"]),
        low: parseFloat(values["3. low"]),
        close: parseFloat(values["4. close"]),
    }))
}

export const navigateToStockDetails = (navigate, stockSymbol) => {
    navigate(`/symbolDetails/${stockSymbol}`)
}
