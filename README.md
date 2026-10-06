# Rocky IV — Site web universitaire

Site web consacré à **Rocky IV** et à l’univers de la saga Rocky, réalisé par **Farid MEGHERAT** dans le cadre du **projet MM01, semestre P24 (2024)**.

Ce projet met en pratique la création d’un site avec plusieurs pages, la mise en forme en CSS et l’ajout d’interactions en JavaScript.

## Présentation

Le site permet de découvrir les personnages, les acteurs, les lieux et les films de la saga. Il propose également des contenus multimédias et un quiz sur Rocky IV.

## Contenus et fonctionnalités

- Navigation avec sous-menus et bouton de menu pour les petits écrans.
- Page d’accueil avec une vidéo en arrière-plan.
- Présentation des personnages et des acteurs sous forme de fiches illustrées.
- Galerie animée des lieux du film.
- Présentation des films de la saga Rocky.
- Page consacrée aux jeux vidéo inspirés de Rocky et Creed.
- Vidéos intégrées depuis YouTube.
- Quiz de **5 questions**, avec calcul du score et bouton pour recommencer.
- Lecture et mise en pause de la musique sur les pages qui intègrent le lecteur.
- Interface de formulaire de contact et page de crédits.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure des pages, formulaires et contenus multimédias |
| CSS3 | Mise en page, animations et adaptation aux tailles d’écran |
| JavaScript | Quiz et interactions avec les éléments de la page |
| jQuery 3.7.1 | Gestion du menu et de certaines interactions |
| Font Awesome | Icônes de navigation et de lecture |

Les bibliothèques externes sont chargées depuis leurs services en ligne. Aucune installation de dépendances avec npm n’est nécessaire.

## Lancer le site en local

### Méthode simple

1. Télécharger le dépôt avec **Code → Download ZIP** sur GitHub.
2. Décompresser l’archive.
3. Ouvrir le fichier `css et java/css et java/index5.html` dans un navigateur.

### Avec un serveur local

Avec Git et Python 3 installés :

```bash
git clone https://github.com/Nexit28/dev_site_internet.git
cd "dev_site_internet/css et java/css et java"
python3 -m http.server 8000
```

Sous Windows, la dernière commande peut être remplacée par :

```powershell
py -m http.server 8000
```

Ouvrir ensuite **[http://localhost:8000/index5.html](http://localhost:8000/index5.html)**.

Une connexion Internet est nécessaire pour charger les bibliothèques externes, les icônes et les vidéos YouTube.

## Organisation du projet

Les principaux fichiers du site se trouvent dans `css et java/css et java/` :

```text
dev_site_internet/
├── README.md
└── css et java/
    └── css et java/
        ├── index5.html       # Page d’accueil
        ├── style.CSS         # Feuille de style principale
        ├── app.js            # Script JavaScript partagé
        ├── image/            # Images du site
        ├── vidéo et son/     # Vidéo et musique locales
        └── page/
            ├── perso.html
            ├── acteur.html
            ├── lieux.html
            ├── film.html
            ├── collab.html
            ├── video.html
            ├── Quizz.html
            ├── formulaire.html
            └── credit.html
```

Cette arborescence présente les fichiers principaux ; le dépôt contient également des fichiers supplémentaires.

## Compétences mises en pratique

- Structurer un site web avec plusieurs pages HTML.
- Créer une navigation et organiser les contenus.
- Utiliser CSS pour la présentation, les animations et les règles adaptées aux petits écrans.
- Manipuler le DOM et gérer les événements en JavaScript.
- Construire un quiz avec des réponses et un score.
- Intégrer des images, de l’audio et des vidéos.
- Créer un formulaire avec différents types de champs.

## Limites actuelles et pistes d’amélioration

- Le formulaire pointe vers `traitement.php`, qui n’est pas présent dans le dépôt : l’envoi des messages n’est donc pas opérationnel.
- Le site ne possède pas de serveur applicatif ni de base de données. Le libellé « Database » du menu regroupe des pages de présentation.
- Le script partagé peut accéder à des éléments absents de certaines pages. Une amélioration consiste à vérifier leur présence avant d’exécuter les interactions.
- La structure des dossiers et les copies de fichiers pourraient être simplifiées.
- L’accessibilité, l’affichage sur mobile et le poids des médias peuvent être améliorés.

## Auteur et crédits

**Farid MEGHERAT — [Nexit28](https://github.com/Nexit28)**  
Projet universitaire **MM01 — P24**.

Les rôles des participants sont détaillés dans la page `credit.html`.

