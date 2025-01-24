import { Box, Button, CircularProgress, List, ListItem, ListItemText, Typography, useTheme, Snackbar, Alert } from "@mui/material"
import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { navigateToStockDetails } from "../../services/stock.service"
import { getUserDataForProfile, updateUserWallet } from "../../services/users.service"
import { AppContext } from "../../state/app.context"

export default function Wallet() {
    const { user } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [alert, setAlert] = useState({ open: false, message: "", severity: "info" }) // Alert state
    const navigate = useNavigate()
    const theme = useTheme()

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true)
                const data = await getUserDataForProfile(user.uid)
                const userData = data ? data[user.uid] : null
                setProfileData(userData)
                setLoading(false)
            }
            fetchData()
        }
    }, [user])

    const handleAlertClose = () => {
        setAlert({ ...alert, open: false })
    }

    const handleSellClick = (symbol) => {
        navigate(`/buySellProcess/${symbol}/SELL`)
    }

    const handleRemoveStock = async (stock) => {
        if (profileData) {
            const updatedWallet = profileData.wallet.filter((item) => item.stock !== stock)

            try {
                await updateUserWallet(user.uid, updatedWallet)

                setProfileData((prevState) => ({
                    ...prevState,
                    wallet: updatedWallet,
                }))

                setAlert({
                    open: true,
                    message: `${stock} has been removed from your wallet.`,
                    severity: "success",
                })
            } catch (error) {
                console.error(error)
                setAlert({
                    open: true,
                    message: "Failed to remove the stock from your wallet. Please try again later.",
                    severity: "error",
                })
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

    return (
        <Box>
            {loading ? (
                <CircularProgress sx={{ display: "block", margin: "2rem auto" }} />
            ) : profileData && profileData.wallet && profileData.wallet.length > 0 ? (
                <Box sx={{ padding: "2rem" }}>
                    <Typography variant="h5" sx={{ marginBottom: "2rem", fontWeight: "bold" }}>
                        Stocks in your portfolio, {profileData.firstname}:
                    </Typography>
                    <List>
                        {profileData.wallet.map((item, index) => (
                            <ListItem
                                key={index}
                                sx={{
                                    padding: "1rem",
                                    border: "1px solid",
                                    borderColor: theme.palette.divider,
                                    borderRadius: "8px",
                                    marginBottom: "1rem",
                                    backgroundColor: theme.palette.background.paper,
                                }}
                            >
                                <ListItemText primary={`${item.stock} - ${item.shares} shares`} secondary={`Added on: ${new Date(item.addedAt).toLocaleString()}`} />
                                <Button variant="contained" color="primary" sx={{ marginRight: "1rem" }} onClick={() => handleViewDetails(item.stock)}>
                                    View Details
                                </Button>
                                <Button variant="contained" color="secondary" sx={{ marginRight: "1rem" }} onClick={() => handleSellClick(item.stock)}>
                                    Sell
                                </Button>
                                {/* <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={() => handleRemoveStock(item.stock)}
                                >
                                    Remove
                                </Button> */}
                            </ListItem>
                        ))}
                    </List>
                </Box>
            ) : (
                <Typography sx={{ textAlign: "center", marginTop: "2rem" }}>No stocks in your portfolio.</Typography>
            )}

            {/* Snackbar for alerts */}
            <Snackbar open={alert.open} autoHideDuration={4000} onClose={handleAlertClose} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
                <Alert onClose={handleAlertClose} severity={alert.severity} sx={{ width: "100%" }}>
                    {alert.message}
                </Alert>
            </Snackbar>
        </Box>
    )
}
