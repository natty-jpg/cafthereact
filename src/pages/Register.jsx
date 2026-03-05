import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    // Ce que l'utilisateur tape
    const [prenom, setPrenom] = useState("");
    const [nom, setNom] = useState("");
    const [email, setEmail] = useState("");
    const [motDePasse, setMotDePasse] = useState("");
    const [confirmMotDePasse, setConfirmMotDePasse] = useState("");

    // Messages
    const [erreur, setErreur] = useState("");
    const [succes, setSucces] = useState("");
    const [chargement, setChargement] = useState(false);

    // ---- Quand on clique sur "Créer mon compte" ----
    const handleInscription = async () => {

        // Vérification 1 : tous les champs sont remplis ?
        if (!prenom || !nom || !email || !motDePasse || !confirmMotDePasse) {
            setErreur("Veuillez remplir tous les champs.");
            return;
        }

        // Vérification 2 : l'email est valide ?
        if (!email.includes("@")) {
            setErreur("Veuillez entrer une adresse email valide.");
            return;
        }

        // Vérification 3 : mot de passe assez long ?
        if (motDePasse.length < 6) {
            setErreur("Le mot de passe doit contenir au moins 6 caractères.");
            return;
        }

        // Vérification 4 : les deux mots de passe sont identiques ?
        if (motDePasse !== confirmMotDePasse) {
            setErreur("Les mots de passe ne correspondent pas.");
            return;
        }

        setChargement(true);
        setErreur("");

        try {
            // On envoie les données au backend
            // Ton backend attend : nom, prenom, email, mdp  (voir ClientController.js ligne : const { nom, prenom, email, mdp } = req.body)
            const reponse = await fetch("/api/clients/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    nom: nom,         // ← ton backend attend "nom"
                    prenom: prenom,   // ← ton backend attend "prenom"
                    email: email,     // ← ton backend attend "email"
                    mdp: motDePasse,  // ← ton backend attend "mdp" (pas "password" !)
                }),
            });

            const donnees = await reponse.json();

            if (!reponse.ok) {
                // Erreur du serveur (ex: email déjà utilisé)
                setErreur(donnees.message || "Une erreur est survenue lors de l'inscription.");
            } else {
                // Inscription réussie !
                setSucces("Compte créé avec succès ! Redirection vers la connexion...");
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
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

            {/* ===== CARTE D'INSCRIPTION ===== */}
            <div style={{
                background: "white",
                borderRadius: "16px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                width: "100%",
                maxWidth: "460px",
                overflow: "hidden",
            }}>

                {/* Bandeau orange */}
                <div style={{
                    background: "linear-gradient(135deg, #3d1c08, #c0622a)",
                    padding: "32px 20px",
                    textAlign: "center",
                    color: "white",
                }}>
                    <div style={{ fontSize: "36px", marginBottom: "10px" }}>☕</div>
                    <h1 style={{ fontSize: "24px", fontWeight: "bold", margin: "0 0 6px" }}>
                        Créer un compte
                    </h1>
                    <p style={{ fontSize: "14px", opacity: 0.85, margin: 0 }}>
                        Rejoignez la communauté Cal'the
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

                    {/* Message de succès */}
                    {succes && (
                        <div style={{
                            background: "#f0fff4",
                            border: "1px solid #b0e8c0",
                            borderRadius: "8px",
                            padding: "12px 16px",
                            color: "#1a7a3a",
                            fontSize: "14px",
                            marginBottom: "20px",
                        }}>
                            ✅ {succes}
                        </div>
                    )}

                    {/* Prénom et Nom côte à côte */}
                    <div style={{ display: "flex", gap: "12px", marginBottom: "18px" }}>

                        <div style={{ flex: 1 }}>
                            <label style={{ display: "block", fontWeight: "bold", fontSize: "13px", marginBottom: "6px", color: "#4a2e1a" }}>
                                Prénom
                            </label>
                            <input
                                type="text"
                                placeholder="Jean"
                                value={prenom}
                                onChange={(e) => setPrenom(e.target.value)}
                                style={styleChamp}
                            />
                        </div>

                        <div style={{ flex: 1 }}>
                            <label style={{ display: "block", fontWeight: "bold", fontSize: "13px", marginBottom: "6px", color: "#4a2e1a" }}>
                                Nom
                            </label>
                            <input
                                type="text"
                                placeholder="Dupont"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                                style={styleChamp}
                            />
                        </div>

                    </div>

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
                        <label style={{ display: "block", fontWeight: "bold", fontSize: "13px", marginBottom: "6px", color: "#4a2e1a" }}>
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            placeholder="Minimum 6 caractères"
                            value={motDePasse}
                            onChange={(e) => setMotDePasse(e.target.value)}
                            style={styleChamp}
                        />
                    </div>

                    {/* Champ Confirmer mot de passe */}
                    <div style={{ marginBottom: "24px" }}>
                        <label style={{ display: "block", fontWeight: "bold", fontSize: "13px", marginBottom: "6px", color: "#4a2e1a" }}>
                            Confirmer le mot de passe
                        </label>
                        <input
                            type="password"
                            placeholder="Répétez votre mot de passe"
                            value={confirmMotDePasse}
                            onChange={(e) => setConfirmMotDePasse(e.target.value)}
                            style={{
                                ...styleChamp,
                                // Bordure rouge si les mots de passe ne correspondent pas
                                border: confirmMotDePasse && confirmMotDePasse !== motDePasse
                                    ? "2px solid #e05a2a"
                                    : "2px solid #e8e0d8",
                            }}
                        />
                        {/* Petit avertissement sous le champ */}
                        {confirmMotDePasse && confirmMotDePasse !== motDePasse && (
                            <p style={{ color: "#e05a2a", fontSize: "12px", margin: "5px 0 0" }}>
                                ⚠ Les mots de passe ne correspondent pas
                            </p>
                        )}
                    </div>

                    {/* Bouton Créer mon compte */}
                    <button
                        onClick={handleInscription}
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
                        {chargement ? "Création en cours..." : "Créer mon compte"}
                    </button>

                    {/* Séparateur */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                        <div style={{ flex: 1, height: "1px", background: "#e8e0d8" }} />
                        <span style={{ fontSize: "12px", color: "#bbb" }}>ou</span>
                        <div style={{ flex: 1, height: "1px", background: "#e8e0d8" }} />
                    </div>

                    {/* Lien connexion */}
                    <p style={{ textAlign: "center", fontSize: "14px", color: "#666", margin: "0 0 12px" }}>
                        Déjà un compte ?{" "}
                        <Link to="/login" style={{ color: "#c0622a", fontWeight: "bold", textDecoration: "none" }}>
                            Se connecter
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

export default Register;