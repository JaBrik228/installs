import { configureStore } from "@reduxjs/toolkit";

import auth, { setIsAuth } from "../slices/authSlice";
import news from "../slices/newsSlice";
import user from "../slices/userSlice";

import { setupAxiosInterceptors } from "../../configs/api.config";

const store = configureStore({
    reducer: {auth, news, user},
    devTools: true
});

setupAxiosInterceptors(store, setIsAuth);

export default store;