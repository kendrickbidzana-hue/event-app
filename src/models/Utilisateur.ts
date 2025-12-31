// Classe modèle pour représenter un utilisateur
export class Utilisateur {
    id: number;
    nom: string;
    email: string;
    motDePasse: string;
    evenementsInscrits: number;

    constructor(id: number, nom: string, email: string, motDePasse: string) {
        this.id = id;
        this.nom = nom;
        this.email = email;
        this.motDePasse = motDePasse;
        this.evenementsInscrits = 0; // initialement, aucun évènement inscrit
    }
}