import PropTypes from "prop-types"
import React, { useContext } from "react"
import { AppContext } from "../state/app.context"
import { Box, Grid, Typography, Link, useTheme } from "@mui/material"
import loginImage from "../assets/loginImage.jpg"
import Login from "../views/Login/Login"

const ProtectedRoute = ({ children }) => {
    const { user } = useContext(AppContext)
    const theme = useTheme() // Access the current theme

    if (!user) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                    overflow: "hidden", // Prevent scrolling
                    bgcolor: theme.palette.background.default, // Dynamically set the background color
                }}
            >
                <Grid container spacing={2} alignItems="stretch">
                    <Grid item xs={12} md={6}>
                        <Box
                            component="img"
                            src={loginImage}
                            alt="Login illustration"
                            sx={{
                                maxWidth: "100%",
                                height: "auto",
                                borderRadius: 2,
                                boxShadow: 3,
                            }}
                        />
                    </Grid>
                    <Grid
                        item
                        xs={12}
                        md={6}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "flex-start", // Align closer to the top
                            alignItems: "center",
                            textAlign: "center",
                            padding: 3,
                            marginTop: 40, // Add margin from the top
                        }}
                    >
                        <Typography variant="h4" gutterBottom>
                            You must be logged in to use this app.
                        </Typography>
                        <Login />
                        <Typography
                            variant="body1"
                            sx={{
                                marginTop: 3, // Add spacing above the Typography
                            }}
                        >
                            If you don&apos;t have an account, please{" "}
                            <Link href="/register" color="primary" underline="hover">
                                register
                            </Link>{" "}
                            to use the app.
                        </Typography>
                    </Grid>
                </Grid>
            </Box>
        )
    }

    return children
}

ProtectedRoute.propTypes = {
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired,
}

export default ProtectedRoute
