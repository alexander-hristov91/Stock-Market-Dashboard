import { describe, expect, it } from "vitest"
import { removeError, setErrors, snackbarModalSlice } from "./snackbarModalSlice"

const errorMessage1 = "Error getting results for 'A'"
const error1 = {
    "SYMBOL_SEARCH/A": {
        key: "SYMBOL_SEARCH/A",
        severity: "error",
        type: "partial",
        message: errorMessage1,
        params: {
            function: "SYMBOL_SEARCH",
            keywords: "A",
        },
    },
}
const errorMessage2 = "Error getting results for 'C'"
const error2 = {
    "SYMBOL_SEARCH/C": {
        key: "SYMBOL_SEARCH/C",
        severity: "error",
        type: "partial",
        message: errorMessage2,
        params: {
            function: "SYMBOL_SEARCH",
            keywords: "C",
        },
    },
}

const defaultDelay = 3000

describe("snackbarModalSlice", () => {
    const initialState = {
        errors: {},
        delay: defaultDelay,
    }

    describe("reducers", () => {
        it("should set errors and delay with setErrors", () => {
            const state = { ...initialState }
            const action = setErrors({
                errors: { ...error1, ...error2 },
                delay: 5000,
            })
            const newState = snackbarModalSlice.reducer(state, action)

            expect(newState.errors).toEqual({ ...error1, ...error2 })
            expect(newState.delay).toBe(5000)
        })

        it("should set errors to an empty object and delay to defaultDelay when no errors are provided", () => {
            const state = { ...initialState }
            const action = setErrors({ errors: {}, delay: null })
            const newState = snackbarModalSlice.reducer(state, action)

            expect(newState.errors).toEqual({})
            expect(newState.delay).toBe(defaultDelay)
        })

        it("should remove a specific error with removeError", () => {
            const state = {
                errors: { ...error1, ...error2 },
                delay: defaultDelay,
            }
            const action = removeError({ key: Object.values(error1)[0].key })
            const newState = snackbarModalSlice.reducer(state, action)

            expect(newState.errors).toEqual({ ...error2 })
        })

        it("should clear all errors when no key is provided in removeError", () => {
            const state = {
                errors: { ...error1, ...error2 },
                delay: defaultDelay,
            }
            const action = removeError({})
            const newState = snackbarModalSlice.reducer(state, action)

            expect(newState.errors).toEqual({})
        })
    })
})
