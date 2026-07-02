# 🌈 Regatul Emoțiilor - Architecture

## Structură Componentă

### Nivelul Superior: Game Engine
- **Game.js** - Clasa principală care extinde Phaser.Game
- **config.js** - Configurație centralizată pentru Phaser (scene-uri, physics, etc)

### Scene-uri (Scene Management)
- **BootScene** - Încarcă resurse și pregătește jocul
- **MenuScene** - Meniu principal cu butoane de navigare
- **WorldScene** - Scena principală de joc unde se petrece gameplay-ul

### Sistem de Resurse (Assets)
```
src/assets/
├── sprites/     # Personaje, obiecte, efecte
├── audio/       # Muzică, sound effects
├── animations/  # Sprite animations
└── data/        # JSON configs, strings, etc
```

### Sistem de Stiluri (CSS)
- **main.css** - Stiluri globale și responsive design

## Flow-ul Jocului

```
BootScene (Preload) 
    ↓ (assets loaded)
MenuScene (Start Screen)
    ↓ (user clicks start)
WorldScene (Gameplay)
    ↓ (game logic)
    ↓ (back to menu)
MenuScene
```

## Best Practices

### 1. Scene Organization
- Fiecare scenă este în propriul fișier
- Scenele sunt class-based pentru reutilizabilitate
- Datele globale se trec via data manager

### 2. Asset Management
- Assets preload-ate în BootScene
- Scene-uri mari vor folosi lazy loading
- Resurse organizate logic în subdirectoare

### 3. Game State
- Utilizează scene data pentru stare temporară
- Utilizează registry pentru stare globală
- LocalStorage pentru save/load

### 4. Performance
- Caching texturi și sprite sheets
- Object pooling pentru game objects
- Animații optimizate

## Extensibilitate

### Adăugare Scene Nouă
```javascript
import Phaser from 'phaser';

export class NewScene extends Phaser.Scene {
  constructor() {
    super({ key: 'NewScene' });
  }

  preload() { }
  create() { }
  update() { }
}
```

Apoi adaugă în config.js: `NewScene` la array-ul scenes.

### Adăugare Manager Custom
```javascript
export class CustomManager {
  constructor(scene) {
    this.scene = scene;
  }
  
  init() { }
  update() { }
}
```

## Resources
- [Phaser 3 Documentation](https://photonstorm.github.io/phaser3-docs/)
- [Phaser Examples](https://phaser.io/examples)
- [Vite Documentation](https://vitejs.dev/)
