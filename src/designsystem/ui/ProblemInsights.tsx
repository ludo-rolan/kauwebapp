import React from 'react';
import './probleminsights.css';
import Button from '../components/Button';
import { useNavigate } from 'react-router';
import SupportedPlantOlive from '../../assets/images/olive1.jpeg';
import SupportedPlantTomato from '../../assets/images/olive53.jpg';
import SupportedPlantPotato from '../../assets/images/olive52.jpg';

const ProblemInsights = () => {
    const navigate = useNavigate();

    return (
        <section className='insightssection'>
            <div className='insights'>
                <div className='supportedplantsgroup'>
                    <p className='supportedplantstitle'>Supported Plants</p>
                    <ul className="plantslist">
                        <li className="plant"><img src={SupportedPlantOlive} alt="olive image" className='supportedplant' /></li>
                        <li className="plant"><img src={SupportedPlantTomato} alt="tomato image" className='supportedplant' /></li>
                        <li className="plant"><img src={SupportedPlantPotato} alt="potato image" className='supportedplant' /></li>
                    </ul>
                </div>
                <div className="probleminsights">
                    <div className='probleminsightsgroup'>
                        <h5 className='availableinsights'>Problem Insights</h5>
                        <div className="insightsgroup">
                            <div className='insight'>insight</div>
                            <div className='insight'>insight</div>
                            <div className='insight'>insight</div>
                            <div className='insight'>insight</div>
                        </div>
                    </div>
                    <div className='diseasesspreadgroup'>
                        <h5 className='diseasesspreadfigures'>Global Diseases Spread</h5>
                        <div className='diseasesspreadelements'></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ProblemInsights;
