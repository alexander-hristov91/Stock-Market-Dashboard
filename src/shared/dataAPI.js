import axios from "axios"
import PropTypes from "prop-types"
import { ALEX_SECRET_KEY } from "../../config"
import searchResults from "../app/SavedData/Search/searchResults.json"
import * as M_A from "../app/SavedData/TIME_SERIES_MONTHLY/A.json"
import * as M_AAPL from "../app/SavedData/TIME_SERIES_MONTHLY/AAPL.json"
import * as M_BA from "../app/SavedData/TIME_SERIES_MONTHLY/BA.json"
import * as M_IBM from "../app/SavedData/TIME_SERIES_MONTHLY/IBM.json"
import * as M_SAIC from "../app/SavedData/TIME_SERIES_MONTHLY/SAIC.json"
import { ERROR_TYPE } from "../app/constants"
import { areSelectedSymbolsValid, isSearchInputValid } from "./validations"

import * as W_A from "../app/SavedData/TIME_SERIES_WEEKLY/A.json"
import * as W_AAPL from "../app/SavedData/TIME_SERIES_WEEKLY/AAPL.json"
import * as W_BA from "../app/SavedData/TIME_SERIES_WEEKLY/BA.json"
import * as W_IBM from "../app/SavedData/TIME_SERIES_WEEKLY/IBM.json"
import * as W_SAIC from "../app/SavedData/TIME_SERIES_WEEKLY/SAIC.json"

import * as D_A from "../app/SavedData/TIME_SERIES_DAILY/A.json"
import * as D_AAPL from "../app/SavedData/TIME_SERIES_DAILY/AAPL.json"
import * as D_BA from "../app/SavedData/TIME_SERIES_DAILY/BA.json"
import * as D_IBM from "../app/SavedData/TIME_SERIES_DAILY/IBM.json"
import * as D_SAIC from "../app/SavedData/TIME_SERIES_DAILY/SAIC.json"

import * as I15_AAPL from "../app/SavedData/TIME_SERIES_INTRADAY/AAPL/15m/AAPL.json"
import * as I1_AAPL from "../app/SavedData/TIME_SERIES_INTRADAY/AAPL/1m/AAPL.json"
import * as I30_AAPL from "../app/SavedData/TIME_SERIES_INTRADAY/AAPL/30m/AAPL.json"
import * as I5_AAPL from "../app/SavedData/TIME_SERIES_INTRADAY/AAPL/5m/AAPL.json"
import * as I60_AAPL from "../app/SavedData/TIME_SERIES_INTRADAY/AAPL/60m/AAPL.json"

// TIME_SERIES_DAILY, TIME_SERIES_WEEKLY, TIME_SERIES_MONTHLY, TIME_SERIES_INTRADAY
const secretKey = ALEX_SECRET_KEY

const BASE_URL = "https://www.alphavantage.co/query"

const prepCriticalErrorResponse = (error, params) => {
    console.error(error)
    return {
        data: [],
        errors: [
            {
                type: ERROR_TYPE.CRITICAL,
                message: "Something went wrong!",
                params: params,
            },
        ],
    }
}

const fetchMultipleUrl = async (urlsParams) => {
    try {
        // For testing critical errors
        // if (1 == 1) throw new Error("fetchMultipleUrl failed")

        const requests = urlsParams.map((urlParams) =>
            axios.get(`${BASE_URL}`, {
                params: {
                    ...urlParams,
                    apikey: secretKey,
                },
            }),
        )

        const responses = await axios.all(requests)

        // Split the requests in to successful requests and other
        return responses.reduce(
            ({ data, errors }, response) => {
                // The error message keys are not consistent
                // This way, at least, we know what we need to find
                if (response.data["Meta Data"] || response.data["bestMatches"]) {
                    data.push(response.data)
                } else {
                    // To get the error message regardless of object key name
                    const message = typeof response.data === "string" ? response.data : Object.values(response.data)[0]

                    // Prepare the params
                    const params = { ...response.config.params }
                    // Remove the apiKey from the params
                    delete params["apikey"]

                    errors.push({ type: ERROR_TYPE.PARTIAL, message: message, params: params })
                }
                return { data, errors }
            },
            { data: [], errors: [] },
        )
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, urlsParams)
    }
}

export const getSymbolSearch = async (keywords) => {
    try {
        if (!isSearchInputValid(keywords)) return { data: [], errors: [] }
        const upperKeywords = keywords.toUpperCase()
        //let url = `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${upperKeywords}&apikey=${secretKey}`

        // For testing critical errors
        // if (1 == 1) throw new Error("fetchMultipleUrl failed")

        const urlParams = [{ function: "SYMBOL_SEARCH", keywords: upperKeywords }]
        // Fake
        searchResults
        const fakeErrors = []
        // fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error getting results for 'C'", params: { function: "SYMBOL_SEARCH", keywords: "C" } })
        // fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error getting results for 'A'", params: { function: "SYMBOL_SEARCH", keywords: "A" } })

        return { data: [searchResults], errors: fakeErrors }
        // return await fetchMultipleUrl(urlParams)
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, keywords)
    }
}
getSymbolSearch.propTypes = {
    keywords: PropTypes.string.isRequired,
}

export const intervalOptions = ["1min", "5min", "15min", "30min", "60min"]
export const getTimeSeriesIntraday = async (symbols, interval) => {
    try {
        if (!areSelectedSymbolsValid(symbols) || !intervalOptions.includes(interval)) return { data: [], errors: [] }

        const urlsParams = symbols.map((symbol) => {
            return { function: "TIME_SERIES_INTRADAY", symbol, interval }
        })

        // For testing critical errors
        // if (1 == 1) throw new Error("getTimeSeriesWeekly failed")

        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=1min&apikey=QUA57E5K3LDUXO1A`
        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=5min&apikey=QUA57E5K3LDUXO1A`
        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=15min&apikey=QUA57E5K3LDUXO1A`
        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=30min&apikey=QUA57E5K3LDUXO1A`
        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=AAPL&interval=60min&apikey=QUA57E5K3LDUXO1A`

        const fakeResponses = []
        if (symbols.includes("AAPL")) {
            if (interval.includes("1min")) fakeResponses.push(I1_AAPL.default)
            if (interval.includes("5min")) fakeResponses.push(I5_AAPL.default)
            if (interval.includes("15min")) fakeResponses.push(I15_AAPL.default)
            if (interval.includes("30min")) fakeResponses.push(I30_AAPL.default)
            if (interval.includes("60min")) fakeResponses.push(I60_AAPL.default)
        }

        const fakeErrors = []
        // if (symbols.includes("AAPL")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text AAPL", params: { function: "TIME_SERIES_INTRADAY", symbol: "AAPL" } })
        // }
        // if (symbols.includes("A")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text A", params: { function: "TIME_SERIES_INTRADAY", symbol: "A" } })
        // }
        // if (symbols.includes("BA")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text BA", params: { function: "TIME_SERIES_INTRADAY", symbol: "BA" } })
        // }
        // return await fetchMultipleUrl(urlsParams)
        return { data: fakeResponses, errors: fakeErrors }
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, `${symbols.join("/")}-${interval}`)
    }
}

getTimeSeriesIntraday.propTypes = {
    symbol: PropTypes.string.isRequired,
    interval: PropTypes.oneOf(intervalOptions),
}

export const getTimeSeriesDaily = async (symbols) => {
    try {
        if (!areSelectedSymbolsValid(symbols)) return { data: [], errors: [] }
        //let url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${secretKey}`

        const urlsParams = symbols.map((symbol) => {
            return { function: "TIME_SERIES_DAILY", symbol }
        })

        // For testing critical errors
        // if (1 == 1) throw new Error("getTimeSeriesWeekly failed")

        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=AAPL&apikey=QUA57E5K3LDUXO1A`
        const fakeResponses = []
        if (symbols.includes("IBM")) fakeResponses.push(D_IBM.default)
        if (symbols.includes("AAPL")) fakeResponses.push(D_AAPL.default)
        if (symbols.includes("A")) fakeResponses.push(D_A.default)
        if (symbols.includes("BA")) fakeResponses.push(D_BA.default)
        if (symbols.includes("SAIC")) fakeResponses.push(D_SAIC.default)

        const fakeErrors = []
        // if (symbols.includes("AAPL")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text AAPL", params: { function: "TIME_SERIES_DAILY", symbol: "AAPL" } })
        // }
        // if (symbols.includes("A")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text A", params: { function: "TIME_SERIES_DAILY", symbol: "A" } })
        // }
        // if (symbols.includes("BA")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text BA", params: { function: "TIME_SERIES_DAILY", symbol: "BA" } })
        // }
        // return await fetchMultipleUrl(urlsParams)
        return { data: fakeResponses, errors: fakeErrors }
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, symbols)
    }
}

getTimeSeriesDaily.propTypes = {
    symbol: PropTypes.string.isRequired,
}

export const getTimeSeriesWeekly = async (symbols) => {
    try {
        if (!areSelectedSymbolsValid(symbols)) return { data: [], errors: [] }
        //let url = `https://www.alphavantage.co/query?function=TIME_SERIES_WEEKLY&symbol=${symbol}&apikey=${secretKey}`

        const urlsParams = symbols.map((symbol) => {
            return { function: "TIME_SERIES_WEEKLY", symbol }
        })

        // For testing critical errors
        // if (1 == 1) throw new Error("getTimeSeriesWeekly failed")

        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_WEEKLY&symbol=AAPL&apikey=QUA57E5K3LDUXO1A`
        const fakeResponses = []
        if (symbols.includes("IBM")) fakeResponses.push(W_IBM.default)
        if (symbols.includes("AAPL")) fakeResponses.push(W_AAPL.default)
        if (symbols.includes("A")) fakeResponses.push(W_A.default)
        if (symbols.includes("BA")) fakeResponses.push(W_BA.default)
        if (symbols.includes("SAIC")) fakeResponses.push(W_SAIC.default)

        const fakeErrors = []
        // if (symbols.includes("AAPL")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text AAPL", params: { function: "TIME_SERIES_WEEKLY", symbol: "AAPL" } })
        // }
        // if (symbols.includes("A")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text A", params: { function: "TIME_SERIES_WEEKLY", symbol: "A" } })
        // }
        // if (symbols.includes("BA")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text BA", params: { function: "TIME_SERIES_WEEKLY", symbol: "BA" } })
        // }
        // return await fetchMultipleUrl(urlsParams)
        return { data: fakeResponses, errors: fakeErrors }
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, symbols)
    }
}

getTimeSeriesWeekly.propTypes = {
    symbol: PropTypes.string.isRequired,
}

export const getTimeSeriesMonthly = async (symbols) => {
    try {
        if (!areSelectedSymbolsValid(symbols)) return { data: [], errors: [] }

        const urlsParams = symbols.map((symbol) => {
            return { function: "TIME_SERIES_MONTHLY", symbol }
        })

        // For testing critical errors
        // if (1 == 1) throw new Error("getTimeSeriesMonthly failed")

        // let url2 = `https://www.alphavantage.co/query?function=TIME_SERIES_MONTHLY&symbol=AAPL&apikey=QUA57E5K3LDUXO1A`
        const fakeResponses = []
        if (symbols.includes("IBM")) fakeResponses.push(M_IBM.default)
        if (symbols.includes("AAPL")) fakeResponses.push(M_AAPL.default)
        if (symbols.includes("A")) fakeResponses.push(M_A.default)
        if (symbols.includes("BA")) fakeResponses.push(M_BA.default)
        if (symbols.includes("SAIC")) fakeResponses.push(M_SAIC.default)
        const fakeErrors = []
        // if (symbols.includes("AAPL")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text AAPL", params: { function: "TIME_SERIES_MONTHLY", symbol: "AAPL" } })
        // }
        // if (symbols.includes("A")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text A", params: { function: "TIME_SERIES_MONTHLY", symbol: "A" } })
        // }
        // if (symbols.includes("BA")) {
        //     fakeErrors.push({ type: ERROR_TYPE.PARTIAL, message: "Error Text BA", params: { function: "TIME_SERIES_MONTHLY", symbol: "BA" } })
        // }
        // return await fetchMultipleUrl(urlsParams)
        return { data: fakeResponses, errors: fakeErrors }
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, symbols)
    }
}

getTimeSeriesMonthly.propTypes = {
    symbols: PropTypes.arrayOf(PropTypes.string).isRequired,
}

// If there is time to implement the currency picker
// It's a really good example for state management and update on a global level
// https://www.alphavantage.co/query?function=CURRENCY_EXCHANGE_RATE&from_currency=USD&to_currency=JPY&apikey=demo
