import React, { useState } from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ produit }) => {

    // Pour gérer le hover sur la carte
    const [survole, setSurvole] = useState(false);

    // Pour gérer le hover sur le bouton
    const [boutonSurvole, setBoutonSurvole] = useState(false);

    // Pour afficher "Ajouté !" après le clic
    const [ajoute, setAjoute] = useState(false);

    const handleAjouter = (e) => {
        e.preventDefault();     // empêche la navigation vers le détail
        e.stopPropagation();    // empêche le clic de remonter à la carte
        setAjoute(true);
        setTimeout(() => setAjoute(false), 1500);
    };

    // Image de remplacement si la colonne "images" est NULL
    const imageUrl = produit.images
        ? produit.images
        : `https://placehold.co/400x300/f5ebe0/c0622a?text=${encodeURIComponent(produit.nom_produit)}`;

    return (
        // Le lien englobe toute la carte → clic = aller au détail
        <Link
            to={`/articles/${produit.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
        >
            <div
                onMouseEnter={() => setSurvole(true)}
                onMouseLeave={() => setSurvole(false)}
                style={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: survole
                        ? "0 12px 28px rgba(0,0,0,0.15)"   // ombre plus forte au survol
                        : "0 2px 10px rgba(0,0,0,0.07)",
                    transform: survole ? "translateY(-5px)" : "translateY(0)",   // monte légèrement
                    transition: "transform 0.25s ease, box-shadow 0.25s ease",
                    cursor: "pointer",
                }}
            >
                {/* ---- IMAGE ---- */}
                <div style={{ position: "relative", overflow: "hidden", height: "190px" }}>
                    <img
                        src={imageUrl}
                        alt={produit.nom_produit}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            transform: survole ? "scale(1.06)" : "scale(1)",    // zoom léger sur l'image
                            transition: "transform 0.35s ease",
                        }}
                        onError={(e) => {
                            e.target.src = `https://placehold.co/400x300/f5ebe0/c0622a?text=${encodeURIComponent(produit.nom_produit)}`;
                        }}
                    />

                    {/* Badge catégorie */}
                    <span style={{
                        position: "absolute", top: "10px", left: "10px",
                        background: "#c0622a", color: "white",
                        fontSize: "11px", fontWeight: "bold",
                        padding: "4px 10px", borderRadius: "20px",
                    }}>
                        {produit.categorie}
                    </span>
                </div>

                {/* ---- INFOS ---- */}
                <div style={{ padding: "14px" }}>

                    {/* Origine */}
                    <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>
                        {produit.origine}
                    </p>

                    {/* Nom */}
                    <h4 style={{
                        fontSize: "15px", fontWeight: "bold",
                        margin: "0 0 4px", fontFamily: "Georgia, serif",
                        color: survole ? "#c0622a" : "#1a1a1a",   // nom devient orangé au survol
                        transition: "color 0.2s",
                    }}>
                        {produit.nom_produit}
                    </h4>

                    {/* Type de vente */}
                    <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 12px" }}>
                        {produit.type_vente}
                    </p>

                    {/* Prix + Bouton */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "18px", fontWeight: "bold", color: "#c0622a", fontFamily: "Georgia, serif" }}>
                            {Number(produit.prix_ttc).toFixed(2)} €
                        </span>

                        <button
                            onClick={handleAjouter}
                            onMouseEnter={() => setBoutonSurvole(true)}
                            onMouseLeave={() => setBoutonSurvole(false)}
                            style={{
                                background: ajoute ? "#4caf50" : boutonSurvole ? "#a0521f" : "#c0622a",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                padding: "8px 14px",
                                fontSize: "12px",
                                fontWeight: "bold",
                                cursor: "pointer",
                                transition: "background 0.2s, transform 0.15s",
                                transform: boutonSurvole ? "scale(1.05)" : "scale(1)",
                                fontFamily: "Georgia, serif",
                            }}
                        >
                            {ajoute ? "✓ Ajouté !" : "🛒 Ajouter"}
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;