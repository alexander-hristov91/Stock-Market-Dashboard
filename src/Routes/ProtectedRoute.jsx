import PropTypes from "prop-types"
import React, { useContext } from "react"
import { AppContext } from "../state/app.context"

const ProtectedRoute = ({ children }) => {
    const { user } = useContext(AppContext)

    if (!user) {
        return (
            <div>
                <h2>You must be logged in to use this app.</h2>
                <p>
                    Please <a href="/login">log in</a> to continue.
                </p>
                <p>
                    If you don&apos;t have an account, please <a href="/register">register</a> to use the app.
                </p>
            </div>
        )
    }

    return children
}

ProtectedRoute.propTypes = {
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired,
}

export default ProtectedRoute
