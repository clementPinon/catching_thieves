# 🚔 Police vs Thieves - Pacman Game 🏃

A 2D game inspired by Pacman where you play as a **police officer** who must recover all stolen money and catch all thieves in an urban maze!

## 🎮 How to Play

### Launch the Game
1. **Double-click** the `index.html` file
2. The game will open in your web browser
3. Let's go!

### Controls
- **⬆️ Up Arrow** : Move the police upward
- **⬇️ Down Arrow** : Move the police downward
- **⬅️ Left Arrow** : Move the police to the left
- **➡️ Right Arrow** : Move the police to the right

### Objective
You win when you have:
1. ✅ **Collected all money** (golden coins)
2. ✅ **Caught all thieves** (black characters)

### Rules
- 🟦 **Blue square** = You (the police)
- ⬛ **Black squares** = Thieves (varies by level)
- 🟡 **Golden circles** = Money to collect
- 🟥 **Red tiles** = Buildings (walls - you can't pass through)
- ⬜ **Gray tiles** = Roads (you can walk on them)

- **Thieves move randomly** in the maze
- Touch a thief to **catch** them (they disappear)
- Walk over a coin to **collect** it (it disappears)
- **No game over** in this version - take your time!

## 🏗️ Project Structure

```
police-pacman/
├── index.html          # Main web page
├── style.css           # Styles and layout
├── game.js             # Game logic (classes, collisions, rendering)
├── README.md           # This file
└── assets/
    ├── tiles/          # Kenney pack tiles
    ├── sprites/        # Character sprites (for future versions)
    └── objects/        # Game objects (for future versions)
```

## 🎯 Current Features

**Implemented features**:
- ✅ Procedurally generated urban maze
- ✅ Playable character (police) with keyboard controls
- ✅ Multiple thieves with basic AI (fleeing behavior)
- ✅ Coins to collect
- ✅ Collision system (walls, thieves, coins)
- ✅ HUD displaying progression
- ✅ Victory screen
- ✅ Responsive and modern design
- ✅ 5 progressive levels with increasing difficulty
- ✅ Power-ups system (Siren, Speed, Radar)
- ✅ Timer and scoring system
- ✅ Three difficulty levels (Easy, Medium, Hard)

## 🚀 Future Versions

### Upcoming Features
- 🎬 Character animations
- 🔊 Sound effects and music
- 🎨 Enhanced Kenney sprites (real urban characters)
- 📱 Main menu and navigation
- 🏆 Leaderboard system
- 🌐 Mobile responsive with touch controls

## 🛠️ Technologies Used

- **HTML5** : Page structure
- **CSS3** : Design and animations
- **JavaScript (ES6)** : Game logic
- **Canvas API** : 2D game rendering

## 📖 How It Works (Learning Resource)

### Game Loop
The game uses a **game loop** (`gameLoop`) running ~60 times per second:
1. **Update** : Calculate new positions, collisions, etc.
2. **Render** : Draw the game on screen
3. **Repeat** : Start again for the next frame

It's like a **flip book** - we draw 60 images per second to create the illusion of movement!

### Code Architecture
The code is organized in **classes** (like construction blueprints):
- `GameMap` : Manages the maze
- `Player` : The police character
- `Thief` : The thieves
- `Coin` : The coins
- `Game` : The conductor that coordinates everything

### HTML5 Canvas
The `<canvas>` is like a **digital painting canvas** where we can draw:
- `fillRect()` : Draw a rectangle
- `arc()` : Draw a circle
- `fillStyle` : Choose the color
- `strokeRect()` : Draw an outline

## 🎓 Concepts Learned

By playing with this code, you'll discover:
- 🎮 **Game development** : Game loop, collisions, basic AI
- 🖼️ **Canvas API** : 2D rendering, geometric drawings
- 🏗️ **Object-oriented programming** : Classes, methods, properties
- ⌨️ **Input management** : Keyboard events
- 🎨 **UI/UX** : User interface, HUD, game screens

## 📝 License

Graphic assets: [Kenney RPG Urban Pack](https://kenney.nl/) - CC0 (public domain)
Code: Free to use for learning and personal projects

## 🐛 Known Issues

None at the moment! If the game doesn't launch:
1. Make sure you're opening `index.html` (not another file)
2. Try a modern browser (Chrome, Firefox, Edge)
3. Open the developer console (F12) to see errors

## 🎉 Possible Improvements

Ideas to customize the game:
- 🎨 Change character colors
- 🗺️ Create different maze shapes
- 🎯 Add more thieves or coins
- ⚡ Modify movement speed
- 🏙️ Use real Kenney tiles for a professional look

---

**Enjoy the game! 🚓💨**
