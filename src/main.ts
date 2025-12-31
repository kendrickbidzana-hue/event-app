// Point d'entrée de l'application

import { Evenement } from './models/Evenement.js';
import { Utilisateur } from './models/Utilisateur.js';
import { Inscription } from './models/Inscription.js';

const STORAGE_KEY = 'table_donnees';

// Récupérer le tableau de données depuis le localStorage
function getTableau(): Evenement[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}
// Sauvegarder le tableau de données dans le localStorage
function saveTableau(tableau: Evenement[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tableau));
}

// Ajouter un évènement au tableau et sauvegarder
function ajouterEvenement(evenement: Evenement): void {
    const tableau = getTableau();
    tableau.push(evenement);
    saveTableau(tableau);
}

// Gestion du formulaire de création d'évènement
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulaire_création") as HTMLFormElement;
    if(form){
        form.addEventListener("submit", (event) => {
            let code = prompt("Entrer le code : ");
            if (code != '123'){
                alert("Code incorrect!\nSeul l'admin peut créer un évènement");
            }else{
                
                event.preventDefault();
                const evenement = new Evenement(
                getTableau().length + 1,
                (document.getElementById("eventTitle") as HTMLInputElement).value,
                (document.getElementById("eventDescription") as HTMLInputElement).value,
                new Date((document.getElementById("eventDate") as HTMLInputElement).value),
                (document.getElementById("eventLocation") as HTMLInputElement).value,
                (document.getElementById("eventCategory") as HTMLInputElement).value,
                parseInt((document.getElementById("eventCapacity") as HTMLInputElement).value, 10),
                '',
            );
            if(evenement.date <= new Date()){
                evenement.statut = 'Passsé'
            }else{
                evenement.statut = 'A venir'
            }
            ajouterEvenement(evenement);
            alert("Évènement créé !");
            form.reset();
        }
        });
    }
});


// Afficher les évènements dans le tableau de la page ListerEvenement.html
function afficherEvenements(): void {
    let tableauEvenements : Evenement[] = getTableau();
    const tableauHTML = document.getElementById('table_event') as HTMLTableElement;
    if (tableauHTML) {
        const tbody = tableauHTML.getElementsByTagName('tbody')[0];
        tbody.innerHTML = '';
        tableauEvenements.forEach((evenement) => {
            const ligne = tbody.insertRow();
            ligne.insertCell(0).innerText = evenement.titre;
            ligne.insertCell(1).innerText = evenement.description;
            ligne.insertCell(2).innerText = evenement.date.toString();
            ligne.insertCell(3).innerText = evenement.lieu;
            ligne.insertCell(4).innerText = evenement.categorie;
            ligne.insertCell(5).innerText = evenement.capaciteMaximale.toString();
            ligne.insertCell(6).innerText = evenement.participantsInscrits.toString();
            ligne.insertCell(7).innerText = evenement.statut.toString();
        });
    }
}

// Appeler la fonction pour afficher les évènements lors du chargement de la page ListerEvenement.html
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.endsWith('ListerEvenement.html')) {
        afficherEvenements();
    }
    // Filtrer les évènements par catégorie
    const boutonFiltrer = document.getElementById('bouton_filtrer') as HTMLButtonElement;
    if(boutonFiltrer){
        boutonFiltrer.addEventListener('click', () => {
            const categorie = (document.getElementById('filtre_categorie') as HTMLInputElement).value;
            const tableauEvenements : Evenement[] = getTableau();
            
            const tableauHTML = document.getElementById('table_event') as HTMLTableElement;
            if (tableauHTML) {
                const tbody = tableauHTML.getElementsByTagName('tbody')[0];
                tbody.innerHTML = '';
                tableauEvenements.forEach((evenement) => {
                    if (evenement.categorie === categorie) {
                    const ligne = tbody.insertRow();
                    ligne.insertCell(0).innerText = evenement.titre;
                    ligne.insertCell(1).innerText = evenement.description;
                    ligne.insertCell(2).innerText = evenement.date.toString();
                    ligne.insertCell(3).innerText = evenement.lieu;
                    ligne.insertCell(4).innerText = evenement.categorie;
                    ligne.insertCell(5).innerText = evenement.capaciteMaximale.toString();
                    ligne.insertCell(6).innerText = evenement.participantsInscrits.toString();
                    ligne.insertCell(7).innerText = evenement.statut.toString();

                }else if (categorie === ""){ {
                    const ligne = tbody.insertRow();
                    ligne.insertCell(0).innerText = evenement.titre;
                        ligne.insertCell(1).innerText = evenement.description;
                        ligne.insertCell(2).innerText = evenement.date.toString();
                        ligne.insertCell(3).innerText = evenement.lieu;
                        ligne.insertCell(4).innerText = evenement.categorie;
                        ligne.insertCell(5).innerText = evenement.capaciteMaximale.toString();
                        ligne.insertCell(6).innerText = evenement.participantsInscrits.toString();
                        ligne.insertCell(7).innerText = evenement.statut.toString();
                    }
                }
            });
        }
    });
    }
    });



// =================================  Inscription utilisateur ================================================== //

const USER_STORAGE_KEY = 'table_utilisateurs';
// Récupérer le tableau d'utilisateur depuis le localStorage
function getUtilisateurs(): Utilisateur[] {
    const data = localStorage.getItem('table_utilisateurs');
    return data ? JSON.parse(data) : [];
}
// Sauvegarder le tableau d'utilisateur dans le localStorage
function saveUtilisateurs(utilisateurs: Utilisateur[]): void {
    localStorage.setItem('table_utilisateurs', JSON.stringify(utilisateurs));
}
// Ajouter un utilisateur au tableau et sauvegarder
function ajouterUtilisateur(utilisateur: Utilisateur): void {
    const utilisateurs = getUtilisateurs();
    utilisateurs.push(utilisateur);
    saveUtilisateurs(utilisateurs);
}

const ISCRIPTION_STORAGE_KEY = 'table_inscription';
// Récupérer le tableau d'utilisateur depuis le localStorage
function getInscription(): Inscription[]{
    const data = localStorage.getItem('table_inscription');
    return data ? JSON.parse(data) : [];
}
// Sauvegarder le tableau d'utilisateur dans le localStorage
function saveInscription(inscription: Inscription[]): void {
    localStorage.setItem('table_inscription', JSON.stringify(inscription));
}
// Ajouter un utilisateur au tableau et sauvegarder
function ajouterInscription(inscription: Inscription): void {
    const inscriptions = getInscription();
    inscriptions.push(inscription);
    saveInscription(inscriptions);
}

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("Inscrire.html")) {
        const selectEvenement = document.getElementById("eventChoice") as HTMLSelectElement;
        if(selectEvenement){
            const tableauEvenements : Evenement[] = getTableau();
            tableauEvenements.forEach((evenement) => {
                const option = document.createElement("option");
                option.value = evenement.id.toString();
                option.text = evenement.titre;
                selectEvenement.add(option);
            });
        };

        const formInscription = document.getElementById("formulaire_inscription") as HTMLFormElement;
        if(formInscription){

            formInscription.addEventListener("submit", (event) => {
                event.preventDefault();
            const nom = (document.getElementById("username") as HTMLInputElement).value;
            const mail = (document.getElementById("email") as HTMLInputElement).value;
            const password = (document.getElementById("password") as HTMLInputElement).value;
            const event_choice =(document.getElementById("eventChoice") as HTMLSelectElement).value;
            const utilisateur = new Utilisateur(getUtilisateurs().length + 1, nom, mail, password);
            // Enregistrement de l'utilisateur
                // Vérification de doublons pour l'évènement choisi
                    const tableau_Utilisateurs : Utilisateur[] = getUtilisateurs();
                    const tableauEvenements: Evenement[] = getTableau();
                    const table_inscription: Inscription[] = getInscription();
                    let doublon = false

                    if (tableau_Utilisateurs.some(u => u.nom === nom || u.email === mail)) {
                         alert("Nom ou Mail déjà utilisé !");
                        return;
                    }
                    const evenement = tableauEvenements.find(e => e.id.toString() === event_choice);
                     if (!evenement) return;

                    if (new Date(evenement.date) < new Date()) {
                        alert("Évènement terminé !");
                        return;
                    }

                    if (evenement.participantsInscrits >= evenement.capaciteMaximale) {
                        alert("Évènement complet");
                        return;
                    }

                    ajouterUtilisateur(utilisateur);

                    const inscription = new Inscription(
                        getInscription().length + 1,
                        utilisateur.id,
                        utilisateur.nom,
                        evenement.id,
                        evenement.titre,
                        new Date(),
                        "Confirmé"
                    );
                    ajouterInscription(inscription);
                    evenement.participantsInscrits++;
                    saveTableau(tableauEvenements);
                    alert(`Utilisateur ${utilisateur.nom} inscrit à ${evenement.titre}`);
                    formInscription.reset();
                    });
                }}
            })


// Lister les Utilisateurs
function afficherUtilisateur(): void{
    let tableauUtilisateur : Utilisateur[] = getUtilisateurs();
    const tableauHTML = document.getElementById('table_user') as HTMLTableElement;
    if (tableauHTML) {
        const tbody = tableauHTML.getElementsByTagName('tbody')[0];
        tbody.innerHTML = '';
        tableauUtilisateur.forEach((user) => {
            const ligne = tbody.insertRow();
            ligne.insertCell(0).innerText = user.id.toString();
            ligne.insertCell(1).innerText = user.nom;
            ligne.insertCell(2).innerText = user.email;
            ligne.insertCell(3).innerText = user.evenementsInscrits.toString();           
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.endsWith('ListerUtilisateur.html')) {
        afficherUtilisateur();
    }
});

// Lister les Inscriptions
function afficherInscription(): void{
    let tableauInscription : Inscription[] = getInscription();
    const tableauHTML = document.getElementById('table_inscription') as HTMLTableElement;
    if (tableauHTML) {
        const tbody = tableauHTML.getElementsByTagName('tbody')[0];
        tbody.innerHTML = '';
        tableauInscription.forEach((inscription) => {
            const ligne = tbody.insertRow();
            ligne.insertCell(0).innerText = inscription.id.toString();
            ligne.insertCell(1).innerText = inscription.utilisateurNom.toString();
            ligne.insertCell(2).innerText = inscription.evenementTitre.toString();
            ligne.insertCell(3).innerText = inscription.dateInscription.toString();
            ligne.insertCell(4).innerText = inscription.statut.toString();
        });
    }
}
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.endsWith('ListerInscription.html')) {
        afficherInscription();
    }
});

// Vider les tableaux de données (pour les tests)
function viderUtilisateur(): void {
    localStorage.removeItem(USER_STORAGE_KEY);
}
// Vider les tableaux de données (pour les tests)
function viderinscription(): void {
    localStorage.removeItem(ISCRIPTION_STORAGE_KEY);
}
// Vider les tableaux de données (pour les tests)
function viderTableau(): void {
    localStorage.removeItem(STORAGE_KEY);
}
// viderTableau();
// viderUtilisateur();
// viderinscription();



// ============================================================= PAGE DETAIL POUR LES EVENEMENTS ===================================================


document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("DetailEvenement.html")) {
        const selectEvenement = document.getElementById("info_evenement") as HTMLSelectElement;
        if(selectEvenement){
            const tableauEvenements : Evenement[] = getTableau();
            tableauEvenements.forEach((evenement) => {
                const option = document.createElement("option");
                option.value = evenement.id.toString();
                option.text = evenement.titre;
                selectEvenement.add(option);
            });
        };

        const boutonDetail = document.getElementById('bouton_filtre_detail') as HTMLButtonElement;
        if(boutonDetail){
        boutonDetail.addEventListener('click', () => {
            const categorie = (document.getElementById('info_evenement') as HTMLInputElement).value;
            const tableauEvenements : Evenement[] = getTableau();
            const tableauHTML = document.getElementById('table_info_event') as HTMLTableElement;
            if (tableauHTML) {
                const tbody = tableauHTML.getElementsByTagName('tbody')[0];
                tbody.innerHTML = '';

                tableauEvenements.forEach((evenement) => {
                    if (evenement.id.toString() == categorie.toString()) {
                    const ligne = tbody.insertRow();
                    ligne.insertCell(0).innerText = evenement.id.toString();
                    ligne.insertCell(1).innerText = evenement.titre;
                    ligne.insertCell(2).innerText = evenement.description;
                    ligne.insertCell(3).innerText = evenement.date.toString();
                    ligne.insertCell(4).innerText = evenement.lieu;
                    ligne.insertCell(5).innerText = evenement.categorie;
                    ligne.insertCell(6).innerText = evenement.capaciteMaximale.toString();
                    ligne.insertCell(7).innerText = evenement.participantsInscrits.toString();
                    ligne.insertCell(8).innerText = evenement.statut.toString();
                    }
                })
            }
        
            const tableauInscrit = document.getElementById('table_info_participant') as HTMLTableElement;
            const table_utilisateurs : Utilisateur[] = getUtilisateurs();
            if (tableauInscrit) {
                const tbody = tableauInscrit.getElementsByTagName('tbody')[0];
                const tabId: number[] = [];
                const table_inscription: Inscription[] = getInscription();
                table_inscription.forEach((i) => {
                    if ( i.evenementId.toString() == categorie.toString()){
                        tabId.push(i.utilisateurId)
                    }
                })

                tbody.innerHTML = '';
                table_utilisateurs.forEach((user) => {
                    if (tabId.includes(user.id)) {
                    const ligne = tbody.insertRow();
                    ligne.insertCell(0).innerText = user.id.toString();
                    ligne.insertCell(1).innerText = user.nom;
                    ligne.insertCell(2).innerText = user.email;
                    ligne.insertCell(3).innerText = 'inscrit'
                    }
                })
            }
        })
        }
    }
});
