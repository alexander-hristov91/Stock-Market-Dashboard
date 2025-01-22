import React, { useContext, useEffect, useState } from "react"
import { AppContext } from "../../state/app.context"
import { getUserDataForProfile, updateUserData } from "../../services/users.service"
import { logoutUser } from "../../services/auth.service"
import { useNavigate } from "react-router-dom"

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
                // Update AppContext with the latest user data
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
            setProfileData(updatedData) // Update displayed profile data
            setAppState((prevState) => ({
                ...prevState,
                userData: updatedData,
            }))
            setIsEditing(false) // Exit edit mode
        } catch (error) {
            console.error("Error updating profile:", error)
        }
    }

    if (!profileData) {
        return <div>Loading...</div>
    }

    console.log("AppContext userData:", userData)

    return (
        <div>
            <h1>{profileData.username}&apos;s Profile</h1>
            {/* Avatar section */}
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
                {profileData.avatar ? (
                    <img
                        src={profileData.avatar}
                        alt="Avatar"
                        style={{
                            width: "150px",
                            height: "150px",
                            borderRadius: "50%",
                            objectFit: "cover",
                            border: "2px solid #ccc",
                        }}
                    />
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <img
                            src="https://via.placeholder.com/150"
                            alt="Placeholder Avatar"
                            style={{
                                width: "150px",
                                height: "150px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                border: "2px dashed #ccc",
                            }}
                        />
                        <p style={{ color: "#888", fontStyle: "italic", marginTop: "10px" }}>You can add a profile picture through Edit Profile to personalize your account.</p>
                    </div>
                )}
            </div>

            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username">Username:</label>
                        <input id="username" type="text" name="username" value={formData.username} onChange={handleChange} />
                    </div>
                    <div>
                        <label htmlFor="firstname">First Name:</label>
                        <input id="firstname" type="text" name="firstname" value={formData.firstname} onChange={handleChange} />
                    </div>
                    <div>
                        <label htmlFor="lastname">Last Name:</label>
                        <input id="lastname" type="text" name="lastname" value={formData.lastname} onChange={handleChange} />
                    </div>
                    <div>
                        <label htmlFor="avatar">Avatar URL:</label>
                        <input id="avatar" type="text" name="avatar" value={formData.avatar} onChange={handleChange} placeholder="Enter a valid image URL" />
                    </div>
                    <button type="submit">Save</button>
                </form>
            ) : (
                <>
                    <p>First Name: {profileData.firstname}</p>
                    <p>Last Name: {profileData.lastname}</p>
                    <p>Email: {profileData.email}</p>
                    <button onClick={() => setIsEditing(true)}>Edit Profile</button>
                </>
            )}
        </div>
    )
}

export default Profile
