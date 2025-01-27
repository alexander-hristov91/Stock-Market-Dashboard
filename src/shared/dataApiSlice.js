import { createApi } from "@reduxjs/toolkit/query/react"
import axios from "axios"
import _ from "lodash"
import { ALEX_SECRET_KEY } from "../../config"
import { objectKeysFormatter } from "../utils/objectKeysFormatter"
import { isSearchInputValid, isSymbolValid } from "./validations"

import { ERROR_TYPE, FREQUENCIES, FUNCTIONS, TIME_SERIES } from "../app/constants"
import searchResults from "../app/SavedData/Search/searchResults.json"
import { symbolDataFormatter } from "../utils/symbolDataFormatter"

import * as M_A from "../app/SavedData/TIME_SERIES_MONTHLY/A.json"
import * as M_AAPL from "../app/SavedData/TIME_SERIES_MONTHLY/AAPL.json"
import * as M_BA from "../app/SavedData/TIME_SERIES_MONTHLY/BA.json"
import * as M_IBM from "../app/SavedData/TIME_SERIES_MONTHLY/IBM.json"
import * as M_SAIC from "../app/SavedData/TIME_SERIES_MONTHLY/SAIC.json"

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

import * as O_A from "../app/SavedData/OVERVIEW/A.json"
import * as O_AAPL from "../app/SavedData/OVERVIEW/AAPL.json"
import * as O_BA from "../app/SavedData/OVERVIEW/BA.json"
import * as O_IBM from "../app/SavedData/OVERVIEW/IBM.json"
import * as O_SAIC from "../app/SavedData/OVERVIEW/SAIC.json"

const fakeData = true
const fakeError = false

const getFakeData = (symbol, frequency) => {
    let response = ""
    if (frequency === FREQUENCIES.MONTHLY) {
        if (symbol === "IBM") response = M_IBM.default
        if (symbol === "AAPL") response = M_AAPL.default
        if (symbol === "A") response = M_A.default
        if (symbol === "BA") response = M_BA.default
        if (symbol === "SAIC") response = M_SAIC.default
    }
    if (frequency === FREQUENCIES.WEEKLY) {
        if (symbol === "IBM") response = W_IBM.default
        if (symbol === "AAPL") response = W_AAPL.default
        if (symbol === "A") response = W_A.default
        if (symbol === "BA") response = W_BA.default
        if (symbol === "SAIC") response = W_SAIC.default
    }
    if (frequency === FREQUENCIES.DAILY) {
        if (symbol === "IBM") response = D_IBM.default
        if (symbol === "AAPL") response = D_AAPL.default
        if (symbol === "A") response = D_A.default
        if (symbol === "BA") response = D_BA.default
        if (symbol === "SAIC") response = D_SAIC.default
    }
    if (frequency === FREQUENCIES.OVERVIEW) {
        if (symbol === "IBM") response = O_IBM.default
        if (symbol === "AAPL") response = O_AAPL.default
        if (symbol === "A") response = O_A.default
        if (symbol === "BA") response = O_BA.default
        if (symbol === "SAIC") response = O_SAIC.default
    }

    return response
}

// Simulating filtering, remove this block when using a real API
const filterStocks = (data, filterValue) => {
    const filterData = _.cloneDeep(data)
    const filteredData = filterData.filter((stock) => {
        const stockUpperSymbol = stock.symbol.toUpperCase()
        const valueUpper = filterValue.toUpperCase()
        return stockUpperSymbol.includes(valueUpper)
    })
    return filteredData
}

const BASE_URL = "https://www.alphavantage.co/query"
const FAKE_BASE_URL = "https://www.example.com/"
const secretKey = ALEX_SECRET_KEY

let USED_URL = BASE_URL
if (fakeData) {
    USED_URL = FAKE_BASE_URL
}

/**
 * A custom base query created mostly for the error handling reason
 */
const axiosBaseQueryTest =
    ({ baseUrl } = { baseUrl: "" }) =>
    async ({ url, method, data, params, headers }) => {
        try {
            const result = await axios({
                url: baseUrl + url,
                method,
                data,
                params,
                headers,
            })
            return { data: result.data }
        } catch (axiosError) {
            const err = axiosError
            return {
                error: {
                    status: err.response?.status,
                    data: err.response?.data || err.message,
                },
            }
        }
    }

const getErrorKey = (params) => Object.values(params).join("/")
const axiosBaseQuery =
    ({ baseUrl } = { baseUrl: "" }) =>
    async (queryReturn) => {
        try {
            // For fake responses
            // if (1 == 1) throw new Error("axiosBaseQuery failed")
            // console.log("axiosBaseQuery", axiosBaseQuery)
            // For fake responses
            if (fakeData && !fakeError) return { data: [] }
            if (fakeError) return { error: { queryReturn } }

            const { url, method, data, params, headers, error } = queryReturn
            // Allows for 'listening' for that error.
            const key = getErrorKey(params)

            // If the endpoint is called with invalid params
            if (error) return { error: { key, error, meta: queryReturn } }

            const result = await axios({
                url: baseUrl + url,
                method,
                data,
                params,
                headers,
            })

            // Error places and keys are not consistent, so checking for the expected data is easier
            // url params do not have to be with specific names. It will return error some times, some times not.
            // Even apiKey does not need to be correct every time.
            if (result.data["Meta Data"] || result.data["bestMatches"] || result.data["Symbol"]) {
                return { data: result.data }
            } else {
                // To get the error message regardless of object key name
                const message = typeof result.data === "string" ? result.data : Object.values(result.data)[0]

                const error = { key, type: ERROR_TYPE.PARTIAL, message: message, params: params }

                // alphavantage always returns 200, so the error have to be passed from here
                return { error }
            }
        } catch ({ response, message }) {
            return {
                error: {
                    status: response?.status,
                    data: response?.data || message,
                },
            }
            // baseQuery have to always return error or data
            // throw new Error(ERROR_TYPE.CRITICAL)
        }
    }

/**
 * Not done - will redo the dataSlice + dataAPI to test if the data management and memoization will be easier or not
 */
export const dataApiSlice = createApi({
    baseQuery: axiosBaseQuery({ baseUrl: USED_URL }),
    // baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/quotes" }),
    reducerPath: "dataApi",
    tagTypes: ["searchedSymbols", "symbolsData", "companyOverview"],
    endpoints: (build) => ({
        searchSymbols: build.query({
            query: (keywords) => {
                if (!isSearchInputValid(keywords)) return { error: "Invalid search input", params: keywords }
                const params = { function: "SYMBOL_SEARCH", keywords }
                return { url: `?function=SYMBOL_SEARCH&keywords=${keywords.toUpperCase()}&apikey=${secretKey}`, params: params }
            },

            // Fourth if not error
            transformResponse: (response, meta, arg) => {
                try {
                    // For testing critical errors
                    // if (1 == 1) throw new Error("searchSymbols failed")

                    if (fakeData) {
                        response = searchResults
                    }

                    const formattedData = objectKeysFormatter(response.bestMatches)

                    let data = formattedData
                    if (fakeData) {
                        // Simulating filtering, remove this block when using a real API
                        data = filterStocks(formattedData, arg)
                    }
                    return data
                } catch (error) {
                    // Name the error, so we can consistently listen for it in errorMiddleware
                    throw new Error(ERROR_TYPE.CRITICAL)
                }
            },

            transformErrorResponse: (error, meta) => {
                if (fakeError) {
                    const {
                        queryReturn: { params },
                    } = error
                    return {
                        severity: "warning",
                        key: getErrorKey(params),
                        type: ERROR_TYPE.PARTIAL,
                        message: `Error getting results for ${params.keywords}`,
                        params,
                    }
                }
                // 'error' | 'info' | 'success' | 'warning'
                return { severity: "warning", ...error }
            },
        }),
        getMonthlySymbolData: build.query({
            query: (symbol) => {
                if (fakeData) return null
                if (!isSymbolValid(symbol)) return { error: "Invalid symbol", params: symbol }

                const params = { function: FUNCTIONS.MONTHLY, symbol: symbol }
                return { url: `?function=${FUNCTIONS.MONTHLY}&symbol=${symbol.toUpperCase()}&apikey=${secretKey}`, params }
            },

            transformResponse: (response, meta, symbol) => {
                try {
                    // For testing critical errors
                    // if (1 == 1) throw new Error("searchSymbols failed")

                    if (fakeData) response = getFakeData(symbol, "monthly")

                    return symbolDataFormatter(response, TIME_SERIES.MONTHLY, "monthly")
                } catch (error) {
                    // Name the error, so we can consistently listen for it in errorMiddleware
                    throw new Error(ERROR_TYPE.CRITICAL)
                }
            },

            transformErrorResponse: (error, meta) => {
                if (fakeError) {
                    const {
                        queryReturn: { params },
                    } = error
                    return {
                        severity: "warning",
                        key: getErrorKey(params),
                        type: ERROR_TYPE.PARTIAL,
                        message: `Error getting results for ${params.symbol}`,
                        params,
                    }
                }
                // 'error' | 'info' | 'success' | 'warning'
                return { severity: "warning", ...error }
            },
        }),
        getWeeklySymbolData: build.query({
            query: (symbol) => {
                if (fakeData) return null
                if (!isSymbolValid(symbol)) return { error: "Invalid symbol", params: symbol }

                const params = { function: FUNCTIONS.WEEKLY, symbol: symbol }
                return { url: `?function=${FUNCTIONS.WEEKLY}&symbol=${symbol.toUpperCase()}&apikey=${secretKey}`, params }
            },

            transformResponse: (response, meta, symbol) => {
                try {
                    // For testing critical errors
                    // if (1 == 1) throw new Error("searchSymbols failed")

                    if (fakeData) response = getFakeData(symbol, "weekly")

                    return symbolDataFormatter(response, TIME_SERIES.WEEKLY, "weekly")
                } catch (error) {
                    // Name the error, so we can consistently listen for it in errorMiddleware
                    throw new Error(ERROR_TYPE.CRITICAL)
                }
            },

            transformErrorResponse: (error, meta) => {
                if (fakeError) {
                    const {
                        queryReturn: { params },
                    } = error
                    return {
                        severity: "warning",
                        key: getErrorKey(params),
                        type: ERROR_TYPE.PARTIAL,
                        message: `Error getting results for ${params.symbol}`,
                        params,
                    }
                }
                // 'error' | 'info' | 'success' | 'warning'
                return { severity: "warning", ...error }
            },
        }),
        getDailySymbolData: build.query({
            query: (symbol) => {
                if (fakeData) return null
                if (!isSymbolValid(symbol)) return { error: "Invalid symbol", params: symbol }

                const params = { function: FUNCTIONS.DAILY, symbol: symbol }
                return { url: `?function=${FUNCTIONS.DAILY}&symbol=${symbol.toUpperCase()}&apikey=${secretKey}`, params }
            },

            transformResponse: (response, meta, symbol) => {
                try {
                    // For testing critical errors
                    // if (1 == 1) throw new Error("searchSymbols failed")

                    if (fakeData) response = getFakeData(symbol, "daily")

                    return symbolDataFormatter(response, TIME_SERIES.DAILY, "daily")
                } catch (error) {
                    // Name the error, so we can consistently listen for it in errorMiddleware
                    throw new Error(ERROR_TYPE.CRITICAL)
                }
            },

            transformErrorResponse: (error, meta) => {
                if (fakeError) {
                    const {
                        queryReturn: { params },
                    } = error
                    return {
                        severity: "warning",
                        key: getErrorKey(params),
                        type: ERROR_TYPE.PARTIAL,
                        message: `Error getting results for ${params.symbol}`,
                        params,
                    }
                }
                // 'error' | 'info' | 'success' | 'warning'
                return { severity: "warning", ...error }
            },
        }),
        getCompanyOverview: build.query({
            query: (symbol) => {
                console.log("symbol", symbol)
                if (fakeData) return null
                if (!isSymbolValid(symbol)) return { error: "Invalid symbol", params: symbol }
                // https://www.alphavantage.co/query?function=OVERVIEW&symbol=IBM&apikey=QUA57E5K3LDUXO1A

                const params = { function: FUNCTIONS.OVERVIEW, symbol }
                return { url: `?function=${FUNCTIONS.OVERVIEW}&symbol=${symbol.toUpperCase()}&apikey=${secretKey}`, params }
            },

            transformResponse: (response, meta, symbol) => {
                try {
                    // For testing critical errors
                    // if (1 == 1) throw new Error("searchSymbols failed")
                    if (fakeData) response = getFakeData(symbol, FREQUENCIES.OVERVIEW)
                    return response
                } catch (error) {
                    // Name the error, so we can consistently listen for it in errorMiddleware
                    throw new Error(ERROR_TYPE.CRITICAL)
                }
            },

            transformErrorResponse: (error, meta) => {
                if (fakeError) {
                    const {
                        queryReturn: { params },
                    } = error
                    return {
                        severity: "warning",
                        key: getErrorKey(error),
                        type: ERROR_TYPE.PARTIAL,
                        message: `Error getting results for ${error.symbol}`,
                        params,
                    }
                }
                // 'error' | 'info' | 'success' | 'warning'
                return { severity: "warning", ...error }
            },
        }),
    }),
})

// Hooks are auto-generated by RTK-Query
// Same as `dataApiSlice.endpoints.getQuotes.useQuery`
export const { useSearchSymbolsQuery, useGetCompanyOverviewQuery, useGetDailySymbolDataQuery, useGetWeeklySymbolDataQuery, useGetMonthlySymbolDataQuery } = dataApiSlice
