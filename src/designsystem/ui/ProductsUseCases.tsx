import React from 'react';
import './productsusecases.css';
import Button from '../components/Button';
import { useNavigate } from 'react-router';

const ProductsUseCases = () => {
    const navigate = useNavigate();

    return (
        <section className='productsusecases'>
            <div className='usecases'>
                <p className='usecasestitle'>Products Use Cases</p>
                <ul className='usecaseslist'>
                    <li className='usecase'>Detect disease on a plant</li>
                    <li className='usecase'>Get treatment recommandation with application quantity</li>
                    <li className='usecase'>Receive disease threats alerts</li>
                </ul>
            </div>
        </section>
    );
}

export default ProductsUseCases;
