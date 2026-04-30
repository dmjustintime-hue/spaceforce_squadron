/**
 * Simple working ship model generator
 * Creates a basic GLTF model that can be used as a replacement
 */

import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';

// Create a simple stealth cruiser model
function createStealthCruiserModel() {
    const group = new THREE.Group();
    
    // Main hull - elongated triangular shape
    const hullGeometry = new THREE.ConeGeometry(1.5, 4, 6);
    const hullMaterial = new THREE.MeshStandardMaterial({
        color: 0x2a2a3a,
        metalness: 0.8,
        roughness: 0.2
    });
    const hull = new THREE.Mesh(hullGeometry, hullMaterial);
    hull.rotation.z = Math.PI / 2;
    group.add(hull);
    
    // Wings
    const wingGeometry = new THREE.BoxGeometry(6, 0.2, 1.5);
    const wingMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a2a,
        metalness: 0.9,
        roughness: 0.1
    });
    const wings = new THREE.Mesh(wingGeometry, wingMaterial);
    wings.position.z = -0.5;
    group.add(wings);
    
    // Cockpit
    const cockpitGeometry = new THREE.SphereGeometry(0.5, 8, 6);
    const cockpitMaterial = new THREE.MeshStandardMaterial({
        color: 0x4444ff,
        metalness: 0.6,
        roughness: 0.3,
        emissive: 0x222266,
        emissiveIntensity: 0.2
    });
    const cockpit = new THREE.Mesh(cockpitGeometry, cockpitMaterial);
    cockpit.position.x = 1.5;
    cockpit.position.z = 0.3;
    group.add(cockpit);
    
    // Engine glows
    const engineGeometry = new THREE.CylinderGeometry(0.3, 0.5, 0.5, 6);
    const engineMaterial = new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        emissive: 0x00ffff,
        emissiveIntensity: 0.8
    });
    
    const engine1 = new THREE.Mesh(engineGeometry, engineMaterial);
    engine1.position.x = -2;
    engine1.position.y = 0.5;
    engine1.rotation.z = Math.PI / 2;
    group.add(engine1);
    
    const engine2 = new THREE.Mesh(engineGeometry, engineMaterial);
    engine2.position.x = -2;
    engine2.position.y = -0.5;
    engine2.rotation.z = Math.PI / 2;
    group.add(engine2);
    
    return group;
}

// Export the model
const model = createStealthCruiserModel();
const exporter = new GLTFExporter();

exporter.parse(
    model,
    function (result) {
        // Save the GLTF data
        const output = JSON.stringify(result, null, 2);
        console.log('GLTF Model Generated:');
        console.log(output);
        
        // In a browser environment, you could save this to a file
        // For now, just log it so we can copy it
    },
    function (error) {
        console.error('Export error:', error);
    },
    { binary: false }
);
