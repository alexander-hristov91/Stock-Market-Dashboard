import { DECIMAL_PRECISION } from "../../app/constants"

/**
 * Formats symbol data and metadata into a structured format for chart series.
 *
 * It also calculates the average price for the day. (used in the chart area series)
 *
 * @param {Object} params - The input parameters.
 * @param {Array<Object>} params.data - Array of stock data objects, each containing timeStamp, open, high, low, close, and volume.
 * @param {Object} params.metaData - Metadata for the stock data.
 * @param {string} params.metaData.symbol - The stock symbol.
 *
 * @returns {Array<Object>} An array of formatted stock data objects.
 * Each object contains:
 * - `time` (number): The timestamp of the stock data.
 * - `open` (number): The opening price.
 * - `high` (number): The highest price.
 * - `low` (number): The lowest price.
 * - `close` (number): The closing price.
 * - `value` (number): The average price (calculated from open, close, high, low).
 * - `symbol` (string): The stock symbol from metadata.
 */
export const formatter = ({ data, metaData }) => {
    return data.map(({ timeStamp, open, high, low, close, volume }) => {
        const average = calculateAveragePrice({ open, close, high, low }).toFixed(DECIMAL_PRECISION)

        return { time: timeStamp, open: Number(open), high: Number(high), low: Number(low), close: Number(close), value: Number(average), symbol: metaData.symbol }
    })
}

/**
 * Calculates the price change between the close and open prices.
 * @param {Object} entry - A stock data entry.
 * @param {number} entry.open - The opening price.
 * @param {number} entry.close - The closing price.
 * @returns {number} The price change.
 */
export const calculatePriceChange = (entry) => entry.close - entry.open

/**
 * Calculates the percentage change between the close and open prices.
 * @param {Object} entry - A stock data entry.
 * @param {number} entry.open - The opening price.
 * @param {number} entry.close - The closing price.
 * @returns {number} The percentage change.
 */
export const calculatePercentageChange = (entry) => ((entry.close - entry.open) / entry.open) * 100

/**
 * Calculates the average price using open, close, high, and low prices.
 * @param {Object} entry - A stock data entry.
 * @param {number} entry.open - The opening price.
 * @param {number} entry.close - The closing price.
 * @param {number} entry.high - The highest price.
 * @param {number} entry.low - The lowest price.
 * @returns {number} The average price.
 */
export const calculateAveragePrice = ({ open, close, high, low }) => (Number(open) + Number(close) + Number(high) + Number(low)) / 4

/**
 * Calculates the price range between the high and low prices.
 * @param {Object} entry - A stock data entry.
 * @param {number} entry.high - The highest price.
 * @param {number} entry.low - The lowest price.
 * @returns {number} The price range.
 */
export const calculatePriceRange = (entry) => entry.high - entry.low
