import { configureStore } from "@reduxjs/toolkit";

import {
    auth,
    setIsAuth,
    news,
    user,
    mobileMenu,
    loading,
    promotions,
} from "../slices";

const store = configureStore({
    reducer: { auth, news, user, mobileMenu, loading, promotions },
    devTools: true,
});

export default store;
