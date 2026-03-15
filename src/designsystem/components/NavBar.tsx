import React from 'react';
import "./navbar.css";
import Button from './Button';
import { Link, NavLink, useNavigate } from 'react-router';

const NavBar = () => {

    const navigate = useNavigate()

    return (
        <nav className='navbar'>
            <div className="logo">
                <Link to="/">Logo</Link>
            </div>
            <div className="menu">
                <ul className='navlist'>
                    <li><NavLink to="/products" className='navitem'>products</NavLink></li>
                    <li><NavLink to="/docs" className='navitem'>docs</NavLink></li>
                    <li><NavLink to="/blog" className='navitem'>blog</NavLink></li>
                </ul>
            </div>
            <div className="cto">
                <Button type={"button"} text="cto" onClick={() => {navigate('/products')}} />
            </div>
        </nav>
    );
}

export default NavBar;
