import {
  Scene,
  Mesh,
  HemisphericLight,
  SpotLight,
  Camera,
  MeshBuilder,
} from "@babylonjs/core";

export interface SceneData {
  scene: Scene;
  ground: Mesh;
  sky: Mesh;
  lightHemispheric: HemisphericLight;
  camera: Camera;
  car: Mesh;
}