import * as THREE from "https://cdn.skypack.dev/three@0.132.2";
import { OrbitControls } from "https://cdn.skypack.dev/three@0.132.2/examples/jsm/controls/OrbitControls.js";

const canvas = document.querySelector(".webgl");
const scene = new THREE.Scene();

scene.background = new THREE.Color("#050505");

/**
 * Strawberry Group
 */
const strawberry = new THREE.Group();
scene.add(strawberry);

/**
 * Strawberry Body
 */
const profile = [
    new THREE.Vector2(0.0, 3.5),
    new THREE.Vector2(0.6, 3.4),
    new THREE.Vector2(1.4, 3.0),
    new THREE.Vector2(2.1, 2.0),
    new THREE.Vector2(2.5, 0.5),
    new THREE.Vector2(2.3, -1.0),
    new THREE.Vector2(1.9, -2.5),
    new THREE.Vector2(1.2, -3.8),
    new THREE.Vector2(0.3, -4.8),
    new THREE.Vector2(0.05, -5.0)
];

const bodyGeometry = new THREE.LatheGeometry(
    profile,
    256
);

const bodyMaterial =
    new THREE.MeshPhysicalMaterial({
        color: "#d90429",
        roughness: 0.35,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        reflectivity: 1,
        sheen: 0.5
    });

const body = new THREE.Mesh(
    bodyGeometry,
    bodyMaterial
);

strawberry.add(body);

/**
 * Leaves
 */
const leafShape = new THREE.Shape();

leafShape.moveTo(0, 0);
leafShape.quadraticCurveTo(
    0.6,
    1.8,
    0,
    3.5
);

leafShape.quadraticCurveTo(
    -0.6,
    1.8,
    0,
    0
);

const leafGeometry =
    new THREE.ShapeGeometry(
        leafShape
    );

const leafMaterial =
    new THREE.MeshStandardMaterial({
        color: "#2d6a4f",
        side: THREE.DoubleSide
    });

for (let i = 0; i < 10; i++) {

    const leaf =
        new THREE.Mesh(
            leafGeometry,
            leafMaterial
        );

    const angle =
        (Math.PI * 2 / 10) * i;

    leaf.rotation.x =
        -Math.PI / 2;

    leaf.rotation.z =
        angle;

    leaf.position.y =
        3.4;

    leaf.scale.set(
        0.9,
        0.9,
        0.9
    );

    strawberry.add(leaf);
}

/**
 * Seeds
 */
const seedGeometry =
    new THREE.SphereGeometry(
        0.06,
        12,
        12
    );

const seedMaterial =
    new THREE.MeshStandardMaterial({
        color: "#ffe08a",
        roughness: 0.2
    });

for (let i = 0; i < 1200; i++) {

    const seed =
        new THREE.Mesh(
            seedGeometry,
            seedMaterial
        );

    const theta =
        Math.random() *
        Math.PI *
        2;

    const y =
        THREE.MathUtils.randFloat(
            -4.2,
            3.2
        );

    const radius =
        2.2 *
        Math.sqrt(
            Math.max(
                0,
                1 -
                Math.pow(
                    y / 5,
                    2
                )
            )
        );

    seed.position.set(
        Math.cos(theta) *
        radius *
        0.96,

        y,

        Math.sin(theta) *
        radius *
        0.96
    );

    seed.scale.set(
        1,
        0.45,
        1
    );

    seed.rotation.x =
        Math.random() *
        Math.PI;

    seed.rotation.z =
        Math.random() *
        Math.PI;

    strawberry.add(seed);
}

/**
 * Water Drops
 */
const dropGeometry =
    new THREE.SphereGeometry(
        0.035,
        10,
        10
    );

const dropMaterial =
    new THREE.MeshPhysicalMaterial({
        transmission: 1,
        transparent: true,
        roughness: 0,
        thickness: 1
    });

for (let i = 0; i < 300; i++) {

    const drop =
        new THREE.Mesh(
            dropGeometry,
            dropMaterial
        );

    const theta =
        Math.random() *
        Math.PI *
        2;

    const y =
        THREE.MathUtils.randFloat(
            -4,
            3
        );

    const radius =
        2.2 *
        Math.sqrt(
            Math.max(
                0,
                1 -
                Math.pow(
                    y / 5,
                    2
                )
            )
        );

    drop.position.set(
        Math.cos(theta) *
        radius,

        y,

        Math.sin(theta) *
        radius
    );

    strawberry.add(drop);
}

/**
 * Stars
 */
const starsGeometry =
    new THREE.BufferGeometry();

const starsCount = 15000;

const positions =
    new Float32Array(
        starsCount * 3
    );

for (
    let i = 0;
    i < starsCount * 3;
    i++
) {
    positions[i] =
        (Math.random() - 0.5) *
        300;
}

starsGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
        positions,
        3
    )
);

const starsMaterial =
    new THREE.PointsMaterial({
        size: 0.05,
        color: "#ffffff"
    });

scene.add(
    new THREE.Points(
        starsGeometry,
        starsMaterial
    )
);

/**
 * Lights
 */
const ambientLight =
    new THREE.AmbientLight(
        0xffffff,
        2
    );

scene.add(ambientLight);

const keyLight =
    new THREE.DirectionalLight(
        0xffffff,
        5
    );

keyLight.position.set(
    10,
    10,
    10
);

scene.add(keyLight);

const fillLight =
    new THREE.DirectionalLight(
        0xffffff,
        2
    );

fillLight.position.set(
    -10,
    5,
    5
);

scene.add(fillLight);

const rimLight =
    new THREE.DirectionalLight(
        0xffffff,
        3
    );

rimLight.position.set(
    -5,
    10,
    -10
);

scene.add(rimLight);

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};

/**
 * Camera
 */
const camera =
    new THREE.PerspectiveCamera(
        75,
        sizes.width /
        sizes.height,
        0.1,
        1000
    );

camera.position.set(
    0,
    0,
    14
);

scene.add(camera);

/**
 * Renderer
 */
const renderer =
    new THREE.WebGLRenderer({
        canvas,
        antialias: true
    });

renderer.setSize(
    sizes.width,
    sizes.height
);

renderer.setPixelRatio(
    Math.min(
        window.devicePixelRatio,
        2
    )
);

/**
 * Controls
 */
const controls =
    new OrbitControls(
        camera,
        canvas
    );

controls.enableDamping = true;

/**
 * Animation
 */
const tick = () => {

    strawberry.rotation.y += 0.004;

    controls.update();

    renderer.render(
        scene,
        camera
    );

    requestAnimationFrame(
        tick
    );
};

tick();

/**
 * Resize
 */
window.addEventListener(
    "resize",
    () => {

        sizes.width =
            window.innerWidth;

        sizes.height =
            window.innerHeight;

        camera.aspect =
            sizes.width /
            sizes.height;

        camera.updateProjectionMatrix();

        renderer.setSize(
            sizes.width,
            sizes.height
        );
    }
);