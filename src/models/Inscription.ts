// Classe modèle poirr une inscription à un évènement
export class Inscription {
    id: number;
    utilisateurId: number;
    utilisateurNom : String;
    evenementId: number;
    evenementTitre : String;
    dateInscription: Date;
    statut: string;
    constructor(id: number, utilisateurId: number, utilisateurNom: String, evenementId: number, eventNom: String, dateInscription: Date, statut: string) {
        this.id = id;
        this.utilisateurId = utilisateurId;
        this.utilisateurNom = utilisateurNom;
        this.evenementId = evenementId;
        this.evenementTitre = eventNom;
        this.dateInscription = dateInscription;
        this.statut = statut; // par exemple : "confirmé", "en attente", "annulé"
    }
}