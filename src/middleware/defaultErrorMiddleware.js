import { openModal } from "../components/AppModal/appModalSlice"

/**
 * Middleware to catch all unexpected errors that might occur during action dispatch.
 */
const defaultErrorMiddleware =
    ({ dispatch }) =>
    (next) =>
    (action) => {
        try {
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

export default defaultErrorMiddleware
