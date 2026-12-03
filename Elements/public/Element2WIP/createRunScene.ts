import {} from "@babylonjs/core";

import { Animation } from "@babylonjs/core/Animations/animation";
import { ImportMeshAsync } from "@babylonjs/core/Loading/sceneLoader";
import type { SceneData } from "./interfaces";

export default function createRunScene(runScene: SceneData) {
  runScene.scene.onAfterRenderObservable.add(() => {});
  
}