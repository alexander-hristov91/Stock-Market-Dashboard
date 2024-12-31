import { Box, Snackbar as MUISnackbar, Typography } from "@mui/material"
import Alert from "@mui/material/Alert"
import React, { useCallback, useEffect, useState } from "react"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { removeError, selectDelay, selectSnackbarErrors } from "./snackbarModalSlice"

// There is an odd bug where if you have multiple errors and close each one but 1, that last one
// will stay for a lot longer time. All other cases work fine.
/**
 * All Errors must be have message, key and severity ('error' | 'info' | 'success' | 'warning')
 */
const SnackbarModal = () => {
    const dispatch = useAppDispatch()
    const errors = useAppSelector(selectSnackbarErrors)
    const delay = useAppSelector(selectDelay)

    const [errorStates, setErrorStates] = useState([])

    useEffect(() => {
        setErrorStates(() => {
            const errorObjectsArray = Object.values(errors)
            if (errorObjectsArray.length < 1) return []
            return errorObjectsArray
        })
    }, [errors])

    const handleClose = useCallback(
        (key) => (event, reason) => {
            if (reason === "clickaway") return
            dispatch(removeError({ key }))
        },
        [dispatch],
    )

    if (errorStates.length === 0) return null

    return (
        <Box>
            <MUISnackbar open={true} autoHideDuration={delay} transitionDuration={1000} onClose={handleClose()} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {errorStates.map(({ message, key, severity }) => (
                        <Alert key={key} onClose={handleClose(key)} severity={severity} variant="filled" sx={{ width: "100%" }}>
                            <Typography>{message}</Typography>
                        </Alert>
                    ))}
                </Box>
            </MUISnackbar>
        </Box>
    )
}

export default SnackbarModal
