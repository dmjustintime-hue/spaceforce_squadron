import { playSound } from '../audio.js';

export class CollisionSystem {
    constructor(scene, entities) {
        this.scene = scene;
        this.entities = entities;
    }

    checkCollisions(player, onScore, onDamage, onPowerup, onCoin) {
        const playerPos = player.mesh.position;

        // Coin Collection
        for (let i = this.entities.coins.length - 1; i >= 0; i--) {
            const c = this.entities.coins[i];
            if (c.mesh.position.distanceToSquared(playerPos) < 16) {
                // Play sound based on value
                let pitch = 1.0;
                if (c.value === 5) pitch = 1.2;
                if (c.value === 10) pitch = 1.5;
                if (c.value === 50) pitch = 2.0;
                
                playSound('powerup', 0.4, pitch); 
                
                onCoin(c.value);
                this.scene.remove(c.mesh);
                this.entities.coins.splice(i, 1);
            }
        }

        // Powerup Collection
        for (let i = this.entities.powerups.length - 1; i >= 0; i--) {
            const p = this.entities.powerups[i];
            if (p.mesh.position.distanceToSquared(playerPos) < 16) {
                playSound('powerup', 0.6);
                onPowerup(p.type);
                this.scene.remove(p.mesh);
                this.entities.powerups.splice(i, 1);
                
                // Visual pop
                this.entities.createExplosion(p.mesh.position);
            }
        }

        // Bullets vs Enemies & Coins
        for (let bIdx = this.entities.bullets.length - 1; bIdx >= 0; bIdx--) {
            const bullet = this.entities.bullets[bIdx];
            let bulletHit = false;

            // Check Coins (Shoot to destroy, no value)
            for (let cIdx = this.entities.coins.length - 1; cIdx >= 0; cIdx--) {
                const coin = this.entities.coins[cIdx];
                if (bullet.mesh.position.distanceToSquared(coin.mesh.position) < 9) {
                    this.entities.createExplosion(coin.mesh.position);
                    this.scene.remove(coin.mesh);
                    this.entities.coins.splice(cIdx, 1);
                    bulletHit = true;
                    break;
                }
            }
            if (bulletHit) {
                this.scene.remove(bullet.mesh);
                this.entities.bullets.splice(bIdx, 1);
                continue; 
            }

            for (let eIdx = this.entities.enemies.length - 1; eIdx >= 0; eIdx--) {
                const enemy = this.entities.enemies[eIdx];
                if (!enemy.active) continue;

                const hitRadius = enemy.hitRadius || (enemy.type === 'fighter' ? 2.5 : 4);
                const distSq = bullet.mesh.position.distanceToSquared(enemy.mesh.position);
                
                if (distSq < hitRadius * hitRadius) {
                    const dmg = bullet.damage || 1;
                    enemy.health -= dmg;
                    bulletHit = true;
                    
                    if (bullet.isMissile) {
                         this.entities.createExplosion(bullet.mesh.position, 0.5);
                    }

                    if (enemy.health <= 0) {
                        this.entities.createExplosion(enemy.mesh.position, 1.5);
                        enemy.active = false;
                        onScore(enemy.scoreValue || 100);
                    } else {
                        // Shield hit visual or sound
                        playSound('laser', 0.1, 2.0); 
                    }
                    break; 
                }
            }
            
            if (bulletHit) {
                this.scene.remove(bullet.mesh);
                this.entities.bullets.splice(bIdx, 1);
            }
        }

        // Player vs Enemies
        for (let eIdx = this.entities.enemies.length - 1; eIdx >= 0; eIdx--) {
            const enemy = this.entities.enemies[eIdx];
            if (!enemy.active) continue;

            const distSq = playerPos.distanceToSquared(enemy.mesh.position);
            const hitRadius = enemy.hitRadius || (enemy.type === 'fighter' ? 3 : 5);
            
            if (distSq < hitRadius * hitRadius) {
                this.entities.createExplosion(playerPos.clone().add(enemy.mesh.position).multiplyScalar(0.5));
                enemy.active = false;
                onDamage(30);
            }
        }

        // Player vs Enemy Bullets
        for (let bIdx = this.entities.enemyBullets.length - 1; bIdx >= 0; bIdx--) {
            const bullet = this.entities.enemyBullets[bIdx];
            if (bullet.mesh.position.distanceToSquared(playerPos) < 6.25) {
                // Auto-Evade Check
                const evadeChance = player.loadoutBonuses?.evadeChance || 0;
                if (Math.random() < evadeChance) {
                    // Evaded! 
                    playSound('laser', 0.05, 3.0); 
                } else {
                    onDamage(10);
                }
                this.scene.remove(bullet.mesh);
                this.entities.enemyBullets.splice(bIdx, 1);
            }
        }
    }
}