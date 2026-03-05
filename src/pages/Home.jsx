import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx"; // Utilise la carte produit !
import "../styles/Home.css";

function Home() {
    const { ajouterAuPanier } = useContext(CartContext);
    const [produits, setProduits] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");

    useEffect(() => {
        fetch("/api/articles")
            .then((res) => res.json())
            .then((donnees) => {
                setProduits(donnees.articles.slice(0, 4)); // Affiche 4 produits max sur l'accueil
                setChargement(false);
            })
            .catch((err) => {
                setErreur("Impossible de charger les produits.");
                setChargement(false);
            });
    }, []);

    return (
        <div style={{ fontFamily: "Georgia, serif", background: "#F8F5F0"}}>


            <div style={{
                background: "linear-gradient(135deg, #0F171E 0%, #1A2530 100%)",
                padding: "80px 20px", textAlign: "center", color: "white",
            }}>
                <h1 style={{ fontSize: "42px", fontWeight: "bold", marginBottom: "16px", fontFamily: "Georgia, serif", color: "#F8F5F0" }}>
                    L'Excellence du Café & L'Élégance du Thé
                </h1>
                <p style={{ fontSize: "16px", marginBottom: "32px", opacity: 0.8, fontStyle: "italic", color: "#D9D0C1" }}>
                    Des grands crus et des récoltes rares, sélectionnés pour les palais les plus exigeants.
                </p>
                <Link to="/boutique" className="bouton-anime" style={{
                    background: "#C5A059", color: "#1A2530", padding: "14px 28px",
                    borderRadius: "0px", fontWeight: "bold", textDecoration: "none",
                    fontSize: "13px", marginRight: "12px", display: "inline-block",
                    letterSpacing: "1px", textTransform: "uppercase"
                }}>
                    Explorer la Collection
                </Link>
                <Link to="/about" className="bouton-anime" style={{
                    color: "#C5A059", border: "1px solid #C5A059", padding: "13px 28px",
                    borderRadius: "0px", fontWeight: "bold", textDecoration: "none",
                    fontSize: "13px", display: "inline-block",
                    letterSpacing: "1px", textTransform: "uppercase"
                }}>
                    Notre Héritage
                </Link>
            </div>

            <div style={{ maxWidth: "1100px", margin: "60px auto", padding: "0 20px" }}>
                <h2 style={{ textAlign: "center", fontSize: "28px", marginBottom: "8px", color: "#1A2530" }}>Nos Univers d'Exception</h2>
                <p style={{ textAlign: "center", color: "#888", marginBottom: "36px", fontStyle: "italic" }}>Un voyage sensoriel à travers les terroirs les plus prestigieux</p>

                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                    <Link to="/boutique?categorie=Café" className="carte-categorie" style={{
                        flex: 1, minWidth: "280px", borderRadius: "0px", overflow: "hidden", position: "relative", height: "240px", display: "block", textDecoration: "none"
                    }}>
                        <img src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80" alt="Cafés" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(26,37,48,0.9))", padding: "20px", color: "white" }}>
                            <h3 style={{ fontSize: "20px", fontWeight: "bold", margin: 0, color: "#C5A059" }}>Grands Crus de Café</h3>
                            <p style={{ fontSize: "13px", opacity: 0.9, margin: "4px 0 0", color: "#F8F5F0" }}>Sélection rigoureuse des meilleurs terroirs</p>
                        </div>
                    </Link>

                    <Link to="/boutique?categorie=Thé" className="carte-categorie" style={{
                        flex: 1, minWidth: "280px", borderRadius: "0px", overflow: "hidden", position: "relative", height: "240px", display: "block", textDecoration: "none"
                    }}>
                        <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80" alt="Thés" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(26,37,48,0.9))", padding: "20px", color: "white" }}>
                            <h3 style={{ fontSize: "20px", fontWeight: "bold", margin: 0, color: "#C5A059" }}>Thés Rares & Prestigieux</h3>
                            <p style={{ fontSize: "13px", opacity: 0.9, margin: "4px 0 0", color: "#F8F5F0" }}>Collection de feuilles fines et infusions délicates</p>
                        </div>
                    </Link>
                </div>
            </div>

            <div style={{ background: "white", padding: "80px 20px", borderTop: "1px solid #eaeaea", borderBottom: "1px solid #eaeaea" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                    <h2 style={{ textAlign: "center", fontSize: "28px", marginBottom: "8px", color: "#1A2530" }}>Notre Sélection Privilège</h2>
                    <p style={{ textAlign: "center", color: "#888", marginBottom: "40px", fontStyle: "italic" }}>Les créations les plus prisées de notre Maison</p>

                    {chargement && <p style={{ textAlign: "center", color: "#888", padding: "40px 0" }}>Préparation de la collection...</p>}
                    {erreur && <p style={{ textAlign: "center", color: "#888", padding: "40px 0" }}>Notre collection est temporairement indisponible.</p>}

                    {!chargement && !erreur && (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "30px", marginBottom: "50px" }}>
                            {produits.map((produit) => (
                                <ProductCard key={produit.id} produit={produit} />
                            ))}
                        </div>
                    )}

                    <div style={{ textAlign: "center" }}>
                        <Link to="/boutique" className="bouton-anime" style={{
                            background: "#C5A059", color: "#1A2530", padding: "14px 36px",
                            borderRadius: "0px", fontWeight: "bold", textDecoration: "none",
                            fontSize: "13px", display: "inline-block", textTransform: "uppercase", letterSpacing: "1px"
                        }}>
                            Découvrir toute la Collection
                        </Link>
                    </div>
                </div>
            </div>

            <div style={{ background: "#1A2530", padding: "60px 20px" }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", gap: "30px", flexWrap: "wrap" }}>
                    <div style={styleCarteAvantageLuxe}>
                        <div style={{ fontSize: "32px", marginBottom: "16px" }}>✨</div>
                        <h4 style={styleTitreAvantageLuxe}>Excellence & Tradition</h4>
                        <p style={styleTexteAvantageLuxe}>Une sélection rigoureuse des plus grands crus pour une qualité inégalée.</p>
                    </div>
                    <div style={styleCarteAvantageLuxe}>
                        <div style={{ fontSize: "32px", marginBottom: "16px" }}>🛎️</div>
                        <h4 style={styleTitreAvantageLuxe}>Service Conciergerie</h4>
                        <p style={styleTexteAvantageLuxe}>Une livraison sur mesure et une expédition soignée, partout en France.</p>
                    </div>
                    <div style={styleCarteAvantageLuxe}>
                        <div style={{ fontSize: "32px", marginBottom: "16px" }}>🗝️</div>
                        <h4 style={styleTitreAvantageLuxe}>Privilège & Sécurité</h4>
                        <p style={styleTexteAvantageLuxe}>Des transactions strictement confidentielles et 100% sécurisées.</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

const styleCarteAvantageLuxe = { flex: 1, minWidth: "250px", background: "transparent", border: "1px solid rgba(197, 160, 89, 0.3)", padding: "40px 20px", textAlign: "center", color: "#F8F5F0", transition: "transform 0.3s ease" };
const styleTitreAvantageLuxe = { fontWeight: "normal", marginBottom: "12px", color: "#C5A059", textTransform: "uppercase", fontSize: "14px", letterSpacing: "1px" };
const styleTexteAvantageLuxe = { color: "#D9D0C1", fontSize: "13px", margin: 0, lineHeight: "1.6", fontStyle: "italic" };

export default Home;