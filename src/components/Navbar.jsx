import React, { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx"; // <-- 1. ON IMPORTE LE PANIER

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    // <-- 2. ON RÉCUPÈRE LE NOMBRE TOTAL D'ARTICLES
    const { quantiteTotale } = useContext(CartContext);

    const [menuMobileOuvert, setMenuMobileOuvert] = useState(false);
    const [rechercheOuverte, setRechercheOuverte] = useState(false);
    const [termeRecherche, setTermeRecherche] = useState("");

    const handleIconeRecherche = () => {
        setRechercheOuverte(!rechercheOuverte);
        setTermeRecherche("");
    };

    const handleRecherche = () => {
        if (termeRecherche.trim() === "") return;
        navigate(`/boutique?recherche=${encodeURIComponent(termeRecherche.trim())}`);
        setRechercheOuverte(false);
        setTermeRecherche("");
    };

    const styleLien = (chemin) => ({
        textDecoration: "none",
        fontSize: "15px",
        fontFamily: "Georgia, serif",
        color: location.pathname === chemin ? "#c0622a" : "#4b5563",
        fontWeight: location.pathname === chemin ? "bold" : "normal",
        padding: "10px 0"
    });

    return (
        <header style={{
            backgroundColor: "white", borderBottom: "1px solid #eaeaea",
            position: "sticky", top: 0, zIndex: 100,
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
        }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 5%" }}>

                {/* LOGO */}
                {/* LOGO MODIFIÉ : BLEU NUIT & OR */}
                <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
                    <img
                        src="/Images/Icons/logo.png"
                        alt="Logo CafThé"
                        style={{ width: "65px", height: "65px", borderRadius: "50%", objectFit: "cover" }}
                    />
                    <span style={{ fontSize: "24px", fontWeight: "bold", fontFamily: "Georgia, serif" }}>
        <span style={{ color: "#1A2530" }}>Caf</span>
        <span style={{ color: "#C5A059" }}>Thé</span>
    </span>
                </Link>

                {/* MENU DESKTOP */}
                <nav className="menu-desktop" style={{ gap: "35px" }}>
                    <Link to="/" style={styleLien("/")}>La Maison</Link>
                    <Link to="/boutique" style={styleLien("/boutique")}>Nos Collections</Link>
                    <Link to="/about" style={styleLien("/about")}>Savoir-Faire</Link>
                    <Link to="/contact" style={styleLien("/contact")}>Conciergerie</Link>
                </nav>

                {/* ICÔNES DROITE + BURGER */}
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>

                    <button onClick={handleIconeRecherche} style={{ background: "none", border: "none", cursor: "pointer", color: "#4b5563" }}>
                        <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>

                    <div className="menu-desktop" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                        <Link to="/login" style={{ textDecoration: "none", color: "#4b5563", display: "flex", alignItems: "center", gap: "6px" }}>
                            👤 Connexion
                        </Link>

                        {/* ICÔNE PANIER AVEC BULLE ROUGE 👇 */}
                        <Link to="/cart" style={{ textDecoration: "none", color: "#4b5563", position: "relative", fontSize: "20px" }}>
                            🛒
                            {quantiteTotale > 0 && (
                                <span style={{
                                    position: "absolute", top: "-8px", right: "-10px",
                                    background: "#e03e2d", color: "white", borderRadius: "50%",
                                    padding: "2px 6px", fontSize: "11px", fontWeight: "bold",
                                    boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                                }}>
                                    {quantiteTotale}
                                </span>
                            )}
                        </Link>
                    </div>

                    <button className="burger-btn" onClick={() => setMenuMobileOuvert(!menuMobileOuvert)}>
                        {menuMobileOuvert ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {rechercheOuverte && (
                <div style={{ padding: "12px 5%", background: "#fffdf9", display: "flex", gap: "10px" }}>
                    <input type="text" placeholder="Rechercher..." value={termeRecherche} onChange={(e) => setTermeRecherche(e.target.value)} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
                    <button onClick={handleRecherche} style={{ background: "#c0622a", color: "white", border: "none", borderRadius: "8px", padding: "10px 15px" }}>OK</button>
                </div>
            )}

            <div className={`menu-mobile-container ${menuMobileOuvert ? "ouvert" : ""}`}>
                <Link to="/" style={styleLien("/")} onClick={() => setMenuMobileOuvert(false)}>La Maison</Link>
                <Link to="/boutique" style={styleLien("/boutique")} onClick={() => setMenuMobileOuvert(false)}>Nos Collections</Link>
                <Link to="/login" style={styleLien("/login")} onClick={() => setMenuMobileOuvert(false)}>👤 Mon Compte Privilège</Link>
                <Link to="/cart" style={styleLien("/cart")} onClick={() => setMenuMobileOuvert(false)}>
                    🛒 Ma Sélection {quantiteTotale > 0 ? `(${quantiteTotale})` : ""}
                </Link>
            </div>
        </header>
    );
}