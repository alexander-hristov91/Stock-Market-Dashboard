import { createBrowserRouter, RouterProvider } from "react-router-dom"

import MyStocks from "./components/MyStocks/MyStocks"
import ProtectedRoute from "./hoc/ProtectedRoute"
import Container from "./views/Container/Container"
import Home from "./views/Home/Home"
import Login from "./views/Login/Login"
import Register from "./views/Register/Register"

import NotFound from "./views/NotFound/NotFound"

const Routes = () => {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Container />,
            errorElement: <div>Oops! There was an error.</div>,
            children: [
                {
                    index: true,
                    element: <Login />,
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
                    path: "mystocks",
                    element: (
                        <ProtectedRoute>
                            <MyStocks />
                        </ProtectedRoute>
                    ),
                },
                {
                    path: "*",
                    element: <NotFound />,
                },
            ],
        },
    ])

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
