import '../HOME/Home.css';
import Productcard from '../../Components/Productcard';
import { useNavigate } from 'react-router-dom';

const Home = () => {

    const products = [
        {
            id: 1,
            name: "Classic Cotton T-Shirt",
            category: "Men's Collection",
            price: 799,
            oldPrice: 999,
            discount: "-20%",
            image: "/images/mentshirt1.png"
        },
        {
            id: 2,
            name: "Premium Denim Jeans",
            category: "Men's Collection",
            price: 1299,
            oldPrice: 1499,
            discount: "-15%",
            image: "/images/menjeans1.png"
        },
        {
            id: 3,
            name: "Elegant Summer Dress",
            category: "Women's Collection",
            price: 1499,
            oldPrice: 1999,
            discount: "-25%",
            image: "/images/dress.png"
        },
        {
            id: 4,
            name: "Classic Casual Sneakers",
            category: "Footwear Collection",
            price: 1799,
            oldPrice: 1999,
            discount: "-10%",
            image: "/images/shoes.png"
        }
    ];

    const navigate = useNavigate()

    const openMen = () => {
        navigate('/men')
    }

    const openWomen = () => {
            navigate('/women')
        }

    return (
        <div className="home">

            {/* Hero Section */}
            <section className="hero-section">

                <div className="hero-content">
                    <p>H&B Fashion</p>

                    <h1>
                        <p className='para1'>NEW COLLECTION</p>
                        Fashion <br />
                        For Everyone
                    </h1>

                    {/* <span>
                        Elevate your wardrobe with our exclusive
                        fashion collection.
                    </span> */}

                    <p className='para'>Men | Women | Accessories</p>

                    <button>SHOP NOW</button>
                </div>

            </section>

            {/* Featured Categories */}
            <section className="categories-section">

                <div className="section-heading">
                    <p>EXPLORE OUR COLLECTION</p>
                    <h2>Shop By Category</h2>
                </div>

                <div className="categories-container">

                    <div className="category-card">
                        <img src="/images/menimg.png" alt="Men Fashion" />
                        <div className="category-content">
                            <h3>Men</h3>
                            <button onClick={openMen}>SHOP NOW</button>
                        </div>
                    </div>

                    <div className="category-card">
                        <img src="/images/womenimg.png" alt="Women Fashion" />
                        <div className="category-content">
                            <h3>Women</h3>
                            <button onClick={openWomen}>SHOP NOW</button>
                        </div>
                    </div>

                    <div className="category-card">
                        <img src="\images\acceesories.png" alt="Accessories" />
                        <div className="category-content">
                            <h3>Accessories</h3>
                            <button>SHOP NOW</button>
                        </div>
                    </div>

                    <div className="category-card">
                        <img src="\images\shoes.png" alt="Footwear" />
                        <div className="category-content">
                            <h3>Footwear</h3>
                            <button>SHOP NOW</button>
                        </div>
                    </div>

                </div>

            </section>


            {/* Trending Products */}
            <div className="products-container">

                {products.map((product) => (
                    <Productcard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
};

export default Home;
