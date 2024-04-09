import "./authWrapper.scss";

import Paper from "../paper/Paper";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";
import TextTitle from "../texts/textTitle/TextTitle";

const AuthWrapper = ({ title, children }) => {
    const { isAuth } = useSelector((state) => state.auth);

    return (
        <>
            {!isAuth ? (
                <Paper className={"auth-paper"}>
                    <TextTitle className={"auth-paper-title"}>
                        {title}
                    </TextTitle>
                    {children}
                </Paper>
            ) : (
                <Navigate to="/home" />
            )}
        </>
    );
};

export default AuthWrapper;
