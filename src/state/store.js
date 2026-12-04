import { createStore } from './progress.js?v=21';

let storage = null;
try { storage = window.localStorage; } catch { /* storage blocked: progress lasts until the tab closes */ }

export const store = createStore(storage);
