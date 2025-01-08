import { CssBaseline } from "@mui/material"
import { ThemeProvider } from "@mui/material/styles"
import { LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { useEffect, useState } from "react"
import { useAuthState } from "react-firebase-hooks/auth"
import { Provider } from "react-redux"
import "./App.css"
import { store } from "./app/store"
import { auth } from "./config/firebase-config"
import Routes from "./Routes/Routes"
import { getUserDataForProfile } from "./services/users.service"
import { AppContext } from "./state/app.context"
import theme from "./theme"

function App() {
    const [appState, setAppState] = useState({
        user: null,
        userData: null,
    })

    const [user, loading, error] = useAuthState(auth)

    if (appState.user !== user) {
        setAppState({ ...appState, user })
    }

    useEffect(() => {
        if (!user) return

        // Added to prevent infinite rerender
        if (!appState.user) return
        if (!appState.user.uid) return
        if (appState.user === user) return

        getUserDataForProfile(appState.user.uid).then((data) => {
            const userData = data[Object.keys(data)[0]]
            setAppState({ ...appState, userData })
        })
    }, [user, appState])

    return (
        <AppContext.Provider value={{ ...appState, setAppState }}>
            <Provider store={store}>
                <ThemeProvider theme={theme}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <CssBaseline />
                        <Routes />
                    </LocalizationProvider>
                </ThemeProvider>
            </Provider>
        </AppContext.Provider>
    )
}

export default App
