import { combineSlices, configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import { appModalSlice } from "../components/AppModal/appModalSlice"
import { snackbarModalSlice } from "../components/SnackbarModal/snackbarModalSlice"
import { counterSlice } from "../components/counter/counterSlice"
import { quotesApiSlice } from "../components/quotes/quotesApiSlice"
import defaultErrorMiddleware from "../middleware/defaultErrorMiddleware"
import errorMiddleware from "../middleware/errorMiddleware"
import { dataApiSlice } from "../shared/dataApiSlice"
import { dataSlice } from "../shared/dataSlice"

// `combineSlices` automatically combines the reducers using
// their `reducerPath`s, therefore we no longer need to call `combineReducers`.
const rootReducer = combineSlices(counterSlice, quotesApiSlice, dataApiSlice, dataSlice, appModalSlice, snackbarModalSlice)
// Infer the `RootState` type from the root reducer

// The store setup is wrapped in `makeStore` to allow reuse
// when setting up tests that need the same store config
export const makeStore = (preloadedState) => {
    const store = configureStore({
        reducer: rootReducer,
        // Adding the api middleware enables caching, invalidation, polling,
        // and other useful features of `rtk-query`.
        middleware: (getDefaultMiddleware) => {
            return getDefaultMiddleware().concat(quotesApiSlice.middleware, dataApiSlice.middleware, defaultErrorMiddleware, errorMiddleware)
        },
        preloadedState,
    })
    // configure listeners using the provided defaults
    // optional, but required for `refetchOnFocus`/`refetchOnReconnect` behaviors
    setupListeners(store.dispatch)
    return store
}

export const store = makeStore()
