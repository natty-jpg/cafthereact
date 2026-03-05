import React, { useEffect, useState, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import { CartContext } from "../context/CartContext.jsx"; // <-- IMPORT DU CONTEXTE PANIER

const ProductDetails = () => {
    const { id } = useParams();

    // On récupère la fonction pour ajouter au panier
    const { ajouterAuPanier } = useContext(CartContext);

    const [produit, setProduit] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [ajoute, setAjoute] = useState(false); // Pour l'animation du bouton

    useEffect(() => {
        const fetchProduit = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/articles/${id}`);
                if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);

                const data = await response.json();
                // Selon comment votre API est faite, l'article est dans data.article ou juste data
                setProduit(data.article || data);
            } catch (err) {
                setError("Impossible de charger le produit");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProduit();
    }, [id]);

    // Fonction déclenchée au clic sur le bouton
    const handleAjouter = () => {
        ajouterAuPanier(produit);
        setAjoute(true);
        setTimeout(() => setAjoute(false), 2000); // Remet le bouton normal après 2 secondes
    };

    if (isLoading) {
        return (
            <div style={{ padding: "60px 5%", background: "#faf8f5", minHeight: "80vh" }}>
                <Skeleton height={400} style={{ borderRadius: "16px" }} />
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: "center", padding: "100px", color: "#c0320a" }}>
                <h2>⚠️ {error}</h2>
                <Link to="/boutique" style={{ color: "#c0622a" }}>Retour à la boutique</Link>
            </div>
        );
    }

    // Gestion de l'image (si pas d'image, on met un fond de couleur)
    const imageUrl = produit.images || produit.image
        ? (produit.images || produit.image)
        : `https://placehold.co/600x600/f5ebe0/c0622a?text=${encodeURIComponent(produit.nom_produit)}`;

    // Gestion du prix
    const prix = produit.prix_ttc || produit.prix_HT || 0;

    return (
        <div style={{ padding: "60px 5%", background: "#faf8f5", minHeight: "80vh", fontFamily: "Georgia, serif" }}>

            {/* GRANDE CARTE DU PRODUIT */}
            <div style={{
                maxWidth: "1000px", margin: "0 auto", background: "white",
                borderRadius: "16px", overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.05)", display: "flex", flexWrap: "wrap"
            }}>

                {/* Colonne Gauche : Image */}
                <div style={{ flex: "1 1 400px", minHeight: "400px" }}>
                    <img
                        src={imageUrl}
                        alt={produit.nom_produit}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        onError={(e) => { e.target.src = `https://placehold.co/600x600/f5ebe0/c0622a?text=${encodeURIComponent(produit.nom_produit)}`; }}
                    />
                </div>

                {/* Colonne Droite : Infos et Achat */}
                <div style={{ flex: "1 1 400px", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>

                    <span style={{ color: "#c0622a", fontSize: "14px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>
                        {produit.categorie || "Produit"}
                    </span>

                    <h1 style={{ fontSize: "32px", margin: "0 0 15px", color: "#3d1c08" }}>
                        {produit.nom_produit}
                    </h1>

                    <p style={{ fontSize: "16px", color: "#666", lineHeight: "1.6", marginBottom: "25px" }}>
                        {produit.description || "Aucune description disponible pour ce produit d'exception."}
                    </p>

                    <div style={{ fontSize: "28px", fontWeight: "bold", color: "#c0622a", marginBottom: "30px" }}>
                        {Number(prix).toFixed(2)} €
                    </div>

                    {/* LE FAMEUX BOUTON */}
                    <button
                        onClick={handleAjouter}
                        style={{
                            background: ajoute ? "#4caf50" : "#c0622a", color: "white", border: "none",
                            padding: "16px 32px", borderRadius: "8px", fontSize: "16px", fontWeight: "bold",
                            cursor: "pointer", transition: "background 0.3s", marginBottom: "20px"
                        }}
                    >
                        {ajoute ? "✓ Ajouté au panier !" : "🛒 Ajouter au panier"}
                    </button>

                    {/* Infos Supplémentaires */}
                    <p style={{ fontSize: "13px", color: "#aaa", margin: "0 0 20px" }}>
                        ✅ En stock ({produit.stock || 0} unités disponibles)
                    </p>

                    <Link to="/boutique" style={{ color: "#888", textDecoration: "none", fontSize: "14px", marginTop: "auto" }}>
                        ← Retourner à la boutique
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default ProductDetails;