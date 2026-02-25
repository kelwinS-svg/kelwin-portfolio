// Three.js Scene Setup
const canvas = document.querySelector('#bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// State
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

// Particles - "Neural Nodes"
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    // Spread particles in a wide area
    posArray[i] = (Math.random() - 0.5) * 15; 
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Create a glowing texture for particles programmatically
const getTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.2, 'rgba(0, 243, 255, 1)'); // Primary color
    gradient.addColorStop(0.5, 'rgba(0, 243, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);
    
    const texture = new THREE.Texture(canvas);
    texture.needsUpdate = true;
    return texture;
};

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    map: getTexture(),
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Digital Grid / "Floor"
const gridHelper = new THREE.GridHelper(30, 30, 0x00f3ff, 0xbc13fe);
gridHelper.position.y = -2;
gridHelper.rotation.x = 0; // Keep it flat or slightly tilted?
// Let's make it a abstract "ceiling" and "floor"
const topGrid = new THREE.GridHelper(30, 30, 0xbc13fe, 0x00f3ff);
topGrid.position.y = 2;
scene.add(gridHelper);
scene.add(topGrid);

// Geometric Shapes - Floating Data Blocks
const geometry = new THREE.IcosahedronGeometry(1, 0); 
const material = new THREE.MeshBasicMaterial({ 
    color: 0x00f3ff,
    wireframe: true,
    transparent: true,
    opacity: 0.3
});

const floatingObj = new THREE.Mesh(geometry, material);
floatingObj.position.x = 3;
scene.add(floatingObj);

const geometry2 = new THREE.OctahedronGeometry(0.8, 0);
const material2 = new THREE.MeshBasicMaterial({
    color: 0xbc13fe,
    wireframe: true,
    transparent: true,
    opacity: 0.3
});
const floatingObj2 = new THREE.Mesh(geometry2, material2);
floatingObj2.position.x = -3;
scene.add(floatingObj2);


// Lights
const pointLight = new THREE.PointLight(0xffffff, 0.1);
pointLight.position.x = 2;
pointLight.position.y = 3;
pointLight.position.z = 4;
scene.add(pointLight);

// Camera Position
camera.position.z = 3;
camera.position.y = 0;

// Mouse Movement Listener
document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

// Window Resize Listener
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation Loop
const clock = new THREE.Clock();

const animate = () => {
    const elapsedTime = clock.getElapsedTime();

    // Rotate Particles
    particlesMesh.rotation.y = -elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;

    // Rotate Objects
    floatingObj.rotation.x = elapsedTime * 0.2;
    floatingObj.rotation.y = elapsedTime * 0.1;
    floatingObj2.rotation.x = -elapsedTime * 0.2;
    floatingObj2.rotation.y = -elapsedTime * 0.1;
    
    // Grid movement simulation (move grid z to simulate flight)
    // To make an infinite grid effect we just rotate or move texture, 
    // but here we just rotate the scene slightly.
    gridHelper.rotation.y = elapsedTime * 0.05;
    topGrid.rotation.y = -elapsedTime * 0.05;

    // Mouse Parallax Interaction
    // Normalized mouse coordinates (-1 to 1)
    targetX = mouseX * 0.001; 
    targetY = mouseY * 0.001;

    // Smooth camera movement
    camera.rotation.y += 0.05 * (targetX - camera.rotation.y);
    camera.rotation.x += 0.05 * (targetY - camera.rotation.x);

    // Initial Scroll Camera Movement (Basic)
    // Detailed scroll animation is handled by GSAP in animations.js, 
    // but we can add a base drift here.
    camera.position.z = 3 + window.scrollY * 0.001;
    
    renderer.render(scene, camera);
    window.requestAnimationFrame(animate);
};

animate();
