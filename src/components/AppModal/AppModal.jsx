import { Backdrop, Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material"
import { createPortal } from "react-dom"
import { useLocation, useNavigate } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../../app/hooks"
import { closeModal, selectState } from "./appModalSlice"

const AppModal = () => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const location = useLocation()
    const { title, isOpen, message, showCancelButton, navigateOnClose } = useAppSelector(selectState)

    // Redirect the user to a different page
    const redirect = (toPage, currentPage) => {
        // If the user is on that page, reload the page
        if (toPage === currentPage) {
            window.location.reload()
        } else {
            navigate(toPage, currentPage)
        }
    }
    const handleClose = () => {
        dispatch(closeModal())
        if (navigateOnClose) redirect(navigateOnClose, location.pathname)
    }

    if (!isOpen) return null

    return createPortal(
        <>
            <Backdrop open={isOpen} style={{ zIndex: 1300 }} />
            <Dialog
                open={isOpen}
                onClose={(event, reason) => {
                    if (reason !== "backdropClick" && reason !== "escapeKeyDown") {
                        handleClose()
                    }
                }}
                fullWidth
                aria-labelledby="critical-error"
                disableEscapeKeyDown
            >
                <DialogTitle id="critical-error-title">{title}</DialogTitle>
                <DialogContent>{message}</DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} color="primary" variant="outlined">
                        OK
                    </Button>
                    {showCancelButton && (
                        <Button onClick={handleClose} color="secondary" variant="outlined">
                            Cancel
                        </Button>
                    )}
                </DialogActions>
            </Dialog>
        </>,
        document.body, // Renders the modal directly to the body element
    )
}

export default AppModal
