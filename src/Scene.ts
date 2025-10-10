import * as THREE from "three";

export default class Scene extends THREE.Scene {
  private readonly camera: THREE.PerspectiveCamera;
  private readonly keyDown = new Set<string>();

  constructor(camera: THREE.PerspectiveCamera) {
    super();
    this.camera = camera;
  }

  initialize() {
    const cube = new THREE.BoxGeometry();
    const material = new THREE.MeshPhongMaterial({ color: 0xff00ff });
    const mesh = new THREE.Mesh(cube, material);
    mesh.position.z = -5;
    mesh.position.y = 1;
    mesh.add(this.camera);

    this.camera.position.z = 1;
    this.camera.position.y = 0.5;

    this.add(mesh);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 4, 2);

    this.add(light);

    document.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("keyup", this.handleKeyUp);
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    this.keyDown.add(event.key.toLowerCase());
  };

  private handleKeyUp = (event: KeyboardEvent) => {
    this.keyDown.delete(event.key.toLowerCase());
  };

  update() {
    // update
  }
}
