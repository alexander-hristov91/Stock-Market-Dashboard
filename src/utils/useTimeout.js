import { useCallback, useRef } from "react"

/**
 * A custom hook that returns a debounced version of a callback function.
 * The callback will only be invoked after the specified delay has passed
 * without being called again.
 *
 * @param {Function} callback - The callback function to debounce.
 * @param {number} delay - The delay in milliseconds before the callback is executed.
 * @returns {Function} - A debounced version of the callback function.
 */
const useTimeout = (callback, delay) => {
    const debounceTimerRef = useRef(null)

    const debouncedCallback = useCallback(
        (...args) => {
            clearTimeout(debounceTimerRef.current) // Clear any previous timer
            debounceTimerRef.current = setTimeout(() => {
                callback(...args)
            }, delay)
        },
        [callback, delay],
    )

    return debouncedCallback
}

export default useTimeout
