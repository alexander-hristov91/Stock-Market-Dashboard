// const request = require("request")
import axios from "axios"
import PropTypes from "prop-types"
import { ALEX_SECRET_KEY } from "../../config"
import searchResults from "./SavedData/Search/searchResults.json"
import AAPL from "./SavedData/TIME_SERIES_MONTHLY/AAPL.json"
import IBMMonthly from "./SavedData/TIME_SERIES_MONTHLY/IBM.json"

// TIME_SERIES_DAILY, TIME_SERIES_WEEKLY, TIME_SERIES_MONTHLY, TIME_SERIES_INTRADAY
const secretKey = ALEX_SECRET_KEY

const fetchUrl = async (url) => {
    try {
        const response = await axios.get(url)
        if (response.status !== 200) {
            throw new Error(`Response status: ${response.status}`)
        }

        return response.data.bestMatches
    } catch (error) {
        console.error(error.message)
    }
}

// TODO: make validations
export const getSymbolSearch = async (keywords) => {
    if (!keywords || typeof keywords !== "string" || keywords.length < 1) return
    const upperKeywords = keywords.toUpperCase()
    let url = `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${upperKeywords}&apikey=${secretKey}`

    // Fake
    return searchResults.bestMatches

    // Real
    //return await fetchUrl(url)
}
getSymbolSearch.propTypes = {
    keywords: PropTypes.string.isRequired,
}

// TODO: make validations
export const getTimeSeriesIntraday = async (symbol, interval) => {
    if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
    if (!interval || typeof interval !== "string" || interval.length < 1) return

    let url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=${interval}&apikey=${secretKey}`
    return searchResults.bestMatches
    //return await fetchUrl(url)
}

getTimeSeriesIntraday.propTypes = {
    symbol: PropTypes.string.isRequired,
    interval: PropTypes.oneOf(["1min", "5min", "15min", "30min", "60min"]),
}

// TODO: make validations
export const getTimeSeriesDaily = async (symbol) => {
    if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
    let url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${secretKey}`
    return searchResults.bestMatches
    //return await fetchUrl(url)
}

getTimeSeriesDaily.propTypes = {
    symbol: PropTypes.string.isRequired,
}

// TODO: make validations
export const getTimeSeriesWeekly = async (symbol) => {
    if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
    let url = `https://www.alphavantage.co/query?function=TIME_SERIES_WEEKLY&symbol=${symbol}&apikey=${secretKey}`
    return searchResults.bestMatches
    //return await fetchUrl(url)
}

getTimeSeriesWeekly.propTypes = {
    symbol: PropTypes.string.isRequired,
}

// TODO: make validations
export const getTimeSeriesMonthly = async (symbol) => {
    if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
    let url = `https://www.alphavantage.co/query?function=TIME_SERIES_MONTHLY&symbol=${symbol}&apikey=${secretKey}`
    // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_MONTHLY&symbol=AAPL&apikey=QUA57E5K3LDUXO1A`

    if (symbol === "IBM") {
        return IBMMonthly
    }
    if (symbol === "AAPL") {
        return AAPL
    }
    //return await fetchUrl(url)
}

getTimeSeriesMonthly.propTypes = {
    symbol: PropTypes.string.isRequired,
}
