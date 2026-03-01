/**
 * WebsimSocket shim fallback
 * Provides a lightweight no-op/mock implementation to avoid "WebsimSocket is not defined"
 * when the real Websim runtime is not present. If a real runtime exists at runtime
 * (window.WebsimSocket or window.websim), the shim defers to it where possible.
 */

class MockCollection {
    constructor(name) { this.name = name; }
    async create(obj) { return { id: String(Date.now()), ...obj }; }
    async getList() { return []; }
    filter() { return this; }
    subscribe(cb) { cb([]); return () => {}; }
    async update(id, data) { return { id, ...data }; }
    async delete(id) { return true; }
}

class MockWebsimSocket {
    constructor() {
        // basic shape expected by code
        this.clientId = 'mock-client';
        this.peers = {};
        this.presence = {};
        this.roomState = {};
        this.client = { id: this.clientId };
        this.initializeCalled = false;
        this.onmessage = () => {};
    }

    async initialize() {
        this.initializeCalled = true;
        // If a real window.websim exposes a socket-like api, try to adopt it
        if (window.WebsimSocket) {
            // prefer native if available
            return;
        }
        return;
    }

    collection(name) {
        // Return a mock collection with minimal methods used by app
        return new MockCollection(name);
    }

    updatePresence() { /* no-op fallback */ }
    updateRoomState() { /* no-op fallback */ }
    requestPresenceUpdate() { /* no-op fallback */ }
    subscribePresence(cb) { try { cb(this.presence); } catch(e){} return () => {}; }
    subscribeRoomState(cb) { try { cb(this.roomState); } catch(e){} return () => {}; }
    subscribePresenceUpdateRequests(cb) { return () => {}; }
    send() { /* no-op */ }

    // Allow external code to attach onmessage handler style
    // and provide a small helper to dispatch custom mock events if needed.
    dispatchMockEvent(data) {
        try { this.onmessage({ data }); } catch (e) { console.warn(e); }
    }
}

 // If a real WebsimSocket is available globally, do not overwrite it.
 // Otherwise, set global WebsimSocket to the mock so existing code can call new WebsimSocket().
 if (typeof window !== 'undefined') {
     if (typeof window.WebsimSocket === 'undefined') {
         window.WebsimSocket = MockWebsimSocket;
     } else {
         // keep existing implementation
     }

     // Also provide window.websim minimal placeholders if missing to avoid errors in modules using window.websim
     if (typeof window.websim === 'undefined') {
         window.websim = {
             getCurrentUser: async () => ({ username: 'pilot_mock', id: 'mock-user', avatar_url: '' }),
             getCurrentProject: async () => ({ id: 'mock-project', title: 'Mock Project' }),
             upload: async (file) => { throw new Error('upload unavailable in shim'); },
             postComment: async () => ({ error: 'unavailable' }),
             chat: { completions: { create: async () => ({ content: 'Mock AI response' }) } },
             addEventListener: () => {},
             textToSpeech: async () => ({ url: '' }),
             imageGen: async () => ({ url: '' })
         };
     }

     // Provide safe no-op UI helpers so legacy inline handlers (onclick="toggleModal('id', true)") won't throw
     if (typeof window.toggleModal === 'undefined') {
         window.toggleModal = function(id, show = true) {
             try {
                 const el = document.getElementById(id);
                 if (!el) return;
                 if (show) {
                     el.style.display = (id.includes('modal') || id.includes('screen')) ? 'flex' : 'block';
                     void el.offsetWidth;
                     el.classList.add('open');
                 } else {
                     el.classList.remove('open');
                     el.style.display = 'none';
                 }
             } catch (e) {
                 console.warn('toggleModal shim error', e);
             }
         };
     }

     if (typeof window.setupTabs === 'undefined') {
         window.setupTabs = function() { /* no-op shim for legacy calls */ };
     }

     if (typeof window.createFlipCard === 'undefined') {
         window.createFlipCard = function(item) {
             const d = document.createElement('div');
             d.innerText = item?.name || 'Item';
             d.style.padding = '8px';
             d.style.background = 'rgba(0,0,0,0.4)';
             d.style.color = '#fff';
             return d;
         };
     }

     if (typeof window.renderPresenceEntry === 'undefined') {
         window.renderPresenceEntry = function(meta) {
             const el = document.createElement('div');
             el.innerText = meta?.username || meta?.id || 'pilot';
             el.style.color = '#fff';
             return el;
         };
     }
 }

 export default window.WebsimSocket;