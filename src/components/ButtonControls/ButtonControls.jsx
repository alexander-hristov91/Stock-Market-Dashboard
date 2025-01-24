import { Box, CircularProgress, Snackbar, Alert } from "@mui/material"
import PropTypes from "prop-types"
import React, { useContext, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getUserDataForProfile, updateUserFavorites, updateUserWallet } from "../../services/users.service"
import { AppContext } from "../../state/app.context"
import ButtonControl from "./ButtonControl"

const ButtonControls = ({ selectedSymbols }) => {
    const { user, setAppState } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" }) // Snackbar state
    const navigate = useNavigate()

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true)
                const data = await getUserDataForProfile(user.uid)
                const userData = data ? data[user.uid] : null

                setProfileData({
                    ...userData,
                    favorites: userData ? userData.favorites || [] : [],
                    wallet: userData?.wallet || [],
                })

                setLoading(false)
            }
            fetchData()
        }
    }, [user])

    const isButtonDisabled = selectedSymbols.length > 1
    const symbol = selectedSymbols[0]

    const handleFavoritesClick = async () => {
        if (loading || !symbol) return

        if (!profileData || !profileData.favorites) {
            return setSnackbar({ open: true, message: "Failed to retrieve favorites.", severity: "error" })
        }

        const isAlreadyFavorite = profileData.favorites.some((item) => item.stock === symbol)

        let updatedFavorites
        if (isAlreadyFavorite) {
            updatedFavorites = profileData.favorites.filter((item) => item.stock !== symbol)
            setSnackbar({ open: true, message: `${symbol} removed from favorites!`, severity: "info" })
        } else {
            const timestamp = new Date().toISOString()
            updatedFavorites = [...profileData.favorites, { stock: symbol, addedAt: timestamp }]
            setSnackbar({ open: true, message: `${symbol} added to favorites!`, severity: "success" })
        }

        setProfileData((prevState) => ({
            ...prevState,
            favorites: updatedFavorites,
        }))

        try {
            await updateUserFavorites(user.uid, updatedFavorites)
            setAppState((prevState) => ({
                ...prevState,
                user: { ...prevState.user, favorites: updatedFavorites },
            }))
        } catch (error) {
            console.error(error)
            setSnackbar({ open: true, message: "Failed to update favorites.", severity: "error" })
        }
    }

    const handleBuySellClick = (operation) => {
        navigate(`/buySellProcess/${symbol}/${operation}`)
    }

    const handleWalletClick = async () => {
        if (loading || !symbol) return

        const timestamp = new Date().toISOString()
        const updatedWallet = [...profileData.wallet, { stock: symbol, addedAt: timestamp }]
        setSnackbar({ open: true, message: `${symbol} added to wallet!`, severity: "success" })

        setProfileData((prevState) => ({
            ...prevState,
            wallet: updatedWallet,
        }))

        try {
            await updateUserWallet(user.uid, updatedWallet)
            setAppState((prevState) => ({
                ...prevState,
                user: { ...prevState.user, wallet: updatedWallet },
            }))
        } catch (error) {
            console.error(error)
            setSnackbar({ open: true, message: "Failed to update wallet.", severity: "error" })
        }
    }

    const isFavorite = profileData && profileData.favorites && profileData.favorites.some((item) => item.stock === symbol)

    if (loading) {
        return <CircularProgress sx={{ display: "block", margin: "auto" }} />
    }

    return (
        <Box sx={{ display: "flex", gap: "1rem" }}>
            <ButtonControl text={isFavorite ? "Remove from Favorites" : "Add to Favorites"} onClick={handleFavoritesClick} disabled={isButtonDisabled} />
            <ButtonControl text="BUY" onClick={() => handleBuySellClick("BUY")} disabled={isButtonDisabled} />
            {profileData?.wallet?.some((item) => item.stock === symbol) && <ButtonControl text="SELL" onClick={() => handleBuySellClick("SELL")} disabled={isButtonDisabled} />}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))} severity={snackbar.severity} sx={{ width: "100%" }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}

ButtonControls.propTypes = {
    selectedSymbols: PropTypes.arrayOf(PropTypes.string),
}

export default ButtonControls
