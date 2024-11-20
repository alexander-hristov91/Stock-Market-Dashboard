import { useEffect, useState } from "react";
import "./App.css";
import Chart from "./components/Chart/Chart";
import Header from "./components/Header/Header";
import Login from "./views/Login/Login";
import Register from "./views/Register/Register";
import NotFound from "./views/NotFound/NotFound";
import { useAuthState } from "react-firebase-hooks/auth";
import { getUserData } from "./services/users.service";
import { auth } from "./config/firebase-config";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppContext } from "./state/app.context";
import Home from "./views/Home/Home";
import ProtectedRoute from "./hoc/ProtectedRoute";
import MyStocks from "./components/MyStocks/MyStocks";

function App() {
  const [appState, setAppState] = useState({
    user: null,
    userData: null,
  });

  const [user, loading, error] = useAuthState(auth);

  if (appState.user !== user) {
    setAppState({ ...appState, user });
  }

  useEffect(() => {
    if (!user) return;

    getUserData(appState.user.uid).then((data) => {
      const userData = data[Object.keys(data)[0]];
      setAppState({ ...appState, userData });
    });
  }, [user]);

  return (
    <BrowserRouter>
      <AppContext.Provider value={{ ...appState, setAppState }}>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>}/>
          <Route path="/mystocks" element={<ProtectedRoute><MyStocks /></ProtectedRoute>}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer>&copy;2024</footer>
        </div>
      </AppContext.Provider>
    </BrowserRouter>
  );
}

export default App;
