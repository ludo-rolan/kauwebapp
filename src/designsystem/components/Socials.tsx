import React from 'react';
import './socials.css';
import { Link } from 'react-router';

const Socials = () => {
    return (
        <div className='socials'>
            <div className='social linkedin'>
                <Link to='#'>LinkedIn</Link>
            </div>
            <div className='social facebook'>
                <Link to='#'>Facebook</Link>
            </div>
            <div className='social x'>
                <Link to='#'>X</Link>
            </div>
            <div className='social reddit'>
                <Link to='#'>Reddit</Link>
            </div>
        </div>
    );
}

export default Socials;
