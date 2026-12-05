export class EventBus {
  constructor() { this.listeners = new Map(); }
  on(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
    return () => this.off(type, callback);
  }
  off(type, callback) { this.listeners.get(type)?.delete(callback); }
  emit(type, payload) { this.listeners.get(type)?.forEach(callback => callback(payload)); }
  clear() { this.listeners.clear(); }
}
