// =========================
// Hero Robot Scene
// =========================

const laptopCanvas = document.getElementById("laptopCanvas");

// -------------------------
// Scene
// -------------------------

const scene = new THREE.Scene();

// -------------------------
// Camera
// -------------------------

const camera = new THREE.PerspectiveCamera(
    45,
    laptopCanvas.clientWidth / laptopCanvas.clientHeight,
    0.1,
    1000
);

camera.position.set(0, 2, 8);

// -------------------------
// Renderer
// -------------------------

const renderer = new THREE.WebGLRenderer({
    canvas: laptopCanvas,
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.outputEncoding = THREE.sRGBEncoding;

renderer.physicallyCorrectLights = true;

renderer.toneMapping = THREE.ACESFilmicToneMapping;

renderer.toneMappingExposure = 1.2;

renderer.setSize(
    laptopCanvas.clientWidth,
    laptopCanvas.clientHeight
);

// -------------------------
// Cinematic Lighting
// -------------------------

scene.add(new THREE.AmbientLight(0xffffff, 0.9));

// Main light
const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
keyLight.position.set(6, 8, 6);
scene.add(keyLight);

// Green accent
const greenLight = new THREE.PointLight(0x00ff99, 4, 30);
greenLight.position.set(-5, 3, 5);
scene.add(greenLight);

// Blue accent
const blueLight = new THREE.PointLight(0x3388ff, 3, 30);
blueLight.position.set(5, 4, -5);
scene.add(blueLight);

// White rim light
const rimLight = new THREE.DirectionalLight(0xffffff, 2);
rimLight.position.set(0, 3, -8);
scene.add(rimLight);

// Bottom fill light
const fillLight = new THREE.PointLight(0xffffff, 1.2, 20);
fillLight.position.set(0, -3, 2);
scene.add(fillLight);


// -------------------------
// Mouse
// -------------------------

const mouse = {
    x: 0,
    y: 0
};

const targetRotation = {
    x: 0,
    y: 0
};

window.addEventListener("mousemove", (event) => {

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    targetRotation.y = mouse.x * 0.25;
    targetRotation.x = mouse.y * 0.15;

});

// -------------------------
// Controls
// -------------------------

const controls = new THREE.OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.enablePan = false;

controls.autoRotate = true;
controls.autoRotateSpeed = 0.35;

controls.rotateSpeed = 1;


// -------------------------
// Robot
// -------------------------

let robot = null;
let mixer = null;

const loader = new THREE.GLTFLoader();

loader.load(

    "models/robot.glb",

    function (gltf) {

        console.log("✅ Robot Loaded");

        robot = gltf.scene;

        const box = new THREE.Box3().setFromObject(robot);

        const size = box.getSize(new THREE.Vector3());

        const center = box.getCenter(new THREE.Vector3());

        robot.position.sub(center);

        const maxDim = Math.max(size.x, size.y, size.z);

        const scale = 4 / maxDim;

        robot.scale.setScalar(scale);

        scene.add(robot);

        camera.position.set(0, 2, 6);

        controls.target.set(0, 0, 0);

        controls.update();

        if (gltf.animations.length > 0) {

            mixer = new THREE.AnimationMixer(robot);

            gltf.animations.forEach((clip) => {

                mixer.clipAction(clip).play();

            });

        }

    },

    undefined,

    function (error) {

        console.error(error);

    }

);

// -------------------------
// Resize
// -------------------------

window.addEventListener("resize", () => {

    camera.aspect =
        laptopCanvas.clientWidth /
        laptopCanvas.clientHeight;

    camera.updateProjectionMatrix();

    renderer.setPixelRatio(window.devicePixelRatio);

    renderer.setSize(
        laptopCanvas.clientWidth,
        laptopCanvas.clientHeight
    );

});

// -------------------------
// Animation
// -------------------------

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = clock.getDelta();

    if (mixer) mixer.update(delta);

    if (robot) {

        const t = clock.elapsedTime;

        robot.position.y = Math.sin(t * 0.9) * 0.12;

        robot.rotation.z =
            Math.sin(t * 0.8) * 0.03;

    }

    controls.update();

    renderer.render(scene, camera);

}

animate();