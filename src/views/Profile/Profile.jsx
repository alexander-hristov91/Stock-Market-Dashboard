import React, { useContext, useEffect, useState } from "react"
import { AppContext } from "../../state/app.context"
import { getUserData, updateUserData } from "../../services/users.service" // Add the update function

const Profile = () => {
    const { user, userData } = useContext(AppContext)
    const [profileData, setProfileData] = useState(null)
    const [isEditing, setIsEditing] = useState(false) // State to toggle edit mode
    const [formData, setFormData] = useState({
        username: "",
        firstname: "",
        lastname: "",
    })

    useEffect(() => {
        if (user) {
            // Fetch user data from Firebase when the component mounts
            const fetchData = async () => {
                const data = await getUserData(user.uid)
                const userData = data ? data[user.uid] : null
                setProfileData(userData)
                setFormData({
                    username: userData?.username || "",
                    firstname: userData?.firstname || "",
                    lastname: userData?.lastname || "",
                })
            }
            fetchData()
        }
    }, [user])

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
            await updateUserData(user.uid, formData) // Use user.uid to update the correct profile
            // Update the displayed profile data immediately
            setProfileData((prevData) => ({
                ...prevData,
                ...formData,
            }))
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
