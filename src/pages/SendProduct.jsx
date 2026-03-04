import React, { useState } from 'react';
import { Button, Checkbox, Row, Col, Typography, Input, Slider, Spin } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { fetchItems, selectFilteredCatalog, setSearchQuery, toggleCategoryFilter, toggleVendorFilter, setPriceRange, clearAllFilters } from '../store/sendItemsSlice';
import { SearchOutlined, UpOutlined, DownOutlined, SwapOutlined, GlobalOutlined, FilterOutlined } from '@ant-design/icons';
import { Drawer as AntDrawer } from 'antd';
import ItemDetailsModal from '../components/ItemDetailsModal';
import RecipientFormModal from '../components/RecipientFormModal';
import SuccessModal from '../components/SuccessModal';

const { Text, Link } = Typography;

const SendProduct = () => {
    const dispatch = useDispatch();
    const { catalog, status, searchQuery, categoryFilters, vendorFilters, priceRange } = useSelector((state) => state.sendItems);
    const filteredCatalog = useSelector(selectFilteredCatalog);

    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedOptions, setSelectedOptions] = useState({ size: null, color: null });
    const [isItemDetailsModalVisible, setItemDetailsModalVisible] = useState(false);
    const [isRecipientFormVisible, setRecipientFormVisible] = useState(false);
    const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
    const [isFilterDrawerVisible, setIsFilterDrawerVisible] = useState(false);

    const [collapsed, setCollapsed] = useState({ categories: false, price: false, vendors: false });

    React.useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchItems());
        }
    }, [dispatch, status]);

    const handleSendItem = (item) => {
        setSelectedItem(item);
        setSelectedOptions({ size: null, color: null });
        setItemDetailsModalVisible(true);
    };

    const proceedToSend = (options) => {
        setSelectedOptions(options);
        setItemDetailsModalVisible(false);
        setRecipientFormVisible(true);
    };

    const handleOrderSuccess = () => {
        setRecipientFormVisible(false);
        setIsSuccessModalVisible(true);
    };

    const toggleCollapse = (key) => {
        setCollapsed(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const allCategories = Array.from(new Set(catalog.map(item => item.category)));
    const allVendors = Array.from(new Set(catalog.map(item => item.vendor)));

    const displayCategories = allCategories.slice(0, 8);
    const hasMoreCategories = allCategories.length > 8;

    const displayVendors = allVendors.slice(0, 8);
    const hasMoreVendors = allVendors.length > 8;

    return (
        <div className="flex flex-col h-screen bg-bg-main overflow-hidden">
            <div className="px-4 sm:px-8 py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
                <h1 className="text-xl font-semibold text-zinc-900 m-0 leading-none">Send Item</h1>
                <div className="flex gap-2 sm:gap-3 items-center w-full sm:w-auto">
                    <Input
                        prefix={<SearchOutlined className="text-zinc-300" />}
                        placeholder="Search Items..."
                        className="flex-1 sm:w-80 rounded-lg border-zinc-200 h-10"
                        value={searchQuery}
                        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                    />
                    <Button
                        icon={<FilterOutlined />}
                        onClick={() => setIsFilterDrawerVisible(true)}
                        className="lg:hidden h-10 rounded-lg border-zinc-200 font-medium flex items-center gap-2"
                    >
                        Filters
                    </Button>
                    <Button
                        icon={<SwapOutlined rotate={90} />}
                        className="h-10 rounded-lg border-zinc-200 font-medium flex items-center gap-2"
                    >
                        Sort <span className="hidden sm:inline"><DownOutlined className="text-[10px]" /></span>
                    </Button>
                </div>
            </div>

            <div className="flex flex-1 px-4 sm:px-8 pb-4 sm:pb-8 gap-8 overflow-hidden">
                {/* Desktop Filters */}
                <div className="hidden lg:flex no-scrollbar w-60 shrink-0 bg-white rounded-xl border border-zinc-100 p-6 flex-col gap-6 overflow-y-auto min-h-0">
                    <FiltersContent
                        toggleCollapse={toggleCollapse}
                        collapsed={collapsed}
                        displayCategories={displayCategories}
                        displayVendors={displayVendors}
                        categoryFilters={categoryFilters}
                        vendorFilters={vendorFilters}
                        priceRange={priceRange}
                        hasMoreCategories={hasMoreCategories}
                        hasMoreVendors={hasMoreVendors}
                        allCategories={allCategories}
                        allVendors={allVendors}
                        dispatch={dispatch}
                    />
                </div>

                {/* Mobile Filter Drawer */}
                <AntDrawer
                    title="Filters"
                    placement="right"
                    onClose={() => setIsFilterDrawerVisible(false)}
                    visible={isFilterDrawerVisible}
                    width={280}
                    styles={{ body: { padding: '24px' } }}
                >
                    <div className="flex flex-col gap-6">
                        <FiltersContent
                            toggleCollapse={toggleCollapse}
                            collapsed={collapsed}
                            displayCategories={displayCategories}
                            displayVendors={displayVendors}
                            categoryFilters={categoryFilters}
                            vendorFilters={vendorFilters}
                            priceRange={priceRange}
                            hasMoreCategories={hasMoreCategories}
                            hasMoreVendors={hasMoreVendors}
                            allCategories={allCategories}
                            allVendors={allVendors}
                            dispatch={dispatch}
                        />
                    </div>
                </AntDrawer>

                <div className="no-scrollbar flex-1 overflow-y-auto min-h-0">
                    {status === 'loading' ? (
                        <div className="flex justify-center items-center h-full">
                            <Spin size="large" />
                        </div>
                    ) : (
                        <Row gutter={[16, 16]} className="sm:gutter-[24, 24]">
                            {filteredCatalog.map((item) => (
                                <Col xs={12} sm={12} md={8} lg={8} xl={6} key={item.id}>
                                    <div
                                        onClick={() => handleSendItem(item)}
                                        className="bg-white rounded-xl p-4 cursor-pointer border border-zinc-100 h-full flex flex-col group hover:shadow-md transition-shadow"
                                    >
                                        <div className="w-full aspect-square bg-[#DBEDDB] rounded-lg flex flex-col justify-center items-center relative mb-4 shrink-0 overflow-hidden">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-contain p-2"
                                            />

                                        </div>

                                        <div className="flex flex-col gap-0.5 flex-1">
                                            <Text className="text-sm font-semibold text-zinc-900 line-clamp-2">{item.name}</Text>
                                            <Text className="text-sm font-semibold text-green-500 mb-3">${Math.floor(item.price)}</Text>

                                            <div className="mt-auto">
                                                <Text className="text-[11px] text-zinc-400 font-medium block mb-0.5">Vendor</Text>
                                                <Text className="text-[13px] font-semibold text-zinc-900">{item.vendor}</Text>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    )}
                </div>
            </div>

            <div className="px-4 sm:px-8 py-4 border-t border-zinc-100 flex flex-col sm:flex-row justify-between items-center bg-bg-main shrink-0 gap-4">
                <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-zinc-500 text-[11px] sm:text-[12px] text-center sm:text-left">
                    <span>@2025 Send365. All Right Reserved</span>
                    <Link className="text-primary text-xs underline">Privacy Policy</Link>
                    <span>Version 2.8.1</span>
                </div>
                <div className="flex items-center gap-2 border border-zinc-200 px-3 py-1.5 rounded-md bg-white cursor-pointer hover:bg-zinc-50 transition-colors">
                    <GlobalOutlined className="text-[14px] text-zinc-500" />
                    <Text className="text-[12px] text-zinc-900 font-medium">English</Text>
                    <DownOutlined className="text-[10px] text-zinc-500" />
                </div>
            </div>

            <ItemDetailsModal
                visible={isItemDetailsModalVisible}
                item={selectedItem}
                onClose={() => setItemDetailsModalVisible(false)}
                onProceed={proceedToSend}
            />

            <RecipientFormModal
                visible={isRecipientFormVisible}
                item={selectedItem}
                options={selectedOptions}
                onClose={() => setRecipientFormVisible(false)}
                onSuccess={handleOrderSuccess}
            />

            <SuccessModal
                visible={isSuccessModalVisible}
                onClose={() => setIsSuccessModalVisible(false)}
                title="Order Sent Successfully!"
                message="Your Order has been successfully created."
            />
        </div>
    );
};

const FiltersContent = ({
    toggleCollapse,
    collapsed,
    displayCategories,
    displayVendors,
    categoryFilters,
    vendorFilters,
    priceRange,
    hasMoreCategories,
    hasMoreVendors,
    allCategories,
    allVendors,
    dispatch
}) => (
    <>
        <div className="flex justify-between items-center">
            <Text className="text-base font-semibold text-zinc-900">Filters</Text>
            <Button
                type="default"
                size="small"
                onClick={() => dispatch(clearAllFilters())}
                className="rounded-md text-[12px] border-zinc-200 text-zinc-700"
            >
                Clear All
            </Button>
        </div>

        <div className="border-t border-zinc-100 pt-6">
            <div className="mb-6">
                <div
                    onClick={() => toggleCollapse('categories')}
                    className={`flex justify-between items-center cursor-pointer ${collapsed.categories ? '' : 'mb-4'}`}
                >
                    <Text className="text-sm font-semibold text-zinc-900">Categories</Text>
                    {collapsed.categories ? <DownOutlined className="text-[12px] text-zinc-400" /> : <UpOutlined className="text-[12px] text-zinc-400" />}
                </div>
                {!collapsed.categories && (
                    <div className="flex flex-col gap-3">
                        {displayCategories.map(cat => (
                            <Checkbox
                                key={cat}
                                checked={categoryFilters.includes(cat)}
                                onChange={() => dispatch(toggleCategoryFilter(cat))}
                                className="text-zinc-600 text-[13px]"
                            >
                                <span className="capitalize">{cat}</span>
                            </Checkbox>
                        ))}
                        {hasMoreCategories && (
                            <Link className="text-primary text-[13px] font-medium mt-1">
                                +{allCategories.length - displayCategories.length} More
                            </Link>
                        )}
                    </div>
                )}
            </div>

            <div className="mb-6">
                <div
                    onClick={() => toggleCollapse('price')}
                    className={`flex justify-between items-center cursor-pointer ${collapsed.price ? '' : 'mb-4'}`}
                >
                    <Text className="text-sm font-semibold text-zinc-900">Price Range</Text>
                    {collapsed.price ? <DownOutlined className="text-[12px] text-zinc-400" /> : <UpOutlined className="text-[12px] text-zinc-400" />}
                </div>
                {!collapsed.price && (
                    <div className="px-2">
                        <Slider
                            range
                            min={0}
                            max={8000}
                            sx={{ color: '#A855F7' }}
                            value={priceRange}
                            onChange={(val) => dispatch(setPriceRange(val))}
                            trackStyle={[{ backgroundColor: '#A855F7' }]}
                            handleStyle={[
                                { borderColor: '#A855F7', backgroundColor: '#FFFFFF', borderWidth: '2px' },
                                { borderColor: '#A855F7', backgroundColor: '#FFFFFF', borderWidth: '2px' }
                            ]}
                        />
                        <div className="flex justify-between mt-2">
                            <Text className="text-[13px] font-semibold text-zinc-900">$0</Text>
                            <Text className="text-[13px] font-semibold text-zinc-900">$8,000</Text>
                        </div>
                    </div>
                )}
            </div>

            <div>
                <div
                    onClick={() => toggleCollapse('vendors')}
                    className={`flex justify-between items-center cursor-pointer ${collapsed.vendors ? '' : 'mb-4'}`}
                >
                    <Text className="text-sm font-semibold text-zinc-900">Vendors</Text>
                    {collapsed.vendors ? <DownOutlined className="text-[12px] text-zinc-400" /> : <UpOutlined className="text-[12px] text-zinc-400" />}
                </div>
                {!collapsed.vendors && (
                    <div className="flex flex-col gap-3">
                        {displayVendors.map(vendor => (
                            <Checkbox
                                key={vendor}
                                checked={vendorFilters.includes(vendor)}
                                onChange={() => dispatch(toggleVendorFilter(vendor))}
                                className="text-zinc-600 text-[13px]"
                            >
                                {vendor}
                            </Checkbox>
                        ))}
                        {hasMoreVendors && (
                            <Link className="text-primary text-[13px] font-medium mt-1">
                                +{allVendors.length - displayVendors.length} More
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </div>
    </>
);

export default SendProduct;
