import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer style={{
            background: "#1A2530", // Le Bleu Nuit de la Maison
            color: "#D9D0C1",      // Un beige clair très doux pour le texte
            padding: "60px 5% 30px",
            fontFamily: "Georgia, serif",
            marginTop: "60px"
        }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px", marginBottom: "40px" }}>

                {/* SECTION 1 : LE LOGO ET LA DESCRIPTION */}
                <div style={{ flex: "1", minWidth: "250px" }}>
                    <Link to="/" style={{ display: "inline-block", textDecoration: "none", marginBottom: "20px" }}>

                        {/* VOTRE LOGO EST ICI 👇 */}
                        <img
                            src="/Images/Icons/logo.png"
                            alt="Logo CafThé"
                            style={{
                                width: "70px", height: "70px",
                                borderRadius: "50%", objectFit: "cover",
                                marginBottom: "10px", border: "2px solid #C5A059"
                            }}
                        />
                        <div style={{ fontSize: "24px", fontWeight: "bold" }}>
                            <span style={{ color: "#F8F5F0" }}>Caf</span>
                            <span style={{ color: "#C5A059" }}>Thé</span>
                        </div>
                    </Link>

                    <p style={{ lineHeight: "1.6", fontSize: "14px", opacity: 0.8 }}>
                        L'excellence du café et l'élégance du thé. Une sélection prestigieuse pour les palais les plus exigeants.
                    </p>
                </div>

                {/* SECTION 2 : LES LIENS DE LA MAISON */}
                <div style={{ flex: "1", minWidth: "200px" }}>
                    <h3 style={{ color: "#C5A059", fontSize: "18px", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
                        La Maison
                    </h3>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: "2.2", fontSize: "14px" }}>
                        <li><Link to="/about" style={{ color: "#D9D0C1", textDecoration: "none", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#C5A059"} onMouseOut={e => e.target.style.color = "#D9D0C1"}>Notre Héritage</Link></li>
                        <li><Link to="/boutique" style={{ color: "#D9D0C1", textDecoration: "none", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#C5A059"} onMouseOut={e => e.target.style.color = "#D9D0C1"}>La Collection</Link></li>
                        <li><Link to="/cart" style={{ color: "#D9D0C1", textDecoration: "none", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#C5A059"} onMouseOut={e => e.target.style.color = "#D9D0C1"}>Ma Sélection</Link></li>
                    </ul>
                </div>

                {/* SECTION 3 : LA CONCIERGERIE (CONTACT) */}
                <div style={{ flex: "1", minWidth: "200px" }}>
                    <h3 style={{ color: "#C5A059", fontSize: "18px", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Conciergerie
                    </h3>
                    <p style={{ margin: "0 0 10px 0", fontSize: "14px" }}>📍 12 Avenue des Champs-Élysées, Paris</p>
                    <p style={{ margin: "0 0 10px 0", fontSize: "14px" }}>📞 +33 1 23 45 67 89</p>
                    <p style={{ margin: "0 0 10px 0", fontSize: "14px" }}>✉️ contact@cafthe-maison.com</p>
                </div>
            </div>

            {/* COPYRIGHT */}
            <div style={{
                borderTop: "1px solid rgba(197, 160, 89, 0.2)", /* Ligne fine dorée */
                paddingTop: "20px",
                textAlign: "center",
                fontSize: "12px",
                opacity: 0.7
            }}>
                © {new Date().getFullYear()} Maison CafThé. Tous droits réservés.
            </div>
        </footer>
    );
};

export default Footer;