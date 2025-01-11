import { isRejectedWithValue } from "@reduxjs/toolkit"
import { ERROR_TYPE } from "../app/constants"
import { openModal } from "../components/AppModal/appModalSlice"
import { setErrors } from "../components/SnackbarModal/snackbarModalSlice"

/**
 * Middleware to catch all expected try/catch errors
 */
const errorMiddleware =
    ({ dispatch }) =>
    (next) =>
    (action) => {
        try {
            // Passed from rejectWithValue, as a second prop which is default 'meta'
            const fromMeta = action && action.meta && action.meta.type
            // Passed from any apiSlice by transformErrorResponse
            const fromPayloadType = action && action.payload && action.payload.type
            // Passed from any thrown, unexpected apiSlice error
            const fromActionError = action && action.error && action.error.message

            const hasCriticalError = fromMeta === ERROR_TYPE.CRITICAL || fromPayloadType === ERROR_TYPE.CRITICAL || fromActionError === ERROR_TYPE.CRITICAL

            // console.log("action", action)

            if (hasCriticalError) {
                const error = fromActionError ? fromActionError : fromPayloadType ? action.payload.message : fromMeta ? action.meta.message : "Unexpected Error."

                console.error(error)
                dispatch(
                    openModal({
                        title: "Error",
                        message: "Unexpected Error.",
                        navigateOnClose: "/home",
                    }),
                )
            }

            if (isRejectedWithValue(action) && !hasCriticalError) {
                // console.log("action.payload.type", action.payload.type)
                console.error(action.payload.message)
                const errors = { [action.payload.key]: action.payload }
                dispatch(setErrors({ errors }))
            }

            return next(action)
        } catch (error) {
            console.error(error)
            dispatch(
                openModal({
                    title: "Error",
                    message: "Unexpected Error.",
                    navigateOnClose: "/home",
                }),
            )
        }
    }

export default errorMiddleware
