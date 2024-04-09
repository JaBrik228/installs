export const checkSession = () => {
    const isAuth = localStorage.getItem("isAuth");
    return isAuth === "true" ? true : false;
};
