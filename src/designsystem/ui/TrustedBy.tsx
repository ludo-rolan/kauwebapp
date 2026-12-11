import React from 'react';
import './trustedby.css';

const TrustedBy = () => {
    return (
        <section className='partnership'>
            <div className="partnershipgroup">
                <div className='trustwords'>They trust us!</div>
                <div className='trustedby'>
                    <div className='partners'>
                        <div className="partner">aws</div>
                        <div className="partner">azure</div>
                        <div className="partner">ocp</div>
                        <div className="partner">les domaines</div>
                        <div className="partner">casino</div>
                    </div>
                    <div aria-hidden className='partners'>
                        <div className="partner">aws</div>
                        <div className="partner">azure</div>
                        <div className="partner">ocp</div>
                        <div className="partner">les domaines</div>
                        <div className="partner">casino</div>
                    </div>
                    <div aria-hidden className='partners'>
                        <div className="partner">aws</div>
                        <div className="partner">azure</div>
                        <div className="partner">ocp</div>
                        <div className="partner">les domaines</div>
                        <div className="partner">casino</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TrustedBy;
