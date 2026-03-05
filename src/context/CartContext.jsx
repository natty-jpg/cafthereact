import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [panier, setPanier] = useState([]);

    const ajouterAuPanier = (produit) => {
        setPanier((panierActuel) => {
            const produitExistant = panierActuel.find(item => item.id === produit.id);
            if (produitExistant) {
                return panierActuel.map(item =>
                    item.id === produit.id ? { ...item, quantite: item.quantite + 1 } : item
                );
            } else {
                return [...panierActuel, { ...produit, quantite: 1 }];
            }
        });
    };

    const diminuerQuantite = (id) => {
        setPanier((panierActuel) => {
            const produitExistant = panierActuel.find(item => item.id === id);
            if (produitExistant.quantite === 1) {
                return panierActuel.filter(item => item.id !== id);
            } else {
                return panierActuel.map(item =>
                    item.id === id ? { ...item, quantite: item.quantite - 1 } : item
                );
            }
        });
    };

    const supprimerDuPanier = (id) => {
        setPanier((panierActuel) => panierActuel.filter(item => item.id !== id));
    };

    const quantiteTotale = panier.reduce((total, item) => total + item.quantite, 0);

    const prixTotal = panier.reduce((total, item) => {
        const prix = item.prix_ttc || item.prix_HT || 0;
        return total + (prix * item.quantite);
    }, 0);

    return (
        <CartContext.Provider value={{
            panier, ajouterAuPanier, diminuerQuantite, supprimerDuPanier, quantiteTotale, prixTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};