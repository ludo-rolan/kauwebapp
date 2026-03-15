import React from 'react';
import './layout.css';
import { Outlet } from 'react-router'
import Footer from './designsystem/ui/Footer';
import Header from './designsystem/ui/Header';

const Layout = () => {

    return (
        <div className='layout'>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
}

export default Layout;
