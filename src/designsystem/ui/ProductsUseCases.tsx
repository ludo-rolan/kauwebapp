import './productsusecases.css';

const ProductsUseCases = () => {

    return (
        <section className='productsusecases'>
            <div className='usecases'>
                <p className='usecasestitle'>Products Use Cases</p>
                <ul className='usecaseslist'>
                    <li className='usecase'>Disease detection on supported crops</li>
                    <li className='usecase'>Treatment recommandation with dosage</li>
                    <li className='usecase'>Disease threats notifications</li>
                </ul>
            </div>
        </section>
    );
}

export default ProductsUseCases;
