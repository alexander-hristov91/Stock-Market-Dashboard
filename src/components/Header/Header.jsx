import LightModeIcon from "@mui/icons-material/LightMode"
import NightsStayIcon from "@mui/icons-material/NightsStay"
import { AppBar, Avatar, IconButton, Menu, MenuItem, useColorScheme } from "@mui/material"
import React, { useCallback, useContext, useEffect, useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import { logoutUser } from "../../services/auth.service"
import { getUserDataForHeader } from "../../services/users.service"
import { AppContext } from "../../state/app.context"
// import { getUserData } from "../../services/user.service"; // Import your getUserData function

const Header = () => {
    const { user, userData, setAppState } = useContext(AppContext)
    const { mode, setMode } = useColorScheme()
    const navigate = useNavigate()
    const location = useLocation() // To check the current route

    const [anchorEl, setAnchorEl] = useState(null) // State for the dropdown menu
    const [loadingUserData, setLoadingUserData] = useState(true) // Loading state for user data

    const [localUserData, setLocalUserData] = useState(userData)

    useEffect(() => {
        setLocalUserData(userData)
    }, [userData])

    useEffect(() => {
        if (user && !userData) {
            // Fetch user data if user exists and userData is not yet loaded
            const fetchUserData = async () => {
                try {
                    const data = await getUserDataForHeader(user.uid)
                    setAppState({ user, userData: data })
                    // console.log("Fetched userData:", data)
                } catch (error) {
                    // console.error("Error fetching user data:", error)
                } finally {
                    setLoadingUserData(false) // Mark loading as complete
                }
            }

            fetchUserData()
        } else {
            setLoadingUserData(false) // No user or userData already loaded
        }
    }, [user, userData, setAppState])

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

    const isProfileActive = location.pathname === "/profile" // Check if the current route is /profile

    if (loadingUserData) {
        return <div>Loading...</div> // Add a loading state while user data is being fetched
    }
    // console.log("Header rendering - userData:", userData)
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
            <Link to="/home">
                <div
                    style={{
                        textAlign: "center",
                        margin: "0.5rem",
                        color: "#ffffff",
                        fontFamily: "'Roboto', sans-serif",
                    }}
                >
                    <h4
                        style={{
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                            letterSpacing: "2px",
                            margin: "0",
                        }}
                    >
                        Stock Market Dashboard
                    </h4>
                    <h6
                        style={{
                            fontSize: "1rem",
                            fontWeight: "lighter",
                            margin: "0",
                            color: "#cccccc",
                            letterSpacing: "1px",
                        }}
                    >
                        Where stocks meet interactivity.
                    </h6>
                </div>
            </Link>
            <nav>
                <NavLink
                    to="/home"
                    end
                    style={({ isActive }) => ({
                        color: isActive ? "#ffffff" : "#cccccc",
                        fontWeight: isActive ? "bold" : "normal",
                        textDecoration: isActive ? "underline" : "none", // underline when active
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
                                textDecoration: isActive ? "underline" : "none", // underline when active
                                padding: "0.5rem",
                            })}
                        >
                            Favorites
                        </NavLink>
                        <br />
                        <NavLink
                            to="/wallet"
                            style={({ isActive }) => ({
                                color: isActive ? "#ffffff" : "#cccccc",
                                fontWeight: isActive ? "bold" : "normal",
                                textDecoration: isActive ? "underline" : "none", // underline when active
                                padding: "0.5rem",
                            })}
                        >
                            Wallet
                        </NavLink>
                        <br />
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <div
                                style={{
                                    color: isProfileActive ? "#ffffff" : "#cccccc", // Match active state
                                    fontWeight: isProfileActive ? "bold" : "normal",
                                    textDecoration: isProfileActive ? "underline" : "none", // underline when active
                                    padding: "0.5rem",
                                    cursor: "pointer",
                                }}
                                onClick={handleMenuClick} // Open the dropdown menu
                            >
                                Profile
                            </div>
                            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                                <MenuItem
                                    onClick={() => {
                                        navigate("/profile") // Navigate to profile
                                        handleMenuClose()
                                    }}
                                >
                                    Edit Profile
                                </MenuItem>
                                <MenuItem
                                    onClick={() => {
                                        logout()
                                        handleMenuClose()
                                    }}
                                >
                                    LogOut
                                </MenuItem>
                            </Menu>
                            <Avatar src={localUserData?.avatar || ""} alt="User Avatar" sx={{ width: 40, height: 40 }} />
                        </div>
                    </>
                )}
                <IconButton sx={{ border: "1px solid white", borderRadius: "5px" }} onClick={changeThemeHandler}>
                    {mode === "light" ? <NightsStayIcon htmlColor="white" /> : <LightModeIcon htmlColor="white" />}
                </IconButton>
            </nav>
        </AppBar>
    )
}

export default Header
