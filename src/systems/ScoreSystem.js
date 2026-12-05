export class ScoreSystem {
  constructor(events) {
    this.score = 0;
    events.on('target:eliminated', () => {
      this.score += 100;
      events.emit('score:changed', this.score);
    });
  }
}
