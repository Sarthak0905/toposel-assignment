// script.js
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('canvas-container');
    const loadingText = document.getElementById('loading-text');
    if (loadingText) loadingText.style.display = 'none';

    // 1. Scene Setup
    const scene = new THREE.Scene();
    
    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(30, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 25);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-5, 0, -5);
    scene.add(fillLight);

    // 5. Build Procedural 3D Bottle
    const bottleGroup = new THREE.Group();
    
    // Create Label Texture dynamically
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    
    // Base color (Purple)
    ctx.fillStyle = '#6541d4';
    ctx.fillRect(0, 0, 1024, 1024);
    
    // Add text to texture
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    
    ctx.font = 'italic 900 160px "Inter", sans-serif';
    ctx.fillText('bolly', 512, 600);
    
    ctx.font = 'bold 50px "Inter", sans-serif';
    ctx.fillText('Clarify', 512, 700);
    
    ctx.font = '400 40px "Inter", sans-serif';
    ctx.fillText('Shampoo', 512, 760);

    ctx.font = '400 20px "Inter", sans-serif';
    ctx.fillText('PERFORMANCE DRIVEN', 512, 820);
    ctx.fillText('HAIRCARE', 512, 850);

    const labelTexture = new THREE.CanvasTexture(canvas);
    labelTexture.wrapS = THREE.RepeatWrapping;
    labelTexture.repeat.x = 1;
    labelTexture.offset.x = 0.5;

    // Bottle Body
    const bodyGeometry = new THREE.CylinderGeometry(2.5, 2.5, 6, 64);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
        map: labelTexture,
        roughness: 0.3,
        metalness: 0.1
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    body.receiveShadow = true;
    bottleGroup.add(body);

    // Bottle Neck
    const neckGeometry = new THREE.CylinderGeometry(0.8, 2.5, 1, 64);
    const neckMaterial = new THREE.MeshStandardMaterial({
        color: 0x6541d4,
        roughness: 0.3,
        metalness: 0.1
    });
    const neck = new THREE.Mesh(neckGeometry, neckMaterial);
    neck.position.y = 3.5;
    bottleGroup.add(neck);

    // Pump Base (Silver/Grey)
    const pumpBaseGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.4, 32);
    const pumpMaterial = new THREE.MeshStandardMaterial({
        color: 0xcccccc,
        roughness: 0.4,
        metalness: 0.8
    });
    const pumpBase = new THREE.Mesh(pumpBaseGeo, pumpMaterial);
    pumpBase.position.y = 4.2;
    bottleGroup.add(pumpBase);

    // Pump Stem
    const stemGeo = new THREE.CylinderGeometry(0.3, 0.3, 1.2, 16);
    const stem = new THREE.Mesh(stemGeo, pumpMaterial);
    stem.position.y = 4.8;
    bottleGroup.add(stem);

    // Pump Head (White)
    const headGroup = new THREE.Group();
    const headMaterial = new THREE.MeshStandardMaterial({
        color: 0xf0f0f0,
        roughness: 0.2,
        metalness: 0.1
    });
    
    const headCenterGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.6, 32);
    const headCenter = new THREE.Mesh(headCenterGeo, headMaterial);
    headGroup.add(headCenter);

    const headSpoutGeo = new THREE.CylinderGeometry(0.2, 0.3, 1.8, 16);
    const headSpout = new THREE.Mesh(headSpoutGeo, headMaterial);
    headSpout.rotation.z = Math.PI / 2;
    headSpout.position.set(-0.8, 0, 0);
    headGroup.add(headSpout);

    headGroup.position.y = 5.5;
    bottleGroup.add(headGroup);

    scene.add(bottleGroup);

    // Initial rotation to match the screenshot
    bottleGroup.rotation.z = -0.2;
    bottleGroup.rotation.x = 0.2;
    bottleGroup.rotation.y = -0.5;
    bottleGroup.position.y = -1;

    // 6. OrbitControls for interaction
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.0;

    controls.addEventListener('start', () => {
        controls.autoRotate = false;
    });

    // 7. Handle Window Resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // 8. Animation Loop
    const animate = () => {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    };

    animate();
});
