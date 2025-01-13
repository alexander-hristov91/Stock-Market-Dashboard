import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Favorites from "../components/Favorites/Favorites"
import Wallet from "../components/Wallet/Wallet"
import BuySellProcess from "../views/BuySellProcess/BuySellProcess"
import Container from "../views/Container/Container"
import Home from "../views/Home/Home"
import Login from "../views/Login/Login"
import Profile from "../views/Profile/Profile"
import Register from "../views/Register/Register"
import SymbolDetails from "../views/SymbolDetails/SymbolDetails"
import NotFound from "./NotFound"
import ProtectedRoute from "./ProtectedRoute"

const Routes = () => {
    const router = createBrowserRouter(
        [
            {
                path: "/",
                element: <Container />,
                errorElement: <div>Oops! There was an error.</div>,
                children: [
                    {
                        index: true,
                        element: (
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "login",
                        element: <Login />,
                    },
                    {
                        path: "register",
                        element: <Register />,
                    },
                    {
                        path: "home",
                        element: (
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "logo",
                        element: (
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "symbolDetails/:symbol",
                        element: (
                            <ProtectedRoute>
                                <SymbolDetails />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "favorites",
                        element: (
                            <ProtectedRoute>
                                <Favorites />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "wallet",
                        element: (
                            <ProtectedRoute>
                                <Wallet />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "buySellProcess/:symbol/:buySell",
                        element: (
                            <ProtectedRoute>
                                <BuySellProcess />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "profile",
                        element: (
                            <ProtectedRoute>
                                <Profile />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "*",
                        element: <NotFound />,
                    },
                ],
            },
        ],
        {
            // To remove the warning messages in the console
            future: {
                v7_relativeSplatPath: true, // Enables relative paths in nested routes
                v7_fetcherPersist: true, // Retains fetcher state during navigation
                v7_normalizeFormMethod: true, // Normalizes form methods (e.g., POST or GET)
                v7_partialHydration: true, // Supports partial hydration for server-side rendering
                v7_skipActionErrorRevalidation: true, // Prevents revalidation when action errors occur
            },
        },
    )

    return (
        <RouterProvider
            future={{
                v7_startTransition: true,
            }}
            router={router}
        />
    )
}

export default Routes
