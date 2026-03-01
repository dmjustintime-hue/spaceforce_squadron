import { toggleModal } from './ui-utils.js';

/**
 * Base Modal Controller
 * Provides consistent open/close/load pattern for all modal-based UI controllers.
 * Eliminates redundant modal management code across ProfileController, LeaderboardController, etc.
 */
export class BaseModalController {
    constructor(modalId) {
        this.modalId = modalId;
    }

    /**
     * Open the modal and trigger data loading
     * Can be overridden in subclass for custom opening logic
     */
    async open() {
        toggleModal(this.modalId, true);
        await this.load();
    }

    /**
     * Close the modal using standardized toggleModal API
     * Consistent across all modal controllers
     */
    close() {
        toggleModal(this.modalId, false);
    }

    /**
     * Load data for the modal - override in subclass
     * Called automatically by open()
     */
    async load() {
        // Override in subclass
    }
}
