import { isRejectedWithValue } from "@reduxjs/toolkit"
import { ERROR_TYPE } from "../app/constants"
import { openModal } from "../components/AppModal/appModalSlice"

/**
 * Middleware to catch all expected try/catch errors
 */
const errorMiddleware =
    ({ dispatch }) =>
    (next) =>
    (action) => {
        try {
            if (action && action.meta && action.meta.type === ERROR_TYPE.CRITICAL) {
                const { type, message, params } = JSON.parse(action.payload)
                console.error(message)
                dispatch(
                    openModal({
                        title: "Error",
                        message: message,
                        navigateOnClose: "/home",
                    }),
                )
            }

            if (isRejectedWithValue(action)) {
                const message = "data" in action.error ? action.error.data.message : action.error.message
                console.log("message", message)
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
