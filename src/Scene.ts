import * as THREE from "three";

export default class Scene extends THREE.Scene {
  private readonly camera: THREE.OrthographicCamera;
  private readonly keyDown = new Set<string>();
  private character = new THREE.Mesh();
  private mousePosition = new THREE.Vector2();

  constructor(camera: THREE.OrthographicCamera) {
    super();
    this.camera = camera;
  }

  initialize() {
    const cube = new THREE.BoxGeometry();
    const material = new THREE.MeshPhongMaterial({ color: 0xff00ff });
    this.character = new THREE.Mesh(cube, material);
    this.character.position.set(0, -5, 1);
    // mesh.position.z = -5;
    // mesh.position.y = 1;
    this.character.add(this.camera);
    this.camera.position.z = 1;
    this.camera.position.y = 0.5;
    this.add(this.character);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(0, 4, 2);
    this.add(light);

    // Add ground plane for reference
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshPhongMaterial({
      color: 0x888888,
      side: THREE.DoubleSide,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    this.add(ground);

    document.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("keyup", this.handleKeyUp);
    document.addEventListener("mousemove", this.handleMouseMove);
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    this.keyDown.add(event.key.toLowerCase());
  };

  private handleKeyUp = (event: KeyboardEvent) => {
    this.keyDown.delete(event.key.toLowerCase());
  };

  private handleMouseMove = (event: MouseEvent) => {
    // this.keyDown.add(event.key.toLowerCase());
    this.mousePosition.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mousePosition.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  update() {
    // update
  }
}
