import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logique de connexion à insérer ici
        console.log("Connexion tentée avec :", email);
    };

    return (
        <div style={{ fontFamily: "Georgia, serif", background: "linear-gradient(180deg, #FFFFFF 0%, #F5F2EB 100%)", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 20px" }}>

            <div style={{ maxWidth: "450px", width: "100%", background: "white", padding: "50px 40px", border: "1px solid #eaeaea", boxShadow: "0 10px 40px rgba(0,0,0,0.04)" }}>

                <div style={{ textAlign: "center", marginBottom: "40px" }}>
                    <h1 style={{ fontSize: "28px", color: "#1A2530", fontWeight: "normal", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Compte Privilège
                    </h1>
                    <div style={{ width: "40px", height: "2px", background: "#C5A059", margin: "0 auto 15px" }}></div>
                    <p style={{ color: "#888", fontStyle: "italic", fontSize: "14px", margin: 0 }}>
                        Veuillez vous identifier pour accéder à votre espace
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
                    <div>
                        <label style={labelStyle}>Adresse e-mail</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={inputStyle}
                            placeholder="votre@email.com"
                        />
                    </div>

                    <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                            <label style={labelStyle}>Mot de passe</label>
                            <Link to="#" style={{ fontSize: "11px", color: "#C5A059", textDecoration: "none", fontStyle: "italic" }}>Oublié ?</Link>
                        </div>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={inputStyle}
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" style={{
                        background: "#1A2530", color: "#C5A059", padding: "16px",
                        border: "none", fontSize: "12px", fontWeight: "bold",
                        cursor: "pointer", textTransform: "uppercase", letterSpacing: "1px",
                        marginTop: "10px", transition: "background 0.3s", width: "100%"
                    }}>
                        S'identifier
                    </button>
                </form>

                <div style={{ textAlign: "center", marginTop: "30px", paddingTop: "30px", borderTop: "1px solid #eaeaea" }}>
                    <p style={{ color: "#555", fontSize: "14px", margin: "0 0 15px" }}>Vous n'avez pas encore de compte ?</p>
                    <Link to="/register" style={{
                        color: "#1A2530", fontSize: "12px", fontWeight: "bold", textDecoration: "none",
                        textTransform: "uppercase", letterSpacing: "1px", borderBottom: "1px solid #C5A059", paddingBottom: "3px"
                    }}>
                        Créer un compte
                    </Link>
                </div>

            </div>
        </div>
    );
};

// Styles partagés
const labelStyle = {
    display: "block", marginBottom: "8px", color: "#1A2530", fontSize: "11px",
    textTransform: "uppercase", letterSpacing: "1px", fontWeight: "bold"
};

const inputStyle = {
    width: "100%", padding: "14px 15px", border: "1px solid #ddd", background: "#FAFAFA",
    color: "#333", fontFamily: "inherit", fontSize: "14px", outline: "none", boxSizing: "border-box"
};

export default Login;