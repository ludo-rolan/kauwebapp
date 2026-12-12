import { useState } from 'react';
import "./navbar.css";
import { NavLink, useNavigate } from 'react-router';
import enterpriseLogo from '../../assets/images/KotyledonLogoNoBackground.svg';
import chevronDown from '../../assets/images/chevrondown.svg';
import moonNight from '../../assets/images/moon.svg';
import sunDay from '../../assets/images/sun.svg';
import closeImg from '../../assets/images/close.svg';
import menuImg from '../../assets/images/menu.svg';
import NavModal from './NavModal';

const NavBar = () => {

    const navigate = useNavigate()
    const [isDay, setIsDay] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <div className='navgroup'>
            <div className='navbar'>
                <div className="brand">
                    <div className='logogroup' onClick={() => navigate('/')}   >
                        <img src={enterpriseLogo} className='enterpriselogo' width={'59px'} height={'53px'} alt="enterprise logo" />
                        <i className='enterprisename'>Kotyledon</i>
                    </div>
                    <div className="socialmedia">
                        <em>Follow Us</em>
                    </div>
                    <button
                        type="button"
                        className="menutoggle"
                        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isMenuOpen}
                        aria-controls="navmodalpopover"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        <img src={isMenuOpen ? closeImg : menuImg} alt="" />
                    </button>
                </div>
                <div className="menu">
                    <div className='menucontainer'>
                        <ul className='menulist'>
                            <li className='menuitem' onClick={() => navigate('/products', { replace: true })}><NavLink to="/products" className='navitem'>Products</NavLink></li>
                            <li className='menuitem' onClick={() => navigate('/services', { replace: true })}><NavLink to="/services" className='navitem'>Services</NavLink></li>
                            <li className='menuitem' onClick={() => navigate('/events', { replace: true })}><NavLink to="/events" className='navitem'>Events</NavLink></li>
                            <li className='menuitem' onClick={() => navigate('/docs', { replace: true })}><NavLink to="/docs" className='navitem'>Docs</NavLink></li>
                            <li className='menuitem' onClick={() => navigate('/learn', { replace: true })}><NavLink to="/learn" className='navitem'>Learn</NavLink></li>
                            <li className='menuitem' onClick={() => navigate('/blog', { replace: true })}><NavLink to="/blog" className='navitem'>Blog</NavLink></li>
                            <li className='menuitem' onClick={() => navigate('/tools', { replace: true })}><NavLink to="/tools" className='navitem'>Tools</NavLink></li>
                        </ul>
                    </div>
                    <div className="toolsgroup">
                        <div className="themetoggle">
                            {
                                isDay ? <img src={moonNight} width={'20px'} height={'20px'} className='temperaturedropdown' alt="temperature unit" onClick={() => setIsDay(!isDay)} />
                                : <img src={sunDay} width={'20px'} height={'20px'} className='temperaturedropdown' alt="temperature unit" onClick={() => {setIsDay(!isDay)}} />
                            }
                        </div>
                        <div className='wheather'>Weather | 20°c <img src={chevronDown} width={'12px'} height={'7px'} className='temperaturedropdown' alt="temperature unit" /></div>
                    </div>
                </div>
            </div>
            <NavModal isOpened={isMenuOpen} onClose={closeMenu} />
        </div>
    );
}

export default NavBar;
