import React from 'react';
import './socials.css';
import { Link } from 'react-router';
import LinkedInLogo from '../../assets/images/linkedin_logo.png';
import FacebookLogo from '../../assets/images/facebook_logo.png';
import XLogo from '../../assets/images/x_logo_black.png';
import RedditLogo from '../../assets/images/reddit_logo.png';

const Socials = (props: { className: string }) => {

    const { className } = props;

    return (
        <div className={'socials ' + className}>
            <div className='social linkedin'>
                <Link to='#' className='social'><img src={LinkedInLogo} alt="linkedin logo" className='linkedinlogo' /></Link>
            </div>
            <div className='social facebook'>
                <Link to='#' className='social'><img src={FacebookLogo} alt="facebook logo" className='facebooklogo' /></Link>
            </div>
            <div className='social x'>
                <Link to='#' className='social'><img src={XLogo} alt="x logo" className='xlogo' /></Link>
            </div>
            <div className='social reddit'>
                <Link to='#' className='social'><img src={RedditLogo} alt="reddit logo" className='redditlogo' /></Link>
            </div>
        </div>
    );
}

export default Socials;
