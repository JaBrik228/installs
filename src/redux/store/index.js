import { configureStore } from "@reduxjs/toolkit";

import {
    auth,
    news,
    user,
    mobileMenu,
    loading,
    promotions,
    modals,
    deposit,
} from "../slices";

const store = configureStore({
    reducer: {
        auth,
        news,
        user,
        mobileMenu,
        loading,
        promotions,
        modals,
        deposit,
    },
    devTools: true,
});

export default store;
