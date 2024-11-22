import { useEffect, useState } from "react"
import "./App.css"
import Chart from "./components/Chart/Chart"
import Header from "./components/Header/Header"
import Login from "./views/Login/Login"
import Register from "./views/Register/Register"
import NotFound from "./views/NotFound/NotFound"
import { useAuthState } from "react-firebase-hooks/auth"
import { getUserData } from "./services/users.service"
import { auth } from "./config/firebase-config"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AppContext } from "./state/app.context"
import Home from "./views/Home/Home"
import ProtectedRoute from "./hoc/ProtectedRoute"
import MyStocks from "./components/MyStocks/MyStocks"
import { Provider } from "react-redux"
import { store } from "./app/store"
import Counter from "./components/counter/Counter"
import Quotes from "./components/quotes/Quotes"

function App() {
    const [appState, setAppState] = useState({
        user: null,
        userData: null,
    })

    const [user, loading, error] = useAuthState(auth)

    const test = (paramTest1, paramTest2, paramTest3, paramTest4, paramTest5, paramTest6, paramTest7, paramTest8, paramTest9, paramTest10, paramTest11, paramTest12) => {}

    if (appState.user !== user) {
        setAppState({ ...appState, user })
    }

    useEffect(() => {
        if (!user) return

        getUserData(appState.user.uid).then((data) => {
            const userData = data[Object.keys(data)[0]]
            setAppState({ ...appState, userData })
        })
    }, [user])

    return (
        <BrowserRouter>
            <AppContext.Provider value={{ ...appState, setAppState }}>
                <Provider store={store}>
                    <div className="app-container">
                        <Header />
                        <Routes>
                            <Route
                                path="/"
                                element={
                                    <ProtectedRoute>
                                        <Home />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/counter"
                                element={
                                    <ProtectedRoute>
                                        <Counter />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/quotes"
                                element={
                                    <ProtectedRoute>
                                        <Quotes />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/mystocks"
                                element={
                                    <ProtectedRoute>
                                        <MyStocks />
                                    </ProtectedRoute>
                                }
                            />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                        <footer>&copy;2024</footer>
                    </div>
                </Provider>
            </AppContext.Provider>
        </BrowserRouter>
    )
}

export default App
