import React, { useState } from "react";

export default function Contact() {
    // États pour le formulaire de contact
    const [nom, setNom] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [envoye, setEnvoye] = useState(false);

    // Fonction quand on clique sur "Envoyer"
    const handleEnvoyer = (e) => {
        e.preventDefault();
        // Ici, on pourrait connecter un vrai service d'envoi d'email plus tard
        setEnvoye(true);
        setTimeout(() => {
            setEnvoye(false);
            setNom(""); setEmail(""); setMessage("");
        }, 4000);
    };

    return (
        <div style={{ backgroundColor: "#faf8f5", minHeight: "100vh", paddingBottom: "60px", fontFamily: "Georgia, serif" }}>

            {/* EN-TÊTE */}
            <header style={{ backgroundColor: "#b45309", color: "white", padding: "60px 5%", textAlign: "center" }}>
                <h1 style={{ fontSize: "36px", margin: "0 0 16px 0", fontWeight: "normal" }}>Contactez-nous</h1>
                <p style={{ margin: 0, fontSize: "18px", opacity: 0.9, maxWidth: "700px", marginInline: "auto" }}>
                    Une question sur nos produits ? Un conseil de préparation ? Nous sommes là pour vous.
                </p>
            </header>

            <div style={{
                maxWidth: "1100px", margin: "0 auto", padding: "60px 20px",
                display: "flex", flexWrap: "wrap", gap: "40px"
            }}>

                {/* COLONNE GAUCHE : INFORMATIONS */}
                <div style={{ flex: "1", minWidth: "300px" }}>
                    <h2 style={{ color: "#3d1c08", fontSize: "24px", marginBottom: "20px" }}>Nos coordonnées</h2>
                    <p style={{ color: "#666", lineHeight: "1.6", marginBottom: "30px" }}>
                        N'hésitez pas à nous contacter ou à venir nous rendre visite dans notre boutique parisienne.
                        Notre équipe de passionnés se fera un plaisir de vous conseiller.
                    </p>

                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                            <div style={{ fontSize: "24px" }}>📍</div>
                            <div>
                                <strong style={{ color: "#333", display: "block" }}>Adresse</strong>
                                <span style={{ color: "#666" }}>12 rue des Arômes, 75000 Paris</span>
                            </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                            <div style={{ fontSize: "24px" }}>📞</div>
                            <div>
                                <strong style={{ color: "#333", display: "block" }}>Téléphone</strong>
                                <span style={{ color: "#666" }}>+33 1 23 45 67 88</span>
                            </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                            <div style={{ fontSize: "24px" }}>✉️</div>
                            <div>
                                <strong style={{ color: "#333", display: "block" }}>Email</strong>
                                <span style={{ color: "#666" }}>contact@cafthe.fr</span>
                            </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                            <div style={{ fontSize: "24px" }}>⏰</div>
                            <div>
                                <strong style={{ color: "#333", display: "block" }}>Horaires</strong>
                                <span style={{ color: "#666" }}>Du lundi au samedi, de 9h à 19h</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* COLONNE DROITE : FORMULAIRE */}
                <div style={{ flex: "1.5", minWidth: "300px", backgroundColor: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" }}>
                    <h2 style={{ color: "#3d1c08", fontSize: "24px", marginBottom: "20px" }}>Envoyez-nous un message</h2>

                    {envoye ? (
                        <div style={{ backgroundColor: "#dcfce7", color: "#166534", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
                            <strong>Message envoyé avec succès !</strong><br />
                            Nous vous répondrons dans les plus brefs délais.
                        </div>
                    ) : (
                        <form onSubmit={handleEnvoyer} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                            <div>
                                <label style={styleLabel}>Votre nom</label>
                                <input type="text" required value={nom} onChange={(e) => setNom(e.target.value)} style={styleInput} placeholder="Jean Dupont" />
                            </div>

                            <div>
                                <label style={styleLabel}>Votre email</label>
                                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={styleInput} placeholder="jean@email.com" />
                            </div>

                            <div>
                                <label style={styleLabel}>Votre message</label>
                                <textarea required value={message} onChange={(e) => setMessage(e.target.value)} style={{ ...styleInput, minHeight: "150px", resize: "vertical" }} placeholder="Comment pouvons-nous vous aider ?"></textarea>
                            </div>

                            <button type="submit" style={{
                                backgroundColor: "#c0622a", color: "white", border: "none",
                                padding: "14px", borderRadius: "8px", fontWeight: "bold",
                                fontSize: "16px", cursor: "pointer", marginTop: "10px"
                            }}>
                                Envoyer le message
                            </button>
                        </form>
                    )}
                </div>

            </div>
        </div>
    );
}

// Styles réutilisables pour le formulaire
const styleLabel = {
    display: "block",
    marginBottom: "8px",
    color: "#4a2e1a",
    fontWeight: "bold",
    fontSize: "14px"
};

const styleInput = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #e5e7eb",
    fontFamily: "inherit",
    fontSize: "15px",
    boxSizing: "border-box",
    outlineColor: "#c0622a"
};