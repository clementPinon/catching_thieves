# 🚔 Police vs Voleurs - Jeu Pacman 🏃

Un jeu 2D inspiré de Pacman où vous incarnez un **policier** qui doit récupérer tout l'argent volé et attraper tous les voleurs dans un labyrinthe urbain !

## 🎮 Comment Jouer

### Lancer le jeu
1. **Double-cliquez** sur le fichier `index.html`
2. Le jeu s'ouvrira dans votre navigateur web
3. C'est parti !

### Contrôles
- **⬆️ Flèche Haut** : Déplacer la police vers le haut
- **⬇️ Flèche Bas** : Déplacer la police vers le bas
- **⬅️ Flèche Gauche** : Déplacer la police vers la gauche
- **➡️ Flèche Droite** : Déplacer la police vers la droite

### Objectif
Vous gagnez quand vous avez :
1. ✅ **Collecté tout l'argent** (pièces dorées)
2. ✅ **Attrapé tous les voleurs** (personnages noirs)

### Règles
- 🟦 **Carré bleu** = Vous (la police)
- ⬛ **Carrés noirs** = Voleurs (4 voleurs dans le niveau)
- 🟡 **Cercles dorés** = Argent à récupérer (30 pièces)
- 🟥 **Cases rouges** = Bâtiments (murs - vous ne pouvez pas passer à travers)
- ⬜ **Cases grises** = Routes (vous pouvez marcher dessus)

- Les **voleurs se déplacent aléatoirement** dans le labyrinthe
- Touchez un voleur pour l'**attraper** (il disparaît)
- Passez sur une pièce pour la **collecter** (elle disparaît)
- **Pas de game over** dans cette version - prenez votre temps !

## 🏗️ Structure du Projet

```
police-pacman/
├── index.html          # Page web principale
├── style.css           # Styles et mise en page
├── game.js             # Logique du jeu (classes, collisions, rendu)
├── README.md           # Ce fichier
└── assets/
    ├── tiles/          # Tuiles du pack Kenney (pour futures versions)
    ├── sprites/        # Sprites personnages (pour futures versions)
    └── objects/        # Objets du jeu (pour futures versions)
```

## 🎯 Milestone 1 - Version Actuelle

**Fonctionnalités implémentées** :
- ✅ Labyrinthe urbain généré procéduralement
- ✅ Personnage jouable (police) avec contrôles clavier
- ✅ 4 voleurs avec IA basique (mouvement aléatoire)
- ✅ 30 pièces d'argent à collecter
- ✅ Système de collision (murs, voleurs, pièces)
- ✅ HUD affichant la progression
- ✅ Écran de victoire
- ✅ Design responsive et moderne

## 🚀 Prochaines Versions (Milestones 2 & 3)

### Milestone 2 - Gameplay Avancé
- 🎯 IA des voleurs qui **fuient** la police
- ⚡ Power-ups (Sirène, Vitesse, Radar)
- ❤️ Système de vies et Game Over
- ⏱️ Timer et système de score
- 🎚️ Niveaux de difficulté (Facile, Moyen, Difficile)

### Milestone 3 - Jeu Complet
- 🎬 Animations des personnages
- 🔊 Effets sonores et musique
- 🎨 Sprites Kenney (vrais personnages urbains)
- 📱 Menu principal et navigation
- 🏆 Système de leaderboard
- 🌐 Responsive mobile avec contrôles tactiles
- 📊 5 niveaux progressifs

## 🛠️ Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Design et animations
- **JavaScript (ES6)** : Logique du jeu
- **Canvas API** : Rendu 2D du jeu

## 📖 Comment Ça Marche ? (Pour Apprendre)

### Boucle de Jeu
Le jeu utilise une **boucle de jeu** (`gameLoop`) qui tourne ~60 fois par seconde :
1. **Update** : Calculer nouvelles positions, collisions, etc.
2. **Render** : Dessiner le jeu à l'écran
3. **Repeat** : Recommencer pour la frame suivante

C'est comme un **flip book** (folioscope) - on dessine 60 images par seconde pour créer l'illusion du mouvement !

### Architecture du Code
Le code est organisé en **classes** (comme des plans de construction) :
- `GameMap` : Gère le labyrinthe
- `Player` : Le personnage policier
- `Thief` : Les voleurs
- `Coin` : Les pièces
- `Game` : Le chef d'orchestre qui coordonne tout

### Canvas HTML5
Le `<canvas>` est comme une **toile de peinture numérique** où on peut dessiner :
- `fillRect()` : Dessiner un rectangle
- `arc()` : Dessiner un cercle
- `fillStyle` : Choisir la couleur
- `strokeRect()` : Dessiner un contour

## 🎓 Concepts Appris

En jouant avec ce code, vous découvrirez :
- 🎮 **Game development** : Boucle de jeu, collisions, IA basique
- 🖼️ **Canvas API** : Rendu 2D, dessins géométriques
- 🏗️ **Programmation orientée objet** : Classes, méthodes, propriétés
- ⌨️ **Gestion des inputs** : Événements clavier
- 🎨 **UI/UX** : Interface utilisateur, HUD, écrans de jeu

## 📝 Licence

Assets graphiques : [Kenney RPG Urban Pack](https://kenney.nl/) - CC0 (domaine public)
Code : Libre d'utilisation pour apprentissage et projets personnels

## 🐛 Problèmes Connus

Aucun pour l'instant ! Si le jeu ne se lance pas :
1. Vérifiez que vous ouvrez bien `index.html` (pas un autre fichier)
2. Essayez un navigateur moderne (Chrome, Firefox, Edge)
3. Ouvrez la console développeur (F12) pour voir les erreurs

## 🎉 Améliorations Possibles

Idées pour personnaliser le jeu :
- 🎨 Changer les couleurs des personnages
- 🗺️ Créer d'autres formes de labyrinthes
- 🎯 Ajouter plus de voleurs ou de pièces
- ⚡ Modifier la vitesse de déplacement
- 🏙️ Utiliser les vraies tuiles Kenney pour un look professionnel

---

**Bon jeu ! 🚓💨**
# catching_thieves
