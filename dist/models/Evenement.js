export class Evenement {
    constructor(id, titre, description, date, lieu, categorie, capaciteMaximale, statut) {
        this.id = id;
        this.titre = titre;
        this.description = description;
        this.date = date;
        this.lieu = lieu;
        this.categorie = categorie;
        this.capaciteMaximale = capaciteMaximale;
        this.participantsInscrits = 0;
        this.statut = statut;
    }
}
export default Evenement;
//# sourceMappingURL=Evenement.js.map