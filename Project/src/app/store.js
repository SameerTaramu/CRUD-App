import { configureStore } from "@reduxjs/toolkit";
import recordsReducer from './slice'

export const store = configureStore({
    reducer: {
        records : recordsReducer,
    }
})