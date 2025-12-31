1. Présentation du projet 

Cette application permet la création, l'insciption et l'affichade des d'évènements les évènements, et les inscriptions.
L'application est constitué de plusieurs pages ayant toutes des fonctionnalité spécifiques tels que créer, lister ou encore filtrer.
L'objectif ici est de s'inscrire à un évènement préalablement planifié pour y prendre tout en vérifiant les évènements à venir.
Ce projet utilise les langages :
    - HTML / CSS
    - TypeScript

2. Fonctionnalités développées 

        Fonctionnalités                       -  Statut (OK / partiel / non fait) 

    Création d’évènements                     -                 OK                  ✔
    Affichage de la liste complète            -                 OK                  ✔
    Filtre par catégorie                      -                 OK                  ✔  
    Page détail d’un événement                -                 OK                  ✔
    Inscription d’un utilisateur              -                 OK                  ✔
    Vérification des doublons                 -                 OK                  ✔
    Gestion capacité & places restantes       -                 OK                  ✔
     
    (Bonus) Mode sombre /                     -               partiel
    responsive 


3. Structure du projet 

├───event-app
│   │   .tsbuildinfo
│   │   index.html
│   │   package.json
│   │   README.md
│   │   tsconfig.json
│   │
│   ├───
│   │   │   .tsbuildinfo
│   │   │   index.html
│   │   │   package.json
│   │   │   README.md
│   │   │   tsconfig.json
│   │   │
│   │   ├───
│   │   │   │   main.d.ts
│   │   │   │   main.d.ts.map
│   │   │   │   main.js
│   │   │   │   main.js.map
│   │   │   │
│   │   │   └───models
│   │   ├───dist
│   │   ├───src
│   │   └───styles
│   ├───dist
│   │   │   main.js
│   │   │   main.js.map
│   │   │
│   │   └───models
│   │           Evenement.js
│   │           Evenement.js.map
│   │           Inscription.js
│   │           Inscription.js.map
│   │           Utilisateur.js
│   │           Utilisateur.js.map
│   │
│   ├───src
│   │   │   main.ts
│   │   │
│   │   ├───models
│   │   │       Evenement.ts
│   │   │       Inscription.ts
│   │   │       Utilisateur.ts
│   │   │
│   │   └───pages
│   │       │   CreerEvenement.html
│   │       │   DetailEvenement.html
│   │       │   Inscrire.html
│   │       │   ListerEvenement.html
│   │       │   ListerInscription.html
│   │       │   ListerUtilisateur.html
│   │       │
│   │       └───icon
│   │               Capture d'écran 2025-12-31 191922.png
│   │               Capture d'écran 2025-12-31 191936.png
│   │               Capture d'écran 2025-12-31 192004.png
│   │               image de soirée.jpeg
│   │               logo EVENIA.jpeg
│   │
│   └───styles
│           main.css
│
← fichiers compilés 
← événement, utilisateur, inscription 
← point d’entrée 

│── tsconfig.json 
│── package.json 
│── .gitignore 
└── README.md 
// Le dossier icon sert à recueillir les images utilisées dans le projet.


4. Installation & lancement 

    1) Installer les dépendances 
        npm install 
    2) Compiler le TypeScript 
        tsc --watch
    3) Ouvrir le projet 
        → Utiliser un Live Server (VS Code) 
        → ou ouvrir index.html dans un navigateur 
    5. Mode d’utilisation de l’application 

        - CREATION D'UN EVENEMENT :
        Pour céer un évènement se rendre sur la page de création d'évènement, remplir les informations relatives à
        l'évènement. Valider la  saisissant le code "123" dans la boîte de dialogue pour confirmer que vous êtes l'admin.

        - FILTRER UN EVENEMENt
        Pour cela, il suffit de se rendre sur la page Liste des Evènements puis de selectionner la catégorie que l'on souhaite avant de cliquer sur le bouton Appliquer le filtre.

        - S'INSCRIRE
        Pour s'inscrire, il faut se rendre sur la page Inscription, puis remplir les champs demandés avant de cliquer sur la bouton "S'inscrire"

        * NB
            Si un évènement est plein, les inscriptions ne peuvent plus se faire sur cet évènement.

6. Captures d’écran 

        PAGE DE LISTE DES EVENEMENT:
        ![Liste des évènements](<src/pages/icon/Capture d'écran 2025-12-31 191936.png>)

        PAGE D'INSCRIPTION:
        ![Page d'inscrîption](<src/pages/icon/Capture d'écran 2025-12-31 191922.png>)

        PAGE DE DETAILS SUR LES EVENEMENTS :
        ![Détails sur évènements](<src/pages/icon/Capture d'écran 2025-12-31 192004.png>)

7. Conclusion & limites 
    Concernant l'application les fonctionnalités disponibles sont la création et l'affichage de la liste
    des évènements et des inscriptions et des utilisateurs inscripts.
    Ce qui a été dfficile à réalisé est la concervation des données des tableaux lors du changement de page.
    Avec le temps il est possible d'amélirer la gestion des évènements, des inscriptions et des utilisateurs, et la suppression des évènements passés. Il sera aussi possible d'ajouter la fonctionnalté de recherche d'évènement dans la liste des évènements.

8. Informations auteur 

Nom & Prénom: ONANINA BIDZANA KENDRICK FRANK
Matricule : 2324L110
Email insitutionnel : kendrick.onanina@saintjeaningenieur.org