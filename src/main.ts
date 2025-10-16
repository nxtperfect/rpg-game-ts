import * as THREE from "three";
import Scene from "./Scene";

const width = window.innerWidth;
const height = window.innerHeight;

const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("app") as HTMLCanvasElement,
});
renderer.setSize(width, height);

const aspect = width / height;
// const mainCamera = new THREE.PerspectiveCamera(75, aspect, 0.1, 100);
const frustumSize = 10;
const mainCamera = new THREE.OrthographicCamera(
  -frustumSize * aspect,
  frustumSize * aspect,
  frustumSize,
  -frustumSize,
  0.1,
);

const scene = new Scene(mainCamera);
scene.initialize();

function tick() {
  scene.update();
  renderer.render(scene, mainCamera);
  requestAnimationFrame(tick);
}

tick();
