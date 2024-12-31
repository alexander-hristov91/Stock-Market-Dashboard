import { createAppSlice } from "../../app/createAppSlice"

const defaultDelay = 3000

const initialState = {
    errors: {},
    delay: defaultDelay,
}

export const snackbarModalSlice = createAppSlice({
    name: "snackbarModal",
    initialState,
    reducers: (create) => ({
        setErrors: create.reducer((state, action) => {
            state.errors = Object.keys(action.payload.errors).length > 0 ? action.payload.errors : {}
            state.delay = action.payload.delay || defaultDelay
        }),
        removeError: create.reducer((state, action) => {
            if (action.payload.key) {
                delete state.errors[action.payload.key]
            } else {
                state.errors = {}
            }
        }),
    }),
    selectors: {
        selectSnackbarErrors: (state) => state.errors,
        selectDelay: (state) => state.delay,
    },
})

// Action creators are generated for each case reducer function.
export const { setErrors, removeError } = snackbarModalSlice.actions

export const { selectSnackbarErrors, selectDelay } = snackbarModalSlice.selectors
