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
