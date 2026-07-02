/**
 * MiniGameManager - Gestiona mini-games
 * 🎮 Memory Game, Slider Game, Quiz Game
 */

export class MemoryGame {
  constructor(scene) {
    this.scene = scene;
    this.isActive = false;
    this.cards = [];
    this.flipped = [];
    this.matched = 0;
    this.moves = 0;
    this.score = 0;
  }

  /**
   * Start memory game
   */
  start() {
    this.isActive = true;
    this.cards = [];
    this.flipped = [];
    this.matched = 0;
    this.moves = 0;
    this.score = 0;

    // Create emotion pairs
    const emotions = ['😊', '😌', '😢', '😠', '😨'];
    const pairs = [...emotions, ...emotions].sort(() => Math.random() - 0.5);

    // Create cards
    let cardIndex = 0;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 5; col++) {
        const x = 300 + col * 120;
        const y = 250 + row * 150;

        this.cards.push({
          id: cardIndex,
          emoji: pairs[cardIndex],
          x: x,
          y: y,
          flipped: false,
          matched: false,
          graphics: null,
          text: null
        });

        cardIndex++;
      }
    }

    this.renderCards();
    this.scene.uiManager.showNotification('🧠 Memory Game Started!', 0x2196f3, 2000);
  }

  /**
   * Render all cards
   */
  renderCards() {
    this.cards.forEach(card => {
      // Card background
      const bg = this.scene.add.rectangle(card.x, card.y, 100, 100, card.flipped ? 0xffeb3b : 0x9c9c9c);
      bg.setStrokeStyle(2, 0x666666);
      bg.setInteractive();

      // Card text
      const text = this.scene.add.text(card.x, card.y, card.flipped ? card.emoji : '?', {
        fontSize: card.flipped ? '48px' : '32px',
        align: 'center',
        color: '#ffffff'
      }).setOrigin(0.5);

      card.graphics = bg;
      card.text = text;

      // Click handler
      bg.on('pointerdown', () => {
        if (!card.matched && this.flipped.length < 2) {
          this.flipCard(card);
        }
      });

      bg.on('pointerover', () => {
        if (!card.matched && !card.flipped) {
          bg.setFillStyle(0xb0b0b0);
        }
      });

      bg.on('pointerout', () => {
        if (!card.matched && !card.flipped) {
          bg.setFillStyle(0x9c9c9c);
        }
      });
    });
  }

  /**
   * Flip a card
   */
  flipCard(card) {
    if (card.flipped) return;

    card.flipped = true;
    card.text.setText(card.emoji);
    card.text.setFontSize(48);
    card.graphics.setFillStyle(0xffeb3b);

    this.flipped.push(card);

    if (this.flipped.length === 2) {
      this.moves++;
      setTimeout(() => this.checkMatch(), 800);
    }
  }

  /**
   * Check if cards match
   */
  checkMatch() {
    const [card1, card2] = this.flipped;

    if (card1.emoji === card2.emoji) {
      // Match!
      card1.matched = true;
      card2.matched = true;
      this.matched++;
      this.score += Math.max(100 - this.moves * 5, 10);

      if (this.matched === 5) {
        this.endGame(true);
      }
    } else {
      // No match
      card1.flipped = false;
      card2.flipped = false;
      card1.text.setText('?');
      card1.text.setFontSize(32);
      card1.graphics.setFillStyle(0x9c9c9c);
      card2.text.setText('?');
      card2.text.setFontSize(32);
      card2.graphics.setFillStyle(0x9c9c9c);
    }

    this.flipped = [];
  }

  /**
   * End game
   */
  endGame(won) {
    this.isActive = false;
    const message = won 
      ? `🎉 You Won!\nMoves: ${this.moves}\nScore: ${Math.round(this.score)}⭐`
      : '❌ Game Over!';
    this.scene.uiManager.showNotification(message, won ? 0x4caf50 : 0xf44336, 3000);

    if (won) {
      this.scene.questManager.totalStars += Math.round(this.score / 10);
    }

    return this.score;
  }

  /**
   * Cleanup
   */
  cleanup() {
    this.cards.forEach(card => {
      if (card.graphics) card.graphics.destroy();
      if (card.text) card.text.destroy();
    });
  }
}

export class SliderGame {
  constructor(scene) {
    this.scene = scene;
    this.isActive = false;
    this.score = 0;
    this.rounds = 0;
    this.maxRounds = 5;
  }

  /**
   * Start slider game
   */
  start() {
    this.isActive = true;
    this.score = 0;
    this.rounds = 0;
    this.playRound();
  }

  /**
   * Play a round
   */
  playRound() {
    if (this.rounds >= this.maxRounds) {
      this.endGame();
      return;
    }

    this.rounds++;
    const emotions = ['😊', '😌', '😢', '😠', '😨'];
    const targetEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    const targetPosition = Math.random() * 800; // 0-800px

    const instructions = this.scene.add.text(640, 150, `Match: ${targetEmotion}`, {
      fontSize: '32px',
      fontStyle: 'bold',
      color: '#ffffff'
    }).setOrigin(0.5);

    // Slider track
    const trackBg = this.scene.add.rectangle(640, 350, 800, 20, 0x333333);
    trackBg.setStrokeStyle(2, 0x666666);

    // Slider handle
    let sliderX = 200;
    const handle = this.scene.add.rectangle(sliderX + 40, 350, 40, 60, 0x4caf50);
    handle.setInteractive();
    handle.setStrokeStyle(2, 0x2e7d32);

    // Position indicator
    const targetIndicator = this.scene.add.rectangle(targetPosition + 40, 320, 20, 80, 0xffeb3b, 0.3);

    // Drag handler
    let isDragging = false;
    handle.on('pointerdown', () => {
      isDragging = true;
    });

    this.scene.input.on('pointerup', () => {
      isDragging = false;
    });

    this.scene.input.on('pointermove', (pointer) => {
      if (!isDragging || !this.isActive) return;

      sliderX = Math.max(0, Math.min(800, pointer.x - 40));
      handle.x = sliderX + 40;
    });

    // Time limit
    let timeLeft = 10;
    const timerText = this.scene.add.text(640, 250, `Time: ${timeLeft}s`, {
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const timer = setInterval(() => {
      timeLeft--;
      timerText.setText(`Time: ${timeLeft}s`);

      if (timeLeft <= 0) {
        clearInterval(timer);
        this.checkSliderMatch(sliderX, targetPosition, instructions, trackBg, handle, targetIndicator, timerText);
      }
    }, 1000);
  }

  /**
   * Check slider accuracy
   */
  checkSliderMatch(sliderX, targetX, ...elements) {
    const accuracy = Math.abs(sliderX - targetX);
    const isMatch = accuracy < 50; // 50px tolerance

    if (isMatch) {
      this.score += Math.max(100 - accuracy * 2, 10);
      this.scene.uiManager.showNotification('✅ Correct!', 0x4caf50, 1000);
    } else {
      this.scene.uiManager.showNotification('❌ Try Again!', 0xf44336, 1000);
    }

    // Cleanup
    elements.forEach(el => {
      if (el && el.destroy) el.destroy();
    });

    // Next round
    setTimeout(() => {
      this.playRound();
    }, 1500);
  }

  /**
   * End game
   */
  endGame() {
    this.isActive = false;
    this.scene.uiManager.showNotification(
      `🎚️ Slider Game Over!\nScore: ${Math.round(this.score)}⭐`,
      0x4caf50,
      3000
    );
    this.scene.questManager.totalStars += Math.round(this.score / 10);
  }

  /**
   * Clean up slider game elements
   */
  cleanup() {
    this.isActive = false;
  }
}

export class QuizGame {
  constructor(scene) {
    this.scene = scene;
    this.isActive = false;
    this.score = 0;
    this.questions = [
      {
        question: 'Cum ar trebui să reacționezi dacă ești supărat?',
        options: ['Strig', 'Respir și număr', 'Iau orice'],
        correct: 1
      },
      {
        question: 'Ce înseamnă emoția CALM?',
        options: ['Furie', 'Liniște și pace', 'Frică'],
        correct: 1
      },
      {
        question: 'Cum poți gestiona frica?',
        options: ['O ignori', 'Te gândești la lucruri bune', 'Te ascunzi'],
        correct: 1
      },
      {
        question: 'Ce e OK să nu fii vesel tot timpul?',
        options: ['Da, tristeția e normală', 'Nu, trebuie să fii vesel', 'Nu conteaza'],
        correct: 0
      },
      {
        question: 'Care e cea mai sănătoasă coping strategy?',
        options: ['Să respiri profund', 'Să țipi', 'Să fii agresiv'],
        correct: 0
      }
    ];
    this.currentQuestion = 0;
  }

  /**
   * Start quiz game
   */
  start() {
    this.isActive = true;
    this.score = 0;
    this.currentQuestion = 0;
    this.askQuestion();
  }

  /**
   * Ask current question
   */
  askQuestion() {
    if (this.currentQuestion >= this.questions.length) {
      this.endGame();
      return;
    }

    const q = this.questions[this.currentQuestion];
    const questionText = this.scene.add.text(640, 200, q.question, {
      fontSize: '20px',
      color: '#ffffff',
      align: 'center',
      wordWrap: { width: 500 }
    }).setOrigin(0.5);

    // Answer buttons
    q.options.forEach((option, index) => {
      const y = 350 + index * 80;
      const btn = this.scene.add.rectangle(640, y, 400, 60, 0x333333);
      btn.setStrokeStyle(2, 0x666666);
      btn.setInteractive();

      const btnText = this.scene.add.text(640, y, `${String.fromCharCode(65 + index)}) ${option}`, {
        fontSize: '16px',
        color: '#ffffff',
        align: 'center'
      }).setOrigin(0.5);

      btn.on('pointerover', () => {
        btn.setFillStyle(0x4caf50);
        btn.setStrokeStyle(2, 0x2e7d32);
      });

      btn.on('pointerout', () => {
        btn.setFillStyle(0x333333);
        btn.setStrokeStyle(2, 0x666666);
      });

      btn.on('pointerdown', () => {
        this.answerQuestion(index === q.correct, questionText, btn, btnText);
      });
    });

    const progressText = this.scene.add.text(640, 100, `Question ${this.currentQuestion + 1}/${this.questions.length}`, {
      fontSize: '16px',
      color: '#cccccc'
    }).setOrigin(0.5);
  }

  /**
   * Check answer
   */
  answerQuestion(isCorrect, questionText, button, buttonText) {
    if (isCorrect) {
      this.score += 20;
      button.setFillStyle(0x4caf50);
      this.scene.uiManager.showNotification('✅ Correct!', 0x4caf50, 1000);
    } else {
      button.setFillStyle(0xf44336);
      this.scene.uiManager.showNotification('❌ Wrong!', 0xf44336, 1000);
    }

    // Move to next question
    setTimeout(() => {
      // Cleanup
      questionText.destroy();
      button.destroy();
      buttonText.destroy();

      this.currentQuestion++;
      this.askQuestion();
    }, 1500);
  }

  /**
   * End game
   */
  endGame() {
    this.isActive = false;
    const percentage = (this.score / (this.questions.length * 20)) * 100;
    this.scene.uiManager.showNotification(
      `❓ Quiz Complete!\nScore: ${this.score}/100 (${Math.round(percentage)}%)`,
      0x4caf50,
      3000
    );
    this.scene.questManager.totalStars += Math.round(this.score / 5);
  }

  /**
   * Clean up quiz game elements
   */
  cleanup() {
    this.isActive = false;
  }
}

export class MiniGameManager {
  constructor(scene) {
    this.scene = scene;
    this.memoryGame = new MemoryGame(scene);
    this.sliderGame = new SliderGame(scene);
    this.quizGame = new QuizGame(scene);
    this.activeGame = null;
  }

  /**
   * Start mini game
   */
  startMiniGame(gameType) {
    switch (gameType) {
      case 'memory':
        this.activeGame = 'memory';
        this.memoryGame.start();
        break;
      case 'slider':
        this.activeGame = 'slider';
        this.sliderGame.start();
        break;
      case 'quiz':
        this.activeGame = 'quiz';
        this.quizGame.start();
        break;
    }
  }

  /**
   * Stop current game
   */
  stopGame() {
    if (this.activeGame === 'memory') {
      this.memoryGame.cleanup();
    } else if (this.activeGame === 'slider') {
      this.sliderGame.cleanup();
    } else if (this.activeGame === 'quiz') {
      this.quizGame.cleanup();
    }
    this.activeGame = null;
  }
}
