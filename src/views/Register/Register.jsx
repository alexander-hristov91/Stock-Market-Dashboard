import { useContext, useState } from "react"
import { registerUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"
import { useNavigate } from "react-router-dom"
import { createUserProfile } from "../../services/users.service.js"

export default function Register() {
    const [user, setUser] = useState({
        username: "",
        firstname: "",
        lastname: "",
        email: "",
        password: "",
    })

    const updateUser = (prop) => (e) => {
        setUser({
            ...user,
            [prop]: e.target.value,
        })
    }

    const { setAppState } = useContext(AppContext)
    const navigate = useNavigate()

    const register = async () => {
        if (!user.email || !user.password) {
            return alert("No credentials provided!")
        }

        try {
            // You can check if username exists in the database here if needed
            const credential = await registerUser(user.email, user.password)

            // Create user profile in the database after registration
            await createUserProfile(user.username, user.firstname, user.lastname, credential.user.uid, user.email)

            setAppState({ user: credential.user, userData: null })
            navigate("/") // Redirect to home or wherever you want
        } catch (error) {
            alert(error.message)
        }
    }

    return (
        <>
            <h1>Register</h1>
            <label htmlFor="username">Username:</label>
            <input value={user.username} onChange={updateUser("username")} type="text" name="username" id="username" />
            <br />
            <br />

            <label htmlFor="firstname">First Name:</label>
            <input value={user.firstname} onChange={updateUser("firstname")} type="text" name="firstname" id="firstname" />
            <br />
            <br />

            <label htmlFor="lastname">Last Name:</label>
            <input value={user.lastname} onChange={updateUser("lastname")} type="text" name="lastname" id="lastname" />
            <br />
            <br />

            <label htmlFor="email">Email:</label>
            <input value={user.email} onChange={updateUser("email")} type="email" name="email" id="email" />
            <br />
            <br />

            <label htmlFor="password">Password:</label>
            <input value={user.password} onChange={updateUser("password")} type="password" name="password" id="password" />
            <br />
            <br />
            <button onClick={register}>Register</button>
        </>
    )
}
