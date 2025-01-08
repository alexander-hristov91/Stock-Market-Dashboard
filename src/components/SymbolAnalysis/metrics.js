export const calculateMetrics = (stockData) => {
    const totalDataPoints = stockData.length
    const firstEntry = stockData[0]
    const lastEntry = stockData[stockData.length - 1]
    const totalVolume = stockData.reduce((acc, item) => acc + parseFloat(item.volume), 0)
    const averageVolume = totalVolume / totalDataPoints
    const averageClosePrice = stockData.reduce((acc, item) => acc + parseFloat(item.close), 0) / totalDataPoints
    const maxHighPrice = Math.max(...stockData.map((item) => parseFloat(item.high)))
    const minLowPrice = Math.min(...stockData.map((item) => parseFloat(item.low)))
    const highestVolume = Math.max(...stockData.map((item) => parseFloat(item.volume)))
    const lowestVolume = Math.min(...stockData.map((item) => parseFloat(item.volume)))
    const priceChange = parseFloat(lastEntry.close) - parseFloat(firstEntry.close)
    const percentageChange = (priceChange / parseFloat(firstEntry.close)) * 100

    return {
        totalDataPoints,
        firstEntry,
        lastEntry,
        totalVolume,
        averageVolume,
        averageClosePrice,
        maxHighPrice,
        minLowPrice,
        highestVolume,
        lowestVolume,
        priceChange,
        percentageChange,
    }
}
