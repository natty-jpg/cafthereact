import React from "react";
import { Link } from "react-router-dom";

const About = () => {
    return (
        <div style={{ fontFamily: "Georgia, serif", background: "linear-gradient(180deg, #FFFFFF 0%, #F5F2EB 100%)", minHeight: "100vh", paddingBottom: "80px" }}>

            {/* EN-TÊTE BLEU NUIT */}
            <header style={{
                background: "linear-gradient(135deg, #0F171E 0%, #1A2530 100%)",
                color: "white", padding: "80px 5%", textAlign: "center"
            }}>
                <h1 style={{ fontSize: "42px", margin: "0 0 15px 0", fontWeight: "normal", color: "#C5A059" }}>
                    Notre Héritage
                </h1>
                <p style={{ margin: "0 auto", fontSize: "18px", opacity: 0.9, maxWidth: "600px", fontStyle: "italic", color: "#D9D0C1" }}>
                    L'art de l'excellence, de la sélection des terroirs jusqu'à la dégustation.
                </p>
            </header>

            <div style={{ maxWidth: "1000px", margin: "80px auto 0", padding: "0 5%" }}>

                {/* SECTION 1 : LA PHILOSOPHIE */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "50px", alignItems: "center", marginBottom: "80px" }}>
                    <div style={{ flex: 1, minWidth: "300px" }}>
                        <h2 style={{ color: "#1A2530", fontSize: "28px", fontWeight: "normal", marginBottom: "20px" }}>Une Quête de Perfection</h2>
                        <div style={{ width: "50px", height: "2px", background: "#C5A059", marginBottom: "20px" }}></div>
                        <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
                            Fondée sur la passion des grands crus, la Maison CafThé parcourt le monde à la recherche des récoltes les plus rares. Nous collaborons exclusivement avec des artisans passionnés, respectueux de leur terre et de leurs traditions.
                        </p>
                        <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
                            Chaque grain de café, chaque feuille de thé que nous sélectionnons raconte l'histoire d'un terroir d'exception.
                        </p>
                    </div>
                    <div style={{ flex: 1, minWidth: "300px" }}>
                        <img
                            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80"
                            alt="Plantation de café"
                            style={{ width: "100%", height: "400px", objectFit: "cover", border: "1px solid #eaeaea" }}
                        />
                    </div>
                </div>

                {/* SECTION 2 : LE SAVOIR-FAIRE */}
                <div style={{ display: "flex", flexWrap: "wrap-reverse", gap: "50px", alignItems: "center", marginBottom: "80px" }}>
                    <div style={{ flex: 1, minWidth: "300px" }}>
                        <img
                            src="https://images.unsplash.com/photo-1576092762791-dd9e2220c4af?w=800&q=80"
                            alt="Préparation du thé"
                            style={{ width: "100%", height: "400px", objectFit: "cover", border: "1px solid #eaeaea" }}
                        />
                    </div>
                    <div style={{ flex: 1, minWidth: "300px" }}>
                        <h2 style={{ color: "#1A2530", fontSize: "28px", fontWeight: "normal", marginBottom: "20px" }}>L'Artisanat Sublime</h2>
                        <div style={{ width: "50px", height: "2px", background: "#C5A059", marginBottom: "20px" }}></div>
                        <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
                            La torréfaction et l'assemblage sont des arts subtils qui exigent précision et intuition. Nos maîtres torréfacteurs et nos sommeliers du thé travaillent chaque jour pour sublimer les arômes naturels de nos produits.
                        </p>
                        <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px" }}>
                            Notre promesse : vous offrir une expérience de dégustation inoubliable, digne des plus grands palaces.
                        </p>
                    </div>
                </div>

                {/* BOUTON DE REDIRECTION */}
                <div style={{ textAlign: "center", marginTop: "60px" }}>
                    <Link to="/boutique" style={{
                        background: "#1A2530", color: "#C5A059", padding: "16px 40px",
                        border: "none", fontSize: "14px", fontWeight: "bold",
                        cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px",
                        textDecoration: "none", display: "inline-block"
                    }}>
                        Découvrir la Collection
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default About;