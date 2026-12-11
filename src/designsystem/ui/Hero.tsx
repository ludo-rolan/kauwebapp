import React from 'react';
import './hero.css'
import Button from '../components/Button';
import { useNavigate } from 'react-router';
import WideField from '../../assets/images/fresh-wide-field-with-greens.jpg'
import AuroraFarmFieldsMap from '../../assets/images/AuroraFarmFieldsMap.svg'
import VerifiedBadge from '../../assets/images/verifiedbadge.svg'

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className='hero'>
            <div className='herogroup'>
                <div className='heroimgcontainer'>
                    {/* <img className='heroimg' src={WideField} alt="farm field" /> */}
                    <img className='heroimg' src={AuroraFarmFieldsMap} alt="farm field" />
                </div>
                <div className="herocontent">
                    <div className="herocontentgroup">
                        <h1 className="herotitle">Erase diseases from your farm! <div className='motto'>That is what we do <img className='verifiedbadge' src={VerifiedBadge} width={'40px'} height={'40px'} alt="verified badge" /></div></h1>
                        <p className="herodesc">Discover our products and features.</p>
                        <div className='heroaction'>
                            <Button type={"button"} text={"Discover"} className={'cto'} onClick={() => navigate('/products')} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
