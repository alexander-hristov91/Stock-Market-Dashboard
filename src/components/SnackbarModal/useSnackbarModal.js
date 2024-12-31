import { useEffect } from "react"
import { useAppDispatch } from "../../app/hooks"
import { setErrors } from "./snackbarModalSlice"

/**
 * All Errors must be have message, key and severity ('error' | 'info' | 'success' | 'warning')
 */
export const useSnackbarModal = ({ errors, delay }) => {
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (!errors) return
        dispatch(setErrors({ errors, delay }))
    }, [errors, delay, dispatch])
}
