import {configureStore} from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice.ts"
import statsReducer from "../features/stats/statsSlice.ts"

const store = configureStore({
    reducer: {
        user:userReducer,
        stats: statsReducer
    },
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export default store;