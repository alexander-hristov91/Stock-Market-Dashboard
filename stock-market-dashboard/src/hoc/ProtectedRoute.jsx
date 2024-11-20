import React, { useContext } from "react";
import { AppContext } from "../state/app.context";


const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AppContext);

  if (!user) {
    return (
      <div>
        <h2>You must be logged in to view this page.</h2>
        <p>Please <a href="/login">log in</a> to continue.</p>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
