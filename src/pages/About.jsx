import React from "react";
import { Link } from "react-router-dom";

export default function About() {
    return (
        <div style={{ backgroundColor: "#faf8f5", minHeight: "100vh", paddingBottom: "60px", fontFamily: "Georgia, serif" }}>

            {/* EN-TÊTE */}
            <header style={{ backgroundColor: "#b45309", color: "white", padding: "60px 5%", textAlign: "center" }}>
                <h1 style={{ fontSize: "36px", margin: "0 0 16px 0", fontWeight: "normal" }}>Notre Histoire</h1>
                <p style={{ margin: 0, fontSize: "18px", opacity: 0.9, maxWidth: "700px", marginInline: "auto", lineHeight: "1.6" }}>
                    De la graine à la tasse, découvrez la passion qui anime CafThé depuis nos débuts.
                </p>
            </header>

            <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>

                {/* SECTION 1 : INTRODUCTION */}
                <section style={{ textAlign: "center", marginBottom: "60px" }}>
                    <h2 style={{ color: "#3d1c08", fontSize: "28px", marginBottom: "20px" }}>L'art de la dégustation</h2>
                    <p style={{ color: "#555", fontSize: "16px", lineHeight: "1.8", maxWidth: "800px", margin: "0 auto" }}>
                        CafThé est né d'une idée simple : rassembler les amateurs de boissons chaudes autour de produits d'exception.
                        Nous parcourons le monde à la recherche des meilleurs terroirs, des petits producteurs passionnés et des récoltes les plus fines
                        pour vous offrir un voyage gustatif inoubliable à chaque gorgée.
                    </p>
                </section>

                {/* SECTION 2 : NOS SPÉCIALITÉS (Grille) */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px", marginBottom: "60px" }}>

                    {/* Carte Café */}
                    <div style={{ backgroundColor: "white", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
                        <div style={{ fontSize: "40px", marginBottom: "15px" }}>☕</div>
                        <h3 style={{ color: "#c0622a", fontSize: "22px", marginBottom: "15px" }}>Nos Cafés</h3>
                        <p style={{ color: "#666", fontSize: "15px", lineHeight: "1.6" }}>
                            Torréfiés de manière artisanale, nos grains de café proviennent des plus hauts plateaux d'Éthiopie, de Colombie ou du Brésil.
                            Que vous aimiez les notes fruitées, chocolatées ou corsées, notre sélection réveillera vos sens.
                        </p>
                    </div>

                    {/* Carte Thé */}
                    <div style={{ backgroundColor: "white", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
                        <div style={{ fontSize: "40px", marginBottom: "15px" }}>🍵</div>
                        <h3 style={{ color: "#c0622a", fontSize: "22px", marginBottom: "15px" }}>Nos Thés</h3>
                        <p style={{ color: "#666", fontSize: "15px", lineHeight: "1.6" }}>
                            Thés verts du Japon, thés noirs de l'Inde ou thés blancs délicats de Chine : nos feuilles sont cueillies à la main
                            pour préserver tous leurs arômes et leurs bienfaits naturels. Un moment de pure sérénité.
                        </p>
                    </div>

                    {/* Carte Accessoires */}
                    <div style={{ backgroundColor: "white", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", textAlign: "center" }}>
                        <div style={{ fontSize: "40px", marginBottom: "15px" }}>🍯</div>
                        <h3 style={{ color: "#c0622a", fontSize: "22px", marginBottom: "15px" }}>Nos Accessoires</h3>
                        <p style={{ color: "#666", fontSize: "15px", lineHeight: "1.6" }}>
                            Le bon matériel fait toute la différence. Filtres V60, théières en fonte, mugs artisanaux ou moulins de précision :
                            nous vous équipons avec le meilleur pour sublimer vos préparations à la maison.
                        </p>
                    </div>
                </div>

                {/* BOUTON RETOUR BOUTIQUE */}
                <div style={{ textAlign: "center" }}>
                    <Link to="/boutique" style={{
                        display: "inline-block", backgroundColor: "#c0622a", color: "white",
                        padding: "14px 30px", borderRadius: "8px", textDecoration: "none",
                        fontWeight: "bold", fontSize: "16px", transition: "transform 0.2s"
                    }}>
                        Visiter la boutique
                    </Link>
                </div>

            </div>
        </div>
    );
}