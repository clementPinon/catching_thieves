// ========================================
// CONFIGURATION
// ========================================
const CONFIG = {
    tileSize: 32,
    gridWidth: 20,
    gridHeight: 15,

    // Level configuration (5 progressive levels)
    levels: {
        1: {
            name: "Residential District",
            playerSpeed: 150,
            thiefSpeed: 500,
            thiefCount: 3,
            lives: 3,
            timeLimit: 240, // 4 minutes
            coinCount: 25,
            coinValue: 10,
            thiefValue: 50,
            powerupCount: 2,
        },
        2: {
            name: "Downtown",
            playerSpeed: 160,
            thiefSpeed: 400,
            thiefCount: 4,
            lives: 3,
            timeLimit: 210, // 3.5 minutes
            coinCount: 30,
            coinValue: 12,
            thiefValue: 60,
            powerupCount: 2,
        },
        3: {
            name: "Industrial Zone",
            playerSpeed: 170,
            thiefSpeed: 330,
            thiefCount: 5,
            lives: 3,
            timeLimit: 180, // 3 minutes
            coinCount: 35,
            coinValue: 15,
            thiefValue: 75,
            powerupCount: 3,
        },
        4: {
            name: "Business District",
            playerSpeed: 180,
            thiefSpeed: 280,
            thiefCount: 6,
            lives: 2,
            timeLimit: 150, // 2.5 minutes
            coinCount: 40,
            coinValue: 18,
            thiefValue: 90,
            powerupCount: 3,
        },
        5: {
            name: "High Security Zone",
            playerSpeed: 190,
            thiefSpeed: 230,
            thiefCount: 7,
            lives: 2,
            timeLimit: 120, // 2 minutes
            coinCount: 45,
            coinValue: 20,
            thiefValue: 100,
            powerupCount: 3,
        }
    },

    // Difficulty configuration (used for initial screen selection)
    difficulties: {
        easy: 1,    // Starts at level 1
        medium: 2,  // Starts at level 2
        hard: 3,    // Starts at level 3
    }
};

// ========================================
// KENNEY SPRITES SYSTEM (INDIVIDUAL TILES)
// ========================================
const SPRITES = {
    images: {},         // Storage for loaded images
    loaded: false,      // Are all tiles loaded?
    loadedCount: 0,     // Number of loaded tiles
    totalToLoad: 0,     // Total tiles to load

    // Mapping of game elements to tile numbers
    tileMap: {
        POLICE: 426,        // Police character (chosen by user)
        THIEF: 24,          // Thief character (chosen by user)
        THIEF_FROZEN: 105,  // Frozen thief (variant)

        BUILDING_1: 292,    // Building variant 1
        BUILDING_2: 373,    // Building variant 2
        BUILDING_3: 265,    // Building variant 3

        // Exterior walls (maze frame)
        WALL_CORNER_TL: 81,   // Top-left corner
        WALL_TOP: 82,         // Top edge
        WALL_CORNER_TR: 83,   // Top-right corner
        WALL_LEFT: 108,       // Left edge
        WALL_RIGHT: 110,      // Right edge
        WALL_CORNER_BL: 135,  // Bottom-left corner
        WALL_BOTTOM: 136,     // Bottom edge
        WALL_CORNER_BR: 137,  // Bottom-right corner

        POWERUP_SIREN: 251, // Siren power-up (chosen by user)
        POWERUP_SPEED: 252, // Speed power-up (chosen by user)
        POWERUP_RADAR: 253, // Radar power-up (chosen by user)
    },

    // Load all necessary tiles
    load(callback) {
        // Extract all unique tile numbers
        const tileNumbers = [...new Set(Object.values(this.tileMap))];
        this.totalToLoad = tileNumbers.length;

        console.log(`📦 Loading ${this.totalToLoad} Kenney tiles...`);

        tileNumbers.forEach(tileNum => {
            const img = new Image();
            const paddedNum = String(tileNum).padStart(4, '0');

            img.onload = () => {
                this.loadedCount++;
                console.log(`✓ Tile ${tileNum} loaded (${this.loadedCount}/${this.totalToLoad})`);

                if (this.loadedCount === this.totalToLoad) {
                    this.loaded = true;
                    console.log('✅ All Kenney tiles loaded!');
                    if (callback) callback();
                }
            };

            img.onerror = () => {
                console.error(`❌ Error loading tile ${tileNum}`);
            };

            img.src = `assets/tiles/tile_${paddedNum}.png`;
            this.images[tileNum] = img;
        });
    },

    // Draw a tile on the canvas
    drawTile(ctx, tileNum, x, y, size) {
        if (!this.loaded || !this.images[tileNum]) {
            return false;
        }

        // Draw the tile image
        ctx.drawImage(this.images[tileNum], x, y, size, size);
        return true;
    }
};

// Types de tuiles
const TILE = {
    EMPTY: 0,
    ROAD: 1,
    WALL: 2,
};

// Directions
const DIR = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 },
};

// Types de power-ups
const POWERUP_TYPE = {
    SIREN: 'siren',      // Fige les voleurs
    SPEED: 'speed',      // Augmente vitesse police
    RADAR: 'radar',      // Montre position voleurs
};

// ========================================
// MAP CLASS
// ========================================
class GameMap {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.grid = this.generateMaze();
    }

    generateMaze() {
        const grid = [];

        // Probability that an interior cell is an obstacle (15% to keep the game playable)
        const OBSTACLE_PROBABILITY = 0.15;

        for (let y = 0; y < this.height; y++) {
            grid[y] = [];
            for (let x = 0; x < this.width; x++) {
                // Exterior walls (frame) - always present
                if (x === 0 || y === 0 || x === this.width - 1 || y === this.height - 1) {
                    grid[y][x] = TILE.WALL;
                }
                // Interior obstacles - random placement
                else if (Math.random() < OBSTACLE_PROBABILITY) {
                    grid[y][x] = TILE.WALL;
                }
                // Otherwise, it's a road
                else {
                    grid[y][x] = TILE.ROAD;
                }
            }
        }

        return grid;
    }

    isWalkable(x, y) {
        if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
            return false;
        }
        return this.grid[y][x] === TILE.ROAD;
    }

    // Calculate Manhattan distance between two points
    distance(x1, y1, x2, y2) {
        return Math.abs(x1 - x2) + Math.abs(y1 - y2);
    }

    // Check if a position is reachable from the starting position using flood fill
    isReachable(targetX, targetY, startX, startY) {
        // Quick check: if target is not walkable, it's not reachable
        if (!this.isWalkable(targetX, targetY)) {
            return false;
        }

        // BFS (Breadth-First Search) to check reachability
        const visited = new Set();
        const queue = [[startX, startY]];
        visited.add(`${startX},${startY}`);

        while (queue.length > 0) {
            const [x, y] = queue.shift();

            // Found the target!
            if (x === targetX && y === targetY) {
                return true;
            }

            // Check all 4 directions
            const directions = [
                [x, y - 1], // up
                [x, y + 1], // down
                [x - 1, y], // left
                [x + 1, y]  // right
            ];

            for (const [nx, ny] of directions) {
                const key = `${nx},${ny}`;
                if (!visited.has(key) && this.isWalkable(nx, ny)) {
                    visited.add(key);
                    queue.push([nx, ny]);
                }
            }
        }

        return false;
    }

    render(ctx) {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const tile = this.grid[y][x];
                const px = x * CONFIG.tileSize;
                const py = y * CONFIG.tileSize;

                if (tile === TILE.WALL) {
                    // Use special tiles for exterior walls (frame)
                    if (SPRITES.loaded) {
                        let wallTile;

                        // Detect exterior walls
                        if (x === 0 && y === 0) {
                            wallTile = SPRITES.tileMap.WALL_CORNER_TL;  // Top-left corner
                        } else if (x === this.width - 1 && y === 0) {
                            wallTile = SPRITES.tileMap.WALL_CORNER_TR;  // Top-right corner
                        } else if (x === 0 && y === this.height - 1) {
                            wallTile = SPRITES.tileMap.WALL_CORNER_BL;  // Bottom-left corner
                        } else if (x === this.width - 1 && y === this.height - 1) {
                            wallTile = SPRITES.tileMap.WALL_CORNER_BR;  // Bottom-right corner
                        } else if (y === 0) {
                            wallTile = SPRITES.tileMap.WALL_TOP;        // Top edge
                        } else if (y === this.height - 1) {
                            wallTile = SPRITES.tileMap.WALL_BOTTOM;     // Bottom edge
                        } else if (x === 0) {
                            wallTile = SPRITES.tileMap.WALL_LEFT;       // Left edge
                        } else if (x === this.width - 1) {
                            wallTile = SPRITES.tileMap.WALL_RIGHT;      // Right edge
                        } else {
                            // Interior walls: mix of buildings
                            const variant = (x + y * 3) % 3;
                            if (variant === 0) wallTile = SPRITES.tileMap.BUILDING_1;
                            else if (variant === 1) wallTile = SPRITES.tileMap.BUILDING_2;
                            else wallTile = SPRITES.tileMap.BUILDING_3;
                        }

                        SPRITES.drawTile(ctx, wallTile, px, py, CONFIG.tileSize);
                    } else {
                        // Fallback: red rectangle
                        ctx.fillStyle = '#e74c3c';
                        ctx.fillRect(px, py, CONFIG.tileSize, CONFIG.tileSize);
                    }
                } else if (tile === TILE.ROAD) {
                    // Roads with pixelated effect
                    ctx.imageSmoothingEnabled = false;
                    ctx.fillStyle = '#95a5a6';  // Gray for roads
                    ctx.fillRect(px, py, CONFIG.tileSize, CONFIG.tileSize);
                    ctx.imageSmoothingEnabled = true;
                } else {
                    ctx.fillStyle = '#2c3e50';
                    ctx.fillRect(px, py, CONFIG.tileSize, CONFIG.tileSize);
                }

                // Bordures pour toutes les tuiles
                ctx.strokeStyle = '#34495e';
                ctx.lineWidth = 1;
                ctx.strokeRect(px, py, CONFIG.tileSize, CONFIG.tileSize);
            }
        }
    }
}

// ========================================
// PLAYER CLASS
// ========================================
class Player {
    constructor(x, y, map, speed) {
        this.x = x;
        this.y = y;
        this.map = map;
        this.speed = speed;
        this.lastMoveTime = 0;
        this.direction = DIR.RIGHT;
        this.speedBoost = 1; // Speed multiplier
    }

    move(dir, currentTime) {
        const effectiveSpeed = this.speed / this.speedBoost;
        if (currentTime - this.lastMoveTime < effectiveSpeed) {
            return false;
        }

        const newX = this.x + dir.x;
        const newY = this.y + dir.y;

        if (this.map.isWalkable(newX, newY)) {
            this.x = newX;
            this.y = newY;
            this.direction = dir;
            this.lastMoveTime = currentTime;
            return true;
        }
        return false;
    }

    render(ctx) {
        const px = this.x * CONFIG.tileSize;
        const py = this.y * CONFIG.tileSize;

        // Custom pixelated blue design (police)
        const size = CONFIG.tileSize * 0.75;
        const offset = CONFIG.tileSize * 0.125;

        // Disable antialiasing for pixelated effect
        ctx.imageSmoothingEnabled = false;

        // Blue body (police uniform)
        ctx.fillStyle = '#2980b9';  // Dark police blue
        ctx.fillRect(px + offset, py + offset, size, size);

        // Darker blue outline
        ctx.strokeStyle = '#1a5490';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + offset, py + offset, size, size);

        // Golden badge (police badge)
        const badgeSize = CONFIG.tileSize * 0.3;
        const badgeX = px + CONFIG.tileSize * 0.35;
        const badgeY = py + CONFIG.tileSize * 0.35;

        ctx.fillStyle = '#f1c40f';  // Golden
        ctx.fillRect(badgeX, badgeY, badgeSize, badgeSize);

        // Reflection on the badge
        ctx.fillStyle = '#ffeaa7';
        const reflectSize = badgeSize * 0.4;
        ctx.fillRect(badgeX + badgeSize * 0.1, badgeY + badgeSize * 0.1, reflectSize, reflectSize);

        // Badge outline
        ctx.strokeStyle = '#d68910';
        ctx.lineWidth = 1;
        ctx.strokeRect(badgeX, badgeY, badgeSize, badgeSize);

        // Re-enable antialiasing
        ctx.imageSmoothingEnabled = true;
    }
}

// ========================================
// THIEF CLASS
// ========================================
class Thief {
    constructor(x, y, map, speed) {
        this.x = x;
        this.y = y;
        this.map = map;
        this.speed = speed;
        this.lastMoveTime = 0;
        this.active = true;
        this.frozen = false; // For siren power-up
    }

    // IA intelligente : fuit la police si proche
    moveIntelligent(currentTime, playerX, playerY) {
        if (!this.active || this.frozen) return;

        if (currentTime - this.lastMoveTime < this.speed) {
            return;
        }

        const distance = this.map.distance(this.x, this.y, playerX, playerY);

        // Si police proche (< 5 cases), FUIR !
        if (distance < 5) {
            this.fleeFrom(playerX, playerY);
        } else {
            // Sinon mouvement aléatoire
            this.moveRandom();
        }

        this.lastMoveTime = currentTime;
    }

    // Fuite intelligente (s'éloigner de la police)
    fleeFrom(playerX, playerY) {
        const directions = [DIR.UP, DIR.DOWN, DIR.LEFT, DIR.RIGHT];
        let bestDir = null;
        let maxDistance = -1;

        // Trouver la direction qui éloigne le plus de la police
        for (const dir of directions) {
            const newX = this.x + dir.x;
            const newY = this.y + dir.y;

            if (this.map.isWalkable(newX, newY)) {
                const dist = this.map.distance(newX, newY, playerX, playerY);
                if (dist > maxDistance) {
                    maxDistance = dist;
                    bestDir = dir;
                }
            }
        }

        // Se déplacer dans la meilleure direction
        if (bestDir) {
            this.x += bestDir.x;
            this.y += bestDir.y;
        }
    }

    moveRandom() {
        const directions = [DIR.UP, DIR.DOWN, DIR.LEFT, DIR.RIGHT];
        const randomDir = directions[Math.floor(Math.random() * directions.length)];
        const newX = this.x + randomDir.x;
        const newY = this.y + randomDir.y;

        if (this.map.isWalkable(newX, newY)) {
            this.x = newX;
            this.y = newY;
        }
    }

    render(ctx) {
        if (!this.active) return;

        const px = this.x * CONFIG.tileSize;
        const py = this.y * CONFIG.tileSize;

        // Utiliser le sprite Kenney si chargé
        if (SPRITES.loaded) {
            // Sprite différent si figé
            const tileIndex = this.frozen ? SPRITES.tileMap.THIEF_FROZEN : SPRITES.tileMap.THIEF;
            SPRITES.drawTile(ctx, tileIndex, px, py, CONFIG.tileSize);
        } else {
            // Fallback : carré noir
            const size = CONFIG.tileSize * 0.8;
            const offset = CONFIG.tileSize * 0.1;

            ctx.fillStyle = this.frozen ? '#7f8c8d' : '#2c3e50';
            ctx.fillRect(px + offset, py + offset, size, size);

            ctx.fillStyle = this.frozen ? '#95a5a6' : '#27ae60';
            ctx.fillRect(px + CONFIG.tileSize * 0.6, py + CONFIG.tileSize * 0.6,
                         CONFIG.tileSize * 0.25, CONFIG.tileSize * 0.25);

            ctx.strokeStyle = this.frozen ? '#95a5a6' : '#1a252f';
            ctx.lineWidth = 2;
            ctx.strokeRect(px + offset, py + offset, size, size);
        }
    }

    catch() {
        this.active = false;
    }

    freeze() {
        this.frozen = true;
    }

    unfreeze() {
        this.frozen = false;
    }
}

// ========================================
// COIN CLASS
// ========================================
class Coin {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.collected = false;
    }

    render(ctx) {
        if (this.collected) return;

        const px = this.x * CONFIG.tileSize;
        const py = this.y * CONFIG.tileSize;

        // Pixelated golden circle (Milestone 2 style)
        const centerX = px + CONFIG.tileSize / 2;
        const centerY = py + CONFIG.tileSize / 2;
        const radius = CONFIG.tileSize * 0.25;

        // Disable antialiasing for pixelated effect
        ctx.imageSmoothingEnabled = false;

        // Golden circle with shiny effect
        ctx.fillStyle = '#f1c40f';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Darker outline
        ctx.strokeStyle = '#f39c12';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Shiny reflection (small light circle)
        ctx.fillStyle = '#ffeaa7';
        ctx.beginPath();
        ctx.arc(centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Re-enable antialiasing for the rest
        ctx.imageSmoothingEnabled = true;
    }

    collect() {
        this.collected = true;
    }
}

// ========================================
// POWERUP CLASS
// ========================================
class PowerUp {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.collected = false;
    }

    render(ctx) {
        if (this.collected) return;

        const px = this.x * CONFIG.tileSize;
        const py = this.y * CONFIG.tileSize;

        // Use Kenney sprite if loaded
        if (SPRITES.loaded) {
            let tileIndex;
            if (this.type === POWERUP_TYPE.SIREN) {
                tileIndex = SPRITES.tileMap.POWERUP_SIREN;
            } else if (this.type === POWERUP_TYPE.SPEED) {
                tileIndex = SPRITES.tileMap.POWERUP_SPEED;
            } else if (this.type === POWERUP_TYPE.RADAR) {
                tileIndex = SPRITES.tileMap.POWERUP_RADAR;
            }
            SPRITES.drawTile(ctx, tileIndex, px, py, CONFIG.tileSize);
        } else {
            // Fallback: rotating colored square
            const centerX = px + CONFIG.tileSize / 2;
            const centerY = py + CONFIG.tileSize / 2;
            const size = CONFIG.tileSize * 0.4;

            if (this.type === POWERUP_TYPE.SIREN) {
                ctx.fillStyle = '#e74c3c';
            } else if (this.type === POWERUP_TYPE.SPEED) {
                ctx.fillStyle = '#f39c12';
            } else if (this.type === POWERUP_TYPE.RADAR) {
                ctx.fillStyle = '#9b59b6';
            }

            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate((Date.now() / 500) % (Math.PI * 2));
            ctx.fillRect(-size/2, -size/2, size, size);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.strokeRect(-size/2, -size/2, size, size);
            ctx.restore();
        }
    }

    collect() {
        this.collected = true;
    }
}

// ========================================
// GAME CLASS
// ========================================
class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.canvas.width = CONFIG.gridWidth * CONFIG.tileSize;
        this.canvas.height = CONFIG.gridHeight * CONFIG.tileSize;

        this.currentLevel = 1;      // Current level (1-5)
        this.totalScore = 0;        // Total score across all levels
        this.startingLevel = 1;     // Starting level chosen by difficulty
        this.gameStarted = false;
        this.gameWon = false;
        this.gameOver = false;

        this.keys = {};
        this.setupDifficultyMenu();
        this.loadProgress();        // Charger progression sauvegardée
    }

    setupDifficultyMenu() {
        const buttons = document.querySelectorAll('.difficulty-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Retirer la sélection des autres
                buttons.forEach(b => b.classList.remove('selected'));
                // Sélectionner celui-ci
                btn.classList.add('selected');

                // Set starting level based on difficulty
                const difficulty = btn.dataset.difficulty;
                this.startingLevel = CONFIG.difficulties[difficulty];
                this.currentLevel = this.startingLevel;
                this.totalScore = 0;

                // Start the game
                this.startGame();
            });
        });
    }

    startGame() {
        // Hide difficulty screen
        document.getElementById('difficulty-screen').classList.add('hidden');

        // Show game interface
        document.getElementById('hud').classList.remove('hidden');
        document.getElementById('hud-secondary').classList.remove('hidden');
        document.getElementById('gameCanvas').classList.remove('hidden');
        document.getElementById('controls-info').classList.remove('hidden');
        document.getElementById('menu-btn').classList.remove('hidden');

        // Show touch controls on mobile devices
        if (this.isMobileDevice()) {
            document.getElementById('touch-controls').classList.remove('hidden');
        }

        // Setup responsive canvas sizing
        this.setupResponsiveCanvas();

        // Load the level
        this.loadLevel(this.currentLevel);

        // Input
        this.setupInput();

        // Start game loop
        this.lastTime = 0;
        this.gameLoop(0);
    }

    setupResponsiveCanvas() {
        // Calculate available space
        const container = document.getElementById('game-container');
        const containerWidth = container.clientWidth;

        // Account for container padding (30px on desktop, 15px on mobile)
        const padding = window.innerWidth <= 768 ? 30 : 60; // Total horizontal padding
        const maxCanvasWidth = Math.min(containerWidth - padding, 640);

        // Set actual canvas resolution (for drawing)
        this.canvas.width = CONFIG.gridWidth * CONFIG.tileSize;
        this.canvas.height = CONFIG.gridHeight * CONFIG.tileSize;

        // Set display size (CSS scaling)
        const scale = maxCanvasWidth / this.canvas.width;
        this.canvas.style.width = `${maxCanvasWidth}px`;
        this.canvas.style.height = `${this.canvas.height * scale}px`;

        console.log(`📐 Canvas: ${this.canvas.width}x${this.canvas.height} → Display: ${maxCanvasWidth}x${this.canvas.height * scale}`);
    }

    loadLevel(levelNumber) {
        // Get level configuration
        const levelConfig = CONFIG.levels[levelNumber];

        if (!levelConfig) {
            console.error(`Level ${levelNumber} does not exist!`);
            return;
        }

        console.log(`📍 Loading level ${levelNumber}: ${levelConfig.name}`);

        // Initialization
        this.map = new GameMap(CONFIG.gridWidth, CONFIG.gridHeight);
        this.player = new Player(1, 1, this.map, levelConfig.playerSpeed);
        this.thieves = [];
        this.coins = [];
        this.powerups = [];

        this.lives = levelConfig.lives;
        this.score = 0;  // Score du niveau (pas le total)
        this.timeLeft = levelConfig.timeLimit;
        this.lastSecond = Date.now();

        this.activePowerup = null;
        this.powerupEndTime = 0;

        this.gameStarted = true;
        this.gameWon = false;
        this.gameOver = false;

        // Créer entités selon config du niveau
        this.spawnThieves(levelConfig.thiefCount, levelConfig.thiefSpeed);
        this.spawnCoins(levelConfig.coinCount);
        this.spawnPowerUps(levelConfig.powerupCount);

        // Stocker config pour calcul du score
        this.levelConfig = levelConfig;

        // Mettre à jour HUD
        this.updateHUD();
    }

    setupInput() {
        // Éviter de réajouter les listeners
        if (this.inputSetup) return;
        this.inputSetup = true;

        // Keyboard controls
        window.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            e.preventDefault();
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });

        // Touch controls for mobile
        const setupTouchButton = (buttonId, key) => {
            const button = document.getElementById(buttonId);

            // Use touchstart/touchend without preventDefault to allow native touch behavior
            button.addEventListener('touchstart', (e) => {
                e.stopPropagation();
                this.keys[key] = true;
            }, { passive: false });

            button.addEventListener('touchend', (e) => {
                e.stopPropagation();
                this.keys[key] = false;
            }, { passive: false });

            // Prevent touch from triggering click as well
            button.addEventListener('click', (e) => {
                e.preventDefault();
            });

            // Also support mouse for desktop testing
            button.addEventListener('mousedown', (e) => {
                e.preventDefault();
                this.keys[key] = true;
            });

            button.addEventListener('mouseup', (e) => {
                e.preventDefault();
                this.keys[key] = false;
            });

            // Prevent context menu on long press
            button.addEventListener('contextmenu', (e) => {
                e.preventDefault();
            });
        };

        setupTouchButton('btn-up', 'ArrowUp');
        setupTouchButton('btn-down', 'ArrowDown');
        setupTouchButton('btn-left', 'ArrowLeft');
        setupTouchButton('btn-right', 'ArrowRight');

        // Swipe controls on canvas
        let touchStartX = 0;
        let touchStartY = 0;
        this.canvas.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        this.canvas.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const dx = touchEndX - touchStartX;
            const dy = touchEndY - touchStartY;
            const minSwipeDistance = 30;

            if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > minSwipeDistance) {
                // Horizontal swipe
                if (dx > 0) {
                    this.player.move(DIR.RIGHT, Date.now());
                } else {
                    this.player.move(DIR.LEFT, Date.now());
                }
            } else if (Math.abs(dy) > minSwipeDistance) {
                // Vertical swipe
                if (dy > 0) {
                    this.player.move(DIR.DOWN, Date.now());
                } else {
                    this.player.move(DIR.UP, Date.now());
                }
            }
        }, { passive: true });

        // Game screen buttons
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.currentLevel = this.startingLevel;
            this.totalScore = 0;
            this.hideAllScreens();
            this.loadLevel(this.currentLevel);
            this.gameLoop(0);
        });

        document.getElementById('retry-btn').addEventListener('click', () => {
            this.hideAllScreens();
            this.loadLevel(this.currentLevel);
            this.gameLoop(0);
        });

        document.getElementById('continue-btn').addEventListener('click', () => {
            this.nextLevel();
        });

        document.getElementById('final-restart-btn').addEventListener('click', () => {
            location.reload();
        });

        // Menu button to reload/restart game
        document.getElementById('menu-btn').addEventListener('click', () => {
            location.reload();
        });

        // Handle window resize for responsive canvas
        window.addEventListener('resize', () => {
            if (this.gameStarted) {
                this.setupResponsiveCanvas();
            }
        });
    }

    // Detect if device is mobile/touch-enabled
    isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
            || ('ontouchstart' in window);
    }

    hideAllScreens() {
        document.getElementById('victory-screen').classList.add('hidden');
        document.getElementById('gameover-screen').classList.add('hidden');
        document.getElementById('level-transition-screen').classList.add('hidden');
        document.getElementById('final-victory-screen').classList.add('hidden');
    }

    nextLevel() {
        this.hideAllScreens();
        this.currentLevel++;

        // Sauvegarder progression
        this.saveProgress();

        // Charger niveau suivant
        this.loadLevel(this.currentLevel);
        this.gameLoop(0);
    }

    saveProgress() {
        localStorage.setItem('policeVsThieves_level', this.currentLevel);
        localStorage.setItem('policeVsThieves_totalScore', this.totalScore);
    }

    loadProgress() {
        const savedLevel = localStorage.getItem('policeVsThieves_level');
        const savedScore = localStorage.getItem('policeVsThieves_totalScore');

        if (savedLevel) {
            this.currentLevel = parseInt(savedLevel);
            console.log(`📂 Progress loaded: Level ${this.currentLevel}`);
        }

        if (savedScore) {
            this.totalScore = parseInt(savedScore);
        }
    }

    clearProgress() {
        localStorage.removeItem('policeVsThieves_level');
        localStorage.removeItem('policeVsThieves_totalScore');
    }

    spawnThieves(count, speed) {
        for (let i = 0; i < count; i++) {
            let x, y, attempts = 0;
            do {
                x = Math.floor(Math.random() * (CONFIG.gridWidth - 2)) + 1;
                y = Math.floor(Math.random() * (CONFIG.gridHeight - 2)) + 1;
                attempts++;
            } while ((!this.map.isWalkable(x, y) || !this.map.isReachable(x, y, 1, 1)) && attempts < 100);

            if (this.map.isWalkable(x, y) && this.map.isReachable(x, y, 1, 1)) {
                this.thieves.push(new Thief(x, y, this.map, speed));
            }
        }
    }

    spawnCoins(count) {
        for (let i = 0; i < count; i++) {
            let x, y, attempts = 0;
            do {
                x = Math.floor(Math.random() * (CONFIG.gridWidth - 2)) + 1;
                y = Math.floor(Math.random() * (CONFIG.gridHeight - 2)) + 1;
                attempts++;
            } while ((!this.map.isWalkable(x, y) || !this.map.isReachable(x, y, 1, 1)) && attempts < 100);

            if (this.map.isWalkable(x, y) && this.map.isReachable(x, y, 1, 1)) {
                this.coins.push(new Coin(x, y));
            }
        }
    }

    spawnPowerUps(count) {
        const types = [POWERUP_TYPE.SIREN, POWERUP_TYPE.SPEED, POWERUP_TYPE.RADAR];
        for (let i = 0; i < count; i++) {
            let x, y, attempts = 0;
            do {
                x = Math.floor(Math.random() * (CONFIG.gridWidth - 2)) + 1;
                y = Math.floor(Math.random() * (CONFIG.gridHeight - 2)) + 1;
                attempts++;
            } while ((!this.map.isWalkable(x, y) || !this.map.isReachable(x, y, 1, 1)) && attempts < 100);

            if (this.map.isWalkable(x, y) && this.map.isReachable(x, y, 1, 1)) {
                this.powerups.push(new PowerUp(x, y, types[i % types.length]));
            }
        }
    }

    updateHUD() {
        const coinsCollected = this.coins.filter(c => c.collected).length;
        const coinsTotal = this.coins.length;
        const thievesCaught = this.thieves.filter(t => !t.active).length;
        const thievesTotal = this.thieves.length;

        document.getElementById('score').textContent = this.score;

        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        document.getElementById('timer').textContent =
            `${minutes}:${seconds.toString().padStart(2, '0')}`;

        document.getElementById('coins-collected').textContent = coinsCollected;
        document.getElementById('coins-total').textContent = coinsTotal;
        document.getElementById('thieves-caught').textContent = thievesCaught;
        document.getElementById('thieves-total').textContent = thievesTotal;

        // Power-up actif
        const powerupEl = document.getElementById('powerup-active');
        if (this.activePowerup) {
            const timeLeft = Math.ceil((this.powerupEndTime - Date.now()) / 1000);
            if (this.activePowerup === POWERUP_TYPE.SIREN) {
                powerupEl.textContent = `🚨 Siren (${timeLeft}s)`;
            } else if (this.activePowerup === POWERUP_TYPE.SPEED) {
                powerupEl.textContent = `⚡ Speed (${timeLeft}s)`;
            } else if (this.activePowerup === POWERUP_TYPE.RADAR) {
                powerupEl.textContent = `📡 Radar (${timeLeft}s)`;
            }
            powerupEl.classList.add('active');
        } else {
            powerupEl.textContent = 'None';
            powerupEl.classList.remove('active');
        }
    }

    handleInput(currentTime) {
        if (this.keys['ArrowUp']) this.player.move(DIR.UP, currentTime);
        if (this.keys['ArrowDown']) this.player.move(DIR.DOWN, currentTime);
        if (this.keys['ArrowLeft']) this.player.move(DIR.LEFT, currentTime);
        if (this.keys['ArrowRight']) this.player.move(DIR.RIGHT, currentTime);
    }

    update(currentTime) {
        if (this.gameWon || this.gameOver || !this.gameStarted) return;

        // Input
        this.handleInput(currentTime);

        // Timer
        if (Date.now() - this.lastSecond >= 1000) {
            this.timeLeft--;
            this.lastSecond = Date.now();

            if (this.timeLeft <= 0) {
                this.triggerGameOver('Temps écoulé !');
                return;
            }
        }

        // Power-up expiration
        if (this.activePowerup && Date.now() >= this.powerupEndTime) {
            this.deactivatePowerup();
        }

        // Déplacement voleurs
        this.thieves.forEach(thief => {
            thief.moveIntelligent(currentTime, this.player.x, this.player.y);
        });

        // Collision police/voleurs = CAPTURE (sans danger)
        this.thieves.forEach(thief => {
            if (thief.active && thief.x === this.player.x && thief.y === this.player.y) {
                thief.catch(); // Capture du voleur
                this.score += this.levelConfig.thiefValue; // Points bonus pour la capture
            }
        });

        // Collision police/pièces
        this.coins.forEach(coin => {
            if (!coin.collected && coin.x === this.player.x && coin.y === this.player.y) {
                coin.collect();
                this.score += this.levelConfig.coinValue;
            }
        });

        // Collision police/power-ups
        this.powerups.forEach(powerup => {
            if (!powerup.collected && powerup.x === this.player.x && powerup.y === this.player.y) {
                powerup.collect();
                this.activatePowerup(powerup.type);
            }
        });

        // Vérifier victoire
        this.checkVictory();

        // MAJ HUD
        this.updateHUD();
    }

    activatePowerup(type) {
        this.activePowerup = type;

        if (type === POWERUP_TYPE.SIREN) {
            // Figer tous les voleurs pendant 5 secondes
            this.thieves.forEach(t => t.freeze());
            this.powerupEndTime = Date.now() + 5000;
        } else if (type === POWERUP_TYPE.SPEED) {
            // Doubler la vitesse pendant 10 secondes
            this.player.speedBoost = 2;
            this.powerupEndTime = Date.now() + 10000;
        } else if (type === POWERUP_TYPE.RADAR) {
            // Activer le radar pendant 15 secondes
            this.powerupEndTime = Date.now() + 15000;
        }
    }

    deactivatePowerup() {
        if (this.activePowerup === POWERUP_TYPE.SIREN) {
            this.thieves.forEach(t => t.unfreeze());
        } else if (this.activePowerup === POWERUP_TYPE.SPEED) {
            this.player.speedBoost = 1;
        }

        this.activePowerup = null;
        this.powerupEndTime = 0;
    }

    checkVictory() {
        const allCoinsCollected = this.coins.every(c => c.collected);
        const allThievesCaught = this.thieves.every(t => !t.active);

        if (allCoinsCollected && allThievesCaught && !this.gameWon) {
            // Bonus si terminé rapidement
            if (this.timeLeft > this.levelConfig.timeLimit / 2) {
                this.score += 100;
            }

            // Ajouter le score du niveau au total
            this.totalScore += this.score;

            this.gameWon = true;

            // Vérifier si c'est le dernier niveau
            if (this.currentLevel >= 5) {
                this.showFinalVictoryScreen();
            } else {
                this.showLevelTransitionScreen();
            }
        }
    }

    triggerGameOver(reason) {
        this.gameOver = true;
        this.showGameOverScreen(reason);
    }

    showVictoryScreen() {
        // Ancienne méthode, maintenant pour une seule victoire de niveau
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('victory-screen').classList.remove('hidden');
    }

    showLevelTransitionScreen() {
        const nextLevel = this.currentLevel + 1;
        const nextLevelConfig = CONFIG.levels[nextLevel];

        // Remplir les informations du prochain niveau
        document.getElementById('next-level-number').textContent = nextLevel;
        document.getElementById('level-name').textContent = nextLevelConfig.name;
        document.getElementById('transition-score').textContent = this.totalScore;
        document.getElementById('transition-thieves').textContent = nextLevelConfig.thiefCount;
        document.getElementById('transition-coins').textContent = nextLevelConfig.coinCount;

        // Formater le temps
        const minutes = Math.floor(nextLevelConfig.timeLimit / 60);
        const seconds = nextLevelConfig.timeLimit % 60;
        document.getElementById('transition-time').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        // Afficher l'écran
        document.getElementById('level-transition-screen').classList.remove('hidden');
    }

    showFinalVictoryScreen() {
        // Victoire finale après avoir terminé tous les niveaux
        document.getElementById('total-final-score').textContent = this.totalScore;
        document.getElementById('final-victory-screen').classList.remove('hidden');

        // Nettoyer la progression sauvegardée
        this.clearProgress();
    }

    showGameOverScreen(reason) {
        document.getElementById('gameover-reason').textContent = reason;
        document.getElementById('gameover-score').textContent = this.score;
        document.getElementById('gameover-screen').classList.remove('hidden');
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (!this.gameStarted) return;

        // Carte
        this.map.render(this.ctx);

        // Pièces
        this.coins.forEach(coin => coin.render(this.ctx));

        // Power-ups
        this.powerups.forEach(powerup => powerup.render(this.ctx));

        // Voleurs
        this.thieves.forEach(thief => thief.render(this.ctx));

        // Joueur
        this.player.render(this.ctx);

        // Radar (si actif)
        if (this.activePowerup === POWERUP_TYPE.RADAR) {
            this.renderRadar();
        }
    }

    renderRadar() {
        // Afficher les positions des voleurs avec des cercles
        this.ctx.strokeStyle = '#9b59b6';
        this.ctx.lineWidth = 3;
        this.thieves.forEach(thief => {
            if (thief.active) {
                const px = thief.x * CONFIG.tileSize + CONFIG.tileSize / 2;
                const py = thief.y * CONFIG.tileSize + CONFIG.tileSize / 2;
                this.ctx.beginPath();
                this.ctx.arc(px, py, CONFIG.tileSize, 0, Math.PI * 2);
                this.ctx.stroke();
            }
        });
    }

    gameLoop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.update(timestamp);
        this.render();

        requestAnimationFrame((t) => this.gameLoop(t));
    }
}

// ========================================
// DÉMARRAGE
// ========================================
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');

    // Charger les sprites Kenney avant de démarrer le jeu
    SPRITES.load(() => {
        // Une fois les sprites chargés, créer le jeu
        new Game(canvas);
    });
});
