import React, { createContext, useState } from "react";

// 1. On crée le contexte
export const CartContext = createContext();

// 2. On crée le "Provider" (le distributeur de données)
export const CartProvider = ({ children }) => {
    // État qui contient tous les articles du panier
    const [panier, setPanier] = useState([]);

    // Fonction pour ajouter un produit
    const ajouterAuPanier = (produit) => {
        setPanier((panierActuel) => {
            // On vérifie si le produit est déjà dans le panier (grâce à son id)
            const produitExistant = panierActuel.find(item => item.id === produit.id);

            if (produitExistant) {
                // S'il y est déjà, on augmente juste la quantité
                return panierActuel.map(item =>
                    item.id === produit.id
                        ? { ...item, quantite: item.quantite + 1 }
                        : item
                );
            } else {
                // Sinon, on l'ajoute avec une quantité de 1
                return [...panierActuel, { ...produit, quantite: 1 }];
            }
        });
    };

    // Calcul du nombre total d'articles (pour la petite bulle rouge)
    const quantiteTotale = panier.reduce((total, item) => total + item.quantite, 0);

    return (
        <CartContext.Provider value={{ panier, ajouterAuPanier, quantiteTotale }}>
            {children}
        </CartContext.Provider>
    );
};