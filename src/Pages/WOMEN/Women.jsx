import { useState } from 'react';
import '../WOMEN/Women.css';
import Productcard from '../../Components/Productcard';

const Women = () => {

    const [activeCategory, setActiveCategory] = useState('All');

    const categories = [
        'All',
        'Dresses',
        'Tops',
        'Jeans',
        'Kurtis',
        'Blazar',
        'Lehenga',
        'Shoes'
    ];

    const products = [
        {
            id: 1,
            name: 'Elegant Floral Dress',
            category: 'Dresses',
            price: 1499,
            oldPrice: 1999,
            discount: '-25%',
            image: '/images/dress1.png'
        },
        {
            id: 2,
            name: 'Casual White Top',
            category: 'Tops',
            price: 899,
            oldPrice: 1199,
            discount: '-25%',
            image: '/images/top1.png'
        },
        {
            id: 3,
            name: 'Classic Blue Jeans',
            category: 'Jeans',
            price: 1299,
            oldPrice: 1999,
            discount: '-35%',
            image: '/images/jeans1.png'
        },
        {
            id: 4,
            name: 'Traditional Blue Kurti',
            category: 'Kurtis',
            price: 1099,
            oldPrice: 1599,
            discount: '-31%',
            image: '/images/kurti1.png'
        },
        {
            id: 5,
            name: 'Casual White Top',
            category: 'Tops',
            price: 799,
            oldPrice: 999,
            discount: '-20%',
            image: '/images/top2.png'
        },
        {
            id: 6,
            name: 'Casual Pink Shoes',
            category: 'Shoes',
            price: 799,
            oldPrice: 999,
            discount: '-20%',
            image: '/images/shoes1.png'
        },
        {
            id: 7,
            name: 'Casual OffWhite Blazzer',
            category: 'Blazar',
            price: 1999,
            oldPrice: 2499,
            discount: '-20%',
            image: '/images/blazzer1.png'
        },
        {
            id: 8,
            name: 'Lavendar Floral Dress',
            category: 'Dresses',
            price: 1999,
            oldPrice: 2499,
            discount: '-20%',
            image: '/images/dress2.png'
        },
        {
            id: 9,
            name: 'Casual Maroon Blazzer',
            category: 'Blazar',
            price: 2499,
            oldPrice: 2999,
            discount: '-17%',
            image: '/images/blazzer2.png'
        },
        {
            id: 10,
            name: 'Lavender Bridal Lehenga',
            category: 'Lehenga',
            price: 9999,
            oldPrice: 11999,
            discount: '-17%',
            image: '/images/lehenga1.png'
        },
        {
            id: 11,
            name: 'Black Baggy Jeans',
            category: 'Jeans',
            price: 1199,
            oldPrice: 1999,
            discount: '-40%',
            image: '/images/jeans2.png'
        },
        {
            id: 12,
            name: 'Traditional Red Kurti',
            category: 'Kurtis',
            price: 1199,
            oldPrice: 2999,
            discount: '-60%',
            image: '/images/kurti2.png'
        },
        {
            id: 13,
            name: 'Blush Pink Bridal Lehenga',
            category: 'Lehenga',
            price: 14999,
            oldPrice: 19999,
            discount: '-25%',
            image: '/images/lehenga2.png'
        },
        {
            id: 14,
            name: 'Royal Butterfly Shoes',
            category: 'Shoes',
            price: 1499,
            oldPrice: 2999,
            discount: '-50%',
            image: '/images/shoes2.png'
        }
    ];

    const filteredProducts = products.filter((product) => {
        return activeCategory === 'All' ||
            product.category === activeCategory;
    });

    return (
        <div className="women-page">

            {/* Women Hero Section */}
            <section className="women-hero">
                <div className="women-hero-content">

                    <p>H&B FASHION COLLECTION</p>

                    <h1>
                        WOMEN'S <span>STYLE</span>
                    </h1>

                    <h3>Discover Your Style</h3>

                    <p>
                        Explore the latest trends in women's fashion.
                    </p>

                    <button
                        onClick={() =>
                            document.getElementById('women-products')
                                .scrollIntoView({
                                    behavior: 'smooth'
                                })
                        }
                    >
                        SHOP COLLECTION
                    </button>

                </div>
            </section>

            {/* Women Categories */}
            <section className="women-categories">

                <p className="women-subtitle">
                    EXPLORE YOUR STYLE
                </p>

                <h2>Women's Collection</h2>

                <div className="women-filter-buttons">

                    {categories.map((category) => (
                        <button
                            key={category}
                            className={
                                activeCategory === category
                                    ? 'active'
                                    : ''
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}

                </div>
            </section>

            {/* Women Products Section */}
            <section
                className="women-products-section"
                id="women-products"
            >

                <div className="women-products-heading">

                    <div>
                        <h2>Shop Women's Fashion</h2>

                        <p>
                            {filteredProducts.length} Trending Products Available
                        </p>
                    </div>

                </div>

                <div className="women-products-container">

                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <Productcard
                                key={product.id}
                                product={product}
                            />
                        ))
                    ) : (
                        <p>No products found.</p>
                    )}

                </div>

            </section>

        </div>
    );
};

export default Women;
