import { useCallback, useRef } from "react"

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
