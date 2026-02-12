// static/js/three-scene.js
class MountainScene {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.mountains = [];
        this.stars = [];
        this.ambientLight = null;
        
        this.init();
        this.createMountains();
        this.createStars();
        this.animate();
    }
    
    init() {
        // Create scene
        this.scene = new THREE.Scene();
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 15;
        this.camera.position.y = 5;
        
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('mountainCanvas'),
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x050810, 0);
        
        // Add lights
        const ambientLight = new THREE.AmbientLight(0x00aaff, 0.2);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(5, 10, 7);
        this.scene.add(directionalLight);
        
        // Add fog for depth
        this.scene.fog = new THREE.FogExp2(0x050810, 0.02);
        
        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }
    
    createMountains() {
        const geometry = new THREE.ConeGeometry(3, 8, 4);
        const material = new THREE.MeshPhongMaterial({
            color: 0x1a2430,
            shininess: 30,
            specular: 0x444444
        });
        
        // Create multiple mountains
        for (let i = 0; i < 8; i++) {
            const mountain = new THREE.Mesh(geometry, material);
            
            // Position mountains in a circular pattern
            const angle = (i / 8) * Math.PI * 2;
            const radius = 15 + Math.random() * 10;
            
            mountain.position.x = Math.cos(angle) * radius;
            mountain.position.z = Math.sin(angle) * radius;
            mountain.position.y = -5;
            
            // Random scale and rotation
            const scale = 0.8 + Math.random() * 0.7;
            mountain.scale.set(scale, scale, scale);
            mountain.rotation.y = Math.random() * Math.PI;
            
            this.scene.add(mountain);
            this.mountains.push({
                mesh: mountain,
                originalY: mountain.position.y,
                speed: 0.5 + Math.random() * 0.5,
                angle: angle
            });
        }
    }
    
    createStars() {
        const starGeometry = new THREE.SphereGeometry(0.1, 8, 8);
        const starMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        
        for (let i = 0; i < 500; i++) {
            const star = new THREE.Mesh(starGeometry, starMaterial);
            
            // Random position in sphere
            const radius = 50;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            
            star.position.x = radius * Math.sin(phi) * Math.cos(theta);
            star.position.y = radius * Math.sin(phi) * Math.sin(theta);
            star.position.z = radius * Math.cos(phi);
            
            this.scene.add(star);
            this.stars.push(star);
        }
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Animate mountains (floating effect)
        const time = Date.now() * 0.001;
        
        this.mountains.forEach((mountain, index) => {
            mountain.mesh.position.y = mountain.originalY + Math.sin(time * mountain.speed + index) * 0.5;
            mountain.mesh.rotation.y += 0.002;
        });
        
        // Animate stars (twinkling)
        this.stars.forEach((star, index) => {
            const scale = 0.8 + Math.sin(time * 2 + index) * 0.2;
            star.scale.set(scale, scale, scale);
        });
        
        // Slowly rotate camera
        this.camera.position.x = Math.sin(time * 0.1) * 10;
        this.camera.lookAt(this.scene.position);
        
        this.renderer.render(this.scene, this.camera);
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MountainScene();
});