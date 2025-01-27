import { useContext, useState } from "react"
import { registerUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"
import { createUserProfile } from "../../services/users.service.js"
import { Box, TextField, Button, Typography, Grid, Paper, LinearProgress } from "@mui/material"

export default function Register() {
    const [user, setUser] = useState({
        username: "",
        firstname: "",
        lastname: "",
        email: "",
        password: "",
    })

    const [successMessage, setSuccessMessage] = useState("")
    const { setAppState } = useContext(AppContext)
    const [passwordStrength, setPasswordStrength] = useState(0)
    const [passwordValid, setPasswordValid] = useState(false)
    const [passwordTouched, setPasswordTouched] = useState(false)

    const updateUser = (prop) => (e) => {
        setUser({
            ...user,
            [prop]: e.target.value,
        })
    }

    const validatePassword = (password) => {
        const minLength = password.length >= 8
        const hasUpperCase = /[A-Z]/.test(password)
        const hasNumber = /[0-9]/.test(password)
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)
        const isValid = minLength && hasUpperCase && hasNumber && hasSpecialChar

        setPasswordValid(isValid)

        let strength = 0
        if (minLength) strength += 25
        if (hasUpperCase) strength += 25
        if (hasNumber) strength += 25
        if (hasSpecialChar) strength += 25
        setPasswordStrength(strength)

        return isValid
    }

    const register = async () => {
        if (!user.email || !user.password) {
            return alert("No credentials provided!")
        }

        if (!passwordValid) {
            return alert("Password does not meet the requirements.")
        }

        try {
            const credential = await registerUser(user.email, user.password)
            await createUserProfile(user.username, user.firstname, user.lastname, credential.user.uid, user.email)

            setAppState({ user: credential.user, userData: null })
            setSuccessMessage("Registration successful! You can now use our application.")
        } catch (error) {
            alert(error.message)
        }
    }

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
                height: "100vh",
                overflow: "hidden",
                paddingTop: 5,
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
                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                value={user.password}
                                onChange={(e) => {
                                    updateUser("password")(e)
                                    setPasswordTouched(true)
                                    validatePassword(e.target.value)
                                }}
                                variant="outlined"
                                error={passwordTouched && !passwordValid}
                                helperText={passwordTouched && !passwordValid ? "Password must contain at least one uppercase letter, one number, and one special character." : ""}
                            />
                            <LinearProgress variant="determinate" value={passwordStrength} sx={{ marginTop: 2 }} />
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
