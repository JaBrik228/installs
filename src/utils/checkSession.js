const checkSession = () => {
    const isAuth = localStorage.getItem('isAuth');

    if (isAuth) {
        return true;
    }
    
    return false;
}

export default checkSession;