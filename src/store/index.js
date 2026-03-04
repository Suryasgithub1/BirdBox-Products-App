import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import sendItemsReducer from './sendItemsSlice';

export const store = configureStore({
    reducer: {
        products: productsReducer,
        sendItems: sendItemsReducer,
    },
});
