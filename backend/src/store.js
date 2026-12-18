import { createGithubStore } from './githubStore.js';
import { createLocalStore } from './localStore.js';

export function createStore(cfg) {
  return cfg.github.token ? createGithubStore(cfg) : createLocalStore(cfg);
}
