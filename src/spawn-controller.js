import * as THREE from 'three';
import { actions } from './store.js';
import { db } from './database.js';
import { FACTIONS, getPoliticalStandingEffect } from './data/factions.js';

export class SpawnController {
    constructor(game, world, entities, multiplayer, player, store, scene) {
        this.game = game;
        this.world = world;
        this.entities = entities;
        this.multiplayer = multiplayer;
        this.player = player;
        this.store = store;
        this.scene = scene;

        this.enemySpawnTimer = 0;
        this.powerupSpawnTimer = 5.0;
        this.coinSpawnTimer = 1.0;
    }

    resetTimers() {
        this.enemySpawnTimer = 0;
        this.powerupSpawnTimer = 5.0;
        this.coinSpawnTimer = 1.0;
    }

    /**
     * Handles all enemy / powerup / coin spawning and PvP bullet hits.
     * Called once per frame from Game.animate().
     */
    update(dt, worldCurve) {
        const state = this.store.getState();
        const levelId = this.world ? this.world.levelId : 1;

        // --- Arena Fixed Spawns ---
        if (levelId >= 90 && state.status === 'playing') {
            this.handleArenaFixedSpawns(dt);
        }

        // --- Enemy Spawns ---
        this.enemySpawnTimer -= dt;
        if (this.enemySpawnTimer <= 0) {
            if (levelId === 92) {
                this.handlePvPBackfill(levelId);
            } else if (levelId === 90 || levelId === 91 || levelId === 93 || levelId === 94) {
                this.handleDogfightModes(levelId);
            } else {
                this.handleStandardSpawns(levelId, state.score);
            }
        }

        // --- Powerup Spawns ---
        this.powerupSpawnTimer -= dt;
        if (this.powerupSpawnTimer <= 0) {
            this.entities.spawnPowerup();
            this.powerupSpawnTimer = 10 + Math.random() * 10;
        }

        // --- Coin Spawns ---
        this.coinSpawnTimer -= dt;
        if (this.coinSpawnTimer <= 0) {
            this.entities.spawnCoin();
            this.coinSpawnTimer = 2 + Math.random() * 3;
        }

        // --- Faction Political Spawns (Hit Squads) ---
        if (state.score > 2000 && Math.random() < 0.001) { // Low random chance per frame
            this.handleHostileStandings();
        }

        // --- PvP Bullet vs Remote Players ---
        this.handlePvPBulletHits();

        // Broadcast presence for co‑op / PvP
        if (this.multiplayer && this.player) {
            this.multiplayer.updatePlayerPresence(this.player.mesh.position, state.status !== 'gameover');
        }
    }

    handlePvPBackfill(levelId) {
        if (!this.multiplayer) {
            this.enemySpawnTimer = 1.0;
            return;
        }

        const humanOpponents = this.multiplayer.remoteShips
            ? Object.keys(this.multiplayer.remoteShips).length
            : 0;

        if (humanOpponents === 0 && this.entities.enemies.length < 3 && this.player) {
            this.entities.spawnDogfighter(this.player.mesh);
            this.enemySpawnTimer = 2.0;
        } else {
            this.enemySpawnTimer = 1.0;
        }
    }

    handleDogfightModes(levelId) {
        let maxEnemies = 3;
        let spawnInterval = 3.0;

        if (levelId === 91) { maxEnemies = 5; spawnInterval = 2.5; }
        if (levelId === 93) { maxEnemies = 8; spawnInterval = 2.0; }
        if (levelId === 94) { maxEnemies = 12; spawnInterval = 1.5; }

        if (this.entities.enemies.length < maxEnemies && this.player) {
            this.entities.spawnDogfighter(this.player.mesh);
            this.enemySpawnTimer = spawnInterval;
        }
    }

    handleStandardSpawns(levelId, score) {
        const isLevel4 = levelId === 4;
        const isLevel5 = levelId === 5;
        const isHighTier = levelId >= 6;
        const fighterChance = isHighTier ? 0.3 : isLevel5 ? 0.35 : isLevel4 ? 0.4 : 0.6;
        const baseInterval = isHighTier ? 0.8 : isLevel5 ? 1.0 : isLevel4 ? 1.5 : 3.0;
        const asteroidInterval = isHighTier ? 0.4 : isLevel5 ? 0.5 : isLevel4 ? 0.8 : (levelId === 2 ? 0.8 : 2.0);

        const rand = Math.random();
        let spawned = false;

        // Level‑specific alien spawns
        if (levelId >= 11 && rand < 0.4) {
            this.entities.spawnPredator(this.player.mesh);
            spawned = true;
        } else if (levelId === 2 && rand < 0.4) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnReptilian());
            spawned = true;
        } else if (levelId === 3 && rand < 0.4) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnMantis());
            spawned = true;
        } else if (levelId === 4 && rand < 0.3) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnAnunnaki());
            spawned = true;
        } else if (levelId === 5 && rand < 0.4) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnNordic());
            spawned = true;
        } else if (levelId === 6 && rand < 0.4) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnSirian());
            spawned = true;
        } else if (levelId >= 7 && rand < 0.2) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnTallWhite());
            spawned = true;
        } else if (levelId >= 14 && rand < 0.5) {
            if (Math.random() < 0.5) {
                this.entities.enemies.push(this.entities.enemyFactory.spawnAnunnaki());
            } else {
                this.entities.enemies.push(this.entities.enemyFactory.spawnReptilian());
            }
            spawned = true;
        } else if (rand < 0.1 && levelId >= 2) {
            this.entities.enemies.push(this.entities.enemyFactory.spawnVenusian());
            spawned = true;
        }

        if (spawned) {
            this.enemySpawnTimer = baseInterval;
            return;
        }

        // Fallback to standard enemies
        const greyChance = (levelId >= 3) ? 0.2 : 0.05;

        if (Math.random() < greyChance && score > 500 && this.player) {
            this.entities.spawnGrey(this.player.mesh);
            this.enemySpawnTimer = 2.0;
        } else if (score > 1000 && Math.random() > fighterChance) {
            this.entities.spawnFighterSquad();
            this.enemySpawnTimer = Math.max(0.3, baseInterval - (score / 8000));
        } else {
            this.entities.spawnAsteroid();
            this.enemySpawnTimer = Math.max(0.3, asteroidInterval - (score / 5000));
        }
    }

    async handleHostileStandings() {
        const standings = await db.getFactionStandings();
        const hostileFactions = Object.entries(standings)
            .filter(([id, val]) => val < -60)
            .map(([id]) => id);

        if (hostileFactions.length > 0) {
            const targetFactionId = hostileFactions[Math.floor(Math.random() * hostileFactions.length)];
            const faction = FACTIONS[targetFactionId];
            
            console.log(`POLITICAL ALERT: ${faction.name} hit squad inbound!`);
            // Spawn 3 aggressive dogfighters
            for (let i = 0; i < 3; i++) {
                const enemy = this.entities.enemyFactory.spawnDogfighter(this.player.mesh);
                enemy.mesh.material.color.set(faction.color);
                enemy.mesh.material.emissive.set(faction.color);
                enemy.scoreValue = 500; // Extra reward for surviving hit squad
                this.entities.enemies.push(enemy);
            }
        }
    }

    handleArenaFixedSpawns(dt) {
        if (!this.fixedSpawnTimer) this.fixedSpawnTimer = 0;
        this.fixedSpawnTimer -= dt;

        if (this.fixedSpawnTimer <= 0) {
            // Spawn a pattern of fixed powerups in the distance
            const patterns = [
                { x: -30, y: 10, type: 'spread' },
                { x: 30, y: 10, type: 'rapid' },
                { x: 0, y: -5, type: 'health' }
            ];
            
            patterns.forEach(p => {
                // Pass plain position object to avoid requiring THREE here (prevents THREE undefined errors)
                this.entities.spawnPowerup({ x: p.x, y: p.y, z: -350 }, p.type);
            });

            this.fixedSpawnTimer = 15.0; // Pattern every 15s
        }
    }

    handlePvPBulletHits() {
        if (!this.multiplayer || !this.multiplayer.remoteShips || this.entities.bullets.length === 0) return;

        const remoteShips = Object.entries(this.multiplayer.remoteShips);
        for (let i = this.entities.bullets.length - 1; i >= 0; i--) {
            const b = this.entities.bullets[i];
            let hit = false;

            for (const [clientId, shipGroup] of remoteShips) {
                if (!shipGroup.visible) continue;
                if (b.mesh.position.distanceTo(shipGroup.position) < 3.0) {
                    this.multiplayer.inflictDamage(clientId, 10);
                    this.entities.createExplosion(shipGroup.position);
                    this.store.dispatch({ type: actions.ADD_SCORE, payload: 50 });
                    hit = true;
                    break;
                }
            }

            if (hit) {
                this.scene.remove(b.mesh);
                this.entities.bullets.splice(i, 1);
            }
        }
    }
}