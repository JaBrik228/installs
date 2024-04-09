import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoading: false,
};

const loadingSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
    },
});

const { reducer, actions } = loadingSlice;
export const { setLoading } = actions;
export default reducer;
