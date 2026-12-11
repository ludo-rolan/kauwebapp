import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import './navmodal.css';
import Button from './Button';

const NavModal = (props: { isOpened: boolean }) => {

    const navigate = useNavigate();
    const { isOpened } = props;

    return isOpened ?
        <nav className='navmodal' id='navmodalpopover'>
            <div className="navmodalcontent">
                <div className='nav'>
                    <div className='menu'>
                        <ul className='navlist'>
                            <li className='navcontainer' onClick={() => navigate('/products', { replace: true })}><NavLink to="/products" className='navitem'>Products</NavLink></li>
                            <li className='navcontainer' onClick={() => navigate('/docs', { replace: true })}><NavLink to="/docs" className='navitem'>Docs</NavLink></li>
                            <li className='navcontainer' onClick={() => navigate('/blog', { replace: true })}><NavLink to="/blog" className='navitem'>Blog</NavLink></li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
        :
        <></>
}

export default NavModal;