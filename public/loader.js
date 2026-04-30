import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/'); // Points to public/draco/
dracoLoader.setDecoderConfig({ type: 'auto' }); // Auto-detect WASM support
