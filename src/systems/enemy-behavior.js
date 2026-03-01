import * as THREE from 'three';
import { playSound } from '../audio.js';

export class EnemyBehaviorSystem {
    constructor(entityManager, player) {
        this.entities = entityManager;
        this.player = player;
    }

    updateEnemy(e, dt, worldSpeed, playerPos, worldCurve) {
        const lateralShift = -worldCurve * 30 * dt;
        const mesh = e.mesh;

        if (e.type === 'asteroid') {
            mesh.position.z += (worldSpeed + 20) * dt;
            mesh.rotation.x += e.rotSpeed.x * dt;
            mesh.rotation.y += e.rotSpeed.y * dt;
        } else if (e.type === 'fighter') {
            this.updateFighter(e, dt, worldSpeed);
        } else if (e.type === 'reptilian') {
            this.updateReptilian(e, dt, worldSpeed, playerPos);
        } else if (e.type === 'nordic') {
            this.updateNordic(e, dt, worldSpeed, playerPos);
        } else if (e.type === 'tallwhite') {
            this.updateTallWhite(e, dt, worldSpeed);
        } else if (e.type === 'mantis') {
            this.updateMantis(e, dt, worldSpeed);
        } else if (e.type === 'anunnaki') {
            this.updateAnunnaki(e, dt, worldSpeed);
        } else if (e.type === 'sirian') {
            this.updateSirian(e, dt, worldSpeed);
        } else if (e.type === 'venusian') {
            this.updateVenusian(e, dt, worldSpeed);
        } else if (e.type === 'grey') {
            this.updateGrey(e, dt, worldSpeed);
        } else if (e.type === 'dogfighter') {
            this.updateDogfighter(e, dt, worldSpeed, playerPos);
        } else if (e.type === 'predator') {
            this.updatePredator(e, dt, worldSpeed);
        }

        mesh.position.x += lateralShift;

        if ((e.type !== 'dogfighter' && mesh.position.z > 20) || !e.active) {
            this.entities.scene.remove(mesh);
            const idx = this.entities.enemies.indexOf(e);
            if (idx !== -1) this.entities.enemies.splice(idx, 1);
        }
    }

    updateFighter(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 50) * dt;

        const weave = Math.sin(Date.now() * 0.003 + mesh.position.z * 0.05);
        mesh.position.x += weave * 10 * dt;
        mesh.rotation.z = weave * 0.5 + Math.PI;

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -30 && mesh.position.z > -200) {
            this.entities.spawnEnemyBullet(mesh.position);
            e.shootTimer = 1.2;
            playSound('laser', 0.2, 0.6);
        }
    }

    updateReptilian(e, dt, worldSpeed, playerPos) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 30) * dt;

        const t = Date.now() * 0.002;
        mesh.position.x += Math.sin(t) * 15 * dt;

        if (mesh.position.z > -100 && mesh.position.z < -50) {
            mesh.position.z += 100 * dt;
        }

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            this.entities.spawnEnemyBullet(mesh.position, null, 0x228822);
            e.shootTimer = 0.8;
        }
    }

    updateNordic(e, dt, worldSpeed, playerPos) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 40) * dt;

        const t = Date.now() * 0.001;
        mesh.position.x += Math.cos(t) * 40 * dt;
        mesh.position.y += Math.sin(t) * 20 * dt;

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            const dir = playerPos.clone().sub(mesh.position).normalize();
            this.entities.spawnEnemyBullet(mesh.position, dir, 0x00aaff);
            e.shootTimer = 2.0;
        }
    }

    updateTallWhite(e, dt, worldSpeed) {
        const mesh = e.mesh;
        if (!e.moveState) e.moveState = 'move';
        if (!e.moveTimer) e.moveTimer = 0;

        e.moveTimer -= dt;
        if (e.moveTimer <= 0) {
            e.moveState = e.moveState === 'move' ? 'stop' : 'move';
            e.moveTimer = e.moveState === 'move' ? 1.5 : 1.0;
        }

        if (e.moveState === 'move') {
            mesh.position.z += (worldSpeed + 80) * dt;
        } else {
            mesh.position.z += worldSpeed * dt;
            mesh.position.y += Math.sin(Date.now() * 0.01) * 20 * dt;
        }

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            this.entities.spawnEnemyBullet(mesh.position, null, 0xffffff);
            e.shootTimer = 1.5;
        }
    }

    updateMantis(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 50) * dt;

        const t = Date.now() * 0.008;
        if (Math.sin(t) > 0.8) {
            mesh.position.x += 100 * dt;
        } else if (Math.sin(t) < -0.8) {
            mesh.position.x -= 100 * dt;
        }

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            this.entities.spawnEnemyBullet(mesh.position, null, 0x66cc44);
            e.shootTimer = 0.5;
        }
    }

    updateAnunnaki(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 10) * dt;
        mesh.rotation.y += dt;

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            const dir = new THREE.Vector3(0, 0, 1);
            this.entities.spawnEnemyBullet(mesh.position, dir, 0xffd700);
            e.shootTimer = 2.5;
        }
    }

    updateSirian(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 35) * dt;

        const t = Date.now() * 0.003;
        mesh.position.y += Math.cos(t) * 30 * dt;
        mesh.position.z += Math.sin(t) * 20 * dt;

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            this.entities.spawnEnemyBullet(mesh.position, new THREE.Vector3(-0.2, 0, 1), 0x0044ff);
            this.entities.spawnEnemyBullet(mesh.position, new THREE.Vector3(0.2, 0, 1), 0x0044ff);
            e.shootTimer = 1.8;
        }
    }

    updateVenusian(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 90) * dt;

        const t = Date.now() * 0.004;
        mesh.position.x = Math.sin(t) * 30;

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z < -20) {
            this.entities.spawnEnemyBullet(mesh.position, null, 0xffcccc);
            e.shootTimer = 0.4;
        }
    }

    updateGrey(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 40) * dt;

        const t = Date.now() * 0.002 + e.hoverPhase;
        mesh.position.x += Math.sin(t * 2.0) * 25 * dt;
        mesh.position.y += Math.cos(t * 1.5) * 15 * dt;

        mesh.rotation.z += 3 * dt;

        e.shootTimer -= dt;
        if (e.shootTimer <= 0 && mesh.position.z > -180 && mesh.position.z < -20) {
            let dir = new THREE.Vector3(0, 0, 1);
            if (e.target) {
                dir = new THREE.Vector3().subVectors(e.target.position, mesh.position).normalize();
            }

            this.entities.spawnEnemyBullet(mesh.position, dir, 0x00ff00);

            if (e.health < 6) {
                const left = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.2);
                const right = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.2);
                this.entities.spawnEnemyBullet(mesh.position, left, 0x00ff00);
                this.entities.spawnEnemyBullet(mesh.position, right, 0x00ff00);
            }

            e.shootTimer = 1.0 + Math.random();
            playSound('laser', 0.2, 1.8);
        }
    }

    updateDogfighter(e, dt, worldSpeed, playerPos) {
        const mesh = e.mesh;
        const t = Date.now() * 0.001 + e.phaseOffset;

        const targetX = e.target ? e.target.position.x : 0;
        const targetY = e.target ? e.target.position.y : 0;

        const offsetX = Math.sin(t * 1.5) * 20;
        const offsetY = Math.cos(t * 1.2) * 10;
        const offsetZ = -40 + Math.sin(t * 0.5) * 10;

        const destX = targetX + offsetX;
        const destY = targetY + offsetY;

        mesh.position.x += (destX - mesh.position.x) * 2.0 * dt;
        mesh.position.y += (destY - mesh.position.y) * 2.0 * dt;
        mesh.position.z += (offsetZ - mesh.position.z) * 2.0 * dt;

        mesh.lookAt(targetX, targetY, 0);

        e.shootTimer -= dt;
        if (e.shootTimer <= 0) {
            const aimDir = new THREE.Vector3(
                targetX - mesh.position.x,
                targetY - mesh.position.y,
                0 - mesh.position.z
            ).normalize();
            this.entities.spawnEnemyBullet(mesh.position, aimDir);
            e.shootTimer = 1.5;
        }
    }

    updatePredator(e, dt, worldSpeed) {
        const mesh = e.mesh;
        mesh.position.z += (worldSpeed + 35) * dt;

        if (e.target) {
            const targetX = e.target.position.x;
            const targetY = e.target.position.y;
            mesh.position.x += (targetX - mesh.position.x) * 1.5 * dt;
            mesh.position.y += (targetY - mesh.position.y) * 1.5 * dt;
        }

        if (!e.cloakTimer) e.cloakTimer = 3.0;
        e.cloakTimer -= dt;

        const hull = mesh.children[0];
        if (hull && hull.material) {
            if (e.cloakTimer < 1.0) {
                hull.material.opacity += (1.0 - hull.material.opacity) * 5 * dt;
            } else if (e.cloakTimer < 4.0) {
                hull.material.opacity += (0.1 - hull.material.opacity) * 2 * dt;
            }
        }

        if (e.cloakTimer <= 0 && e.target) {
            const dir = new THREE.Vector3().subVectors(e.target.position, mesh.position).normalize();
            this.entities.spawnEnemyBullet(mesh.position, dir.multiplyScalar(1.5), 0xff0000);
            playSound('laser', 0.3, 0.5);
            e.cloakTimer = 4.0 + Math.random();
        }
    }
}