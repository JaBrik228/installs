import { configureStore } from "@reduxjs/toolkit";

import { auth, setIsAuth, news, user, mobileMenu, loading } from "../slices";

import { setupAxiosInterceptors } from "../../configs/api.config";

const store = configureStore({
    reducer: { auth, news, user, mobileMenu, loading },
    devTools: true,
});

setupAxiosInterceptors(store, setIsAuth);

export default store;
