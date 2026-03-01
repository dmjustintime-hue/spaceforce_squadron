/**
 * State Management Utilities
 * Consolidates state management patterns, event emitters, and reactive data handling.
 */

/**
 * Simple event emitter for state changes and custom events
 */
export class EventEmitter {
    constructor() {
        this.listeners = new Map();
    }
    
    /**
     * Register event listener
     */
    on(event, handler) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(handler);
        
        // Return unsubscribe function
        return () => this.off(event, handler);
    }
    
    /**
     * Register one-time event listener
     */
    once(event, handler) {
        const wrapped = (...args) => {
            handler(...args);
            this.off(event, wrapped);
        };
        return this.on(event, wrapped);
    }
    
    /**
     * Remove event listener
     */
    off(event, handler) {
        if (!this.listeners.has(event)) return;
        
        const handlers = this.listeners.get(event);
        const index = handlers.indexOf(handler);
        if (index > -1) {
            handlers.splice(index, 1);
        }
        
        if (handlers.length === 0) {
            this.listeners.delete(event);
        }
    }
    
    /**
     * Emit event to all listeners
     */
    emit(event, ...args) {
        if (!this.listeners.has(event)) return;
        
        const handlers = this.listeners.get(event);
        handlers.forEach(handler => {
            try {
                handler(...args);
            } catch (error) {
                console.error(`Error in event listener for '${event}':`, error);
            }
        });
    }
    
    /**
     * Remove all listeners
     */
    clear() {
        this.listeners.clear();
    }
    
    /**
     * Get listener count for event
     */
    getListenerCount(event) {
        return this.listeners.has(event) ? this.listeners.get(event).length : 0;
    }
}

/**
 * Observable state container with reactivity
 */
export class StateContainer {
    constructor(initialState = {}) {
        this.state = initialState;
        this.emitter = new EventEmitter();
        this.watchers = new Map();
    }
    
    /**
     * Get state value
     */
    get(path) {
        if (!path) return { ...this.state };
        
        // Support nested path like 'user.profile.name'
        return this.getNestedValue(this.state, path);
    }
    
    /**
     * Set state value
     */
    set(path, value) {
        const oldValue = this.get(path);
        
        if (path.includes('.')) {
            this.setNestedValue(this.state, path, value);
        } else {
            this.state[path] = value;
        }
        
        // Emit change event
        this.emitter.emit(`change:${path}`, value, oldValue);
        this.emitter.emit('change', this.state);
        
        // Trigger watchers
        this.triggerWatchers(path, value, oldValue);
    }
    
    /**
     * Update multiple state values
     */
    update(updates) {
        for (const [key, value] of Object.entries(updates)) {
            this.set(key, value);
        }
    }
    
    /**
     * Reset state
     */
    reset() {
        this.state = {};
        this.emitter.emit('reset');
    }
    
    /**
     * Watch for state changes
     */
    watch(path, callback) {
        if (!this.watchers.has(path)) {
            this.watchers.set(path, []);
        }
        this.watchers.get(path).push(callback);
        
        // Return unwatch function
        return () => {
            const watchers = this.watchers.get(path);
            const index = watchers.indexOf(callback);
            if (index > -1) watchers.splice(index, 1);
        };
    }
    
    /**
     * Get nested value
     */
    getNestedValue(obj, path) {
        const parts = path.split('.');
        let value = obj;
        for (const part of parts) {
            value = value?.[part];
        }
        return value;
    }
    
    /**
     * Set nested value
     */
    setNestedValue(obj, path, value) {
        const parts = path.split('.');
        const last = parts.pop();
        let current = obj;
        
        for (const part of parts) {
            if (!(part in current)) {
                current[part] = {};
            }
            current = current[part];
        }
        
        current[last] = value;
    }
    
    /**
     * Trigger watchers
     */
    triggerWatchers(path, newValue, oldValue) {
        if (this.watchers.has(path)) {
            this.watchers.get(path).forEach(callback => {
                try {
                    callback(newValue, oldValue);
                } catch (error) {
                    console.error(`Error in watcher for '${path}':`, error);
                }
            });
        }
    }
    
    /**
     * Listen for state changes
     */
    onChange(path, callback) {
        return this.emitter.on(`change:${path}`, callback);
    }
    
    /**
     * Get state snapshot
     */
    snapshot() {
        return JSON.parse(JSON.stringify(this.state));
    }
}

/**
 * Simple state machine
 */
export class StateMachine {
    constructor(initialState, transitions = {}) {
        this.currentState = initialState;
        this.transitions = transitions;
        this.emitter = new EventEmitter();
    }
    
    /**
     * Transition to new state
     */
    transition(event, data = null) {
        const allowed = this.transitions[this.currentState];
        
        if (!allowed || !allowed[event]) {
            console.warn(`Cannot transition from '${this.currentState}' on event '${event}'`);
            return false;
        }
        
        const newState = allowed[event];
        const oldState = this.currentState;
        
        this.currentState = newState;
        this.emitter.emit('transition', { from: oldState, to: newState, event, data });
        this.emitter.emit(`enter:${newState}`, data);
        
        return true;
    }
    
    /**
     * Get current state
     */
    getState() {
        return this.currentState;
    }
    
    /**
     * Check if transition is allowed
     */
    canTransition(event) {
        const allowed = this.transitions[this.currentState];
        return allowed && event in allowed;
    }
    
    /**
     * Get allowed transitions from current state
     */
    getAllowedTransitions() {
        return Object.keys(this.transitions[this.currentState] || {});
    }
    
    /**
     * Listen for state entry
     */
    onEnter(state, callback) {
        return this.emitter.on(`enter:${state}`, callback);
    }
    
    /**
     * Listen for transitions
     */
    onTransition(callback) {
        return this.emitter.on('transition', callback);
    }
}

/**
 * Command pattern implementation for undo/redo
 */
export class CommandHistory {
    constructor(maxHistory = 50) {
        this.maxHistory = maxHistory;
        this.history = [];
        this.position = -1;
        this.emitter = new EventEmitter();
    }
    
    /**
     * Execute and record command
     */
    execute(command) {
        // Remove any redo history
        this.history = this.history.slice(0, this.position + 1);
        
        // Execute command
        if (command.execute) {
            command.execute();
        }
        
        // Add to history
        this.history.push(command);
        this.position++;
        
        // Maintain max history size
        if (this.history.length > this.maxHistory) {
            this.history.shift();
            this.position--;
        }
        
        this.emitter.emit('execute', command);
    }
    
    /**
     * Undo last command
     */
    undo() {
        if (!this.canUndo()) return false;
        
        const command = this.history[this.position];
        if (command.undo) {
            command.undo();
        }
        
        this.position--;
        this.emitter.emit('undo', command);
        return true;
    }
    
    /**
     * Redo last undone command
     */
    redo() {
        if (!this.canRedo()) return false;
        
        this.position++;
        const command = this.history[this.position];
        
        if (command.execute) {
            command.execute();
        }
        
        this.emitter.emit('redo', command);
        return true;
    }
    
    /**
     * Check if undo is possible
     */
    canUndo() {
        return this.position >= 0;
    }
    
    /**
     * Check if redo is possible
     */
    canRedo() {
        return this.position < this.history.length - 1;
    }
    
    /**
     * Get history stats
     */
    getStats() {
        return {
            total: this.history.length,
            position: this.position,
            canUndo: this.canUndo(),
            canRedo: this.canRedo()
        };
    }
    
    /**
     * Clear history
     */
    clear() {
        this.history = [];
        this.position = -1;
        this.emitter.emit('clear');
    }
}

/**
 * Object pool for reusing objects instead of creating/destroying
 */
export class ObjectPool {
    constructor(factory, resetFn = null, initialSize = 10) {
        this.factory = factory;
        this.resetFn = resetFn;
        this.available = [];
        this.inUse = new Set();
        
        // Pre-allocate objects
        for (let i = 0; i < initialSize; i++) {
            this.available.push(factory());
        }
    }
    
    /**
     * Get object from pool
     */
    get() {
        let obj;
        if (this.available.length > 0) {
            obj = this.available.pop();
        } else {
            obj = this.factory();
        }
        
        this.inUse.add(obj);
        return obj;
    }
    
    /**
     * Return object to pool
     */
    release(obj) {
        if (this.inUse.has(obj)) {
            this.inUse.delete(obj);
            this.resetFn?.(obj);
            this.available.push(obj);
        }
    }
    
    /**
     * Get pool stats
     */
    getStats() {
        return {
            available: this.available.length,
            inUse: this.inUse.size,
            total: this.available.length + this.inUse.size
        };
    }
    
    /**
     * Clear pool
     */
    clear() {
        this.available = [];
        this.inUse.clear();
    }
}
