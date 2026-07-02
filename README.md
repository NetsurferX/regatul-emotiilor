# 🌈 Regatul Emoțiilor

> Joc educațional interactiv pentru copii - O aventură în Regatul Emoțiilor

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](package.json)

## 🎮 Despre Proiect

**Regatul Emoțiilor** este un joc educațional interactiv care ajută copiii să înțeleagă și să gestioneze emoțiile. Construit cu [Phaser 3](https://phaser.io/) și [Vite](https://vitejs.dev/), proiectul oferă o experiență de joc captivantă și educativă.

### ✨ Caracteristici

- 🎯 Gameplay educațional focusat pe emoții
- 🎨 Grafică colorată și atractivă pentru copii
- 📱 Responsive design
- ⚡ Performance optimizat cu Vite
- 🔄 Arhitectură modulară și extensibilă

## 🚀 Quickstart

### Cerințe
- Node.js >= 16
- npm >= 8

### Instalare & Rulare

```bash
# 1. Clonează repository-ul
git clone https://github.com/NetsurferX/regatul-emotiilor.git
cd regatul-emotiilor

# 2. Instalează dependențele
npm install

# 3. Pornește dev server
npm run dev

# 4. Build pentru producție
npm run build

# 5. Preview producție
npm run preview
```

Dev server se va deschide la `http://localhost:5173`

## 📁 Structură Proiect

```
regatul-emotiilor/
├── src/
│   ├── game/              # Core engine
│   │   ├── config.js      # Configurare Phaser
│   │   └── Game.js        # Clasa principală
│   ├── scenes/            # Scenele jocului
│   │   ├── BootScene.js
│   │   ├── MenuScene.js
│   │   └── WorldScene.js
│   ├── styles/            # CSS-uri
│   │   └── main.css
│   ├── assets/            # Resurse (sprites, audio, etc)
│   └── main.js            # Entry point
├── public/                # Fișiere statice
├── tests/                 # Test suite
├── docs/                  # Documentație
├── .github/               # GitHub Actions, templates
├── index.html
├── vite.config.js
├── package.json
├── LICENSE
└── README.md
```

## 🛠 Tehnologiile Folosite

| Tehnologie | Versiune | Rol |
|-----------|----------|-----|
| **Phaser** | ^3.80.0 | Game Engine |
| **Vite** | ^5.0.0 | Build Tool & Dev Server |
| **JavaScript (ES6+)** | - | Limbajul de programare |

## 📖 Documentație

- [Game Architecture](docs/ARCHITECTURE.md) - Arhitectura jocului
- [Development Guide](docs/DEVELOPMENT.md) - Ghid pentru dezvoltatori
- [Contributing](docs/CONTRIBUTING.md) - Cum să contribui

## 🤝 Contribuții

Orice contribuție este binevenită! Consultă [CONTRIBUTING.md](docs/CONTRIBUTING.md) pentru detalii despre procesul de contribuție.

### Pași pentru contribuție:
1. Fork repository-ul
2. Creează o branch pentru feature-ul tău (`git checkout -b feature/amazing-feature`)
3. Commit-ează schimbările (`git commit -m 'Add amazing feature'`)
4. Push la branch (`git push origin feature/amazing-feature`)
5. Deschide un Pull Request

## 📋 License

Acest proiect este licențiat sub MIT License - consultă [LICENSE](LICENSE) pentru detalii.

## 👨‍💻 Autori

- **NetsurferX** - Creator & Maintainer

## 🎯 Roadmap

- [ ] Implementare scene jocului
- [ ] Sistem de personaje
- [ ] Mecanică de gameplay
- [ ] Sistem de save/load
- [ ] Sunet și muzică
- [ ] Testare QA
- [ ] Deploy producție

## 📞 Contact & Support

- 🐛 [Raportează bug-uri](https://github.com/NetsurferX/regatul-emotiilor/issues)
- 💡 [Sugerează feature-uri](https://github.com/NetsurferX/regatul-emotiilor/issues)
- 📧 Contact: [email - dacă e disponibil]

---

**Built with ❤️ for educational purposes**
