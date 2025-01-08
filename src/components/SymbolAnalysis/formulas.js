// Price Calculations
export const calculatePriceChange = (entry) => entry.close - entry.open

export const calculatePercentageChange = (entry) => ((entry.close - entry.open) / entry.open) * 100

export const calculateAveragePrice = ({ open, close, high, low }) => (Number(open) + Number(close) + Number(high) + Number(low)) / 4

export const calculatePriceRange = (entry) => entry.high - entry.low

// Volume and Liquidity Metrics
export const calculateVWAP = (data) => {
    const totalPriceVolume = data.reduce((acc, entry) => acc + ((entry.high + entry.low + entry.close) / 3) * entry.volume, 0)
    const totalVolume = data.reduce((acc, entry) => acc + entry.volume, 0)
    return totalPriceVolume / totalVolume
}

export const calculateRelativeVolume = (currentVolume, averageVolume) => currentVolume / averageVolume
export const calculateSMA = (data, n) => {
    const slice = data.slice(-n)
    const sum = slice.reduce((acc, entry) => acc + entry.close, 0)
    return sum / slice.length
}

// Indicators and Oscillators
export const calculateEMA = (data, n) => {
    const k = 2 / (n + 1)
    return data.reduce((ema, entry, index) => {
        return index === 0 ? entry.close : (entry.close - ema) * k + ema
    }, 0)
}

export const calculateRSI = (data, n) => {
    let gains = 0,
        losses = 0
    for (let i = 1; i < n; i++) {
        const change = data[i].close - data[i - 1].close
        if (change > 0) gains += change
        else losses -= change
    }
    const avgGain = gains / n
    const avgLoss = losses / n
    const rs = avgGain / avgLoss
    return 100 - 100 / (1 + rs)
}

export const calculateBollingerBands = (data, n, k) => {
    const sma = calculateSMA(data, n)
    const variance = data.slice(-n).reduce((acc, entry) => acc + Math.pow(entry.close - sma, 2), 0) / n
    const stdDev = Math.sqrt(variance)
    return {
        upperBand: sma + k * stdDev,
        lowerBand: sma - k * stdDev,
    }
}

export const calculateMACD = (data, shortPeriod, longPeriod) => {
    const shortEMA = calculateEMA(data, shortPeriod)
    const longEMA = calculateEMA(data, longPeriod)
    return shortEMA - longEMA
}

// Trends and Momentum
export const calculateMomentum = (data, n) => data[data.length - 1].close - data[data.length - n - 1].close

export const calculateTrueRange = (entry, prevClose) => Math.max(entry.high - entry.low, Math.abs(entry.high - prevClose), Math.abs(entry.low - prevClose))

export const calculateATR = (data, n) => {
    const trueRanges = data.slice(1).map((entry, i) => calculateTrueRange(entry, data[i].close))
    return trueRanges.slice(-n).reduce((acc, tr) => acc + tr, 0) / n
}

// Patterns and Signals
export const detectGap = (entry, prevClose) => entry.open - prevClose

export const detectVolumeSpike = (entry, averageVolume) => entry.volume > 2 * averageVolume // Example: Spike is double the average.

// Performance Metrics
export const calculateDailyReturn = (entry, prevClose) => ((entry.close - prevClose) / prevClose) * 100

export const calculateCumulativeReturn = (data) => data.reduce((acc, entry, i) => acc * (1 + calculateDailyReturn(entry, data[i - 1]?.close || entry.open) / 100), 1) - 1

//Seasonal or Time-Based Insights
export const groupByInterval = (data, intervalFn) => {
    return data.reduce((groups, entry) => {
        const key = intervalFn(entry.timeStamp)
        if (!groups[key]) groups[key] = []
        groups[key].push(entry)
        return groups
    }, {})
}

// Example: Group by hour
export const groupByHour = (data) => groupByInterval(data, (timeStamp) => new Date(timeStamp).getHours())
