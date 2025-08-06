type EventCallback = (...args: any[]) => void;

interface EventEmitter {
  on(event: string, listener: EventCallback): this;
  off(event: string, listener: EventCallback): this;
  emit(event: string, ...args: any[]): boolean;
}

class SimpleEventEmitter implements EventEmitter {
  private events: { [key: string]: EventCallback[] } = {};

  on(event: string, listener: EventCallback): this {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
    return this;
  }

  off(event: string, listener: EventCallback): this {
    if (!this.events[event]) return this;
    this.events[event] = this.events[event].filter(l => l !== listener);
    return this;
  }

  emit(event: string, ...args: any[]): boolean {
    if (!this.events[event]) return false;
    this.events[event].forEach(listener => listener(...args));
    return true;
  }
}

export const eventEmitter = new SimpleEventEmitter();