import { useState } from "react";
import Header from "../../Components/Header";
import Productcard from "../../Components/Productcard";
import "./Accessories.css";

const Accessories = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [products] = useState([
    {
      id: 101,
      name: "Premium Brown Leather Wallet",
      category: "Wallet",
      price: 799,
      oldPrice: 1199,
      discount: "33% OFF",
      image: "/images/wallet1.png"
    },
    {
      id: 102,
      name: "Premium Black Sunglasses",
      category: "Sunglasses",
      price: 999,
      oldPrice: 1499,
      discount: "33% OFF",
      image: "/images/sunglasses1.png"
    },
    {
      id: 103,
      name: "Elegant Black Wrist Watch",
      category: "Watch",
      price: 1499,
      oldPrice: 2499,
      discount: "40% OFF",
      image: "/images/watch1.png"
    },
    {
      id: 104,
      name: "Stylish Black Leather Belt",
      category: "Belt",
      price: 699,
      oldPrice: 999,
      discount: "30% OFF",
      image: "/images/belt1.png"
    },
    {
      id: 105,
      name: "Off-white & Black Premium Handbag",
      category: "Handbag",
      price: 1299,
      oldPrice: 1999,
      discount: "35% OFF",
      image: "/images/handbag1.png"
    },
    {
      id: 106,
      name: "Black Minimalist Bracelet",
      category: "Bracelet",
      price: 499,
      oldPrice: 799,
      discount: "38% OFF",
      image: "/images/bracelet1.png"
    },
    {
      id: 107,
      name: "Black Fashion Cap",
      category: "Cap",
      price: 399,
      oldPrice: 699,
      discount: "43% OFF",
      image: "/images/cap1.png"
    },
    {
      id: 108,
      name: "Black Shoulder Bag",
      category: "Bag",
      price: 1599,
      oldPrice: 2499,
      discount: "36% OFF",
      image: "/images/shoulder-bag1.png"
    },
    {
      id: 109,
      name: "Premium Black Leather Wallet",
      category: "Wallet",
      price: 999,
      oldPrice: 1199,
      discount: "16% OFF",
      image: "/images/wallet2.png"
    },
    {
      id: 110,
      name: "Premium Brown Sunglasses",
      category: "Sunglasses",
      price: 799,
      oldPrice: 1199,
      discount: "33% OFF",
      image: "/images/sunglasses2.png"
    },
    {
      id: 111,
      name: "Classic Blue Dial Men's Watch",
      category: "Watch",
      price: 1799,
      oldPrice: 2799,
      discount: "35% OFF",
      image: "/images/watch2.png"
    },
    {
      id: 112,
      name: "Stylish Brown Leather Belt",
      category: "Belt",
      price: 799,
      oldPrice: 999,
      discount: "20% OFF",
      image: "/images/belt2.png"
    },
    {
      id: 113,
      name: "Off-white & Green Premium Handbag",
      category: "Handbag",
      price: 1499,
      oldPrice: 2299,
      discount: "34% OFF",
      image: "/images/handbag2.png"
    },
    {
      id: 114,
      name: "Silver Minimalist Bracelet",
      category: "Bracelet",
      price: 599,
      oldPrice: 999,
      discount: "40% OFF",
      image: "/images/bracelet2.png"
    },
    {
      id: 115,
      name: "Blue Fashion Cap",
      category: "Cap",
      price: 299,
      oldPrice: 599,
      discount: "50% OFF",
      image: "/images/cap2.png"
    },
    {
      id: 116,
      name: "Green Shoulder Bag",
      category: "Bag",
      price: 1199,
      oldPrice: 2399,
      discount: "50% OFF",
      image: "/images/shoulder-bag2.png"
    }
  ]);

  const categories = [
    "All",
    ...new Set(products.map((item) => item.category))
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );

  const scrollToProducts = () => {
    document
      .getElementById("accessories-products")
      ?.scrollIntoView({
        behavior: "smooth"
      });
  };

  return (
    <>
      <Header />

      <section className="accessories-page">

        {/* Accessories Hero Section */}
        <div className="accessories-hero">
          <div className="accessories-hero-content">

            <p>H&B FASHION COLLECTION</p>

            <h1>
              ACCESSORIES <span>STYLE</span>
            </h1>

            <h3>
              Elevate Your Everyday Look
            </h3>

            <p>
              Complete Your Look with Stylish Essentials.
            </p>

            <button onClick={scrollToProducts}>
              SHOP COLLECTION
            </button>

          </div>
        </div>

        {/* Accessories Heading */}
        <div className="accessories-heading">
          <h2>All Accessories</h2>
          <p>Discover your perfect style</p>
        </div>

        {/* Category Filter Buttons */}
        <div className="accessories-filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products */}
        <div
          className="accessories-products"
          id="accessories-products"
        >
          {filteredProducts.map((item) => (
            <Productcard
              key={item.id}
              product={item}
            />
          ))}
        </div>

      </section>
    </>
  );
};

export default Accessories;
