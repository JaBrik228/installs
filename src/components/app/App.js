import Menu from "../menu/Menu";

import { HashRouter as Router, Route, Routes } from "react-router-dom";

import HomePage from "../pages/homePage/HomePage";
import PrivateRoute from "../privateRoute/PrivateRoute";
import AuthPage from "../pages/authPage/AuthPage";
import RegisterPage from "../pages/registerPage/RegisterPage";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setIsAuth } from "../../redux/slices/authSlice";
import checkSession from "../../utils/checkSession";
import InstallsService from "../../services/InstallsService";

const App = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setIsAuth(checkSession()));
    }, []);

    return (
        <Router>
            <Menu />
            <Routes>
                <Route path="/login" element={<AuthPage/>} />
                <Route path="/register" element={<RegisterPage/>} />

                <Route path="/" element={<PrivateRoute/>}>
                    <Route path="/home" element={<HomePage />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;
