import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";

const ProductCard = ({ produit }) => {
    const { ajouterAuPanier } = useContext(CartContext);
    const [survole, setSurvole] = useState(false);
    const [boutonSurvole, setBoutonSurvole] = useState(false);
    const [ajoute, setAjoute] = useState(false);

    const handleAjouter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        ajouterAuPanier(produit);
        setAjoute(true);
        setTimeout(() => setAjoute(false), 1500);
    };

    const imageUrl = produit.images
        ? produit.images
        : `https://placehold.co/400x300/1A2530/C5A059?text=${encodeURIComponent(produit.nom_produit)}`;

    const getCouleurCategorie = (categorie) => {
        switch (categorie?.toLowerCase()) {
            case "café": return "#452614";
            case "thé": return "#4a7c59";
            case "infusion": return "#b07d62";
            case "accessoire": return "#6c757d";
            default: return "#1A2530";
        }
    };

    return (
        <Link to={`/articles/${produit.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div
                onMouseEnter={() => setSurvole(true)}
                onMouseLeave={() => setSurvole(false)}
                style={{
                    backgroundColor: "white", borderRadius: "0px", overflow: "hidden",
                    border: "1px solid #eaeaea",
                    boxShadow: survole ? "0 12px 28px rgba(0,0,0,0.1)" : "none",
                    transform: survole ? "translateY(-5px)" : "translateY(0)",
                    transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    cursor: "pointer",
                }}
            >
                <div style={{ position: "relative", overflow: "hidden", height: "200px" }}>
                    <img
                        src={imageUrl} alt={produit.nom_produit}
                        style={{
                            width: "100%", height: "100%", objectFit: "cover",
                            transform: survole ? "scale(1.06)" : "scale(1)",
                            transition: "transform 0.35s ease",
                        }}
                        onError={(e) => { e.target.src = `https://placehold.co/400x300/1A2530/C5A059?text=${encodeURIComponent(produit.nom_produit)}`; }}
                    />
                    <span style={{
                        position: "absolute", top: "10px", left: "10px",
                        background: getCouleurCategorie(produit.categorie),
                        color: "white", fontSize: "10px",
                        fontWeight: "bold", padding: "4px 8px", borderRadius: "2px",
                        letterSpacing: "1px", textTransform: "uppercase"
                    }}>
                        {produit.categorie}
                    </span>
                </div>

                <div style={{ padding: "20px" }}>
                    <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>
                        {produit.origine}
                    </p>
                    <h4 style={{
                        fontSize: "16px", fontWeight: "normal", margin: "0 0 10px", fontFamily: "Georgia, serif",
                        color: survole ? "#C5A059" : "#1A2530", transition: "color 0.2s",
                    }}>
                        {produit.nom_produit}
                    </h4>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px" }}>
                        <span style={{ fontSize: "16px", fontWeight: "bold", color: "#C5A059", fontFamily: "Georgia, serif" }}>
                            {Number(produit.prix_ttc || produit.prix_HT || 0).toFixed(2)} €
                        </span>

                        <button
                            onClick={handleAjouter}
                            onMouseEnter={() => setBoutonSurvole(true)}
                            onMouseLeave={() => setBoutonSurvole(false)}
                            style={{
                                background: ajoute ? "#1A2530" : boutonSurvole ? "#B38F4D" : "#C5A059",
                                color: ajoute ? "white" : "#1A2530", border: "none", borderRadius: "0px", padding: "8px 12px",
                                fontSize: "10px", fontWeight: "bold", cursor: "pointer",
                                transition: "background 0.2s, color 0.2s", letterSpacing: "0.5px",
                                textTransform: "uppercase", fontFamily: "Georgia, serif",
                            }}
                        >
                            {ajoute ? "✓ Ajouté" : "+ Ma Sélection"}
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;