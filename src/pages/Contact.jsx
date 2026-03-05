import React, { useState } from "react";

const Contact = () => {
    const [envoye, setEnvoye] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setEnvoye(true);
        // Ici, vous pourrez ajouter la logique pour envoyer vraiment le message plus tard
    };

    return (
        <div style={{ fontFamily: "Georgia, serif", background: "linear-gradient(180deg, #FFFFFF 0%, #F5F2EB 100%)", minHeight: "100vh", paddingBottom: "80px" }}>

            {/* EN-TÊTE BLEU NUIT */}
            <header style={{
                background: "linear-gradient(135deg, #0F171E 0%, #1A2530 100%)",
                color: "white", padding: "80px 5%", textAlign: "center"
            }}>
                <h1 style={{ fontSize: "42px", margin: "0 0 15px 0", fontWeight: "normal", color: "#C5A059" }}>
                    La Conciergerie
                </h1>
                <p style={{ margin: "0 auto", fontSize: "18px", opacity: 0.9, maxWidth: "600px", fontStyle: "italic", color: "#D9D0C1" }}>
                    Notre équipe est à votre entière disposition pour répondre à toutes vos exigences.
                </p>
            </header>

            <div style={{ maxWidth: "1000px", margin: "60px auto 0", padding: "0 5%", display: "flex", flexWrap: "wrap", gap: "60px" }}>

                {/* BLOC COORDONNÉES */}
                <div style={{ flex: 1, minWidth: "300px" }}>
                    <h2 style={{ color: "#1A2530", fontSize: "24px", fontWeight: "normal", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
                        La Maison CafThé
                    </h2>
                    <div style={{ width: "40px", height: "2px", background: "#C5A059", marginBottom: "30px" }}></div>

                    <p style={{ color: "#555", lineHeight: "1.8", fontSize: "16px", marginBottom: "30px" }}>
                        Pour un conseil de dégustation, une commande spéciale ou un renseignement sur nos collections, n'hésitez pas à solliciter nos experts.
                    </p>

                    <div style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#1A2530", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 5px" }}>Adresse Prestigieuse</h4>
                        <p style={{ color: "#555", margin: 0, fontStyle: "italic" }}>12 Avenue des Champs-Élysées, 75008 Paris, France</p>
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#1A2530", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 5px" }}>Ligne Privilège</h4>
                        <p style={{ color: "#555", margin: 0, fontStyle: "italic" }}>+33 1 23 45 67 89</p>
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <h4 style={{ color: "#1A2530", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 5px" }}>Courrier Électronique</h4>
                        <p style={{ color: "#555", margin: 0, fontStyle: "italic" }}>conciergerie@cafthe-maison.com</p>
                    </div>
                </div>

                {/* BLOC FORMULAIRE */}
                <div style={{ flex: 1, minWidth: "300px", background: "white", padding: "40px", border: "1px solid #eaeaea", boxShadow: "0 10px 30px rgba(0,0,0,0.02)" }}>
                    <h3 style={{ color: "#1A2530", fontSize: "20px", fontWeight: "normal", marginBottom: "30px", textAlign: "center", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Écrivez-nous
                    </h3>

                    {envoye ? (
                        <div style={{ textAlign: "center", padding: "40px 0" }}>
                            <div style={{ fontSize: "40px", marginBottom: "15px" }}>✉️</div>
                            <h4 style={{ color: "#C5A059", fontSize: "18px", marginBottom: "10px" }}>Message transmis</h4>
                            <p style={{ color: "#555", fontStyle: "italic" }}>Notre conciergerie vous répondra dans les plus brefs délais.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                            <div>
                                <label style={labelStyle}>Nom complet</label>
                                <input type="text" required style={inputStyle} placeholder="Jean Dupont" />
                            </div>

                            <div>
                                <label style={labelStyle}>Adresse e-mail</label>
                                <input type="email" required style={inputStyle} placeholder="jean.dupont@email.com" />
                            </div>

                            <div>
                                <label style={labelStyle}>Sujet de votre demande</label>
                                <select style={inputStyle}>
                                    <option>Conseil de dégustation</option>
                                    <option>Suivi d'une commande</option>
                                    <option>Demande professionnelle</option>
                                    <option>Autre</option>
                                </select>
                            </div>

                            <div>
                                <label style={labelStyle}>Votre message</label>
                                <textarea required rows="5" style={{...inputStyle, resize: "vertical"}} placeholder="Comment pouvons-nous vous aider ?"></textarea>
                            </div>

                            <button type="submit" style={{
                                background: "#1A2530", color: "#C5A059", padding: "16px",
                                border: "none", fontSize: "12px", fontWeight: "bold",
                                cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px",
                                marginTop: "10px", transition: "background 0.3s"
                            }}>
                                Envoyer le message
                            </button>
                        </form>
                    )}
                </div>

            </div>
        </div>
    );
};

// Styles partagés pour le formulaire
const labelStyle = {
    display: "block",
    marginBottom: "8px",
    color: "#1A2530",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontWeight: "bold"
};

const inputStyle = {
    width: "100%",
    padding: "12px 15px",
    border: "1px solid #ddd",
    background: "#FAFAFA",
    color: "#333",
    fontFamily: "inherit",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box" // Très important pour que les champs ne débordent pas
};

export default Contact;