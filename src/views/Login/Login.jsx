import React, { useContext, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { loginUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"
import { Box, Button, TextField, Typography, Alert, useTheme } from "@mui/material"

export default function Login() {
    const [user, setUser] = useState({
        email: "",
        password: "",
    })
    const [error, setError] = useState("")
    const { setAppState } = useContext(AppContext)
    const navigate = useNavigate()
    const location = useLocation()
    const theme = useTheme() // Access the current theme

    const updateUser = (prop) => (e) => {
        setUser({
            ...user,
            [prop]: e.target.value,
        })
    }

    const login = async () => {
        if (!user.email || !user.password) {
            setError("Please provide both email and password.")
            return
        }

        try {
            const credentials = await loginUser(user.email, user.password)
            setAppState({
                user: credentials.user,
                userData: null,
            })
            navigate(location.state?.from.pathname ?? "/home")
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                padding: 3,
                maxWidth: 400,
                margin: "0 auto",
                boxShadow: 3,
                borderRadius: 2,
                backgroundColor: theme.palette.background.paper, // Use theme's background color
                color: theme.palette.text.primary, // Use theme's text color
            }}
        >
            <Typography variant="h4" gutterBottom>
                Login
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 2, width: "100%" }}>
                    {error}
                </Alert>
            )}

            <TextField
                label="Email"
                type="email"
                value={user.email}
                onChange={updateUser("email")}
                fullWidth
                margin="normal"
                variant="outlined"
                InputLabelProps={{ style: { color: theme.palette.text.secondary } }} // Adjust label color
                sx={{
                    input: {
                        color: theme.palette.text.primary, // Input text color
                    },
                }}
            />
            <TextField
                label="Password"
                type="password"
                value={user.password}
                onChange={updateUser("password")}
                fullWidth
                margin="normal"
                variant="outlined"
                InputLabelProps={{ style: { color: theme.palette.text.secondary } }} // Adjust label color
                sx={{
                    input: {
                        color: theme.palette.text.primary, // Input text color
                    },
                }}
            />
            <Button
                variant="contained"
                color="primary"
                onClick={login}
                sx={{
                    marginTop: 2,
                    width: "100%",
                }}
            >
                Login
            </Button>
        </Box>
    )
}
