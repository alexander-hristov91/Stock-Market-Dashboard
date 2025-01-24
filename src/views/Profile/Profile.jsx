import React, { useContext, useEffect, useState } from "react"
import { AppContext } from "../../state/app.context"
import { getUserDataForProfile, updateUserData } from "../../services/users.service"
import { logoutUser } from "../../services/auth.service"
import { useNavigate } from "react-router-dom"
import { Avatar, Box, Button, Card, CardContent, CircularProgress, Grid, TextField, Typography } from "@mui/material"

const Profile = () => {
    const { user, userData, setAppState } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [isEditing, setIsEditing] = useState(false)
    const [formData, setFormData] = useState({
        username: "",
        firstname: "",
        lastname: "",
        avatar: "",
    })
    const navigate = useNavigate()

    const logout = async () => {
        await logoutUser()
        setAppState({ user: null, userData: null })
        navigate("/login")
    }

    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                const data = await getUserDataForProfile(user.uid)
                const userData = data ? data[user.uid] : null
                setProfileData(userData)
                setFormData({
                    username: userData?.username || "",
                    firstname: userData?.firstname || "",
                    lastname: userData?.lastname || "",
                    avatar: userData?.avatar || "",
                })

                setAppState((prevState) => ({
                    ...prevState,
                    userData: userData,
                }))
            }
            fetchData()
        }
    }, [user, setAppState])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const updatedData = { ...formData }
            await updateUserData(user.uid, updatedData)
            setProfileData(updatedData)
            setAppState((prevState) => ({
                ...prevState,
                userData: updatedData,
            }))
            setIsEditing(false)
        } catch (error) {
            console.error("Error updating profile:", error)
        }
    }

    if (!profileData) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                }}
            >
                <CircularProgress />
            </Box>
        )
    }

    return (
        <Card
            sx={{
                maxWidth: 600,
                margin: "auto",
                padding: 4,
                boxShadow: 3,
                borderRadius: 2,
                mt: 4,
            }}
        >
            <CardContent>
                <Box sx={{ textAlign: "center", mb: 3 }}>
                    <Avatar
                        src={profileData.avatar || "https://via.placeholder.com/150"}
                        alt="Avatar"
                        sx={{
                            width: 150,
                            height: 150,
                            margin: "auto",
                            border: "2px solid #ccc",
                        }}
                    />
                    {!profileData.avatar && (
                        <Typography
                            variant="body2"
                            sx={{
                                color: "text.secondary",
                                mt: 1,
                                fontStyle: "italic",
                            }}
                        >
                            Add a profile picture to personalize your account.
                        </Typography>
                    )}
                </Box>
                <Typography variant="h4" textAlign="center" gutterBottom>
                    {profileData.username}&apos;s Profile
                </Typography>

                {isEditing ? (
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={2}>
                            <Grid item xs={12}>
                                <TextField fullWidth label="Username" name="username" value={formData.username} onChange={handleChange} variant="outlined" />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField fullWidth label="First Name" name="firstname" value={formData.firstname} onChange={handleChange} variant="outlined" />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField fullWidth label="Last Name" name="lastname" value={formData.lastname} onChange={handleChange} variant="outlined" />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    label="Avatar URL"
                                    name="avatar"
                                    value={formData.avatar}
                                    onChange={handleChange}
                                    variant="outlined"
                                    placeholder="Enter a valid image URL"
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Button type="submit" variant="contained" color="primary" fullWidth>
                                    Save Changes
                                </Button>
                            </Grid>
                            <Grid item xs={12}>
                                <Button onClick={() => setIsEditing(false)} variant="outlined" color="secondary" fullWidth>
                                    Cancel
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                ) : (
                    <>
                        <Typography variant="body1">First Name: {profileData.firstname}</Typography>
                        <Typography variant="body1">Last Name: {profileData.lastname}</Typography>
                        <Typography variant="body1">Email: {profileData.email}</Typography>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mt: 3,
                            }}
                        >
                            <Button onClick={() => setIsEditing(true)} variant="contained" color="primary">
                                Edit Profile
                            </Button>
                            <Button onClick={logout} variant="outlined" color="error">
                                Logout
                            </Button>
                        </Box>
                    </>
                )}
            </CardContent>
        </Card>
    )
}

export default Profile
