import axios from "axios"
import PropTypes from "prop-types"
import { ALEX_SECRET_KEY } from "../../config"
import searchResults from "../app/SavedData/Search/searchResults.json"
import A from "../app/SavedData/TIME_SERIES_MONTHLY/A.json"
import AAPL from "../app/SavedData/TIME_SERIES_MONTHLY/AAPL.json"
import BA from "../app/SavedData/TIME_SERIES_MONTHLY/BA.json"
import IBM from "../app/SavedData/TIME_SERIES_MONTHLY/IBM.json"

import SAIC from "../app/SavedData/TIME_SERIES_MONTHLY/SAIC.json"
import { ERROR_TYPE } from "../app/constants"
import { areSelectedSymbolsValid, isSearchInputValid } from "./validations"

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

// https://www.alphavantage.co/query?function=TIME_SERIES_MONTHLY&symbol=NOSUCHSYMBOL&apikey=${secretKey}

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

// TODO: make validations and error handling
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

// TODO: make validations and error handling
export const getTimeSeriesIntraday = async (symbol, interval) => {
    try {
        if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
        if (!interval || typeof interval !== "string" || interval.length < 1) return
        //let url = `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=${interval}&apikey=${secretKey}`

        const urlParams = [{ function: "TIME_SERIES_INTRADAY", symbol, interval }]

        return searchResults.bestMatches
        //return await fetchMultipleUrl(urlParams)
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, `${symbol}/${interval}`)
    }
}

getTimeSeriesIntraday.propTypes = {
    symbol: PropTypes.string.isRequired,
    interval: PropTypes.oneOf(["1min", "5min", "15min", "30min", "60min"]),
}

// TODO: make validations and error handling
export const getTimeSeriesDaily = async (symbol) => {
    try {
        if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
        //let url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${secretKey}`
        const urlParams = [{ function: "TIME_SERIES_DAILY", symbol }]

        return searchResults.bestMatches
        //return await fetchMultipleUrl(urlParams)
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, symbol)
    }
}

getTimeSeriesDaily.propTypes = {
    symbol: PropTypes.string.isRequired,
}

// TODO: make validations and error handling
export const getTimeSeriesWeekly = async (symbol) => {
    try {
        if (!symbol || typeof symbol !== "string" || symbol.length < 1) return
        //let url = `https://www.alphavantage.co/query?function=TIME_SERIES_WEEKLY&symbol=${symbol}&apikey=${secretKey}`

        const urlParams = [{ function: "TIME_SERIES_WEEKLY", symbol }]

        return searchResults.bestMatches
        //return await fetchMultipleUrl(urlParams)
    } catch (error) {
        console.error(error)
        return prepCriticalErrorResponse(error, symbol)
    }
}

getTimeSeriesWeekly.propTypes = {
    symbol: PropTypes.string.isRequired,
}

// TODO: make validations and error handling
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
        if (symbols.includes("IBM")) fakeResponses.push(IBM)
        if (symbols.includes("AAPL")) fakeResponses.push(AAPL)
        if (symbols.includes("A")) fakeResponses.push(A)
        if (symbols.includes("BA")) fakeResponses.push(BA)
        if (symbols.includes("SAIC")) fakeResponses.push(SAIC)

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
