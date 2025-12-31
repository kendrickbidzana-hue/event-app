// classe modèle pour un évènement
export class Evenement {
    id: number;
    titre: string;
    description: string;
    date: Date;
    lieu: string;
    categorie: string;
    capaciteMaximale: number;   
    participantsInscrits: number;
    statut: String;

    constructor(id: number, titre: string, description: string, date: Date, lieu: string, categorie: string, capaciteMaximale: number, statut: String) {
        this.id = id;
        this.titre = titre;
        this.description = description;
        this.date = date;
        this.lieu = lieu;
        this.categorie = categorie;
        this.capaciteMaximale = capaciteMaximale;
        this.participantsInscrits = 0; // initialement, aucun participant inscrit
        this.statut = statut;
    }
}

export default Evenement;