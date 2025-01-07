import { useContext, useEffect, useState } from "react"
import { AppContext } from "../../state/app.context"
import { getUserData, updateUserFavorites } from "../../services/users.service"
import { Box, Typography, List, ListItem, ListItemText, CircularProgress, Button } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { navigateToStockDetails } from "../../services/stock.service"

export default function Favorites() {
    const { user } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [loading, setLoading] = useState(true) // State to manage loading
    const navigate = useNavigate()

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true) // Start loading
                const data = await getUserData(user.uid)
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

    return (
        <header>
            {profileData && profileData.favorites && profileData.favorites.length > 0 ? (
                <Box sx={{ padding: "10rem" }}>
                    <Typography variant="h5" sx={{ marginBottom: "2rem", fontWeight: "bold" }}>
                        A list of your portfolio, {profileData.firstname}:
                    </Typography>
                    <List>
                        {profileData.favorites.map((item, index) => (
                            <ListItem key={index} sx={{ paddingLeft: 3 }}>
                                <ListItemText
                                    primary={item.stock}
                                    secondary={`Added on: ${new Date(item.addedAt).toLocaleString()}`} // Display the added time
                                />
                                <Button variant="outlined" color="primary" onClick={() => handleViewDetails(item.stock)} sx={{ marginRight: "1rem" }}>
                                    View Details
                                </Button>
                                <Button variant="outlined" color="secondary" onClick={() => handleRemoveStock(item.stock)} sx={{ marginRight: "1rem" }}>
                                    Remove
                                </Button>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            ) : (
                <Typography>No stocks in your portfolio.</Typography>
            )}
        </header>
    )
}
