import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css"; // <-- IMPORT DU FICHIER D'ANIMATIONS !

// ---- LA PAGE HOME ----
function Home() {

    const [produits, setProduits] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");

    useEffect(() => {
        fetch("/api/articles")
            .then((res) => res.json())
            .then((donnees) => {
                setProduits(donnees.articles.slice(0, 6));
                setChargement(false);
            })
            .catch((err) => {
                setErreur("Impossible de charger les produits.");
                setChargement(false);
            });
    }, []);

    return (
        <div style={{ fontFamily: "Georgia, serif", background: "#faf8f5" }}>

            {/* ===== BANNIÈRE DU HAUT (HERO) ===== */}
            <div style={{
                background: "linear-gradient(135deg, #3d1c08, #c0622a)",
                padding: "80px 20px",
                textAlign: "center",
                color: "white",
            }}>
                <h1 style={{ fontSize: "42px", fontWeight: "bold", marginBottom: "16px" }}>
                    Découvrez les Meilleurs Cafés et Thés du Monde
                </h1>

                <p style={{ fontSize: "16px", marginBottom: "32px", opacity: 0.85 }}>
                    Une sélection premium soigneusement choisie pour les connaisseurs.
                </p>

                {/* Bouton 1 avec animation */}
                <Link
                    to="/boutique"
                    className="bouton-anime"
                    style={{
                        background: "white", color: "#c0622a", padding: "14px 28px",
                        borderRadius: "8px", fontWeight: "bold", textDecoration: "none",
                        fontSize: "15px", marginRight: "12px", display: "inline-block"
                    }}
                >
                    Découvrir la boutique
                </Link>

                {/* Bouton 2 avec animation */}
                <Link
                    to="/about"
                    className="bouton-anime"
                    style={{
                        color: "white", border: "2px solid white", padding: "12px 28px",
                        borderRadius: "8px", fontWeight: "bold", textDecoration: "none",
                        fontSize: "15px", display: "inline-block"
                    }}
                >
                    En savoir plus
                </Link>
            </div>

            {/* ===== SECTION CATÉGORIES ===== */}
            <div style={{ maxWidth: "1100px", margin: "60px auto", padding: "0 20px" }}>

                <h2 style={{ textAlign: "center", fontSize: "28px", marginBottom: "8px" }}>
                    Nos Catégories
                </h2>
                <p style={{ textAlign: "center", color: "#888", marginBottom: "36px" }}>
                    Cafés et thés du monde entier
                </p>

                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>

                    {/* Carte Cafés avec animation de zoom */}
                    <div className="carte-categorie" style={{
                        flex: 1, minWidth: "280px", borderRadius: "12px",
                        overflow: "hidden", position: "relative", height: "240px",
                    }}>
                        <img
                            src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80"
                            alt="Cafés"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div style={{
                            position: "absolute", bottom: 0, left: 0, right: 0,
                            background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
                            padding: "20px", color: "white",
                        }}>
                            <h3 style={{ fontSize: "20px", fontWeight: "bold", margin: 0 }}>Cafés Premium</h3>
                            <p style={{ fontSize: "13px", opacity: 0.85, margin: "4px 0 0" }}>
                                Sélection de cafés d'exception du monde entier
                            </p>
                        </div>
                    </div>

                    {/* Carte Thés avec animation de zoom */}
                    <div className="carte-categorie" style={{
                        flex: 1, minWidth: "280px", borderRadius: "12px",
                        overflow: "hidden", position: "relative", height: "240px",
                    }}>
                        <img
                            src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80"
                            alt="Thés"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div style={{
                            position: "absolute", bottom: 0, left: 0, right: 0,
                            background: "linear-gradient(transparent, rgba(0,0,0,0.75))",
                            padding: "20px", color: "white",
                        }}>
                            <h3 style={{ fontSize: "20px", fontWeight: "bold", margin: 0 }}>Thés Raffinés</h3>
                            <p style={{ fontSize: "13px", opacity: 0.85, margin: "4px 0 0" }}>
                                Collection de thés fins et infusions artisanales
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* ===== SECTION PRODUITS VEDETTES ===== */}
            <div style={{ background: "white", padding: "60px 20px" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

                    <h2 style={{ textAlign: "center", fontSize: "28px", marginBottom: "8px" }}>
                        Produits Vedettes
                    </h2>
                    <p style={{ textAlign: "center", color: "#888", marginBottom: "40px" }}>
                        Nos produits les plus appréciés
                    </p>

                    {chargement && <p style={{ textAlign: "center", color: "#888", padding: "40px 0" }}>Chargement des produits...</p>}
                    {erreur && <p style={{ textAlign: "center", color: "#c0320a", padding: "40px 0" }}>⚠️ {erreur}</p>}

                    {!chargement && !erreur && (
                        <div style={{
                            display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                            gap: "20px", marginBottom: "36px",
                        }}>
                            {produits.map((produit) => (
                                // Carte Produit avec animation de soulèvement
                                <div
                                    key={produit.id}
                                    className="carte-animee"
                                    style={{
                                        background: "#faf8f5", borderRadius: "12px",
                                        overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                                    }}
                                >
                                    <img
                                        src={produit.images}
                                        alt={produit.nom_produit}
                                        style={{ width: "100%", height: "160px", objectFit: "cover" }}
                                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80"; }}
                                    />
                                    <div style={{ padding: "12px" }}>
                                        <p style={{ fontSize: "12px", color: "#888", margin: "0 0 4px" }}>{produit.categorie}</p>
                                        <h4 style={{ fontSize: "14px", fontWeight: "bold", margin: "0 0 10px" }}>{produit.nom_produit}</h4>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            <span style={{ fontSize: "16px", fontWeight: "bold", color: "#c0622a" }}>{produit.prix_ttc} €</span>

                                            {/* Bouton Ajouter avec animation */}
                                            <button className="bouton-anime" style={{
                                                background: "#c0622a", color: "white", border: "none",
                                                borderRadius: "8px", padding: "6px 12px", fontSize: "12px",
                                                fontWeight: "bold", cursor: "pointer",
                                            }}>
                                                🛒 Ajouter
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <div style={{ textAlign: "center" }}>
                        <Link
                            to="/boutique"
                            className="bouton-anime"
                            style={{
                                background: "#c0622a", color: "white", padding: "14px 36px",
                                borderRadius: "8px", fontWeight: "bold", textDecoration: "none",
                                fontSize: "15px", display: "inline-block"
                            }}
                        >
                            Voir tous les produits
                        </Link>
                    </div>

                </div>
            </div>

            {/* ===== SECTION 3 AVANTAGES ===== */}
            <div style={{ maxWidth: "1100px", margin: "60px auto", padding: "0 20px" }}>
                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>

                    {/* Cartes avantages avec animation */}
                    <div className="carte-animee" style={styleCarteAvantage}>
                        <div style={{ fontSize: "32px", marginBottom: "12px" }}>⭐</div>
                        <h4 style={{ fontWeight: "bold", marginBottom: "8px" }}>Qualité Premium</h4>
                        <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>Sélection rigoureuse des meilleurs produits</p>
                    </div>

                    <div className="carte-animee" style={styleCarteAvantage}>
                        <div style={{ fontSize: "32px", marginBottom: "12px" }}>⚡</div>
                        <h4 style={{ fontWeight: "bold", marginBottom: "8px" }}>Livraison Rapide</h4>
                        <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>Expédition sous 24h partout en France</p>
                    </div>

                    <div className="carte-animee" style={styleCarteAvantage}>
                        <div style={{ fontSize: "32px", marginBottom: "12px" }}>🔒</div>
                        <h4 style={{ fontWeight: "bold", marginBottom: "8px" }}>Paiement Sécurisé</h4>
                        <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>Transactions 100% sécurisées et protégées</p>
                    </div>

                </div>
            </div>

        </div>
    );
}

const styleCarteAvantage = {
    flex: 1,
    minWidth: "200px",
    background: "white",
    borderRadius: "12px",
    padding: "28px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
};

export default Home;