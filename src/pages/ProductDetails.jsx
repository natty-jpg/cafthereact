import React, { useEffect, useState, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx"; // Connexion au panier

const ProductDetails = () => {
    const { id } = useParams();
    const { ajouterAuPanier } = useContext(CartContext);

    const [produit, setProduit] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [ajoute, setAjoute] = useState(false);

    useEffect(() => {
        const fetchProduit = async () => {
            try {
                setIsLoading(true);
                setError(null);

                // On récupère le produit spécifique via l'API
                const response = await fetch(`${import.meta.env.VITE_API_URL || ""}/api/articles/${id}`);

                if (!response.ok) {
                    throw new Error(`Erreur HTTP ${response.status}`);
                }

                const data = await response.json();
                setProduit(data.article || data);
            } catch (err) {
                console.error("Erreur lors du chargement du produit :", err);
                setError("Cette création n'est plus disponible pour le moment.");
            } finally {
                setIsLoading(false);
            }
        };

        void fetchProduit();
    }, [id]);

    // Fonction pour gérer le clic sur le bouton d'ajout
    const handleAjouter = () => {
        if (produit) {
            ajouterAuPanier(produit);
            setAjoute(true);
            setTimeout(() => setAjoute(false), 2000); // Remet le bouton à zéro après 2s
        }
    };

    // La fameuse fonction pour la couleur de l'étiquette
    const getCouleurCategorie = (categorie) => {
        switch (categorie?.toLowerCase()) {
            case "café": return "#452614";
            case "thé": return "#4a7c59";
            case "infusion": return "#b07d62";
            case "accessoire": return "#6c757d";
            default: return "#1A2530";
        }
    };

    // 1. ÉCRAN DE CHARGEMENT ÉLÉGANT
    if (isLoading) {
        return (
            <div style={{ padding: "100px 20px", textAlign: "center", background: "#F8F5F0", minHeight: "80vh", color: "#1A2530", fontFamily: "Georgia, serif" }}>
                <p style={{ fontSize: "18px", fontStyle: "italic", color: "#C5A059", letterSpacing: "1px" }}>Préparation de votre création...</p>
            </div>
        );
    }

    // 2. ÉCRAN D'ERREUR CHIC
    if (error || !produit) {
        return (
            <div style={{ padding: "100px 20px", textAlign: "center", background: "#F8F5F0", minHeight: "80vh", fontFamily: "Georgia, serif" }}>
                <h3 style={{ color: "#1A2530", fontSize: "28px", fontWeight: "normal", marginBottom: "15px" }}>Une erreur est survenue</h3>
                <p style={{ color: "#888", fontStyle: "italic", marginBottom: "30px" }}>{error}</p>
                <Link to="/boutique" style={{ color: "#1A2530", borderBottom: "1px solid #C5A059", paddingBottom: "4px", textDecoration: "none", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px", fontSize: "13px" }}>
                    ← Retour à la Collection
                </Link>
            </div>
        );
    }

    const imageUrl = produit.images || produit.image
        ? (produit.images || produit.image)
        : `https://placehold.co/600x600/1A2530/C5A059?text=${encodeURIComponent(produit.nom_produit)}`;

    // 3. AFFICHAGE DU PRODUIT (L'ÉCRIN)
    return (
        <div style={{ background: "#F8F5F0", minHeight: "80vh", padding: "60px 5%", fontFamily: "Georgia, serif" }}>

            <Link to="/boutique" style={{ color: "#1A2530", textDecoration: "none", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px", display: "inline-block", marginBottom: "40px", borderBottom: "1px solid #C5A059", paddingBottom: "4px" }}>
                ← Retour à la Collection
            </Link>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "60px", background: "white", padding: "40px", border: "1px solid #eaeaea", boxShadow: "0 10px 40px rgba(0,0,0,0.03)" }}>

                {/* BLOC IMAGE (GAUCHE) */}
                <div style={{ flex: "1", minWidth: "300px", position: "relative" }}>
                    <img src={imageUrl} alt={produit.nom_produit} style={{ width: "100%", height: "auto", objectFit: "cover", border: "1px solid #eaeaea" }} />
                    <span style={{
                        position: "absolute", top: "15px", left: "15px",
                        background: getCouleurCategorie(produit.categorie),
                        color: "white", fontSize: "11px", fontWeight: "bold",
                        padding: "6px 12px", borderRadius: "0px", textTransform: "uppercase", letterSpacing: "1px"
                    }}>
                        {produit.categorie}
                    </span>
                </div>

                {/* BLOC TEXTE & ACHAT (DROITE) */}
                <div style={{ flex: "1", minWidth: "300px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <p style={{ fontSize: "14px", color: "#888", margin: "0 0 10px", fontStyle: "italic" }}>
                        Origine : {produit.origine || "Sélection de la Maison"}
                    </p>

                    <h1 style={{ fontSize: "38px", color: "#1A2530", margin: "0 0 20px", fontWeight: "normal", lineHeight: "1.2" }}>
                        {produit.nom_produit}
                    </h1>

                    <p style={{ fontSize: "28px", fontWeight: "bold", color: "#C5A059", margin: "0 0 30px" }}>
                        {Number(produit.prix_ttc || produit.prix_HT || 0).toFixed(2)} €
                        <span style={{ fontSize: "14px", color: "#888", fontWeight: "normal", marginLeft: "10px", fontStyle: "italic" }}>TTC / {produit.type_vente}</span>
                    </p>

                    {/* Petite ligne de séparation dorée très chic */}
                    <div style={{ width: "60px", height: "2px", background: "#C5A059", marginBottom: "30px" }}></div>

                    <p style={{ fontSize: "16px", color: "#555", lineHeight: "1.8", margin: "0 0 40px" }}>
                        {produit.description}
                    </p>

                    <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
                        <button
                            onClick={handleAjouter}
                            style={{
                                background: ajoute ? "#C5A059" : "#1A2530",
                                color: ajoute ? "#1A2530" : "#C5A059",
                                border: "1px solid",
                                borderColor: ajoute ? "#C5A059" : "#1A2530",
                                padding: "18px 36px", fontSize: "12px", fontWeight: "bold",
                                cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px",
                                transition: "all 0.3s ease", flex: 1, minWidth: "250px"
                            }}
                        >
                            {ajoute ? "✓ Création ajoutée" : "+ Ajouter à ma sélection"}
                        </button>
                    </div>

                    <p style={{ fontSize: "13px", color: produit.stock > 0 ? "#888" : "#c0320a", marginTop: "20px", fontStyle: "italic" }}>
                        {produit.stock > 0 ? `Quantité limitée : ${produit.stock} pièces disponibles` : "Victime de son succès"}
                    </p>
                </div>

            </div>
        </div>
    );
};

export default ProductDetails;