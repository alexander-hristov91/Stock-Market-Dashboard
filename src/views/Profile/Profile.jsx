import React, { useContext, useEffect, useState } from "react"
import { AppContext } from "../../state/app.context"
import { getUserData, updateUserData } from "../../services/users.service"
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
                const data = await getUserData(user.uid)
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
            })) // Update the AppContext with the updated avatar
            setIsEditing(false) // Exit edit mode
        } catch (error) {
            console.error("Error updating profile:", error)
        }
    }

    if (!profileData) {
        return <div>Loading...</div>
    }

    return (
        <div>
            <h1>{profileData.username}&apos;s Profile</h1>
            {/* {user && <button onClick={logout}>LogOut</button>} */}
            <img src={profileData.avatar || "https://via.placeholder.com/150"} alt="Avatar" style={{ width: "150px", height: "150px", borderRadius: "50%" }} />
            {isEditing ? (
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Username:</label>
                        <input type="text" name="username" value={formData.username} onChange={handleChange} />
                    </div>
                    <div>
                        <label>First Name:</label>
                        <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Last Name:</label>
                        <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} />
                    </div>
                    <div>
                        <label>Avatar URL:</label>
                        <input type="text" name="avatar" value={formData.avatar} onChange={handleChange} />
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
