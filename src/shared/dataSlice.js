import _ from "lodash"
import { ERROR_TYPE, TIME_SERIES } from "../app/constants"
import { createAppSlice } from "../app/createAppSlice"
import getTotalMaxAndMinDates from "../utils/getTotalMaxAndMinDates"
import { objectKeysFormatter } from "../utils/objectKeysFormatter"
import { symbolDataFormatter } from "../utils/symbolDataFormatter"
import { getSymbolSearch, getTimeSeriesDaily, getTimeSeriesIntraday, getTimeSeriesMonthly, getTimeSeriesWeekly, intervalOptions } from "./dataAPI"
import { formatCriticalError, formatPartialErrors, organizeErrors } from "./handleErrors"
import { areSelectedSymbolsValid, isFrequencyValid, isSearchInputValid } from "./validations"

const initialState = {
    searchedSymbols: null, // replace with empty array and the table will show with "No data" message
    symbolsData: null,
    errors: {
        searchSymbols: {},
        getSymbolsData: {},
    },
    loading: {
        searchSymbols: false,
        getSymbolsData: false,
    },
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

// If you are not using async thunks you can use the standalone `createSlice`.
export const dataSlice = createAppSlice({
    name: "data",
    // `createSlice` will infer the state type from the `initialState` argument
    initialState,
    // The `reducers` field lets us define reducers and generate associated actions
    reducers: (create) => ({
        searchSymbols: create.asyncThunk(
            async (symbol, { rejectWithValue }) => {
                try {
                    if (!isSearchInputValid(symbol)) return { data: [], errors: {} }
                    const { data, errors } = await getSymbolSearch(symbol)

                    // For testing critical errors
                    // if (1 == 1) throw new Error("searchSymbols failed")

                    const { critical, partial } = organizeErrors(errors)

                    // Pass the error to the catch block
                    if (critical) throw new Error(formatCriticalError(critical))

                    const formattedPartialErrors = formatPartialErrors(partial)

                    if (data.length < 1 || !data[0] || !data[0].bestMatches) {
                        return { data: [], errors: formattedPartialErrors }
                    }
                    const formattedData = objectKeysFormatter(data[0].bestMatches)

                    // Simulating filtering, remove this block when using a real API
                    const filteredData = filterStocks(formattedData, symbol)

                    // Simulate network delay, remove in production
                    await new Promise((resolve) => setTimeout(resolve, 1000))

                    return { data: filteredData, errors: formattedPartialErrors }
                } catch (error) {
                    console.error(error)
                    return rejectWithValue(error.message ? error.message : "Unexpected Error", { type: ERROR_TYPE.CRITICAL })
                }
            },
            {
                pending: (state) => {
                    state.loading.searchSymbols = true
                },
                fulfilled: (state, action) => {
                    state.loading.searchSymbols = false
                    state.searchedSymbols = action.payload.data
                    state.errors.searchSymbols = action.payload.errors
                },
                rejected: (state) => {
                    state.loading.searchSymbols = false
                    state.searchedSymbols = []
                    state.errors.searchSymbols = {}
                },
            },
        ),

        getSymbolsData: create.asyncThunk(
            async ({ selectedSymbols, frequency }, { rejectWithValue }) => {
                try {
                    if (!areSelectedSymbolsValid(selectedSymbols) || !isFrequencyValid(frequency)) return { data: { metaData: null, data: [] }, errors: {} }

                    // For testing critical errors
                    // if (1 == 1) throw new Error("getSymbolsData failed")

                    let frequencyFunction = getTimeSeriesMonthly
                    let intervalString = TIME_SERIES.TIME_SERIES_MONTHLY
                    if (frequency === "monthly") {
                        frequencyFunction = getTimeSeriesMonthly
                        intervalString = TIME_SERIES.TIME_SERIES_MONTHLY
                    }
                    if (frequency === "weekly") {
                        frequencyFunction = getTimeSeriesWeekly
                        intervalString = TIME_SERIES.TIME_SERIES_WEEKLY
                    }
                    if (frequency === "daily") {
                        frequencyFunction = getTimeSeriesDaily
                        intervalString = TIME_SERIES.TIME_SERIES_DAILY
                    }

                    if (intervalOptions.includes(frequency)) {
                        frequencyFunction = getTimeSeriesIntraday
                        intervalString = TIME_SERIES[frequency]
                    }

                    // "1min", "5min", "15min", "30min", "60min", "1day", "1week", "1month", "1year", "all"

                    const { data, errors } = await frequencyFunction(selectedSymbols, frequency)
                    // Simulate network delay, remove in production
                    await new Promise((resolve) => setTimeout(resolve, 1000))

                    // Even if data is [] it will not break
                    const formattedResponse = data.map((res) => symbolDataFormatter(res, intervalString, frequency))

                    const withTotalMaxAndMin = getTotalMaxAndMinDates(formattedResponse)

                    const { critical, partial } = organizeErrors(errors)

                    // Pass the error to the catch block
                    if (critical) throw new Error(formatCriticalError(critical))

                    const formattedPartialErrors = formatPartialErrors(partial)

                    return { data: withTotalMaxAndMin, errors: formattedPartialErrors }
                } catch (error) {
                    console.error(error)
                    return rejectWithValue(error.message ? error.message : "Unexpected Error", { type: ERROR_TYPE.CRITICAL })
                }
            },
            {
                pending: (state) => {
                    state.loading.getSymbolsData = true
                },
                fulfilled: (state, action) => {
                    state.loading.getSymbolsData = false
                    state.symbolsData = action.payload.data
                    state.errors.getSymbolsData = action.payload.errors
                },
                rejected: (state) => {
                    state.loading.getSymbolsData = false
                    state.symbolsData = []
                    state.errors.getSymbolsData = {}
                },
            },
        ),
    }),

    // You can define your selectors here. These selectors receive the slice
    // state as their first argument.
    selectors: {
        selectSearchedSymbols: (state) => state.searchedSymbols,

        selectSymbolsData: (state) => state.symbolsData,
        // Have to find a way to pass a param here, so the usage is const symbolDetails = useAppSelector(selectSymbolData, 'AAPL')

        selectSymbolData: (state, symbol) => {
            return state.symbolsData.data.filter(({ metaData }) => metaData.symbol === symbol)[0]
        },

        selectSearchSymbolsLoading: (state) => state.loading.searchSymbols,
        selectGetSymbolsDataLoading: (state) => state.loading.getSymbolsData,

        selectSearchSymbolsErrors: (state) => state.errors.searchSymbols,
        selectGetSymbolsDataErrors: (state) => state.errors.getSymbolsData,
    },
})

// Action creators are generated for each case reducer function.
export const { searchSymbols, getSymbolsData } = dataSlice.actions

// Selectors returned by `slice.selectors` take the root state as their first argument.
export const {
    selectSearchedSymbols,
    selectSymbolsData,
    selectSymbolData,
    selectGetSymbolsDataLoading,
    selectSearchSymbolsLoading,
    selectSearchSymbolsErrors,
    selectGetSymbolsDataErrors,
} = dataSlice.selectors
