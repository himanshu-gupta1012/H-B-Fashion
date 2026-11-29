import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './Components/Header';
import Home from './Pages/HOME/Home';
import CartProvider from './Context/CartContext';
import Cart from './Pages/CART/Cart';
import Checkout from './Pages/CHECKOUT/Checkout';
import OrderSuccess from './Pages/ORDER-SUCCESS/OrderSuccess';
import Login from './Pages/LOGIN/Login';
import Signup from './Pages/SIGNUP/Signup';
import Men from './Pages/MEN/Men';
import Women from './Pages/WOMEN/Women';
import Shoes from './Pages/SHOES/Shoes';
// import Footwear from './Pages/Footwear';
import Accessories from './Pages/Accessories/Accessories';
import Contact from './Pages/CONTACT/Contact';

const App = () => {
    return (
        <BrowserRouter>

            <CartProvider>

                <Header />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/men" element={<Men />} />
                    <Route path="/women" element={<Women />} />
                    <Route path='/shoes' element={<Shoes/>}/>
                    {/* <Route path="/footwear" element={<Footwear />} /> */}
                    <Route path="/accessories" element={<Accessories />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>

            </CartProvider>

        </BrowserRouter>
    );
};

export default App;
