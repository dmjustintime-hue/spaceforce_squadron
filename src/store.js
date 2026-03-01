export const createStore = (reducer, initialState) => {
    let state = initialState;
    const listeners = new Set();
    
    return {
        getState: () => state,
        dispatch: (action) => {
            state = reducer(state, action);
            listeners.forEach(l => l(state));
        },
        subscribe: (listener) => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        }
    };
};

const initialState = {
    // Game State
    score: 0,
    health: 100,
    status: 'playing', // playing, gameover
    
    // Session Metrics for Database
    metrics: {
        startTime: Date.now(),
        endTime: null,
        shotsFired: 0,
        enemiesDestroyed: 0,
        powerupsCollected: 0,
        damageTaken: 0
    },

    // Meta Game State
    credits: 0,
    inventory: [],
    equipped: {
        hull: null,
        core: null,
        ammo: null,
        engine: null,
        shields: null,
        tactical: null,
        cockpit: null,
        sub1: null,
        sub2: null
    },
    selectedLevel: 1,
    gameMode: 'missions',
    subFaction: null, // { factionId, subId, perk }

    // Settings
    gyroAvailable: false,
    gyroEnabled: false,
    touchControls: false,
    mouseControls: false
};

export const actions = {
    START_GAME: 'START_GAME',
    ADD_SCORE: 'ADD_SCORE',
    TAKE_DAMAGE: 'TAKE_DAMAGE',
    HEAL: 'HEAL',
    GAME_OVER: 'GAME_OVER',
    RESET_GAME: 'RESET_GAME',
    RECORD_METRIC: 'RECORD_METRIC',
    
    SET_GYRO_AVAILABLE: 'SET_GYRO_AVAILABLE',
    TOGGLE_GYRO: 'TOGGLE_GYRO',
    TOGGLE_TOUCH: 'TOGGLE_TOUCH',
    TOGGLE_MOUSE: 'TOGGLE_MOUSE',
    SET_TOUCH: 'SET_TOUCH',
    SET_STATUS: 'SET_STATUS',
    ADD_CREDITS: 'ADD_CREDITS',
    SET_CREDITS: 'SET_CREDITS',
    SET_INVENTORY: 'SET_INVENTORY',
    SET_EQUIPPED: 'SET_EQUIPPED',
    SET_SUBFACTION: 'SET_SUBFACTION'
};

export const gameReducer = (state = initialState, action) => {
    switch (action.type) {
        case actions.SET_CREDITS:
            return { ...state, credits: action.payload };
        case actions.ADD_CREDITS:
            return { ...state, credits: state.credits + action.payload };
        case actions.SET_INVENTORY:
            return { ...state, inventory: action.payload };
        case actions.SET_EQUIPPED:
            return { ...state, equipped: { ...state.equipped, ...action.payload } };
        case actions.SET_SUBFACTION:
            return { ...state, subFaction: action.payload };
        case actions.SET_STATUS:
            return { ...state, status: action.payload };
        case actions.START_GAME:
            const maxHealth = action.payload?.maxHealth || 100;
            const mode = action.payload?.mode || state.gameMode || 'missions';
            return {
                ...state,
                score: 0,
                health: maxHealth,
                maxHealth: maxHealth,
                status: 'playing',
                gameMode: mode,
                metrics: {
                    ...initialState.metrics,
                    startTime: Date.now()
                }
            };
        case actions.ADD_SCORE:
            return { ...state, score: state.score + action.payload };
        case actions.TAKE_DAMAGE:
            const newHealth = Math.max(0, state.health - action.payload);
            const isGameOver = newHealth <= 0;
            return { 
                ...state, 
                health: newHealth,
                status: isGameOver ? 'gameover' : state.status,
                metrics: {
                    ...state.metrics,
                    damageTaken: state.metrics.damageTaken + action.payload,
                    endTime: isGameOver ? Date.now() : state.metrics.endTime
                }
            };
        case actions.HEAL: {
            const max = state.maxHealth || 100;
            return { ...state, health: Math.min(max, state.health + action.payload) };
        }
        case actions.GAME_OVER:
            return { 
                ...state, 
                status: 'gameover',
                metrics: { ...state.metrics, endTime: Date.now() }
            };
        case actions.RECORD_METRIC:
            const { type, count = 1 } = action.payload;
            const updates = {};
            if (type === 'shot') updates.shotsFired = state.metrics.shotsFired + count;
            if (type === 'kill') updates.enemiesDestroyed = state.metrics.enemiesDestroyed + count;
            if (type === 'powerup') updates.powerupsCollected = state.metrics.powerupsCollected + count;
            
            return {
                ...state,
                metrics: { ...state.metrics, ...updates }
            };
        case actions.RESET_GAME:
            return { 
                ...state, 
                score: 0, 
                health: 100, 
                status: 'playing',
                metrics: {
                    ...initialState.metrics,
                    startTime: Date.now()
                }
            };
        case actions.SET_GYRO_AVAILABLE:
            return { ...state, gyroAvailable: action.payload };
        case actions.TOGGLE_GYRO:
            return { ...state, gyroEnabled: !state.gyroEnabled };
        case actions.TOGGLE_TOUCH:
            return { ...state, touchControls: !state.touchControls };
        case actions.TOGGLE_MOUSE:
            // Disable touch if mouse enabled to avoid conflict visual clutter? No, let user decide.
            // But usually mouse implies no gyro.
            return { ...state, mouseControls: !state.mouseControls, gyroEnabled: false };
        case actions.SET_TOUCH:
            return { ...state, touchControls: action.payload };
        default:
            return state;
    }
};

export const store = createStore(gameReducer, initialState);