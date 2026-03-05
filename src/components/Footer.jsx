import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer style={{
            background: "#1a1008",
            color: "white",
            padding: "50px 20px 20px",
            marginTop: "60px",
        }}>
            <div style={{
                maxWidth: "1100px",
                margin: "0 auto",
                display: "flex",
                gap: "40px",
                flexWrap: "wrap",
                marginBottom: "40px",
            }}>
                {/* Colonne 1 : Logo + description */}
                <div style={{ flex: 2, minWidth: "200px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                        <div style={{
                            width: "40px", height: "40px",
                            borderRadius: "50%",
                            background: "#c0622a",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "18px",
                        }}>
                            ☕
                        </div>
                        <span style={{ fontWeight: "bold", fontSize: "18px" }}>CafThé</span>
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", lineHeight: "1.7", margin: 0 }}>
                        Votre destination pour les meilleurs cafés et thés du monde entier.
                    </p>
                </div>

                {/* Colonne 2 : Navigation */}
                <div style={{ flex: 1, minWidth: "120px" }}>
                    <h4 style={{ fontSize: "15px", fontWeight: "bold", marginBottom: "16px", color: "white" }}>Navigation</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <Link to="/" style={styleLienFooter}>Accueil</Link>
                        <Link to="/boutique" style={styleLienFooter}>Boutique</Link>
                        <Link to="/about" style={styleLienFooter}>À propos</Link>
                        <Link to="/contact" style={styleLienFooter}>Contact</Link>
                    </div>
                </div>

                {/* Colonne 3 : Catégories */}
                <div style={{ flex: 1, minWidth: "120px" }}>
                    <h4 style={{ fontSize: "15px", fontWeight: "bold", marginBottom: "16px", color: "white" }}>Catégories</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <Link to="/café" style={styleLienFooter}>Cafés</Link>
                        <Link to="/thé" style={styleLienFooter}>Thés</Link>
                        <Link to="/accessoire" style={styleLienFooter}>Accessoires</Link>
                        {/* Page pas encore créée → grisée */}
                        <span style={{ ...styleLienFooter, opacity: 0.4, cursor: "default" }}>Coffrets cadeaux (bientôt)</span>
                    </div>
                </div>

                {/* Colonne 4 : Contact */}
                <div style={{ flex: 1, minWidth: "160px" }}>
                    <h4 style={{ fontSize: "15px", fontWeight: "bold", marginBottom: "16px", color: "white" }}>Contact</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", margin: 0 }}>✉ contact@cafthe.fr</p>
                        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", margin: 0 }}>📞 +33 1 23 45 67 88</p>
                        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", margin: 0 }}>📍 Paris, France</p>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div style={{
                maxWidth: "1100px",
                margin: "0 auto",
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "20px",
                textAlign: "center",
            }}>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", margin: 0 }}>
                    © 2026 CafThé. Tous droits réservés.
                </p>
            </div>
        </footer>
    );
}

const styleLienFooter = {
    color: "rgba(255,255,255,0.6)",
    textDecoration: "none",
    fontSize: "14px",
};