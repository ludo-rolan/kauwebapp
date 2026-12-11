import React from 'react';
import './footer.css';
import NewsLetter from './NewsLetter';
import Socials from '../components/Socials';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className='footer'>
            <div className='footer-newsletter'>
                <NewsLetter />
            </div>
            <div className='footer-content'>
                <div className='legals'>
                    <div className='legalsection'>
                        <div className='services'>
                            <p><Link to='/' className='legal'>Terms of Service</Link></p>
                            <p><Link to='/' className='legal'>Legal Notices</Link></p>
                        </div>
                        <div className='policies'>
                            <p><Link to='/' className='legal'>Cookies Policy</Link></p>
                            <p><Link to='/' className='legal'>Privacy Policy</Link></p>
                        </div>
                    </div>
                    <div>
                        <Socials className="socials" />
                    </div>
                </div>
                <div>
                    <p>© {new Date().getFullYear()} Kotyledon. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
