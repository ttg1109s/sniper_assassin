export class MissionManager {
  constructor(events, targetManager) {
    this.events = events;
    this.targetManager = targetManager;
    this.completed = false;
    events.on('target:eliminated', ({ remaining }) => {
      if (remaining === 0 && !this.completed) {
        this.completed = true;
        events.emit('mission:completed');
      }
    });
  }
}
