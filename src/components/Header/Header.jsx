import React, { useState, useCallback, useContext } from "react"
import LightModeIcon from "@mui/icons-material/LightMode"
import NightsStayIcon from "@mui/icons-material/NightsStay"
import { AppBar, IconButton, useColorScheme, Menu, MenuItem, Button } from "@mui/material"
import { NavLink, useNavigate } from "react-router-dom"
import { logoutUser } from "../../services/auth.service"
import { AppContext } from "../../state/app.context"
import Avatar from "@mui/material/Avatar"

const Header = () => {
    const { user, userData, setAppState } = useContext(AppContext)
    const { mode, setMode } = useColorScheme()
    const navigate = useNavigate()

    const [anchorEl, setAnchorEl] = useState(null) // State for the dropdown menu

    const logout = async () => {
        await logoutUser()
        setAppState({ user: null, userData: null })
        navigate("/login")
    }

    const changeThemeHandler = useCallback(() => {
        setMode(mode === "light" ? "dark" : "light")
    }, [setMode, mode])

    const handleMenuClick = (event) => {
        setAnchorEl(event.currentTarget)
    }

    const handleMenuClose = () => {
        setAnchorEl(null)
    }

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
                            {/* Profile Button with Dropdown */}
                            <Button onClick={handleMenuClick} variant="text" color="inherit" sx={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                {/* <Avatar
                                    src={userData?.avatar || "https://via.placeholder.com/40"}
                                    alt="User Avatar"
                                    sx={{ width: 40, height: 40 }}
                                /> */}
                                <span>Profile</span>
                            </Button>
                            {/* Dropdown Menu */}
                            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                                <MenuItem onClick={() => navigate("/profile")}>Edit Profile</MenuItem>
                                <MenuItem onClick={logout}>LogOut</MenuItem>
                            </Menu>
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
                {/* {user && <button onClick={logout}>LogOut</button>} */}
                <IconButton sx={{ border: "1px solid white", borderRadius: "5px" }} onClick={changeThemeHandler}>
                    {mode === "light" ? <NightsStayIcon htmlColor="white" /> : <LightModeIcon htmlColor="white" />}
                </IconButton>
            </nav>
        </AppBar>
    )
}

export default Header
