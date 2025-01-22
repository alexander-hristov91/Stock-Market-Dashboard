import { Box, Button, CircularProgress, List, ListItem, ListItemText, Typography, useTheme } from "@mui/material"
import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { navigateToStockDetails } from "../../services/stock.service"
import { getUserDataForProfile, updateUserFavorites } from "../../services/users.service"
import { AppContext } from "../../state/app.context"

export default function Favorites() {
    const { user } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [loading, setLoading] = useState(true) // State to manage loading
    const navigate = useNavigate()
    const theme = useTheme() // Get the current theme

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true) // Start loading
                const data = await getUserDataForProfile(user.uid)
                const userData = data ? data[user.uid] : null
                setProfileData(userData)
                setLoading(false) // Stop loading once data is fetched
            }
            fetchData()
        }
    }, [user])

    // If still loading, show loading spinner
    if (loading) {
        return <CircularProgress />
    }

    const handleRemoveStock = async (stock) => {
        if (profileData) {
            // Remove the stock from the favorites list
            const updatedFavorites = profileData.favorites.filter((item) => item.stock !== stock)

            try {
                await updateUserFavorites(user.uid, updatedFavorites)

                setProfileData((prevState) => ({
                    ...prevState,
                    favorites: updatedFavorites,
                }))

                alert(`${stock} removed from your portfolio!`)
            } catch (error) {
                console.error(error)
                alert("Failed to remove stock from your portfolio.")
            }
        }
    }

    const handleViewDetails = (stock) => {
        navigateToStockDetails(navigate, stock)
    }

    const buttonStyles = {
        light: {
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
        },
        dark: {
            backgroundColor: theme.palette.secondary.main,
            color: theme.palette.secondary.contrastText,
        },
    }
    // console.log("profileData", profileData)
    return (
        <>
            {profileData && profileData.favorites && profileData.favorites.length > 0 ? (
                <Box sx={{ padding: "10rem" }}>
                    <Typography variant="h5" sx={{ marginBottom: "2rem", fontWeight: "bold", paddingLeft: 40 }}>
                        A list of your portfolio, {profileData.firstname}:
                    </Typography>
                    <List>
                        {profileData.favorites.map((item, index) => (
                            <ListItem key={index} sx={{ paddingLeft: 35 }}>
                                <ListItemText
                                    primary={item.stock}
                                    secondary={`Added on: ${new Date(item.addedAt).toLocaleString()}`} // Display the added time
                                />
                                <Button
                                    variant="outlined"
                                    sx={{
                                        ...(theme.palette.mode === "light" ? buttonStyles.light : buttonStyles.dark),
                                        marginRight: "1rem",
                                        marginLeft: "1rem",
                                    }}
                                    onClick={() => handleViewDetails(item.stock)}
                                >
                                    View Details
                                </Button>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        ...(theme.palette.mode === "light" ? buttonStyles.light : buttonStyles.dark),
                                        marginRight: "1rem",
                                    }}
                                    onClick={() => handleRemoveStock(item.stock)}
                                >
                                    Remove
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            ) : (
                <Typography sx={{ paddingTop: 5 }}>No stocks in your portfolio.</Typography>
            )}
        </>
    )
}
