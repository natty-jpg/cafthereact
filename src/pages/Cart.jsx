import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";

const Cart = () => {
    const { panier, ajouterAuPanier, diminuerQuantite, supprimerDuPanier, prixTotal } = useContext(CartContext);

    if (panier.length === 0) {
        return (
            <div style={{ padding: "80px 20px", textAlign: "center", minHeight: "60vh", fontFamily: "Georgia, serif", background: "#F8F5F0" }}>
                <div style={{ fontSize: "60px", marginBottom: "20px" }}>🛍️</div>
                <h2 style={{ color: "#1A2530", fontSize: "28px", fontWeight: "normal" }}>Votre sélection est vide</h2>
                <p style={{ color: "#888", marginBottom: "40px", fontSize: "16px", fontStyle: "italic" }}>Parcourez notre collection pour y ajouter des créations d'exception.</p>
                <Link to="/boutique" style={{
                    background: "#1A2530", color: "#C5A059", padding: "14px 28px",
                    borderRadius: "0px", textDecoration: "none", fontWeight: "bold", fontSize: "13px", textTransform: "uppercase", letterSpacing: "1px"
                }}>
                    Explorer la Collection
                </Link>
            </div>
        );
    }

    return (
        <div style={{ padding: "40px 5%", fontFamily: "Georgia, serif", background: "#F8F5F0", minHeight: "80vh" }}>
            <h1 style={{ color: "#1A2530", marginBottom: "30px", fontSize: "32px", fontWeight: "normal" }}>Ma Sélection Privilège</h1>

            <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", alignItems: "flex-start" }}>

                <div style={{ flex: "2", minWidth: "300px", background: "white", borderRadius: "0px", padding: "30px", border: "1px solid #eaeaea" }}>
                    {panier.map((item) => (
                        <div key={item.id} style={{
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            borderBottom: "1px solid #eaeaea", padding: "20px 0", flexWrap: "wrap", gap: "15px"
                        }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "20px", flex: 1, minWidth: "200px" }}>
                                <img
                                    src={item.images || item.image || `https://placehold.co/100x100/1A2530/C5A059?text=${encodeURIComponent(item.nom_produit)}`}
                                    alt={item.nom_produit}
                                    style={{ width: "90px", height: "90px", borderRadius: "0px", objectFit: "cover", border: "1px solid #eaeaea" }}
                                />
                                <div>
                                    <h3 style={{ margin: "0 0 8px", fontSize: "18px", color: "#1A2530", fontWeight: "normal" }}>{item.nom_produit}</h3>
                                    <p style={{ margin: 0, color: "#888", fontSize: "14px" }}>
                                        {Number(item.prix_ttc || item.prix_HT || 0).toFixed(2)} € / unité
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                                <div style={{ display: "flex", alignItems: "center", border: "1px solid #eaeaea", borderRadius: "0px" }}>
                                    <button onClick={() => diminuerQuantite(item.id)} style={{ background: "#F8F5F0", border: "none", padding: "10px 14px", cursor: "pointer", fontSize: "16px", color: "#1A2530" }}>-</button>
                                    <span style={{ padding: "0 15px", fontWeight: "bold", fontSize: "14px" }}>{item.quantite}</span>
                                    <button onClick={() => ajouterAuPanier(item)} style={{ background: "#F8F5F0", border: "none", padding: "10px 14px", cursor: "pointer", fontSize: "16px", color: "#1A2530" }}>+</button>
                                </div>

                                <div style={{ fontWeight: "bold", color: "#C5A059", fontSize: "18px", width: "90px", textAlign: "right" }}>
                                    {((item.prix_ttc || item.prix_HT || 0) * item.quantite).toFixed(2)} €
                                </div>

                                <button onClick={() => supprimerDuPanier(item.id)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "18px", opacity: 0.6, transition: "opacity 0.2s" }} onMouseOver={e => e.target.style.opacity = 1} onMouseOut={e => e.target.style.opacity = 0.6}>
                                    ✕
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ flex: "1", minWidth: "280px", background: "white", borderRadius: "0px", padding: "30px", border: "1px solid #eaeaea", position: "sticky", top: "100px" }}>
                    <h2 style={{ fontSize: "20px", color: "#1A2530", marginBottom: "20px", borderBottom: "1px solid #eaeaea", paddingBottom: "15px", fontWeight: "normal", textTransform: "uppercase", letterSpacing: "1px" }}>Résumé</h2>

                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px", color: "#555" }}>
                        <span>Sous-total</span>
                        <span>{prixTotal.toFixed(2)} €</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "14px", color: "#888" }}>
                        <span>Livraison Conciergerie</span>
                        <span>Calculé à l'étape suivante</span>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "30px", fontSize: "20px", fontWeight: "bold", color: "#C5A059", borderTop: "1px solid #eaeaea", paddingTop: "20px" }}>
                        <span>Total TTC</span>
                        <span>{prixTotal.toFixed(2)} €</span>
                    </div>

                    <button onClick={() => alert("La passerelle de paiement privée arrive bientôt.")} style={{
                        width: "100%", background: "#1A2530", color: "#C5A059", border: "none",
                        padding: "16px", borderRadius: "0px", fontSize: "13px", fontWeight: "bold",
                        cursor: "pointer", transition: "background 0.3s", textTransform: "uppercase", letterSpacing: "1px"
                    }}>
                        Valider Ma Sélection
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;