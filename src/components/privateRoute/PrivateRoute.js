import { useSelector } from "react-redux";
import { Navigate, Outlet, Route } from "react-router";

import LoadingSpinner from "../loadingSpinner/LoadingSpinner";

const PrivateRoute = () => {
    const { status, isAuth } = useSelector((state) => state.auth);

    if (isAuth && status === "idle") {
        return (
            <>
                <Outlet />
            </>
        );
    }

    if (status !== "loading" && !isAuth) {
        return (
            <>
                <Navigate to="/login" />
            </>
        );
    }

    return <LoadingSpinner />;
};

export default PrivateRoute;
