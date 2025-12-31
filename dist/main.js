import { Evenement } from './models/Evenement.js';
import { Utilisateur } from './models/Utilisateur.js';
import { Inscription } from './models/Inscription.js';
const STORAGE_KEY = 'table_donnees';
function getTableau() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}
function saveTableau(tableau) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tableau));
}
function ajouterEvenement(evenement) {
    const tableau = getTableau();
    tableau.push(evenement);
    saveTableau(tableau);
}
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulaire_création");
    if (form) {
        form.addEventListener("submit", (event) => {
            let code = prompt("Entrer le code : ");
            if (code != '123') {
                alert("Code incorrect!\nSeul l'admin peut créer un évènement");
            }
            else {
                event.preventDefault();
                const evenement = new Evenement(getTableau().length + 1, document.getElementById("eventTitle").value, document.getElementById("eventDescription").value, new Date(document.getElementById("eventDate").value), document.getElementById("eventLocation").value, document.getElementById("eventCategory").value, parseInt(document.getElementById("eventCapacity").value, 10), '');
                if (evenement.date <= new Date()) {
                    evenement.statut = 'Passsé';
                }
                else {
                    evenement.statut = 'A venir';
                }
                ajouterEvenement(evenement);
                alert("Évènement créé !");
                form.reset();
            }
        });
    }
});
function afficherEvenements() {
    let tableauEvenements = getTableau();
    const tableauHTML = document.getElementById('table_event');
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
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.endsWith('ListerEvenement.html')) {
        afficherEvenements();
    }
    const boutonFiltrer = document.getElementById('bouton_filtrer');
    if (boutonFiltrer) {
        boutonFiltrer.addEventListener('click', () => {
            const categorie = document.getElementById('filtre_categorie').value;
            const tableauEvenements = getTableau();
            const tableauHTML = document.getElementById('table_event');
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
                    }
                    else if (categorie === "") {
                        {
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
const USER_STORAGE_KEY = 'table_utilisateurs';
function getUtilisateurs() {
    const data = localStorage.getItem('table_utilisateurs');
    return data ? JSON.parse(data) : [];
}
function saveUtilisateurs(utilisateurs) {
    localStorage.setItem('table_utilisateurs', JSON.stringify(utilisateurs));
}
function ajouterUtilisateur(utilisateur) {
    const utilisateurs = getUtilisateurs();
    utilisateurs.push(utilisateur);
    saveUtilisateurs(utilisateurs);
}
const ISCRIPTION_STORAGE_KEY = 'table_inscription';
function getInscription() {
    const data = localStorage.getItem('table_inscription');
    return data ? JSON.parse(data) : [];
}
function saveInscription(inscription) {
    localStorage.setItem('table_inscription', JSON.stringify(inscription));
}
function ajouterInscription(inscription) {
    const inscriptions = getInscription();
    inscriptions.push(inscription);
    saveInscription(inscriptions);
}
document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("Inscrire.html")) {
        const selectEvenement = document.getElementById("eventChoice");
        if (selectEvenement) {
            const tableauEvenements = getTableau();
            tableauEvenements.forEach((evenement) => {
                const option = document.createElement("option");
                option.value = evenement.id.toString();
                option.text = evenement.titre;
                selectEvenement.add(option);
            });
        }
        ;
        const formInscription = document.getElementById("formulaire_inscription");
        if (formInscription) {
            formInscription.addEventListener("submit", (event) => {
                event.preventDefault();
                const nom = document.getElementById("username").value;
                const mail = document.getElementById("email").value;
                const password = document.getElementById("password").value;
                const event_choice = document.getElementById("eventChoice").value;
                const utilisateur = new Utilisateur(getUtilisateurs().length + 1, nom, mail, password);
                const tableau_Utilisateurs = getUtilisateurs();
                const tableauEvenements = getTableau();
                const table_inscription = getInscription();
                let doublon = false;
                if (tableau_Utilisateurs.some(u => u.nom === nom || u.email === mail)) {
                    alert("Nom ou Mail déjà utilisé !");
                    return;
                }
                const evenement = tableauEvenements.find(e => e.id.toString() === event_choice);
                if (!evenement)
                    return;
                if (new Date(evenement.date) < new Date()) {
                    alert("Évènement terminé !");
                    return;
                }
                if (evenement.participantsInscrits >= evenement.capaciteMaximale) {
                    alert("Évènement complet");
                    return;
                }
                ajouterUtilisateur(utilisateur);
                const inscription = new Inscription(getInscription().length + 1, utilisateur.id, utilisateur.nom, evenement.id, evenement.titre, new Date(), "Confirmé");
                ajouterInscription(inscription);
                evenement.participantsInscrits++;
                saveTableau(tableauEvenements);
                alert(`Utilisateur ${utilisateur.nom} inscrit à ${evenement.titre}`);
                formInscription.reset();
            });
        }
    }
});
function afficherUtilisateur() {
    let tableauUtilisateur = getUtilisateurs();
    const tableauHTML = document.getElementById('table_user');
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
function afficherInscription() {
    let tableauInscription = getInscription();
    const tableauHTML = document.getElementById('table_inscription');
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
function viderUtilisateur() {
    localStorage.removeItem(USER_STORAGE_KEY);
}
function viderinscription() {
    localStorage.removeItem(ISCRIPTION_STORAGE_KEY);
}
function viderTableau() {
    localStorage.removeItem(STORAGE_KEY);
}
document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("DetailEvenement.html")) {
        const selectEvenement = document.getElementById("info_evenement");
        if (selectEvenement) {
            const tableauEvenements = getTableau();
            tableauEvenements.forEach((evenement) => {
                const option = document.createElement("option");
                option.value = evenement.id.toString();
                option.text = evenement.titre;
                selectEvenement.add(option);
            });
        }
        ;
        const boutonDetail = document.getElementById('bouton_filtre_detail');
        if (boutonDetail) {
            boutonDetail.addEventListener('click', () => {
                const categorie = document.getElementById('info_evenement').value;
                const tableauEvenements = getTableau();
                const tableauHTML = document.getElementById('table_info_event');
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
                    });
                }
                const tableauInscrit = document.getElementById('table_info_participant');
                const table_utilisateurs = getUtilisateurs();
                if (tableauInscrit) {
                    const tbody = tableauInscrit.getElementsByTagName('tbody')[0];
                    const tabId = [];
                    const table_inscription = getInscription();
                    table_inscription.forEach((i) => {
                        if (i.evenementId.toString() == categorie.toString()) {
                            tabId.push(i.utilisateurId);
                        }
                    });
                    tbody.innerHTML = '';
                    table_utilisateurs.forEach((user) => {
                        if (tabId.includes(user.id)) {
                            const ligne = tbody.insertRow();
                            ligne.insertCell(0).innerText = user.id.toString();
                            ligne.insertCell(1).innerText = user.nom;
                            ligne.insertCell(2).innerText = user.email;
                            ligne.insertCell(3).innerText = 'inscrit';
                        }
                    });
                }
            });
        }
    }
});
//# sourceMappingURL=main.js.map