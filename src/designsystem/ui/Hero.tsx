import React from 'react';
import './Hero.css'
import Button from '../components/Button';
import { useNavigate } from 'react-router';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className='hero'>
            <div className='hero-content'>
            <h1 className="hero-title">The next generation tools for agriculture</h1>
            <p className="hero-description">Discover our amazing products and features.</p>
            </div>
            <div className='hero-action'>
                <Button type={"button"} text={"Get Started"} onClick={() => navigate('/products')} />
            </div>
        </section>
    );
}

export default Hero;
