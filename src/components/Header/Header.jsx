import LightModeIcon from "@mui/icons-material/LightMode"
import NightsStayIcon from "@mui/icons-material/NightsStay"
import { AppBar, Avatar, IconButton, Menu, MenuItem, Drawer, List, ListItem, ListItemText, useColorScheme, useMediaQuery, useTheme } from "@mui/material"
import React, { useCallback, useContext, useEffect, useState } from "react"
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom"
import { logoutUser } from "../../services/auth.service"
import { getUserDataForHeader } from "../../services/users.service"
import { AppContext } from "../../state/app.context"

const Header = () => {
    const { user, userData, setAppState } = useContext(AppContext)
    const { mode, setMode } = useColorScheme()
    const navigate = useNavigate()
    const location = useLocation()

    const [anchorEl, setAnchorEl] = useState(null) // State for the dropdown menu
    const [loadingUserData, setLoadingUserData] = useState(true) // Loading state for user data
    const [localUserData, setLocalUserData] = useState(userData)
    const [drawerOpen, setDrawerOpen] = useState(false) // State to control the Drawer visibility

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down("sm")) // Detect mobile screens

    useEffect(() => {
        setLocalUserData(userData)
    }, [userData])

    useEffect(() => {
        if (user && !userData) {
            const fetchUserData = async () => {
                try {
                    const data = await getUserDataForHeader(user.uid)
                    setAppState({ user, userData: data })
                } catch (error) {
                    console.error("Error fetching user data:", error)
                } finally {
                    setLoadingUserData(false)
                }
            }

            fetchUserData()
        } else {
            setLoadingUserData(false)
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

    const isProfileActive = location.pathname === "/profile"

    if (loadingUserData) {
        return <div>Loading...</div>
    }

    const menuItems = [{ to: "/home", label: "Home" }]

    return (
        <AppBar position="sticky" sx={{ display: "flex", flexDirection: "row", width: "100%" }}>
            <Link to="/home">
                <div style={{ textAlign: "center", margin: "0.5rem", color: "#ffffff", fontFamily: "'Roboto', sans-serif" }}>
                    <h4 style={{ fontSize: "1.5rem", fontWeight: "bold", letterSpacing: "2px", margin: "0" }}>Stock Market Dashboard</h4>
                    <h6 style={{ fontSize: "1rem", fontWeight: "lighter", margin: "0", color: "#cccccc", letterSpacing: "1px" }}>Where stocks meet interactivity.</h6>
                </div>
            </Link>

            {/* Show Hamburger icon and Drawer on Mobile */}
            {isMobile ? (
                <>
                    <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: "white" }}>
                        ☰
                    </IconButton>

                    <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                        <List>
                            {menuItems.map((item) => (
                                <ListItem button key={item.to} onClick={() => navigate(item.to)}>
                                    <ListItemText primary={item.label} />
                                </ListItem>
                            ))}

                            {user && (
                                <>
                                    <ListItem button onClick={() => navigate("/favorites")}>
                                        <ListItemText primary="Favorites" />
                                    </ListItem>
                                    <ListItem button onClick={() => navigate("/wallet")}>
                                        <ListItemText primary="Wallet" />
                                    </ListItem>
                                    <ListItem button onClick={() => logout()}>
                                        <ListItemText primary="Log Out" />
                                    </ListItem>
                                </>
                            )}
                        </List>
                    </Drawer>
                </>
            ) : (
                // Show navigation links on larger screens
                <nav>
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end
                            style={({ isActive }) => ({
                                color: isActive ? "#ffffff" : "#cccccc",
                                fontWeight: isActive ? "bold" : "normal",
                                textDecoration: isActive ? "underline" : "none",
                                padding: "0.5rem",
                            })}
                        >
                            {item.label}
                        </NavLink>
                    ))}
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
                            <NavLink
                                to="/wallet"
                                style={({ isActive }) => ({
                                    color: isActive ? "#ffffff" : "#cccccc",
                                    fontWeight: isActive ? "bold" : "normal",
                                    textDecoration: isActive ? "underline" : "none",
                                    padding: "0.5rem",
                                })}
                            >
                                Wallet
                            </NavLink>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                {/* Only Profile dropdown inside the menu */}
                                <div
                                    style={{
                                        color: isProfileActive ? "#ffffff" : "#cccccc",
                                        fontWeight: isProfileActive ? "bold" : "normal",
                                        textDecoration: isProfileActive ? "underline" : "none",
                                        padding: "0.5rem",
                                        cursor: "pointer",
                                    }}
                                    onClick={handleMenuClick}
                                >
                                    Profile
                                </div>
                                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                                    <MenuItem onClick={() => navigate("/profile")}>Edit Profile</MenuItem>
                                    <MenuItem onClick={() => logout()}>LogOut</MenuItem>
                                </Menu>
                                <Avatar src={localUserData?.avatar || ""} alt="User Avatar" sx={{ width: 40, height: 40 }} />
                            </div>
                        </>
                    )}
                    <IconButton sx={{ border: "1px solid white", borderRadius: "5px" }} onClick={changeThemeHandler}>
                        {mode === "light" ? <NightsStayIcon htmlColor="white" /> : <LightModeIcon htmlColor="white" />}
                    </IconButton>
                    {/* {!user && (
                        <IconButton sx={{ border: "1px solid white", borderRadius: "5px" }} onClick={changeThemeHandler}>
                            {mode === "light" ? <NightsStayIcon htmlColor="white" /> : <LightModeIcon htmlColor="white" />}
                        </IconButton>
                    )} */}
                </nav>
            )}
        </AppBar>
    )
}

export default Header
