import LightModeIcon from "@mui/icons-material/LightMode"
import NightsStayIcon from "@mui/icons-material/NightsStay"
import { AppBar, IconButton, useColorScheme } from "@mui/material"
import { useCallback, useContext } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { logoutUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"

// Finding icons: https://mui.com/material-ui/material-icons/
const Header = () => {
    const { user, userData, setAppState } = useContext(AppContext)
    const { mode, setMode } = useColorScheme()
    const navigate = useNavigate()

    const logout = async () => {
        await logoutUser()
        setAppState({ user: null, userData: null })
        navigate("/login")
    }

    const changeThemeHandler = useCallback(() => {
        setMode(mode === "light" ? "dark" : "light")
    }, [setMode, mode])

    return (
        <AppBar
            position="sticky"
            sx={{
                display: "flex",
                flexDirection: "row",
                width: "100vw",
                maxWidth: "100vw",
                minWidth: "100vw",
            }}
        >
            <h1>Stock Market Dashboard</h1>
            <nav>
                <NavLink to="/home">Home</NavLink>
                <br />
                {user && (
                    <>
                        <NavLink to="/favorites">Favorites</NavLink>
                        <br />
                        <NavLink to="/profile">Profile</NavLink> {/* Add Profile button */}
                    </>
                )}
                <br />
                {!user && <NavLink to="/login">Login</NavLink>}
                <br />
                {!user && <NavLink to="/register">Register</NavLink>}
                <br />
                {user && <button onClick={logout}>LogOut</button>}
                <IconButton sx={{ border: "1px solid white", borderRadius: "5px" }} onClick={changeThemeHandler}>
                    {mode === "light" ? <NightsStayIcon htmlColor="white" /> : <LightModeIcon htmlColor="white" />}
                </IconButton>
            </nav>
            {userData && <p>Welcome, {userData.handle}</p>} {/* Display username */}
        </AppBar>
    )
}

export default Header
