import React from 'react';
import { Link } from 'react-router';
import NavBar from '../components/NavBar';
import './header.css';

const Header = () => {
    return (
        <div className='header'>
            <div className="ads">
                <p>New Event coming soon! <Link to="/events" className='event'>Check out the details now</Link></p>
            </div>
            <NavBar />
        </div>
    );
}

export default Header;
