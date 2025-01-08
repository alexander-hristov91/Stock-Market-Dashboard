import { DECIMAL_PRECISION } from "../../app/constants"
import { calculateAveragePrice } from "../SymbolAnalysis/formulas"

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

        // If Milliseconds are used, it works properly, but only for YYYY-MM-DD dates
        // If the Intraday data is used, it produces an infinite re-render
        // const stringToMs = dayjs(timeStamp).unix() * 1000
        // console.log("stringToMs", stringToMs)

        return { time: timeStamp, open: Number(open), high: Number(high), low: Number(low), close: Number(close), value: Number(average), symbol: metaData.symbol }
    })
}
