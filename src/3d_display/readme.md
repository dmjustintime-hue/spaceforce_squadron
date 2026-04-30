Key Features:

Rotating Display Platform (Dias):
Cylindrical platform with glowing edge
Elevated center pedestal for model display
Smooth rotation animation

Cinematic Lighting System:
Directional key light (main illumination)
Blue rim light for dramatic edge highlighting
Fill light for shadow softening
Ambient light for overall scene balance
Under-platform glow for sci-fi effect

Interactive Viewport:
Orbit controls for user navigation
Responsive design with resize handling
Fog effect for depth perception
Shadow mapping for realistic lighting

Sample Model:
Capsule-shaped main body
Wing structures
Glowing engine element
Casts shadows onto platform

How to Use Your Custom Model:

Replace the createSampleModel() function with your own model creation logic

Ensure your model:
- Is centered at (0,0,0)
- Has appropriate scale (1 unit ≈ 1 meter)
- Includes materials for proper lighting response
Position your model on the pedestal by setting model.position.y = 1.5

Customization Options:
Light colors: Modify the hex values in lighting functions
Rotation speed: Adjust platform.rotation.y increment value
Platform size: Modify cylinder geometry parameters
Fog density: Adjust parameters in THREE.Fog()
Material properties: Tweak metalness/roughness values

The viewport features a dark sci-fi aesthetic with dramatic lighting that highlights model details. 
Te platform rotates slowly to showcase the model from all angles, while still allowing user control through orbit controls.

