# 🔨 Development Guide

## Pregătire Mediu Local

### Cerințe
- **Node.js** >= 16
- **npm** >= 8
- Un editor (VSCode recomandad)

### Setup
```bash
git clone https://github.com/NetsurferX/regatul-emotiilor.git
cd regatul-emotiilor
npm install
npm run dev
```

## Command-uri Disponibile

```bash
npm run dev      # Pornit dev server (auto-reload la hot module replacement)
npm run build    # Compilează pentru producție
npm run preview  # Testează build-ul local
npm run test     # Rulează test suite (dacă e configurat)
npm run lint     # Verifică code style (dacă e configurat)
```

## Structura Proiectului

```
src/
├── main.js              # Entry point
├── game/
│   ├── Game.js         # Main game class
│   └── config.js       # Phaser configuration
├── scenes/
│   ├── BootScene.js    # Loading scene
│   ├── MenuScene.js    # Main menu
│   └── WorldScene.js   # Gameplay scene
├── assets/             # Resurse jocului
│   ├── sprites/
│   ├── audio/
│   ├── animations/
│   └── data/
└── styles/
    └── main.css
```

## Development Workflow

### 1. Adăugare Scene Nouă
```javascript
// src/scenes/MyScene.js
import Phaser from 'phaser';

export class MyScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MyScene' });
  }

  preload() {
    // Preload assets
  }

  create() {
    // Initialize scene
  }

  update() {
    // Game logic per frame
  }
}
```

Apoi în `src/game/config.js`:
```javascript
import { MyScene } from '../scenes/MyScene.js';

export const config = {
  // ...
  scene: [
    BootScene,
    MenuScene,
    MyScene,  // Add here
    WorldScene
  ]
};
```

### 2. Adăugare Assets

Plasează în directorul corespunzător:
- **Imagini**: `src/assets/sprites/`
- **Audio**: `src/assets/audio/`
- **Data**: `src/assets/data/`

Preload în BootScene:
```javascript
preload() {
  this.load.image('background', 'src/assets/sprites/background.png');
  this.load.audio('bgm', 'src/assets/audio/background-music.mp3');
}
```

### 3. Coding Standards

#### Naming Conventions
- **Classes**: `PascalCase` (e.g., `MyScene`, `Player`)
- **Functions**: `camelCase` (e.g., `handleInput()`, `updatePhysics()`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `PLAYER_SPEED`, `WORLD_WIDTH`)
- **Files**: `PascalCase` pentru classes, `camelCase` pentru utilities

#### Code Organization
```javascript
export class MyClass {
  constructor() {
    // Initialize properties
  }

  // Lifecycle methods first
  preload() { }
  create() { }
  update() { }

  // Public methods
  publicMethod() { }

  // Private methods (prefixed with #)
  #privateMethod() { }
}
```

#### Comments
- Comentează logica complexă
- Evită comentarii evidente
- Folosește JSDoc pentru funcții publice

```javascript
/**
 * Calculate player movement based on input
 * @param {number} dx - Delta X
 * @param {number} dy - Delta Y
 * @returns {Object} New position
 */
handleMovement(dx, dy) {
  // Implementation
}
```

## Debugging

### Browser DevTools
```
F12 / Ctrl+Shift+I
```

### Phaser Debug Mode
În `config.js`:
```javascript
physics: {
  arcade: {
    debug: true  // Show physics bodies
  }
}
```

### Console Logging
```javascript
console.log('🌈 Message');    // Info
console.warn('⚠️ Warning');   // Warning
console.error('❌ Error');    // Error
```

## Performance Tips

1. **Caching**: Reuse texture at static bodies
2. **Object Pooling**: Reuse game objects instead of creating/destroying
3. **Asset Optimization**: Compress images și audio
4. **Lazy Loading**: Încarcă assets doar când sunt necesare
5. **Update Optimization**: Evită operații heavy în update loop

## Testing

```bash
npm run test
```

(Setup to be configured as project grows)

## Deployment

```bash
npm run build
# Output în dist/ folder
# Deploy to hosting service (GitHub Pages, Vercel, Netlify, etc)
```

## Resources

- [Phaser 3 API](https://photonstorm.github.io/phaser3-docs/)
- [Phaser Tutorials](https://phaser.io/tutorials)
- [Vite Guide](https://vitejs.dev/guide/)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/)
