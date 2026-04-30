import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

// Create a fighter-class spaceship model
function createFighterModel() {
    const group = new THREE.Group();
    const darkMetal = new THREE.MeshStandardMaterial({
        color: 0x1a1a2a,
        metalness: 0.9,
        roughness: 0.15
    });
    const accentMetal = new THREE.MeshStandardMaterial({
        color: 0x2a3a4a,
        metalness: 0.85,
        roughness: 0.1
    });

    // Main fuselage - sharp-edged body
    const fuselageGeometry = new THREE.CylinderGeometry(0.8, 0.5, 6, 8);
    fuselageGeometry.rotateZ(Math.PI/2);
    const fuselage = new THREE.Mesh(fuselageGeometry, darkMetal.clone());
    fuselage.position.x = -1;
    group.add(fuselage);

    // Cockpit canopy
    const canopyGeometry = new THREE.DodecahedronGeometry(0.9, 1);
    const canopyMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x225588,
        transmission: 0.9,
        roughness: 0.05,
        thickness: 0.2
    });
    const canopy = new THREE.Mesh(canopyGeometry, canopyMaterial);
    canopy.position.set(1.8, 0, 0.3);
    canopy.scale.set(1, 0.6, 0.8);
    group.add(canopy);

    // Forward weapon mounts
    const weaponGeometry = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 6);
    weaponGeometry.rotateZ(Math.PI/2);
    const weaponMount1 = new THREE.Mesh(weaponGeometry, accentMetal);
    weaponMount1.position.set(2.5, 0.4, 0.2);
    group.add(weaponMount1);

    const weaponMount2 = new THREE.Mesh(weaponGeometry, accentMetal);
    weaponMount2.position.set(2.5, -0.4, 0.2);
    group.add(weaponMount2);

    // Delta wings with hard edges
    const wingGeometry = new THREE.ConeGeometry(2.5, 0.2, 3);
    wingGeometry.rotateX(Math.PI/2);
    
    const rightWing = new THREE.Mesh(wingGeometry, darkMetal);
    rightWing.position.set(-0.5, 0, -0.1);
    rightWing.rotation.z = Math.PI;
    group.add(rightWing);

    const leftWing = new THREE.Mesh(wingGeometry, darkMetal);
    leftWing.position.set(-0.5, 0, -0.1);
    group.add(leftWing);

    // Vertical stabilizer
    const finGeometry = new THREE.BoxGeometry(0.3, 1.2, 0.8);
    const fin = new THREE.Mesh(finGeometry, accentMetal);
    fin.position.set(-2.2, 0, -0.2);
    fin.rotation.x = Math.PI/8;
    group.add(fin);

    // Engine system with afterburner effect
    const engineGeometry = new THREE.CylinderGeometry(0.4, 0.6, 1.2, 8);
    const engineMaterial = new THREE.MeshStandardMaterial({
        color: 0x444455,
        emissive: 0x111133,
        emissiveIntensity: 0.3
    });

    // Main engines
    const engineConfigs = [
        { pos: [-3.2, 0.5, -0.2], rot: [0, 0, 0] },
        { pos: [-3.2, -0.5, -0.2], rot: [0, 0, 0] }
    ];

    engineConfigs.forEach(config => {
        const engine = new THREE.Mesh(engineGeometry, engineMaterial);
        engine.position.set(...config.pos);
        engine.rotation.set(...config.rot);
        group.add(engine);
        
        // Afterburner glow
        const glowGeometry = new THREE.ConeGeometry(0.5, 1.2, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: 0x00aaff,
            transparent: true,
            opacity: 0.7
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        glow.position.x = -0.8;
        glow.rotation.x = Math.PI;
        engine.add(glow);
    });

    // Maneuvering thrusters
    const thrusterGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.4, 6);
    const thrusterPositions = [
        [1.2, 0.7, 0.3], [1.2, -0.7, 0.3],
        [-1.5, 1.2, 0], [-1.5, -1.2, 0]
    ];
    
    thrusterPositions.forEach(pos => {
        const thruster = new THREE.Mesh(thrusterGeometry, accentMetal);
        thruster.position.set(...pos);
        thruster.rotation.z = Math.PI/2;
        group.add(thruster);
    });

    // Armor plating details
    const armorGeometry = new THREE.BoxGeometry(0.4, 0.3, 0.1);
    const armorPlates = [
        [0.5, 0, 0.5], [-0.5, 0.6, 0.2],
        [-0.5, -0.6, 0.2], [-2.5, 0, 0.4]
    ];
    
    armorPlates.forEach(plate => {
        const armor = new THREE.Mesh(armorGeometry, accentMetal);
        armor.position.set(...plate);
        group.add(armor);
    });

    return group;
}

// Export the model
const fighterModel = createFighterModel();
const exporter = new GLTFExporter();

exporter.parse(
    fighterModel,
    (result) => {
        const output = JSON.stringify(result, null, 2);
        console.log('Fighter GLTF Model:');
        console.log(output);
        // In browser: saveAs(new Blob([output], {type: 'model/gltf+json'}), 'fighter.gltf');
    },
    (error) => {
        console.error('Export error:', error);
    },
    { binary: false }
);
