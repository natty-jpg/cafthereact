import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from "./layout/Layout.jsx";
import {AuthProvider} from "./context/AuthContext.jsx";
import {CartProvider} from "./context/CartContext.jsx"; // <-- LE PANIER EST DE RETOUR !

// --- Import des Pages ---
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Cafe from "./pages/Cafe.jsx";
import The from "./pages/The.jsx";
import Accessory from "./pages/Accessory.jsx";
import ProductList from "./pages/ProductList.jsx";
import Cart from "./pages/Cart.jsx";
import About from "./pages/about.jsx"; // (Avec votre petit 'a' !)
import Contact from "./pages/Contact.jsx";

function App() {
    return (
        <AuthProvider>
            {/* ON ENVELOPPE TOUT AVEC LE CARTPROVIDER */}
            <CartProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Layout />}>

                            <Route index element={<Home />} />
                            <Route path="boutique" element={<ProductList />} />
                            <Route path="cart" element={<Cart />} />
                            <Route path="about" element={<About />} />
                            <Route path="contact" element={<Contact />} />

                            {/* La route de la page détails */}
                            <Route path="articles/:id" element={<ProductDetails />} />

                            <Route path="login" element={<Login />} />
                            <Route path="register" element={<Register />} />
                            <Route path="café" element={<Cafe />} />
                            <Route path="thé" element={<The />} />
                            <Route path="accessoire" element={<Accessory />} />

                        </Route>
                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    )
}

export default App;