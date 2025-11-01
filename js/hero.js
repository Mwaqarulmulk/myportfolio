/* ===================================
   3D HERO SECTION - THREE.JS
   Interactive particle system and 3D objects
   =================================== */

(function() {
    'use strict';
    
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    camera.position.z = 5;
    
    /* ===================================
       PARTICLES
       =================================== */
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Get theme colors
    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const particleColor = isDarkMode ? 0x818cf8 : 0x6366f1;
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: particleColor,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    /* ===================================
       FLOATING 3D OBJECTS (Tech Stack)
       =================================== */
    const objects = [];
    const objectsGroup = new THREE.Group();
    
    // Create various geometric shapes representing tech stack
    const geometries = [
        new THREE.TorusGeometry(0.3, 0.1, 16, 100),
        new THREE.OctahedronGeometry(0.3),
        new THREE.TetrahedronGeometry(0.3),
        new THREE.IcosahedronGeometry(0.3),
        new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.ConeGeometry(0.3, 0.5, 8),
    ];
    
    const material = new THREE.MeshPhongMaterial({
        color: 0x6366f1,
        shininess: 100,
        transparent: true,
        opacity: 0.7,
        wireframe: false
    });
    
    // Create and position objects
    geometries.forEach((geometry, index) => {
        const mesh = new THREE.Mesh(geometry, material.clone());
        
        // Position in a circle
        const angle = (index / geometries.length) * Math.PI * 2;
        const radius = 3;
        mesh.position.x = Math.cos(angle) * radius;
        mesh.position.y = Math.sin(angle) * radius;
        mesh.position.z = (Math.random() - 0.5) * 2;
        
        // Random rotation
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;
        
        // Store initial position for animation
        mesh.userData = {
            initialX: mesh.position.x,
            initialY: mesh.position.y,
            speedX: (Math.random() - 0.5) * 0.002,
            speedY: (Math.random() - 0.5) * 0.002,
            rotationSpeed: (Math.random() - 0.5) * 0.02
        };
        
        objects.push(mesh);
        objectsGroup.add(mesh);
    });
    
    scene.add(objectsGroup);
    
    /* ===================================
       LIGHTING
       =================================== */
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0x6366f1, 1, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xec4899, 1, 100);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);
    
    /* ===================================
       MOUSE INTERACTION
       =================================== */
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    
    // Touch support
    document.addEventListener('touchmove', (event) => {
        if (event.touches.length > 0) {
            mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
        }
    });
    
    /* ===================================
       SCROLL INTERACTION
       =================================== */
    let scrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
    });
    
    /* ===================================
       ANIMATION LOOP
       =================================== */
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;
        
        // Smooth mouse follow
        targetX += (mouseX * 0.5 - targetX) * 0.05;
        targetY += (mouseY * 0.5 - targetY) * 0.05;
        
        // Rotate particle system
        particlesMesh.rotation.y = time * 0.05;
        particlesMesh.rotation.x = targetY * 0.3;
        
        // Move particles based on mouse
        const positions = particlesMesh.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            // Wave motion
            positions[i + 1] = Math.sin(time + positions[i] * 0.5) * 0.1;
        }
        particlesMesh.geometry.attributes.position.needsUpdate = true;
        
        // Animate 3D objects
        objects.forEach((mesh, index) => {
            // Floating animation
            mesh.position.x = mesh.userData.initialX + Math.sin(time + index) * 0.3;
            mesh.position.y = mesh.userData.initialY + Math.cos(time + index) * 0.3;
            
            // Rotation
            mesh.rotation.x += mesh.userData.rotationSpeed;
            mesh.rotation.y += mesh.userData.rotationSpeed * 0.5;
            
            // Hover effect based on mouse position
            const dx = mouseX * 2 - mesh.position.x;
            const dy = mouseY * 2 - mesh.position.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 1) {
                mesh.position.x += dx * 0.01;
                mesh.position.y += dy * 0.01;
            }
            
            // Color change based on distance
            const hue = (time * 50 + index * 60) % 360;
            mesh.material.color.setHSL(hue / 360, 0.7, 0.5);
        });
        
        // Camera movement based on mouse and scroll
        camera.position.x = targetX * 0.5;
        camera.position.y = -targetY * 0.5 + (scrollY * 0.001);
        camera.lookAt(scene.position);
        
        // Light movement
        pointLight1.position.x = Math.sin(time) * 5;
        pointLight1.position.z = Math.cos(time) * 5;
        
        pointLight2.position.x = Math.cos(time * 0.7) * 5;
        pointLight2.position.z = Math.sin(time * 0.7) * 5;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    /* ===================================
       RESIZE HANDLER
       =================================== */
    function handleResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    window.addEventListener('resize', handleResize);
    
    /* ===================================
       THEME CHANGE HANDLER
       =================================== */
    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'data-theme') {
                const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                const newColor = isDark ? 0x818cf8 : 0x6366f1;
                particlesMaterial.color.setHex(newColor);
            }
        });
    });
    
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
    
    /* ===================================
       CLEANUP ON PAGE UNLOAD
       =================================== */
    window.addEventListener('beforeunload', () => {
        renderer.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        objects.forEach(mesh => {
            mesh.geometry.dispose();
            mesh.material.dispose();
        });
    });
    
})();

/* ===================================
   SCROLL INDICATOR HIDE ON SCROLL
   =================================== */
window.addEventListener('scroll', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    }
});
