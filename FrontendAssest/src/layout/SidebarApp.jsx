import { useState } from 'react';
import { Button, Layout, theme } from 'antd';
import { Link, Outlet } from 'react-router-dom';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

import { useAuthStore } from '../hooks';
import { UserAvatar } from './UserAvatar';
import { Logo } from './Logo';
import { MenuList } from './MenuList';

const { Header, Sider, Content } = Layout;

export const SidebarApp = () => {

    const [collapsed, setCollapsed] = useState(false);

    const { token: { colorBgContainer, borderRadiusLG } } = theme.useToken();

    return (
        <Layout style={{ minHeight: '100vh', maxHeight: '100vh' }} >
            <Sider trigger={ null } collapsible collapsed={ collapsed } >
                <Logo />
                <MenuList />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} >
                    <Button 
                        type='text' 
                        icon={ collapsed ? <KeyboardArrowRightIcon /> : <KeyboardArrowLeftIcon /> } 
                        onClick={ () => setCollapsed(!collapsed) }
                        style={{
                            fontSize: '16px',
                            width: 64,
                            height: 64,
                            outline: 'none'
                        }}
                        autoFocus={ false }
                    />
                    <UserAvatar />
                </Header>
                <Content style={{ 
                            margin: '24px 16px', 
                            padding: 24, 
                            background: colorBgContainer, 
                            borderRadius: borderRadiusLG, 
                            position: 'relative', 
                            overflowY: 'auto'
                        }} 
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    )
}