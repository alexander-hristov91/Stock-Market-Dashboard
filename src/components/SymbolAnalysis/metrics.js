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

export const getMetaDataMetrics = (metaData) => {
    return [
        { key: "1", size: 3, label: "Stock Symbol:", value: metaData.symbol },
        { key: "2", size: 3, label: "Latest update at:", value: metaData.lastRefreshed },
        { key: "3", size: 3, label: "Range:", value: `${metaData.minDate} - ${metaData.maxDate}` },
        { key: "4", size: 3, label: "Frequency:", value: metaData.frequency },
    ]
}

export const getStockMetrics = (
    totalDataPoints,
    totalVolume,
    averageVolume,
    CURRENCY,
    averageClosePrice,
    maxHighPrice,
    minLowPrice,
    highestVolume,
    lowestVolume,
    priceChange,
    percentageChange,
) => {
    return [
        { key: "1", size: 3, label: "Number of Data Points:", value: totalDataPoints },
        { key: "2", size: 3, label: "Total Volume:", value: totalVolume.toLocaleString() },
        { key: "3", size: 3, label: "Average Volume:", value: averageVolume.toLocaleString() },
        { key: "4", size: 3, label: "Average Close Price:", value: `${CURRENCY} ` + averageClosePrice.toFixed(2) },
        { key: "5", size: 3, label: "Highest High Price:", value: `${CURRENCY} ` + maxHighPrice.toFixed(2) },
        { key: "6", size: 3, label: "Lowest Low Price:", value: `${CURRENCY} ` + minLowPrice.toFixed(2) },
        { key: "7", size: 3, label: "Highest Volume:", value: highestVolume.toLocaleString() },
        { key: "8", size: 3, label: "Lowest Volume:", value: lowestVolume.toLocaleString() },
        { key: "9", size: 3, label: "Price Change:", value: `${CURRENCY} ` + priceChange.toFixed(2) },
        { key: "10", size: 3, label: "Percentage Change:", value: percentageChange.toFixed(2) + "%" },
    ]
}
