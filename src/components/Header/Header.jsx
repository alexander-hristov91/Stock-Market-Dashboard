import { AppBar } from "@mui/material"
import { useContext } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { logoutUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"

export default function Header() {
    const { user, userData, setAppState } = useContext(AppContext)
    const navigate = useNavigate()

    const logout = async () => {
        await logoutUser()
        setAppState({ user: null, userData: null })
        navigate("/login")
    }

    return (
        <AppBar position="sticky">
            <h1>Stock Market Dashboard</h1>
            <nav>
                <NavLink to="/home">Home</NavLink>
                <br />
                {user && (
                    <>
                        <NavLink to="/mystocks">MyStocks</NavLink>
                    </>
                )}
                {<NavLink to="/counter">Counter</NavLink>}
                <br />
                {<NavLink to="/quotes">Quotes</NavLink>}
                <br />
                {!user && <NavLink to="/login">Login</NavLink>}
                <br />
                {!user && <NavLink to="/register">Register</NavLink>}
                <br />
                {user && <button onClick={logout}>LogOut</button>}
            </nav>
            {userData && <p>Welcome, {userData.handle}</p>}
        </AppBar>
    )
}
