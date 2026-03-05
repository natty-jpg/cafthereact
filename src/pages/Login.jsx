import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    // Ce que l'utilisateur tape
    const [email, setEmail] = useState("");
    const [motDePasse, setMotDePasse] = useState("");

    // Messages
    const [erreur, setErreur] = useState("");
    const [chargement, setChargement] = useState(false);

    // ---- Quand on clique sur "Se connecter" ----
    const handleConnexion = async () => {

        // Vérification : champs remplis ?
        if (!email || !motDePasse) {
            setErreur("Veuillez remplir tous les champs.");
            return;
        }

        setChargement(true);
        setErreur("");

        try {
            // On envoie email + mdp (ton backend attend "mdp", pas "password")
            const reponse = await fetch("/api/clients/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include", // Important : pour que le cookie JWT soit bien sauvegardé
                body: JSON.stringify({
                    email: email,
                    mdp: motDePasse,   // ← ton backend attend "mdp"
                }),
            });

            const donnees = await reponse.json();

            if (!reponse.ok) {
                // Erreur renvoyée par le serveur (mauvais identifiants, etc.)
                setErreur(donnees.message || "Email ou mot de passe incorrect.");
            } else {
                // Connexion réussie → on redirige vers l'accueil
                navigate("/");
            }

        } catch (err) {
            setErreur("Impossible de se connecter au serveur.");
        }

        setChargement(false);
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "#faf8f5",
            fontFamily: "Georgia, serif",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
        }}>

            {/* ===== CARTE DE CONNEXION ===== */}
            <div style={{
                background: "white",
                borderRadius: "16px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                width: "100%",
                maxWidth: "420px",
                overflow: "hidden",
            }}>

                {/* Bandeau orange */}
                <div style={{
                    background: "linear-gradient(135deg, #3d1c08, #c0622a)",
                    padding: "36px 20px",
                    textAlign: "center",
                    color: "white",
                }}>
                    <div style={{ fontSize: "40px", marginBottom: "10px" }}>☕</div>
                    <h1 style={{ fontSize: "24px", fontWeight: "bold", margin: "0 0 6px" }}>
                        Connexion
                    </h1>
                    <p style={{ fontSize: "14px", opacity: 0.85, margin: 0 }}>
                        Accédez à votre compte Cal'the
                    </p>
                </div>

                {/* Formulaire */}
                <div style={{ padding: "32px" }}>

                    {/* Message d'erreur */}
                    {erreur && (
                        <div style={{
                            background: "#fff0ed",
                            border: "1px solid #f5c0b0",
                            borderRadius: "8px",
                            padding: "12px 16px",
                            color: "#c0320a",
                            fontSize: "14px",
                            marginBottom: "20px",
                        }}>
                            ⚠️ {erreur}
                        </div>
                    )}

                    {/* Champ Email */}
                    <div style={{ marginBottom: "18px" }}>
                        <label style={{ display: "block", fontWeight: "bold", fontSize: "13px", marginBottom: "6px", color: "#4a2e1a" }}>
                            Adresse email
                        </label>
                        <input
                            type="email"
                            placeholder="votre@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={styleChamp}
                        />
                    </div>

                    {/* Champ Mot de passe */}
                    <div style={{ marginBottom: "18px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                            <label style={{ fontWeight: "bold", fontSize: "13px", color: "#4a2e1a" }}>
                                Mot de passe
                            </label>
                            <Link to="/forgot-password" style={{ fontSize: "12px", color: "#c0622a", textDecoration: "none" }}>
                                Mot de passe oublié ?
                            </Link>
                        </div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={motDePasse}
                            onChange={(e) => setMotDePasse(e.target.value)}
                            style={styleChamp}
                        />
                    </div>

                    {/* Bouton Se connecter */}
                    <button
                        onClick={handleConnexion}
                        disabled={chargement}
                        style={{
                            width: "100%",
                            background: chargement ? "#d4956a" : "#c0622a",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            padding: "14px",
                            fontSize: "15px",
                            fontWeight: "bold",
                            cursor: chargement ? "not-allowed" : "pointer",
                            fontFamily: "Georgia, serif",
                            marginBottom: "20px",
                        }}
                    >
                        {chargement ? "Connexion en cours..." : "Se connecter"}
                    </button>

                    {/* Séparateur */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                        <div style={{ flex: 1, height: "1px", background: "#e8e0d8" }} />
                        <span style={{ fontSize: "12px", color: "#bbb" }}>ou</span>
                        <div style={{ flex: 1, height: "1px", background: "#e8e0d8" }} />
                    </div>

                    {/* Lien inscription */}
                    <p style={{ textAlign: "center", fontSize: "14px", color: "#666", margin: "0 0 12px" }}>
                        Pas encore de compte ?{" "}
                        <Link to="/register" style={{ color: "#c0622a", fontWeight: "bold", textDecoration: "none" }}>
                            Créer un compte
                        </Link>
                    </p>

                    {/* Retour accueil */}
                    <p style={{ textAlign: "center", margin: 0 }}>
                        <Link to="/" style={{ fontSize: "13px", color: "#aaa", textDecoration: "none" }}>
                            ← Retour à l'accueil
                        </Link>
                    </p>

                </div>
            </div>

        </div>
    );
}

const styleChamp = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "8px",
    border: "2px solid #e8e0d8",
    fontSize: "14px",
    fontFamily: "Georgia, serif",
    boxSizing: "border-box",
    outline: "none",
};

export default Login;