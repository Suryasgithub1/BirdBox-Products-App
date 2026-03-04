import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';

const initialState = {
    list: [],
    status: 'idle',
    error: null,
    statusFilter: 'all',
    searchQuery: '',
    sortBy: ''
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    return data.products.map((p) => ({
        id: p.id.toString(),
        name: p.title,
        category: p.category,
        processingTime: "1-2 days",
        price: p.price,
        image: p.thumbnail,
        status: (p.id % 4 === 0) ? 'Inactive' : 'Active'
    }));
});

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action) => {
            state.list.unshift(action.payload);
        },
        removeProduct: (state, action) => {
            state.list = state.list.filter(p => p.id !== action.payload);
        },
        setStatusFilter: (state, action) => {
            state.statusFilter = action.payload;
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.list = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch products';
            });
    }
});

export const selectFilteredProducts = createSelector(
    [
        (state) => state.products.list,
        (state) => state.products.statusFilter,
        (state) => state.products.searchQuery,
        (state) => state.products.sortBy
    ],
    (list, statusFilter, searchQuery, sortBy) => {
        let result = [...list];

        if (statusFilter !== 'all') {
            const matchStatus = statusFilter === 'active' ? 'Active' : 'Inactive';
            result = result.filter(p => p.status === matchStatus);
        }

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.id.toLowerCase().includes(query)
            );
        }

        if (sortBy) {
            result.sort((a, b) => {
                switch (sortBy) {
                    case 'name-asc':
                        return a.name.localeCompare(b.name);
                    case 'name-desc':
                        return b.name.localeCompare(a.name);
                    case 'price-asc':
                        return a.price - b.price;
                    case 'price-desc':
                        return b.price - a.price;
                    default:
                        return 0;
                }
            });
        }

        return result;
    }
);

export const selectStatusCounts = createSelector(
    [(state) => state.products.list],
    (list) => {
        return {
            all: list.length,
            active: list.filter((p) => p.status === 'Active').length,
            inactive: list.filter((p) => p.status === 'Inactive').length
        };
    }
);

export const { addProduct, removeProduct, setStatusFilter, setSearchQuery, setSortBy } = productsSlice.actions;
export default productsSlice.reducer;
