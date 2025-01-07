import LightModeIcon from "@mui/icons-material/LightMode"
import NightsStayIcon from "@mui/icons-material/NightsStay"
import { AppBar, IconButton, useColorScheme } from "@mui/material"
import { useCallback, useContext } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { logoutUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"
import Avatar from "@mui/material/Avatar"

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
            <NavLink
                to="/home"
                end
                style={({ isActive }) => ({
                    color: isActive ? "#ffffff" : "#cccccc",
                    fontWeight: isActive ? "bold" : "normal",
                    padding: "0.5rem",
                })}
            >
                <h4>Stock Market Dashboard</h4>
                <h6>Where stocks meet interactivity.</h6>
            </NavLink>
            <nav>
                <NavLink
                    to="/home"
                    end
                    style={({ isActive }) => ({
                        color: isActive ? "#ffffff" : "#cccccc",
                        fontWeight: isActive ? "bold" : "normal",
                        textDecoration: isActive ? "underline" : "none",
                        padding: "0.5rem",
                    })}
                >
                    Home
                </NavLink>
                <br />
                {user && (
                    <>
                        <NavLink
                            to="/favorites"
                            style={({ isActive }) => ({
                                color: isActive ? "#ffffff" : "#cccccc",
                                fontWeight: isActive ? "bold" : "normal",
                                textDecoration: isActive ? "underline" : "none",
                                padding: "0.5rem",
                            })}
                        >
                            Favorites
                        </NavLink>
                        <br />
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <NavLink
                                to="/profile"
                                style={({ isActive }) => ({
                                    color: isActive ? "#ffffff" : "#cccccc",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: isActive ? "underline" : "none",
                                    padding: "0.5rem",
                                })}
                            >
                                Profile
                            </NavLink>
                            <Avatar src={userData?.avatar || "https://via.placeholder.com/40"} alt="User Avatar" sx={{ width: 40, height: 40 }} />
                        </div>
                    </>
                )}
                <br />
                {!user && (
                    <NavLink
                        to="/login"
                        style={({ isActive }) => ({
                            color: isActive ? "#ffffff" : "#cccccc",
                            fontWeight: isActive ? "bold" : "normal",
                            textDecoration: isActive ? "underline" : "none",
                            padding: "0.5rem",
                        })}
                    >
                        Login
                    </NavLink>
                )}
                <br />
                {!user && (
                    <NavLink
                        to="/register"
                        style={({ isActive }) => ({
                            color: isActive ? "#ffffff" : "#cccccc",
                            fontWeight: isActive ? "bold" : "normal",
                            textDecoration: isActive ? "underline" : "none",
                            padding: "0.5rem",
                        })}
                    >
                        Register
                    </NavLink>
                )}
                <br />
                {user && <button onClick={logout}>LogOut</button>}
                <IconButton sx={{ border: "1px solid white", borderRadius: "5px" }} onClick={changeThemeHandler}>
                    {mode === "light" ? <NightsStayIcon htmlColor="white" /> : <LightModeIcon htmlColor="white" />}
                </IconButton>
            </nav>
        </AppBar>
    )
}

export default Header
