import { Box } from "@mui/material"
import CircularProgress from "@mui/material/CircularProgress" // Import the CircularProgress for loading
import PropTypes from "prop-types"
import React, { useContext, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppSelector } from "../../app/hooks"
import { getUserDataForProfile, updateUserFavorites, updateUserWallet } from "../../services/users.service"
import { selectGetSymbolsDataErrors } from "../../shared/dataSlice"
import { AppContext } from "../../state/app.context"
import ButtonControl from "./ButtonControl"

const ButtonControls = ({ selectedSymbols }) => {
    const { user, setAppState } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [loading, setLoading] = useState(true) // State for loading
    const navigate = useNavigate()

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true) // Start loading
                const data = await getUserDataForProfile(user.uid)
                const userData = data ? data[user.uid] : null

                // Ensure favorites is always defined, default to empty array if not
                setProfileData({
                    ...userData,
                    favorites: userData ? userData.favorites || [] : [],
                    wallet: userData?.wallet || [],
                })

                setLoading(false) // Stop loading once data is fetched
            }
            fetchData()
        }
    }, [user])

    // Disable the button if more than one stock is selected
    const isButtonDisabled = selectedSymbols.length > 1

    const symbol = selectedSymbols[0]

    const userHasStocks = useMemo(() => {
        if (!profileData || !symbol) return false
        return profileData && profileData.wallet && profileData.wallet.length > 0
    }, [profileData, symbol])

    const userHasCurrentStock = useMemo(() => {
        if (!profileData || !symbol || !userHasStocks) return false
        return !!profileData.wallet.filter(({ stock }) => stock === symbol)[0]
    }, [profileData, symbol, userHasStocks])

    const errors = useAppSelector(selectGetSymbolsDataErrors)

    const handleFavoritesClick = async () => {
        if (loading || !symbol) return // Prevent actions while loading

        if (!profileData || !profileData.favorites) {
            return alert("Failed to retrieve favorites.")
        }

        // Check if the stock is already in the favorites list
        const isAlreadyFavorite = profileData.favorites.some((item) => item.stock === symbol)

        let updatedFavorites
        if (isAlreadyFavorite) {
            // Remove from favorites if it's already there
            updatedFavorites = profileData.favorites.filter((item) => item.stock !== symbol)
            alert(`${symbol} removed from favorites!`)
        } else {
            // Add to favorites if it's not there
            const timestamp = new Date().toISOString() // Get the current time
            updatedFavorites = [...profileData.favorites, { stock: symbol, addedAt: timestamp }]
            alert(`${symbol} added to favorites!`)
        }

        // Update local state immediately to reflect changes
        setProfileData((prevState) => ({
            ...prevState,
            favorites: updatedFavorites,
        }))

        try {
            // Update Firebase with the updated favorites list
            await updateUserFavorites(user.uid, updatedFavorites)

            // Update local state in AppContext to reflect changes
            setAppState((prevState) => ({
                ...prevState,
                user: { ...prevState.user, favorites: updatedFavorites },
            }))
        } catch (error) {
            console.error(error)
            alert("Failed to update favorites.")
        }
    }

    const handleBuySellClick = (operation) => {
        navigate(`/buySellProcess/${symbol}/${operation}`)
    }

    // Logic is moved to the BuySellProcess component
    const handleWalletClick = async () => {
        if (loading || !symbol) return // Prevent actions while loading

        const timestamp = new Date().toISOString() // Get the current time
        const updatedWallet = [...profileData.wallet, { stock: symbol, addedAt: timestamp }] // Add stock to wallet
        alert(`${symbol} added to wallet!`)

        // Update local state immediately to reflect changes
        setProfileData((prevState) => ({
            ...prevState,
            wallet: updatedWallet,
        }))

        try {
            // Update Firebase with the updated wallet list
            await updateUserWallet(user.uid, updatedWallet)

            // Update local state in AppContext to reflect changes
            setAppState((prevState) => ({
                ...prevState,
                user: { ...prevState.user, wallet: updatedWallet },
            }))
        } catch (error) {
            console.error(error)
            alert("Failed to update wallet.")
        }
    }

    // Dynamically set the button text based on whether the stock is a favorite or not
    const isFavorite = profileData && profileData.favorites && profileData.favorites.some((item) => item.stock === symbol)

    // Show a loading spinner while data is being fetched
    if (loading) {
        return <CircularProgress sx={{ display: "block", margin: "auto" }} />
    }

    return (
        <Box sx={{ display: "flex", gap: "1rem" }}>
            <ButtonControl
                text={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                errorText="Error adding/removing"
                onClick={handleFavoritesClick}
                disabled={isButtonDisabled} // Disable button when multiple stocks are selected
            />
            {userHasCurrentStock && (
                <ButtonControl
                    text="SELL"
                    onClick={() => handleBuySellClick("SELL")}
                    disabled={isButtonDisabled} // Disable button when multiple stocks are selected
                />
            )}
            <ButtonControl
                text="BUY"
                onClick={() => handleBuySellClick("BUY")}
                disabled={isButtonDisabled} // Disable button when multiple stocks are selected
            />
        </Box>
    )
}

ButtonControls.propTypes = {
    selectedSymbols: PropTypes.arrayOf(PropTypes.string),
}

export default ButtonControls
