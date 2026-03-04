import React, { useState } from 'react';
import { Table, Tag, Button, Input, Avatar, Spin, Select, Dropdown, Typography } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, selectFilteredProducts, setStatusFilter, setSearchQuery, setSortBy, selectStatusCounts } from '../store/productsSlice';
import { MoreOutlined, PlusOutlined, SearchOutlined, DownOutlined, GlobalOutlined } from '@ant-design/icons';
import AddProductModal from '../components/AddProductModal';
import SuccessModal from '../components/SuccessModal';

const { Text, Link } = Typography;

const Inventory = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
    const dispatch = useDispatch();
    const products = useSelector(selectFilteredProducts);
    const counts = useSelector(selectStatusCounts);
    const { status, searchQuery, statusFilter, sortBy } = useSelector((state) => state.products);

    React.useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    const columns = [
        {
            title: 'Product',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <div className="flex items-center gap-3">
                    <Avatar
                        shape="square"
                        size={40}
                        src={record.image}
                        className="bg-zinc-100 rounded-md shrink-0"
                    />
                    <div className="flex flex-col justify-center">
                        <span className="font-semibold text-zinc-900 text-sm">{text}</span>
                    </div>
                </div>
            ),
        },
        {
            title: 'Category',
            dataIndex: 'category',
            key: 'category',
            render: (category) => <span className="text-zinc-500 text-sm">{category}</span>,
        },
        {
            title: 'Processing Time',
            dataIndex: 'processingTime',
            key: 'processingTime',
            render: (time) => <span className="text-zinc-500 text-sm">{time}</span>,
        },
        {
            title: 'Price',
            dataIndex: 'price',
            key: 'price',
            render: (price) => <span className="text-zinc-900 text-sm font-medium">${price.toFixed(2)}</span>,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                const isActive = status === 'Active';
                return (
                    <Tag
                        className={`border-none rounded-full px-2.5 py-0.5 font-medium text-[12px] m-0 ${isActive ? 'bg-green-100 text-green-700' : 'bg-zinc-100 text-zinc-700'
                            }`}
                    >
                        {status}
                    </Tag>
                );
            },
        },
        {
            title: 'Actions',
            key: 'action',
            render: () => {
                const items = [
                    { key: 'edit', label: 'Edit' },
                    { key: 'delete', label: 'Delete', danger: true },
                ];
                return (
                    <Dropdown menu={{ items }} trigger={['click']}>
                        <Button type="text" icon={<MoreOutlined style={{ fontSize: '18px', color: '#A1A1AA' }} />} />
                    </Dropdown>
                );
            },
            width: 80,
        },
    ];

    const StatusTab = ({ label, count, value }) => {
        const isActive = statusFilter === value;
        return (
            <div
                onClick={() => dispatch(setStatusFilter(value))}
                className={`px-4 py-2 cursor-pointer flex items-center gap-2 rounded-md transition-all duration-200 font-medium text-sm border ${isActive ? 'bg-purple-500 text-white border-purple-500 shadow-sm' : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-300'
                    }`}
            >
                {label}
                <span className={`px-2 py-0.5 rounded text-[12px] ${isActive ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
                    }`}>
                    {count}
                </span>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">
            <div className="p-6 flex flex-col flex-1 overflow-hidden">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4 shrink-0">
                    <h1 className="text-xl sm:text-2xl font-semibold text-zinc-900 m-0">Product List</h1>
                    <Select
                        defaultValue="all-categories"
                        className="w-40"
                        suffixIcon={<DownOutlined className="text-zinc-500" />}
                        options={[
                            { value: 'all-categories', label: 'All Categories' },
                            { value: 'beauty', label: 'Beauty' },
                            { value: 'fragrances', label: 'Fragrances' },
                        ]}
                    />
                </div>

                <div className="flex flex-wrap gap-2 mb-6 max-w-full overflow-hidden">
                    <StatusTab label="All" count={counts.all} value="all" />
                    <StatusTab label="Active" count={counts.active} value="active" />
                    <StatusTab label="Inactive" count={counts.inactive} value="inactive" />
                </div>

                <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center mb-4 py-4 border-b border-zinc-200 gap-4 shrink-0">
                    <Input
                        prefix={<SearchOutlined className="text-zinc-400" />}
                        placeholder="Search Product by name"
                        className="w-full md:flex-1 md:max-w-md rounded-md"
                        value={searchQuery}
                        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                    />
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-3 w-full md:w-auto">
                        <Select
                            value={sortBy}
                            onChange={(val) => dispatch(setSortBy(val))}
                            className="w-full sm:w-40"
                            placeholder="Sort By..."
                            options={[
                                { value: '', label: 'Default Sort' },
                                { value: 'name-asc', label: 'Name (A-Z)' },
                                { value: 'name-desc', label: 'Name (Z-A)' },
                                { value: 'price-asc', label: 'Price (Low to High)' },
                                { value: 'price-desc', label: 'Price (High to Low)' },
                            ]}
                        />
                        <div className="flex gap-2 w-full sm:w-auto">
                            <Button className="rounded-md text-zinc-900 border-zinc-200 flex-1 sm:flex-none">
                                Bulk Action
                            </Button>
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={() => setIsModalVisible(true)}
                                className="bg-primary rounded-md font-medium flex-1 sm:flex-none whitespace-nowrap"
                            >
                                Add Product
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-auto min-h-0">
                    {status === 'loading' ? (
                        <div className="flex justify-center items-center h-full p-10">
                            <Spin size="large" />
                        </div>
                    ) : (
                        <Table
                            rowSelection={{
                                type: 'checkbox',
                            }}
                            dataSource={products}
                            columns={columns}
                            rowKey="id"
                            scroll={{ x: 800 }}
                            pagination={{ pageSize: 8, showTotal: (total) => `Total ${total} Products` }}
                            className="border border-zinc-200 rounded-lg overflow-hidden"
                        />
                    )}
                </div>
            </div>

            <div className="px-4 sm:px-8 py-4 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center bg-white shrink-0 gap-4">
                <div className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 text-zinc-500 text-xs text-center md:text-left">
                    <span>@2025 Send365. All Right Reserved</span>
                    <Link className="text-primary text-xs underline">Privacy Policy</Link>
                    <span>Version 2.8.1</span>
                </div>
                <div className="flex items-center gap-2 border border-zinc-200 px-3 py-1.5 rounded-md bg-white cursor-pointer shrink-0">
                    <GlobalOutlined className="text-sm text-zinc-500" />
                    <Text className="text-xs text-zinc-900 font-medium">English</Text>
                    <DownOutlined className="text-[10px] text-zinc-500" />
                </div>
            </div>

            <AddProductModal
                visible={isModalVisible}
                onClose={() => setIsModalVisible(false)}
                onSuccess={() => setIsSuccessModalVisible(true)}
            />

            <SuccessModal
                visible={isSuccessModalVisible}
                onClose={() => setIsSuccessModalVisible(false)}
            />
        </div>
    );
};

export default Inventory;
