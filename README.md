# Bomberman Web Game

Un jeu Bomberman simple développé en HTML, CSS et JavaScript pur.

## Description

Ce projet contient une version légère du jeu Bomberman avec déplacement, pose de bombes, explosions et ennemis.

## Comment lancer

1. Ouvre `index.html` dans un navigateur moderne.
2. Si le navigateur bloque le chargement des modules ES depuis le système de fichiers, démarre un serveur local dans le dossier du projet :
   - Avec Python 3 : `python -m http.server 8000`
   - Puis ouvre `http://localhost:8000`

## Commandes

- Flèches : déplacer le joueur
- Espace : poser une bombe

## Structure du projet

- `index.html` : page principale du jeu
- `style.css` : styles globaux
- `styles/` : styles CSS par composant
- `game/main.js` : initialisation et boucle principale du jeu
- `game/domElements.js` : références DOM utilisées par le jeu
- `game/entities/` : entités joueur/ennemi/bombe
- `game/systems/` : logique de jeu (mouvement, bombes, explosions, pause, fin de partie)
- `game/rendering/` : rendu et affichage (animation, scoreboard)
- `game/world/` : définition du terrain et des obstacles
- `game/utils/` : utilitaires pour les boutons
- `assets/` : images et ressources graphiques
- `docs/` : notes de développement et architecture

## Liste des fichiers

- `.gitignore`
- `README.md`
- `index.html`
- `style.css`
- `styles/bomb.css`
- `styles/bombs.txt`
- `styles/bricks.css`
- `styles/end-game.css`
- `styles/ennemy.css`
- `styles/explosion.css`
- `styles/player.css`
- `styles/playground.css`
- `styles/scoreboard.css`
- `styles/wall.css`
- `game/domElements.js`
- `game/entities/bombs.js`
- `game/entities/ennemy.js`
- `game/entities/player.js`
- `game/main.js`
- `game/rendering/fpsCounter.js`
- `game/rendering/moveBomberman.js`
- `game/rendering/moveEnnemy.js`
- `game/rendering/scoreboard.js`
- `game/systems/bomb.js`
- `game/systems/breakingBricks.js`
- `game/systems/endGame.js`
- `game/systems/ennemyMovement.js`
- `game/systems/explosion.js`
- `game/systems/movement.js`
- `game/systems/pause.js`
- `game/utils/buttons.js`
- `game/world/bricks.js`
- `game/world/playground.js`
- `game/world/wall.js`
- `assets/.gitkeep`
- `assets/background/font-bomberman.png`
- `assets/characters/bad.png`
- `assets/characters/bomberman.png`
- `assets/characters/bomberman-head.png`
- `assets/tools/bomb.png`
- `assets/tools/bombs.png`
- `assets/tools/bricks.png`
- `assets/tools/clock.png`
- `assets/tools/heart.png`
- `assets/tools/mur.png`
- `assets/tools/score.png`
- `docs/branches.md`
- `docs/folders.md`
- `docs/structure.md`
- `docs/task.md`
- `assets/.gitkeep`
