class EventBus {
  constructor(maxHistory = 50) {
    this.listeners = new Map();
    this.maxHistory = maxHistory;
    this.history = [];
  }

  on(event, fn) {
    if (typeof fn !== "function") return () => {};
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(fn);
    return () => this.off(event, fn);
  }

  once(event, fn) {
    if (typeof fn !== "function") return () => {};
    const wrapper = (payload) => {
      this.off(event, wrapper);
      fn(payload);
    };
    return this.on(event, wrapper);
  }

  off(event, fn) {
    if (!this.listeners.has(event)) return;
    const set = this.listeners.get(event);
    set.delete(fn);
    if (set.size === 0) {
      this.listeners.delete(event);
    }
  }

  emit(event, payload) {
    const record = {
      event,
      payload,
      timestamp: Date.now(),
    };
    this.history.push(record);
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }

    if (this.listeners.has(event)) {
      const callbacks = Array.from(this.listeners.get(event));
      callbacks.forEach((cb) => {
        try {
          cb(payload);
        } catch (err) {}
      });
    }

    if (event !== "*") {
      this.emit("*", { event, payload });
    }
  }

  replayRecent(eventFilter, fn) {
    const matching =
      !eventFilter || eventFilter === "*"
        ? this.history
        : this.history.filter((rec) => rec.event === eventFilter);

    if (typeof fn === "function") {
      matching.forEach((rec) => {
        try {
          fn(rec.payload, rec.event, rec.timestamp);
        } catch (err) {}
      });
    }
    return matching;
  }

  clear(event) {
    if (event) {
      this.listeners.delete(event);
      this.history = this.history.filter((rec) => rec.event !== event);
    } else {
      this.listeners.clear();
      this.history = [];
    }
  }
}

const defaultEventBus = new EventBus(50);

if (typeof window !== "undefined") {
  window.Mathinik = window.Mathinik || {};
  window.Mathinik.Core = window.Mathinik.Core || {};
  window.Mathinik.Core.EventBus = defaultEventBus;
  window.EventBus = defaultEventBus;
  window.EventBusClass = EventBus;
}

if (typeof module !== "undefined" && module.exports) {
  EventBus.EventBus = EventBus;
  EventBus.defaultEventBus = defaultEventBus;
  module.exports = EventBus;
}

