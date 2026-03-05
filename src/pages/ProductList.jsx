import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import ProductCard from "../components/ProductCard.jsx";

const ProductList = () => {

    const [searchParams] = useSearchParams();
    const rechercheURL = searchParams.get("recherche") || "";

    // === ÉTATS ===
    const [produits, setProduits] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categorieChoisie, setCategorieChoisie] = useState("Tous");
    const [triChoisi, setTriChoisi] = useState("pertinence");

    // === RÉCUPÉRATION DES DONNÉES ===
    useEffect(() => {
        const fetchProduits = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/articles`);
                if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
                const data = await response.json();
                setProduits(data.articles || data);
            } catch (err) {
                setError("Impossible de charger les produits");
            } finally {
                setIsLoading(false);
            }
        };
        fetchProduits();
    }, []);

    // === FILTRAGE + RECHERCHE + TRI ===
    const produitsFiltres = produits
        .filter((p) => {
            if (categorieChoisie === "Tous") return true;
            return p.categorie === categorieChoisie;
        })
        .filter((p) => {
            if (rechercheURL === "") return true;
            const terme = rechercheURL.toLowerCase();
            return (
                (p.nom_produit && p.nom_produit.toLowerCase().includes(terme)) ||
                (p.description && p.description.toLowerCase().includes(terme)) ||
                (p.origine && p.origine.toLowerCase().includes(terme)) ||
                (p.categorie && p.categorie.toLowerCase().includes(terme))
            );
        })
        .sort((a, b) => {
            if (triChoisi === "prix-asc") return a.prix_ttc - b.prix_ttc;
            if (triChoisi === "prix-desc") return b.prix_ttc - a.prix_ttc;
            return 0;
        });

    const categories = ["Tous", "Café", "Thé", "Infusion", "Accessoire"];

    return (
        <div style={{ backgroundColor: "#faf8f5", minHeight: "100vh", paddingBottom: "60px" }}>

            {/* EN-TÊTE */}
            {/* EN-TÊTE BLEU NUIT */}
            <header style={{
                background: "linear-gradient(135deg, #0F171E 0%, #1A2530 100%)",
                color: "white", padding: "40px 5%"
            }}>
                <h1 style={{ fontSize: "32px", margin: "0 0 10px 0", fontWeight: "normal", fontFamily: "Georgia, serif", color: "#C5A059" }}>
                    La Collection
                </h1>
                <p style={{ margin: 0, fontSize: "16px", opacity: 0.9 }}>
                    Découvrez notre sélection complète de cafés de spécialité et de thés d'exception
                </p>
            </header>

            {/* CONTENEUR PRINCIPAL */}
            <div className="boutique-layout" style={{ display: "flex", gap: "30px", padding: "40px 5%", maxWidth: "1400px", margin: "0 auto", alignItems: "flex-start" }}>

                {/* FILTRES */}
                <aside className="boutique-sidebar" style={{
                    width: "220px", backgroundColor: "white", padding: "24px",
                    borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                    flexShrink: 0, position: "sticky", top: "90px",
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                        <svg width="18" height="18" fill="none" stroke="#b45309" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                        <h2 style={{ fontSize: "16px", margin: 0, color: "#333", fontFamily: "Georgia, serif" }}>Filtres</h2>
                    </div>

                    {/* Filtre Catégorie */}
                    <div style={{ marginBottom: "28px" }}>
                        <h3 style={{ fontSize: "13px", color: "#888", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Catégorie
                        </h3>
                        {categories.map((cat) => (
                            <label key={cat} style={{
                                display: "block", marginBottom: "10px", cursor: "pointer",
                                fontSize: "14px",
                                color: categorieChoisie === cat ? "#c0622a" : "#444",
                                fontWeight: categorieChoisie === cat ? "bold" : "normal",
                            }}>
                                <input
                                    type="radio"
                                    name="categorie"
                                    checked={categorieChoisie === cat}
                                    onChange={() => setCategorieChoisie(cat)}
                                    style={{ marginRight: "8px", accentColor: "#c0622a" }}
                                />
                                {cat === "Tous" ? "Tous les produits" : cat + "s"}
                            </label>
                        ))}
                    </div>

                    {/* Tri */}
                    <div>
                        <h3 style={{ fontSize: "13px", color: "#888", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Trier par
                        </h3>
                        <select
                            value={triChoisi}
                            onChange={(e) => setTriChoisi(e.target.value)}
                            style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #e5e7eb", outline: "none", cursor: "pointer", fontSize: "14px", fontFamily: "Georgia, serif" }}
                        >
                            <option value="pertinence">Pertinence</option>
                            <option value="prix-asc">Prix croissant</option>
                            <option value="prix-desc">Prix décroissant</option>
                        </select>
                    </div>
                </aside>

                {/* GRILLE PRODUITS */}
                <main style={{ flex: 1 }}>

                    {/* Bandeau de recherche active */}
                    {rechercheURL && !isLoading && (
                        <div style={{
                            background: "#fff8f3", border: "1px solid #f0d8c8",
                            borderRadius: "8px", padding: "12px 16px",
                            marginBottom: "20px", display: "flex",
                            justifyContent: "space-between", alignItems: "center",
                        }}>
                            <p style={{ margin: 0, fontSize: "14px", color: "#c0622a" }}>
                                🔍 Résultats pour : <strong>"{rechercheURL}"</strong>
                            </p>
                            <a href="/boutique" style={{ fontSize: "13px", color: "#aaa", textDecoration: "none" }}>
                                × Effacer
                            </a>
                        </div>
                    )}

                    {/* Compteur */}
                    {!isLoading && !error && (
                        <p style={{ color: "#6b7280", margin: "0 0 20px", fontSize: "14px" }}>
                            {produitsFiltres.length} produit{produitsFiltres.length > 1 ? "s" : ""} trouvé{produitsFiltres.length > 1 ? "s" : ""}
                        </p>
                    )}

                    {/* Erreur */}
                    {error && (
                        <div style={{ textAlign: "center", padding: "40px", backgroundColor: "white", borderRadius: "12px" }}>
                            <p style={{ color: "#c0320a" }}>⚠️ {error}</p>
                            <button onClick={() => window.location.reload()} style={{ padding: "10px 20px", marginTop: "10px", backgroundColor: "#c0622a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer" }}>
                                Réessayer
                            </button>
                        </div>
                    )}

                    {/* === ICI LA NOUVELLE GRILLE === */}
                    {!error && (
                        <div className="grille-produits">

                            {/* Skeletons */}
                            {isLoading && Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} style={{ backgroundColor: "white", padding: "16px", borderRadius: "12px" }}>
                                    <Skeleton height={180} style={{ borderRadius: "8px", marginBottom: "12px" }} />
                                    <Skeleton height={20} width="40%" style={{ marginBottom: "8px" }} />
                                    <Skeleton height={24} width="80%" style={{ marginBottom: "8px" }} />
                                    <Skeleton height={20} width="60%" style={{ marginBottom: "16px" }} />
                                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                                        <Skeleton height={30} width="30%" />
                                        <Skeleton height={30} width="40%" />
                                    </div>
                                </div>
                            ))}

                            {/* Produits */}
                            {!isLoading && produitsFiltres.map((produit) => (
                                <ProductCard key={produit.id} produit={produit} />
                            ))}

                            {/* Aucun résultat */}
                            {!isLoading && produitsFiltres.length === 0 && (
                                <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "60px 0", color: "#888" }}>
                                    <p style={{ fontSize: "18px", marginBottom: "10px" }}>
                                        {rechercheURL ? `Aucun résultat pour "${rechercheURL}"` : "Aucun produit dans cette catégorie."}
                                    </p>
                                    <a href="/boutique" style={{ color: "#c0622a", fontSize: "14px" }}>
                                        Voir tous les produits
                                    </a>
                                </div>
                            )}

                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default ProductList;