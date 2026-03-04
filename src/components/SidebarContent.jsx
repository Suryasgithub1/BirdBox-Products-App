import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, Typography, Switch, Avatar } from 'antd';
import {
    DashboardOutlined,
    BellOutlined,
    MoonOutlined,
    RightOutlined,
    LeftOutlined,
    SendOutlined,
    UnorderedListOutlined,
    LogoutOutlined
} from '@ant-design/icons';

const { Text } = Typography;

const SidebarContent = ({ collapsed, setCollapsed, darkMode, setDarkMode }) => {
    const location = useLocation();

    const getActiveKey = () => {
        if (location.pathname === '/send-product') return 'send-item';
        if (location.pathname === '/inventory') return 'order-list';
        return 'dashboard';
    };

    return (
        <div className="flex flex-col h-full bg-white border-r border-border-main">
            <div className={`flex items-center gap-3 relative transition-all duration-300 ${collapsed ? 'p-6 px-2' : 'p-6'}`}>
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="white" fillOpacity="0.2" />
                        <path d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6ZM12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16Z" fill="white" />
                    </svg>
                </div>
                {!collapsed && <Text className="text-lg font-bold text-zinc-900">BIRDBOX</Text>}

                {setCollapsed && (
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className={`hidden md:flex absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-zinc-200 rounded items-center justify-center cursor-pointer z-10 transition-all ${collapsed ? '-right-3' : 'right-3'}`}
                    >
                        {collapsed ? <RightOutlined className="text-[10px]" /> : <LeftOutlined className="text-[10px]" />}
                    </button>
                )}
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto px-3">
                <Menu
                    mode="inline"
                    selectedKeys={[getActiveKey()]}
                    className="border-none"
                >
                    <Menu.Item key="dashboard" icon={<DashboardOutlined className="text-[18px]" />} className="rounded-lg">
                        {!collapsed && 'Dashboard'}
                    </Menu.Item>

                    {!collapsed && (
                        <div className="pt-6 px-4 pb-2">
                            <Text className="text-[11px] font-medium text-zinc-400 tracking-wider">ORDER</Text>
                        </div>
                    )}

                    <Menu.Item
                        key="order-list"
                        icon={<UnorderedListOutlined className="text-[18px]" />}
                        className={`rounded-lg transition-colors ${location.pathname === '/inventory' ? 'bg-purple-50! text-primary!' : 'bg-transparent! text-zinc-600!'}`}
                    >
                        {!collapsed ? <NavLink className="hover:text-primary transition-colors" to="/inventory">Order List</NavLink> : null}
                    </Menu.Item>

                    <Menu.Item
                        key="send-item"
                        icon={<SendOutlined className="text-[18px]" />}
                        className={`rounded-lg transition-colors ${location.pathname === '/send-product' ? 'bg-purple-50! text-primary!' : 'bg-transparent! text-zinc-600!'}`}
                    >
                        {!collapsed ? <NavLink className="hover:text-primary transition-colors" to="/send-product">Send Item</NavLink> : null}
                    </Menu.Item>

                    {!collapsed && (
                        <div className="pt-6 px-4 pb-2">
                            <Text className="text-[11px] font-medium text-zinc-400 tracking-wider">SYSTEM</Text>
                        </div>
                    )}

                    <Menu.Item key="notifications" icon={<BellOutlined className="text-[18px]" />} className="rounded-lg">
                        {!collapsed && 'Notifications'}
                    </Menu.Item>

                    <Menu.Item
                        key="dark-mode"
                        icon={<MoonOutlined className="text-[18px]" />}
                        className="rounded-lg"
                    >
                        <div className="flex justify-between items-center w-full">
                            {!collapsed && <span>Dark Mode</span>}
                            {!collapsed && <Switch size="small" checked={darkMode} onChange={(c) => setDarkMode?.(c)} />}
                        </div>
                    </Menu.Item>
                </Menu>
            </div>

            <div className="p-6 border-t border-zinc-100">
                <div className={`flex items-center gap-3 mb-6 ${collapsed ? 'justify-center' : 'justify-start'}`}>
                    <Avatar size={40} src="https://i.pravatar.cc/150?u=kevin" className="shrink-0" />
                    {!collapsed && (
                        <div className="flex flex-col">
                            <Text className="text-sm font-semibold text-zinc-900">Kevin Smith</Text>
                            <Text className="text-xs text-zinc-500">Designer</Text>
                        </div>
                    )}
                </div>

                <div className={`flex items-center gap-3 cursor-pointer ${collapsed ? 'justify-center' : 'justify-start'}`}>
                    <LogoutOutlined className="text-[18px] text-zinc-900" />
                    {!collapsed && <Text className="text-sm font-medium text-zinc-900">Log Out</Text>}
                </div>
            </div>
        </div>
    );
};

export default SidebarContent;
