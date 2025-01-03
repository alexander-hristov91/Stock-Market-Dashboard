import { Box } from "@mui/material"
import PropTypes from "prop-types"
import React, { useContext, useEffect, useState } from "react"
import { useAppSelector } from "../../app/hooks"
import { selectGetSymbolsDataErrors } from "../../shared/dataSlice"
import { AppContext } from "../../state/app.context"
import ButtonControl from "./ButtonControl"
import { getUserData, updateUserFavorites } from "../../services/users.service"
import CircularProgress from "@mui/material/CircularProgress" // Import the CircularProgress for loading

const ButtonControls = ({ selectedSymbols }) => {
    const { user, setAppState } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [loading, setLoading] = useState(true) // State for loading

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true) // Start loading
                const data = await getUserData(user.uid)
                const userData = data ? data[user.uid] : null

                // Ensure favorites is always defined, default to empty array if not
                setProfileData({
                    ...userData,
                    favorites: userData ? userData.favorites || [] : [],
                })

                setLoading(false) // Stop loading once data is fetched
            }
            fetchData()
        }
    }, [user])

    const errors = useAppSelector(selectGetSymbolsDataErrors)

    const handleFavoritesClick = async () => {
        if (loading) return // Prevent actions while loading

        if (!profileData || !profileData.favorites) {
            return alert("Failed to retrieve favorites.")
        }

        const stockSymbol = selectedSymbols[0]

        // Check if the stock is already in the favorites list
        const isAlreadyFavorite = profileData.favorites.includes(stockSymbol)

        let updatedFavorites
        if (isAlreadyFavorite) {
            // Remove from favorites if it's already there
            updatedFavorites = profileData.favorites.filter((item) => item !== stockSymbol)
            alert(`${stockSymbol} removed from favorites!`)

            // Update local state immediately to reflect changes
            setProfileData((prevState) => ({
                ...prevState,
                favorites: updatedFavorites,
            }))
        } else {
            // Add to favorites if it's not there
            // updatedFavorites = [...profileData.favorites, stockSymbol]
            const timestamp = new Date().toISOString() // Get the current time
            updatedFavorites = [...profileData.favorites, { stock: stockSymbol, addedAt: timestamp }]
            alert(`${stockSymbol} added to favorites!`)

            // Update local state immediately to reflect changes
            setProfileData((prevState) => ({
                ...prevState,
                favorites: updatedFavorites,
            }))
        }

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

    // Dynamically set the button text based on whether the stock is a favorite or not
    const stockSymbol = selectedSymbols[0]
    const isFavorite = profileData && profileData.favorites && profileData.favorites.includes(stockSymbol)

    // Show a loading spinner while data is being fetched
    if (loading) {
        return <CircularProgress sx={{ display: "block", margin: "auto" }} />
    }

    // Disable the button if more than one stock is selected
    const isButtonDisabled = selectedSymbols.length > 1

    return (
        <Box sx={{ display: "flex", gap: "1rem" }}>
            <ButtonControl
                text={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                errorText="Error adding/removing"
                onClick={handleFavoritesClick}
                disabled={isButtonDisabled} // Disable button when multiple stocks are selected
            />
        </Box>
    )
}

ButtonControls.propTypes = {
    selectedSymbols: PropTypes.arrayOf(PropTypes.string),
}

export default ButtonControls
