import React from 'react';
import './products.css';

const Products = () => {
    return (
        <main className='products'>
            <div className='productsgroup'>
                <div className="diseasesdection">
                    <h1 className="diseasesdetectiontitle">Disease Detection 🔍</h1>
                    <div className="detectionsteps"></div> 
                </div>
                <div className="recommandations">
                    <h1 className="recommandationstitle">Recommandations</h1>
                    <div className="recommandationssyntax"></div>
                </div>
                <div className="reports">
                    <h1 className="reportstitle">Reports</h1>
                    <div className="reportsformat"></div>
                </div>
            </div>
        </main>
    );
}

export default Products;
