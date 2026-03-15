import React from 'react';
import './footer.css';
import Socials from '../components/Socials';

const Footer = () => {
    return (
        <footer className='footer'>
            <div>all right reserved Kotyledon ©</div>
            <div>
                <Socials />
            </div>
        </footer>
    );
}

export default Footer;
