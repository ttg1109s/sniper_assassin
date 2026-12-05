export class HUD {
  constructor(events, targetManager) {
    this.score = document.querySelector('#score');
    this.targets = document.querySelector('#targets');
    this.message = document.querySelector('#message');
    this.hint = document.querySelector('#hint');
    this.completed = false;
    this.targets.textContent = targetManager.remaining;
    events.on('score:changed', value => { this.score.textContent = value; });
    events.on('mission:completed', () => {
      this.completed = true;
      this.message.textContent = 'HOÀN THÀNH NHIỆM VỤ';
      this.message.style.display = 'block';
      document.exitPointerLock?.();
    });
    events.on('target:eliminated', ({ remaining }) => { this.targets.textContent = remaining; });
  }
  setLocked(locked) {
    if (this.completed) return;
    this.message.textContent = 'NHẤN VÀO MÀN HÌNH ĐỂ BẮT ĐẦU';
    this.message.style.display = locked ? 'none' : 'block';
  }
}
