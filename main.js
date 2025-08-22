import * as THREE from 'three';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000);
document.getElementById('container').appendChild(renderer.domElement);

// Create texture loader first
const textureLoader = new THREE.TextureLoader();

// Create flat disc (flat earth)
const discGeometry = new THREE.CircleGeometry(50, 64);
const discMaterial = new THREE.MeshLambertMaterial({ 
    color: 0x4a90e2,
    side: THREE.DoubleSide 
});
const disc = new THREE.Mesh(discGeometry, discMaterial);
disc.rotation.x = -Math.PI / 2; // Rotate to be horizontal

// Create spherical earth
const sphereGeometry = new THREE.SphereGeometry(50, 64, 64);
const sphereMaterial = new THREE.MeshLambertMaterial({ 
    map: textureLoader.load('./ojwD8.jpg')
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);

// Create a group for all scalable objects
const worldGroup = new THREE.Group();
worldGroup.add(disc);
scene.add(worldGroup);

// Toggle state
let isFlatEarth = true;

// Create spinning cross above the disc
const crossGroup = new THREE.Group();
const crossLength = 60; // Extended from 20 to 60 (3x longer)
const crossThickness = 2;

// Horizontal part of cross
const horizontalGeometry = new THREE.BoxGeometry(crossLength, crossThickness, crossThickness);
const horizontalMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
const horizontalCross = new THREE.Mesh(horizontalGeometry, horizontalMaterial);
crossGroup.add(horizontalCross);

// Vertical part of cross
const verticalGeometry = new THREE.BoxGeometry(crossThickness, crossLength, crossThickness);
const verticalMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
const verticalCross = new THREE.Mesh(verticalGeometry, verticalMaterial);
crossGroup.add(verticalCross);

// Position cross above the disc
crossGroup.position.set(0, 100, 0); // Moved from 10 to 100 (10x higher)
crossGroup.rotation.x = -Math.PI / 2; // Make it flat to the disc
worldGroup.add(crossGroup);

// Create second spinning cross below the disc
const crossGroup2 = new THREE.Group();

// Horizontal part of second cross
const horizontalCross2 = new THREE.Mesh(horizontalGeometry, horizontalMaterial);
crossGroup2.add(horizontalCross2);

// Vertical part of second cross
const verticalCross2 = new THREE.Mesh(verticalGeometry, verticalMaterial);
crossGroup2.add(verticalCross2);

// Position second cross below the disc
crossGroup2.position.set(0, -100, 0); // Same distance but below
crossGroup2.rotation.x = -Math.PI / 2; // Make it flat to the disc
worldGroup.add(crossGroup2);

// Create third tall red cross
const crossGroup3 = new THREE.Group();
const tallCrossLength = 1000; // Very tall cross
const tallCrossThickness = 2;

// Horizontal part of tall cross (extends left and right)
const tallHorizontalGeometry = new THREE.BoxGeometry(tallCrossLength, tallCrossThickness, tallCrossThickness);
const tallHorizontalMaterial = new THREE.MeshLambertMaterial({ 
    color: 0xff0000, 
    transparent: true, 
    opacity: 0.6 
});
const tallHorizontalCross = new THREE.Mesh(tallHorizontalGeometry, tallHorizontalMaterial);
crossGroup3.add(tallHorizontalCross);

// Vertical part of tall cross (extends up and down)
const tallVerticalGeometry = new THREE.BoxGeometry(tallCrossThickness, tallCrossLength, tallCrossThickness);
const tallVerticalMaterial = new THREE.MeshLambertMaterial({ 
    color: 0xff0000, 
    transparent: true, 
    opacity: 0.6 
});
const tallVerticalCross = new THREE.Mesh(tallVerticalGeometry, tallVerticalMaterial);
crossGroup3.add(tallVerticalCross);

// Position tall cross at center
crossGroup3.position.set(0, 0, 0);
crossGroup3.rotation.x = -Math.PI / 2; // Make it flat to the disc
worldGroup.add(crossGroup3);

// Initially hide the tall cross
crossGroup3.visible = false;





// Load the flat earth texture
const discTexture = textureLoader.load('./Flat_earth.png');
discMaterial.map = discTexture;

// Create grid skybox
const skyboxGeometry = new THREE.SphereGeometry(200, 32, 32);
const skyboxMaterial = new THREE.MeshBasicMaterial({
    map: textureLoader.load('./paper8-01.jpg'),
    side: THREE.BackSide,
    color: 0x333333 // Darken the skybox
});
const skybox = new THREE.Mesh(skyboxGeometry, skyboxMaterial);
worldGroup.add(skybox);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.2); // Brighter ambient light
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0); // Brighter directional light
directionalLight.position.set(50, 50, 50);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Add a second directional light for better illumination
const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.6);
directionalLight2.position.set(-30, 30, -30);
scene.add(directionalLight2);

// Camera position and FPV controls
camera.position.set(0, 30, 50);
camera.lookAt(0, 0, 0);

// Space flight camera system
let pitch = 0;
let yaw = 0;
let roll = 0;

// Controls setup
let moveForward = false;
let moveBackward = false;
let moveLeft = false;
let moveRight = false;
let moveUp = false;
let moveDown = false;
let rollLeft = false;
let rollRight = false;

const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();

// Mouse controls
let mouseX = 0;
let mouseY = 0;
let isMouseDown = false;

// Event listeners
document.addEventListener('keydown', onKeyDown);
document.addEventListener('keyup', onKeyUp);
document.addEventListener('mousedown', onMouseDown);
document.addEventListener('mouseup', onMouseUp);
document.addEventListener('mousemove', onMouseMove);
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Handle window resize
window.addEventListener('resize', onWindowResize);

// Cross speed control
const speedInput = document.getElementById('cross-speed');
let crossSpeed = 1;
speedInput.addEventListener('input', (e) => {
    crossSpeed = parseInt(e.target.value) || 0;
});

// Camera FOV control
const fovInput = document.getElementById('camera-fov');
const fovValue = document.getElementById('fov-value');
let cameraFOV = 75;
fovInput.addEventListener('input', (e) => {
    cameraFOV = parseInt(e.target.value) || 75;
    camera.fov = cameraFOV;
    camera.updateProjectionMatrix();
    fovValue.textContent = cameraFOV + '°';
});

// World scale control
const scaleInput = document.getElementById('world-scale');
const scaleValue = document.getElementById('scale-value');
let worldScale = 1;
scaleInput.addEventListener('input', (e) => {
    worldScale = parseFloat(e.target.value) || 1;
    worldGroup.scale.set(worldScale, worldScale, worldScale);
    scaleValue.textContent = worldScale.toFixed(1) + 'x';
});

// Movement speed control
const movementInput = document.getElementById('movement-speed');
const movementValue = document.getElementById('movement-value');
let movementSpeed = 0.5;
movementInput.addEventListener('input', (e) => {
    movementSpeed = parseFloat(e.target.value) || 0.5;
    movementValue.textContent = movementSpeed.toFixed(1) + 'x';
});



function onKeyDown(event) {
    switch (event.code) {
        case 'KeyW':
            moveBackward = true; // W now does S action
            console.log('W key pressed - Backward movement activated (swapped)');
            break;
        case 'KeyS':
            moveForward = true; // S now does W action
            console.log('S key pressed - Forward movement activated (swapped)');
            break;
        case 'KeyA':
            moveRight = true; // A now does D action
            break;
        case 'KeyD':
            moveLeft = true; // D now does A action
            break;
        case 'Space':
            moveUp = true;
            break;
        case 'ShiftLeft':
            moveDown = true;
            break;
        case 'KeyT':
            // Toggle between flat earth and spherical earth
            if (isFlatEarth) {
                // Switch to spherical earth
                worldGroup.remove(disc);
                worldGroup.add(sphere);
                isFlatEarth = false;
                console.log('Switched to spherical earth');
            } else {
                // Switch to flat earth
                worldGroup.remove(sphere);
                worldGroup.add(disc);
                isFlatEarth = true;
                console.log('Switched to flat earth');
            }
            break;
        case 'KeyQ':
            rollLeft = true;
            break;
        case 'KeyE':
            rollRight = true;
            break;
        case 'KeyR':
            // Reset player to starting position and orientation
            camera.position.set(0, 30, 50);
            camera.quaternion.set(0, 0, 0, 1); // Reset to identity quaternion
            velocity.set(0, 0, 0); // Reset velocity
            console.log('Reset to starting position');
            break;
        case 'KeyG':
            // Toggle tall red cross
            crossGroup3.visible = !crossGroup3.visible;
            console.log('Tall red cross:', crossGroup3.visible ? 'ON' : 'OFF');
            break;

    }
}

function onKeyUp(event) {
    switch (event.code) {
        case 'KeyW':
            moveBackward = false; // W now does S action
            console.log('W key released - Backward movement deactivated (swapped)');
            break;
        case 'KeyS':
            moveForward = false; // S now does W action
            console.log('S key released - Forward movement deactivated (swapped)');
            break;
        case 'KeyA':
            moveRight = false; // A now does D action
            break;
        case 'KeyD':
            moveLeft = false; // D now does A action
            break;
        case 'Space':
            moveUp = false;
            break;
        case 'ShiftLeft':
            moveDown = false;
            break;
        case 'KeyQ':
            rollLeft = false;
            break;
        case 'KeyE':
            rollRight = false;
            break;
    }
}

function onMouseDown(event) {
    isMouseDown = true;
    mouseX = event.clientX;
    mouseY = event.clientY;
}

function onMouseUp(event) {
    isMouseDown = false;
}

function onMouseMove(event) {
    if (isMouseDown) {
        const deltaX = event.clientX - mouseX;
        const deltaY = event.clientY - mouseY;
        
        // Create rotation quaternions for the mouse movement
        const mouseYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -deltaX * 0.01);
        const mousePitch = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -deltaY * 0.01);
        
        // Apply mouse rotations to current camera orientation
        camera.quaternion.multiply(mouseYaw);
        camera.quaternion.multiply(mousePitch);
        
        // Normalize to prevent drift
        camera.quaternion.normalize();
        
        mouseX = event.clientX;
        mouseY = event.clientY;
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}





// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Handle movement
    direction.z = Number(moveForward) - Number(moveBackward);
    direction.x = Number(moveRight) - Number(moveLeft);
    direction.y = Number(moveUp) - Number(moveDown);
    direction.normalize();

    // Apply movement relative to camera orientation
    if (moveForward || moveBackward) {
        velocity.z -= direction.z * movementSpeed;
    }
    if (moveLeft || moveRight) {
        velocity.x -= direction.x * movementSpeed;
    }
    if (moveUp || moveDown) {
        velocity.y -= direction.y * movementSpeed;
    }
    
    // Apply roll movement
    if (rollLeft) {
        const rollQuaternion = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), movementSpeed * 0.02);
        camera.quaternion.multiply(rollQuaternion);
        camera.quaternion.normalize();
    }
    if (rollRight) {
        const rollQuaternion = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -movementSpeed * 0.02);
        camera.quaternion.multiply(rollQuaternion);
        camera.quaternion.normalize();
    }

    // Apply velocity relative to camera orientation
    const forward = new THREE.Vector3(0, 0, -1);
    const right = new THREE.Vector3(1, 0, 0);
    const up = new THREE.Vector3(0, 1, 0);
    
    forward.applyQuaternion(camera.quaternion);
    right.applyQuaternion(camera.quaternion);
    up.applyQuaternion(camera.quaternion);
    
    const movement = new THREE.Vector3();
    movement.addScaledVector(forward, velocity.z);
    movement.addScaledVector(right, velocity.x);
    movement.addScaledVector(up, velocity.y);
    
    camera.position.add(movement);

    // Damping
    velocity.z *= 0.9;
    velocity.x *= 0.9;
    velocity.y *= 0.9;

    // Rotate all three crosses
    crossGroup.rotation.z += crossSpeed * 0.01;
    crossGroup2.rotation.z += crossSpeed * 0.01;
    crossGroup3.rotation.z += crossSpeed * 0.01;

    renderer.render(scene, camera);
}

animate();
