/**
 * Logger Utility
 * Consolidates logging patterns and error handling across the codebase.
 * Provides structured logging with different severity levels and optional server reporting.
 */

/**
 * Logger singleton with structured logging capabilities
 */
class Logger {
    constructor() {
        this.logs = [];
        this.maxLogs = 1000;
        this.enableConsole = true;
        this.enableServer = false;
        this.serverUrl = null;
        this.batchSize = 50;
        this.batchTimeout = 10000;
        this.batch = [];
        this.batchTimer = null;
        this.isDevelopment = this.detectEnvironment();
    }
    
    /**
     * Detect development environment
     */
    detectEnvironment() {
        return (
            process.env.NODE_ENV === 'development' ||
            window.location.hostname === 'localhost' ||
            window.location.hostname === '127.0.0.1'
        );
    }
    
    /**
     * Configure logger
     * @param {Object} config - Configuration object
     */
    configure(config = {}) {
        if (config.enableConsole !== undefined) this.enableConsole = config.enableConsole;
        if (config.enableServer !== undefined) this.enableServer = config.enableServer;
        if (config.serverUrl !== undefined) this.serverUrl = config.serverUrl;
        if (config.batchSize !== undefined) this.batchSize = config.batchSize;
        if (config.batchTimeout !== undefined) this.batchTimeout = config.batchTimeout;
        if (config.maxLogs !== undefined) this.maxLogs = config.maxLogs;
    }
    
    /**
     * Internal logging method
     */
    _log(level, message, data = null, stackTrace = null) {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            level,
            message,
            data,
            stackTrace,
            url: window.location.href,
            userAgent: navigator.userAgent
        };
        
        // Store log
        this.logs.push(logEntry);
        if (this.logs.length > this.maxLogs) {
            this.logs.shift();
        }
        
        // Console output
        if (this.enableConsole) {
            const style = this._getConsoleStyle(level);
            console.log(`%c[${level}] ${timestamp} ${message}`, style, data || '');
        }
        
        // Server queuing
        if (this.enableServer && this.serverUrl) {
            this.batch.push(logEntry);
            this._maybeFlushBatch();
        }
        
        return logEntry;
    }
    
    /**
     * Get console styling for log level
     */
    _getConsoleStyle(level) {
        const styles = {
            'DEBUG': 'color: #666; font-weight: bold;',
            'INFO': 'color: #0066cc; font-weight: bold;',
            'WARN': 'color: #ff6600; font-weight: bold;',
            'ERROR': 'color: #cc0000; font-weight: bold;',
            'FATAL': 'color: #ff0000; font-weight: bold; background: #ffcccc;'
        };
        return styles[level] || 'color: inherit;';
    }
    
    /**
     * Maybe flush batch to server
     */
    _maybeFlushBatch() {
        if (this.batch.length >= this.batchSize) {
            this._flushBatch();
        } else if (!this.batchTimer) {
            this.batchTimer = setTimeout(() => this._flushBatch(), this.batchTimeout);
        }
    }
    
    /**
     * Flush batch to server
     */
    async _flushBatch() {
        if (this.batch.length === 0) return;
        
        clearTimeout(this.batchTimer);
        this.batchTimer = null;
        
        const batch = this.batch.splice(0);
        
        try {
            await fetch(this.serverUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ logs: batch })
            });
        } catch (error) {
            if (this.enableConsole) {
                console.warn('Failed to send logs to server:', error);
            }
        }
    }
    
    /**
     * Log debug message
     */
    debug(message, data = null) {
        return this._log('DEBUG', message, data);
    }
    
    /**
     * Log info message
     */
    info(message, data = null) {
        return this._log('INFO', message, data);
    }
    
    /**
     * Log warning message
     */
    warn(message, data = null) {
        return this._log('WARN', message, data);
    }
    
    /**
     * Log error message
     */
    error(message, error = null) {
        const stackTrace = error instanceof Error ? error.stack : null;
        const data = error instanceof Error ? { name: error.name, message: error.message } : error;
        return this._log('ERROR', message, data, stackTrace);
    }
    
    /**
     * Log fatal error
     */
    fatal(message, error = null) {
        const stackTrace = error instanceof Error ? error.stack : null;
        const data = error instanceof Error ? { name: error.name, message: error.message } : error;
        return this._log('FATAL', message, data, stackTrace);
    }
    
    /**
     * Log performance metric
     */
    performance(metricName, duration, tags = {}) {
        const message = `Performance: ${metricName}`;
        const data = { duration, tags, unit: 'ms' };
        return this._log('INFO', message, data);
    }
    
    /**
     * Log user action
     */
    userAction(action, details = {}) {
        const message = `User Action: ${action}`;
        return this._log('INFO', message, details);
    }
    
    /**
     * Get logs filtered by criteria
     */
    getLogs(options = {}) {
        let result = [...this.logs];
        
        if (options.level) {
            result = result.filter(log => log.level === options.level);
        }
        if (options.since) {
            result = result.filter(log => new Date(log.timestamp) > options.since);
        }
        if (options.limit) {
            result = result.slice(-options.limit);
        }
        
        return result;
    }
    
    /**
     * Clear logs
     */
    clear() {
        this.logs = [];
    }
    
    /**
     * Export logs as JSON
     */
    export() {
        return JSON.stringify(this.logs, null, 2);
    }
    
    /**
     * Flush queued logs immediately
     */
    async flush() {
        await this._flushBatch();
    }
}

// Create singleton instance
const logger = new Logger();

export default logger;

/**
 * Convenience exports
 */
export const debug = (message, data) => logger.debug(message, data);
export const info = (message, data) => logger.info(message, data);
export const warn = (message, data) => logger.warn(message, data);
export const error = (message, err) => logger.error(message, err);
export const fatal = (message, err) => logger.fatal(message, err);
export const logPerformance = (name, duration, tags) => logger.performance(name, duration, tags);
export const logUserAction = (action, details) => logger.userAction(action, details);
