import React from 'react';
import './productsoverview.css';
import { useNavigate } from 'react-router';
import img1 from '../../assets/images/farmimages/IMG-20230404-WA0000.jpeg';
import img2 from '../../assets/images/farmimages/IMG-20230404-WA0007.jpg';
import img3 from '../../assets/images/farmimages/IMG-20230404-WA0008.jpg';
import img4 from '../../assets/images/farmimages/IMG-20230404-WA0009.jpg';
import img5 from '../../assets/images/farmimages/IMG-20230404-WA0010.jpg';
import img6 from '../../assets/images/farmimages/IMG-20230404-WA0011.jpg';
import img7 from '../../assets/images/farmimages/IMG-20230404-WA0013.jpg';

const ProductsOverview = () => {

    const navigate = useNavigate()

    return (
        <section className='productsoverview'>
            <div className='overviewgroup'>
                <ul className="productsoverviewcarousel">
                    <li data-accName="Item 1" className='carouselproduct'>
                        {/* <h2>Page 1</h2> */}
                        <img src={img1} className='farmimg' alt="Farm Image" />
                    </li>
                    <li data-accName="Item 2" className='carouselproduct'>
                        {/* <h2>Page 2</h2> */}
                        <img src={img2} className='farmimg' alt="Farm Image" />
                    </li>
                    <li data-accName="Item 3" className='carouselproduct'>
                        {/* <h2>Page 3</h2> */}
                        <img src={img3} className='farmimg' alt="Farm Image" />
                    </li>
                    <li data-accName="Item 4" className='carouselproduct'>
                        {/* <h2>Page 4</h2> */}
                        <img src={img4} className='farmimg' alt="Farm Image" />
                    </li>
                    <li data-accName="Item 5" className='carouselproduct'>
                        {/* <h2>Page 5</h2> */}
                        <img src={img5} className='farmimg' alt="Farm Image" />
                    </li>
                    <li data-accName="Item 6" className='carouselproduct'>
                        {/* <h2>Page 6</h2> */}
                        <img src={img6} className='farmimg' alt="Farm Image" />
                    </li>
                    <li data-accName="Item 7" className='carouselproduct'>
                        {/* <h2>Page 7</h2> */}
                        <img src={img7} className='farmimg' alt="Farm Image" />
                    </li>
                </ul>
            </div>
            <div className="pagesection">
                <h6 className="sectiontitle">Star</h6><div className="sectiondivider"></div>
            </div>
            <div className='mainproduct'>
                <div className="pimg"></div>
                <div className='pinfo'>
                    <div className="ptitle">Kotyledon Aurora</div>
                    {/* <p className="pdesc">
                        Utilisez Aurora pour assinir la fermes. Vous êtes aujourd'hui capable de détecter serreinnement les maladies présentes sur votre terrain agricole.
                        Grâce à Aurora réduiser plus de 80% de maladies et ravageurs qui touchent l'olivier, la tomate... Ce produit fonctionne quelque soit le milieu dans
                        lequel vous vous trouvez. Tenez vous pouvez détecter les maladies de l'olivier et de la tomate sous serre.
                    </p> */}
                    <p className="pdesc">
                        Use Aurora to keep your farm healthy. You can now confidently detect diseases present on your agricultural land. With Aurora, 
                        you can reduce the incidence of diseases and pests affecting crops such as olives and tomatoes by more than 80%. 
                        This product works in any environment. For instance, you can use it to detect diseases in olive trees or in greenhouse-grown tomatoes.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default ProductsOverview;
