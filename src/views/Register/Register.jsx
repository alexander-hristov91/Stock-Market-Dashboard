import { useContext, useState } from "react"
import { registerUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"
import { createUserProfile } from "../../services/users.service.js"
import { Box, TextField, Button, Typography, Grid, Paper } from "@mui/material"

export default function Register() {
    const [user, setUser] = useState({
        username: "",
        firstname: "",
        lastname: "",
        email: "",
        password: "",
    })

    const [successMessage, setSuccessMessage] = useState("") // State to hold success message
    const { setAppState } = useContext(AppContext)

    const updateUser = (prop) => (e) => {
        setUser({
            ...user,
            [prop]: e.target.value,
        })
    }

    const register = async () => {
        if (!user.email || !user.password) {
            return alert("No credentials provided!")
        }

        try {
            const credential = await registerUser(user.email, user.password)
            await createUserProfile(user.username, user.firstname, user.lastname, credential.user.uid, user.email)

            setAppState({ user: credential.user, userData: null })
            setSuccessMessage("Registration successful! You can now use our application.") // Set success message
        } catch (error) {
            alert(error.message)
        }
    }

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start", // Align closer to the top
                height: "100vh",
                overflow: "hidden", // Prevent scrolling
                paddingTop: 5, // Add some padding from the top
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    padding: 4,
                    maxWidth: 400,
                    width: "100%",
                    boxShadow: 3,
                }}
            >
                {!successMessage && (
                    <Typography variant="h4" component="h1" gutterBottom textAlign="center">
                        Register
                    </Typography>
                )}
                {successMessage ? (
                    <Typography variant="body1" color="success.main" textAlign="center" sx={{ marginTop: 2, fontWeight: "bold" }}>
                        {successMessage}
                    </Typography>
                ) : (
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Username" value={user.username} onChange={updateUser("username")} variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="First Name" value={user.firstname} onChange={updateUser("firstname")} variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Last Name" value={user.lastname} onChange={updateUser("lastname")} variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Email" type="email" value={user.email} onChange={updateUser("email")} variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Password" type="password" value={user.password} onChange={updateUser("password")} variant="outlined" />
                        </Grid>
                        <Grid item xs={12}>
                            <Button fullWidth variant="contained" color="primary" onClick={register} sx={{ padding: 1 }}>
                                Register
                            </Button>
                        </Grid>
                    </Grid>
                )}
            </Paper>
        </Box>
    )
}
