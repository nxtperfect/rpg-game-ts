import * as THREE from "three";

export default class Scene extends THREE.Scene {
  private readonly camera: THREE.OrthographicCamera;
  private readonly keyDown = new Set<string>();
  private character = new THREE.Mesh();
  private mousePosition = new THREE.Vector2();
  private characterDirection = new THREE.Vector3(0, 0, 1);
  private moveSpeed = 1.0;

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

    this.updateCharacterDirection();
  };

  private updateCharacterDirection() {
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(this.mousePosition, this.camera);

    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const intersectionPoint = new THREE.Vector3();

    raycaster.ray.intersectPlane(plane, intersectionPoint);

    if (!intersectionPoint) return;
    this.characterDirection
      .copy(intersectionPoint)
      .sub(this.character.position)
      .normalize();
    const angle = Math.atan2(
      this.characterDirection.x,
      this.characterDirection.z,
    );
    this.character.rotation.y = angle;
  }

  update() {
    const movement = this.getMovementVector();
    this.character.position.add(movement);
    this.character.position.y = 0.5;
  }

  private getMovementVector() {
    const forward = this.characterDirection.clone();
    forward.y = 0;
    if (forward.lengthSq() > 0) forward.normalize();

    const right = new THREE.Vector3().crossVectors(
      new THREE.Vector3(0, 1, 0),
      forward,
    );
    if (right.lengthSq() > 0) right.normalize();

    const movement = new THREE.Vector3();

    if (this.keyDown.has("k")) movement.add(forward);
    if (this.keyDown.has("j")) movement.sub(forward);
    if (this.keyDown.has("h")) movement.sub(right);
    if (this.keyDown.has("l")) movement.add(right);

    console.log(this.keyDown);

    if (movement.lengthSq() > 0) {
      movement.normalize().multiplyScalar(this.moveSpeed);
    }
    return movement;
  }
}
