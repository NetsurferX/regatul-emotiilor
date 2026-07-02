/**
 * AnimationManager - Gestiona animațiile pentru Eli
 * 🎬 Smooth animations for movement, emotions, etc
 */

export class AnimationManager {
  constructor(scene, eli, emotionManager) {
    this.scene = scene;
    this.eli = eli;
    this.emotionManager = emotionManager;

    this.isMoving = false;
    this.currentAnimationKey = 'idle';
    this.facingDirection = 'right'; // left, right
    this.animationSpeed = 0.1; // pixels per frame for walk
    
    // Create all animations
    this.createAnimations();
  }

  /**
   * Setup all animation tweens
   */
  createAnimations() {
    // We'll use tweens for smooth movement instead of sprite animations
    // since Eli is procedurally drawn
  }

  /**
   * Walk towards a position
   */
  walkTo(targetX, targetY, speed = 4, onComplete = null) {
    if (this.isMoving) return;

    this.isMoving = true;
    this.currentAnimationKey = 'walk';

    const distance = Phaser.Math.Distance.Between(
      this.eli.x,
      this.eli.y,
      targetX,
      targetY
    );

    const duration = (distance / speed) * 16; // Convert to milliseconds

    // Determine direction
    this.facingDirection = targetX > this.eli.x ? 'right' : 'left';

    // Create walk tween with pulse effect
    this.scene.tweens.add({
      targets: this.eli,
      x: targetX,
      y: targetY,
      duration: duration,
      ease: 'Linear',
      onUpdate: (tween) => {
        this.playWalkAnimation();
      },
      onComplete: () => {
        this.isMoving = false;
        this.currentAnimationKey = 'idle';
        this.playIdleAnimation();
        if (onComplete) onComplete();
      }
    });
  }

  /**
   * Simple walk animation - scale pulse
   */
  playWalkAnimation() {
    const time = this.scene.time.now * 0.01;
    const scale = 1 + Math.sin(time * 3) * 0.05;
    this.eli.setScale(scale, scale);
  }

  /**
   * Idle breathing animation
   */
  playIdleAnimation() {
    this.eli.setScale(1, 1);

    this.scene.tweens.add({
      targets: this.eli,
      scaleX: 1.05,
      scaleY: 0.95,
      duration: 1500,
      ease: 'Sine.inOut',
      repeat: -1,
      yoyo: true
    });
  }

  /**
   * Jump animation - happy reaction
   */
  playJumpAnimation() {
    const startY = this.eli.y;

    this.scene.tweens.add({
      targets: this.eli,
      y: startY - 50,
      duration: 300,
      ease: 'Quad.out'
    });

    this.scene.tweens.add({
      targets: this.eli,
      y: startY,
      duration: 300,
      ease: 'Bounce.out',
      delay: 300
    });
  }

  /**
   * Shake animation - angry/scared
   */
  playShakeAnimation(intensity = 5, duration = 500) {
    const startX = this.eli.x;
    const startY = this.eli.y;
    const shakes = 8;

    for (let i = 0; i < shakes; i++) {
      const offsetX = (Math.random() - 0.5) * intensity * 2;
      const offsetY = (Math.random() - 0.5) * intensity;

      this.scene.tweens.add({
        targets: this.eli,
        x: startX + offsetX,
        y: startY + offsetY,
        duration: duration / shakes,
        ease: 'Linear'
      });
    }

    // Return to original position
    this.scene.tweens.add({
      targets: this.eli,
      x: startX,
      y: startY,
      duration: 200,
      ease: 'Linear',
      delay: duration
    });
  }

  /**
   * Spin animation - confused
   */
  playSpinAnimation() {
    this.scene.tweens.add({
      targets: this.eli,
      angle: 360,
      duration: 600,
      ease: 'Linear'
    });
  }

  /**
   * Emotion transition - change color smoothly
   */
  playEmotionTransition(fromColor, toColor) {
    // Create a graphics object for smooth color transition
    const colorTween = {
      progress: 0
    };

    this.scene.tweens.add({
      targets: colorTween,
      progress: 1,
      duration: 400,
      ease: 'Sine.inOut',
      onUpdate: (tween) => {
        const progress = tween.targets[0].progress;
        const r1 = (fromColor >> 16) & 0xff;
        const g1 = (fromColor >> 8) & 0xff;
        const b1 = fromColor & 0xff;

        const r2 = (toColor >> 16) & 0xff;
        const g2 = (toColor >> 8) & 0xff;
        const b2 = toColor & 0xff;

        const r = Math.round(r1 + (r2 - r1) * progress);
        const g = Math.round(g1 + (g2 - g1) * progress);
        const b = Math.round(b1 + (b2 - b1) * progress);

        const newColor = (r << 16) | (g << 8) | b;
        this.eli.setFillStyle(newColor);
      }
    });
  }

  /**
   * Idle with bounce - happy state
   */
  playHappyIdleAnimation() {
    const startY = this.eli.y;

    this.scene.tweens.add({
      targets: this.eli,
      y: startY - 10,
      duration: 600,
      ease: 'Sine.inOut',
      repeat: -1,
      yoyo: true
    });
  }

  /**
   * Slump animation - sad state
   */
  playSadIdleAnimation() {
    this.scene.tweens.killTweensOf(this.eli);

    this.scene.tweens.add({
      targets: this.eli,
      scaleY: 0.8,
      duration: 800,
      ease: 'Sine.out',
      repeat: -1,
      yoyo: true
    });
  }

  /**
   * Tremor animation - scared state
   */
  playScaredIdleAnimation() {
    this.scene.tweens.killTweensOf(this.eli);

    this.scene.tweens.add({
      targets: this.eli,
      x: this.eli.x - 2,
      duration: 100,
      ease: 'Linear',
      repeat: -1,
      yoyo: true
    });
  }

  /**
   * Stop current animation and return to idle
   */
  stopAnimation() {
    this.scene.tweens.killTweensOf(this.eli);
    this.isMoving = false;
    this.currentAnimationKey = 'idle';
    this.eli.setScale(1, 1);
    this.eli.setAngle(0);
    this.eli.x = Math.round(this.eli.x);
    this.eli.y = Math.round(this.eli.y);
  }

  /**
   * Play appropriate idle animation based on emotion
   */
  playEmotionIdleAnimation() {
    this.stopAnimation();

    switch (this.emotionManager.emotion.key) {
      case 'HAPPY':
        this.playHappyIdleAnimation();
        break;
      case 'SAD':
        this.playSadIdleAnimation();
        break;
      case 'SCARED':
        this.playScaredIdleAnimation();
        break;
      case 'ANGRY':
        this.playShakeAnimation(2, 200);
        break;
      case 'CALM':
        this.playIdleAnimation();
        break;
    }
  }

  /**
   * Reaction animation based on emotion change
   */
  playEmotionReaction() {
    const emotion = this.emotionManager.emotion;

    switch (emotion.key) {
      case 'HAPPY':
        this.playJumpAnimation();
        break;
      case 'SCARED':
        this.playShakeAnimation(8, 400);
        break;
      case 'ANGRY':
        this.playSpinAnimation();
        break;
      case 'SAD':
        this.playSadIdleAnimation();
        break;
      case 'CALM':
        this.playIdleAnimation();
        break;
    }
  }
}
