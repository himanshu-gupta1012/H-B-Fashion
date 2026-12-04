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
            name: "Elegant Summer Dress",
            category: "Women's Collection",
            price: 1499,
            oldPrice: 1999,
            discount: "-25%",
            image: "/images/dress.png"
        },
        {
            id: 3,
            name: "Men's Classic Minimalist Watch",
            category: "Accessories",
            price: 1299,
            oldPrice: 1499,
            discount: "-15%",
            image: "/images/homewatch.png"
        },
        {
            id: 4,
            name: "Premium Brown & White Sneakers",
            category: "Shoes",
            price: 1899,
            oldPrice: 2299,
            discount: "-17%",
            image: "/images/menshoes1.png"
        }
    ];

    const navigate = useNavigate()

    const openMen = () => {
        navigate('/men')
    }

    const openWomen = () => {
        navigate('/women')
    }

    const openAccessories = ()=> {
        navigate('/accessories')
    }

    const openShoes = ()=> {
        navigate('/shoes')
    }

    return (
        <div className="home">

            {/* Hero Section */}
            <section className="hero-section">

                <div className="hero-content">
                    <p>H&B Fashion Collection</p>

                    <h1>
                        Fashion <br />
                        <span>For Everyone</span>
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
                            <button onClick={openAccessories}>SHOP NOW</button>
                        </div>
                    </div>

                    <div className="category-card">
                        <img src="\images\shoes.png" alt="Footwear" />
                        <div className="category-content">
                            <h3>Shoes</h3>
                            <button onClick={openShoes}>SHOP NOW</button>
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
