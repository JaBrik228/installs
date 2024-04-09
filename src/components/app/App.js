import Menu from "../menu/Menu";

import {
    HashRouter as Router,
    Route,
    Routes,
    Navigate,
} from "react-router-dom";

import HomePage from "../pages/homePage/HomePage";
import PrivateRoute from "../privateRoute/PrivateRoute";
import AuthPage from "../pages/authPage/AuthPage";
import RegisterPage from "../pages/registerPage/RegisterPage";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setIsAuth } from "../../redux/slices/authSlice";
import { checkSession } from "../../utils/checkSession";
import OrderPage from "../pages/orderPage/OrderPage";
import LoadingSpinner from "../loadingSpinner/LoadingSpinner";

const App = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(setIsAuth(checkSession()));
    }, []);

    const { isLoading } = useSelector((state) => state.loading);

    return (
        <Router>
            <Menu />
            {isLoading ? <LoadingSpinner /> : null}
            <Routes>
                <Route path="/login" element={<AuthPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route path="/" element={<PrivateRoute />}>
                    <Route path="/" element={<Navigate to="/home" />} />
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/buy" element={<OrderPage />} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;
