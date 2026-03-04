import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout, Drawer, Button } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import SidebarContent from './components/SidebarContent';

import Inventory from './pages/Inventory';
import SendProduct from './pages/SendProduct';
import './index.css';

const { Sider, Content } = Layout;

const App = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const toggleDrawer = () => {
        setMobileDrawerVisible(!mobileDrawerVisible);
    };

    return (
        <Router>
            <Layout className="h-screen bg-bg-main overflow-hidden">
                {/* Desktop Sidebar */}
                <Sider
                    width={260}
                    collapsedWidth={80}
                    trigger={null}
                    collapsible
                    collapsed={collapsed}
                    className="hidden md:block h-screen bg-white"
                >
                    <SidebarContent
                        collapsed={collapsed}
                        setCollapsed={setCollapsed}
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                    />
                </Sider>

                {/* Mobile Tablet Drawer */}
                <Drawer
                    placement="left"
                    onClose={() => setMobileDrawerVisible(false)}
                    open={mobileDrawerVisible}
                    width={260}
                    styles={{ body: { padding: 0 } }}
                    closable={false}
                    className="md:hidden"
                >
                    <SidebarContent
                        collapsed={false}
                        darkMode={darkMode}
                        setDarkMode={setDarkMode}
                    />
                </Drawer>

                <Layout className="bg-bg-main relative flex flex-col h-full overflow-hidden">
                    {/* Mobile Header (Menu Button) */}
                    <div className="md:hidden p-4 bg-white border-b border-zinc-100 flex items-center shrink-0">
                        <Button
                            type="text"
                            icon={<MenuOutlined />}
                            onClick={toggleDrawer}
                            className="text-xl"
                        />
                        <div className="ml-3 font-bold text-zinc-900">BIRDBOX</div>
                    </div>

                    <Content className="flex-1 min-w-0 overflow-auto relative">
                        <Routes>
                            <Route path="/inventory" element={<Inventory />} />
                            <Route path="/send-product" element={<SendProduct />} />
                            <Route path="/" element={<Navigate to="/inventory" replace />} />
                        </Routes>
                    </Content>
                </Layout>
            </Layout>
        </Router>
    );
};

export default App;
