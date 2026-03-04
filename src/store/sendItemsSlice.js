import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';

const initialState = {
    catalog: [],
    orders: [],
    status: 'idle',
    error: null,
    searchQuery: '',
    sortBy: '',
    categoryFilters: [],
    vendorFilters: [],
    priceRange: [0, 1000]
};

export const fetchItems = createAsyncThunk('sendItems/fetchItems', async () => {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    return data.products.map((p) => ({
        id: p.id.toString(),
        name: p.title,
        vendor: p.brand || p.category,
        price: p.price,
        image: p.thumbnail,
        category: p.category
    }));
});

const sendItemsSlice = createSlice({
    name: 'sendItems',
    initialState,
    reducers: {
        placeOrder: (state, action) => {
            state.orders.push(action.payload);
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        },
        toggleCategoryFilter: (state, action) => {
            const index = state.categoryFilters.indexOf(action.payload);
            if (index >= 0) {
                state.categoryFilters.splice(index, 1);
            } else {
                state.categoryFilters.push(action.payload);
            }
        },
        toggleVendorFilter: (state, action) => {
            const index = state.vendorFilters.indexOf(action.payload);
            if (index >= 0) {
                state.vendorFilters.splice(index, 1);
            } else {
                state.vendorFilters.push(action.payload);
            }
        },
        setPriceRange: (state, action) => {
            state.priceRange = action.payload;
        },
        clearAllFilters: (state) => {
            state.searchQuery = '';
            state.sortBy = '';
            state.categoryFilters = [];
            state.vendorFilters = [];
            state.priceRange = [0, 1000];
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchItems.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchItems.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.catalog = action.payload;
            })
            .addCase(fetchItems.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch products';
            });
    }
});

export const selectFilteredCatalog = createSelector(
    [
        (state) => state.sendItems.catalog,
        (state) => state.sendItems.searchQuery,
        (state) => state.sendItems.sortBy,
        (state) => state.sendItems.categoryFilters,
        (state) => state.sendItems.vendorFilters,
        (state) => state.sendItems.priceRange,
    ],
    (catalog, searchQuery, sortBy, categoryFilters, vendorFilters, priceRange) => {
        let result = [...catalog];

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(item => item.name.toLowerCase().includes(query));
        }

        if (categoryFilters.length > 0) {
            result = result.filter(item => categoryFilters.includes(item.category));
        }

        if (vendorFilters.length > 0) {
            result = result.filter(item => vendorFilters.includes(item.vendor));
        }

        result = result.filter(item => item.price >= priceRange[0] && item.price <= priceRange[1]);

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

export const {
    placeOrder,
    setSearchQuery,
    setSortBy,
    toggleCategoryFilter,
    toggleVendorFilter,
    setPriceRange,
    clearAllFilters
} = sendItemsSlice.actions;

export default sendItemsSlice.reducer;
