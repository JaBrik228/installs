import { configureStore } from "@reduxjs/toolkit";

import {
    auth,
    setIsAuth,
    news,
    user,
    mobileMenu,
    loading,
    promotions,
    modals,
} from "../slices";

const store = configureStore({
    reducer: { auth, news, user, mobileMenu, loading, promotions, modals },
    devTools: true,
});

export default store;
