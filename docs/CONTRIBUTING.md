# 🤝 Contributing Guide

Mulțumim pentru interes în a contribui la **Regatul Emoțiilor**! 🌈

## Code of Conduct

- Respectă și incluzie pentru toți
- Feedback constructiv și civilizat
- Fără limbaj ofensator sau discriminatoriu
- Acceptă critica profesională

## Cum Contribui?

### 1. Raportare Bug-uri 🐛

Deschide un issue cu:
- Descriere clară a bug-ului
- Pași de reproducer
- Expected vs actual behavior
- Screenshots/logs dacă relevant

### 2. Sugestii Feature 💡

Propune feature-uri prin:
- Issue cu eticheta `enhancement`
- Descriere detaliată a use case-ului
- Posibile soluții

### 3. Pull Request 🔧

```bash
# 1. Fork repository
git clone https://github.com/YOUR_USERNAME/regatul-emotiilor.git

# 2. Create feature branch
git checkout -b feature/amazing-feature

# 3. Make changes
# ... edit files ...

# 4. Commit changes
git add .
git commit -m "Add: amazing feature"

# 5. Push to branch
git push origin feature/amazing-feature

# 6. Open Pull Request on GitHub
# Descriei ce ai schimbat și de ce
```

## Commit Message Format

Urmează conventional commits:

```
<type>: <subject>

<body (optional)>

<footer (optional)>
```

Types:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting (no code change)
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Tests
- `chore:` - Build, dependencies

Examples:
```
feat: Add emotion system to WorldScene
fix: Correct menu button alignment
docs: Update setup instructions
refactor: Simplify input handling
```

## Code Style

### JavaScript
- Use ES6+ features
- 2 spaces indentation
- Semicolons required
- No `var`, use `const`/`let`

```javascript
// ✅ Good
const handleInput = (event) => {
  const key = event.key;
  console.log(key);
};

// ❌ Bad
var handleInput = function(event) {
  var key = event.key
  console.log(key)
}
```

### CSS
- BEM naming (Block-Element-Modifier)
- Mobile-first responsive design
- 2 spaces indentation

```css
/* ✅ Good */
.menu-button {
  padding: 10px;
}

.menu-button--active {
  background: #00cc88;
}

/* ❌ Bad */
.btn {
  padding: 10px;
}

.btn_active {
  background: #00cc88;
}
```

## Pre-PR Checklist

Before submitting PR:
- [ ] Code follows style guide
- [ ] No console errors/warnings
- [ ] Tested locally (`npm run dev`)
- [ ] Assets optimized (images compressed, etc)
- [ ] Comments added for complex logic
- [ ] Commit messages are clear
- [ ] No breaking changes (or clearly documented)

## Review Process

1. **Automatic Checks** - CI/CD validates code
2. **Code Review** - Maintainers review changes
3. **Feedback** - Address review comments
4. **Approval** - Merge when approved

## Development Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests
npm run test

# Build production
npm run build
```

## Project Structure for Contributors

```
regatul-emotiilor/
├── src/
│   ├── game/          # Phaser configuration
│   ├── scenes/        # Game scenes
│   ├── assets/        # Game resources
│   ├── styles/        # CSS files
│   └── main.js        # Entry point
├── docs/              # Documentation
├── tests/             # Test files
└── public/            # Static files
```

## Getting Help

- 📖 Check [DEVELOPMENT.md](DEVELOPMENT.md) for setup
- 📚 Check [ARCHITECTURE.md](ARCHITECTURE.md) for design
- 💬 Open an issue with `question` label
- 🤔 Discuss in issue comments

## Areas Needing Help

- 🎨 **Graphics/Design** - Sprites, animations, UI
- 🔊 **Audio** - Music and sound effects
- 🧪 **Testing** - Unit and integration tests
- 📱 **Mobile** - Mobile optimization
- 🌐 **Localization** - Translations
- 📖 **Documentation** - Better docs, tutorials

## Recognition

- Contributors listed in README
- Commits attributed with Co-authored-by
- Regular contributors invited as collaborators

---

**Mulțumim că ajuți să facem jocul mai bun! 🚀**
