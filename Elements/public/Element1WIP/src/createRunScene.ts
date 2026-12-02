import { Vector3, Quaternion } from "@babylonjs/core";


import type { SceneData } from "./interfaces";

// rotate box
let boxAngle: number = 0.3;
let boxSpeed: number = 0.01;

let cylinderAngle: number = 0.3;
let cylinderSpeed: number = 0.01;

let isoAngle: number = 0.3;
let isoSpeed: number = 0.01;

let torusAngle: number = 0.3;
let torusSpeed: number = 0.01;

let torusKnotAngle: number = 0.3;
let torusKnotSpeed: number = 0.01;

let discAngle: number = 0.3;
let discSpeed: number = 0.01;

let capsuleAngle: number = 0.3;
let capsuleSpeed: number = 0.01;

// move light in ellipse and cycle luma
let lightAngle: number = 0;
let lightSpeed: number = 0.005;
const lightXpos: number = 1;
const lightZpos: number = 5;

// vertical oscilation of meshes
let verticalSpeed: number = 0.006;
let verticalAngle: number = 0;
let verticalRangeY: number = 0.3;
let boxPositionY: number = 4;
let spherePositionY: number = 1.5;

export default function createRunScene(runScene: SceneData) {
  runScene.scene.onAfterRenderObservable.add(() => {

    const cylinderaxis: Vector3 = new Vector3(1, 1, 1).normalize();
    const cylquat: Quaternion = Quaternion.RotationAxis(
      cylinderaxis,
      cylinderAngle * 2 * Math.PI
    );
    
    const axis: Vector3 = new Vector3(0, 0, 1).normalize();
    const quat: Quaternion = Quaternion.RotationAxis(
      axis,
      boxAngle * 2 * Math.PI
    );

    const Isocaxis: Vector3 = new Vector3(2,1,3).normalize();
    const Isocquat: Quaternion = Quaternion.RotationAxis(Isocaxis, isoAngle * 2* Math.PI);

    const torusaxis: Vector3 = new Vector3(1, 0, 0).normalize();
    const torusquat: Quaternion = Quaternion.RotationAxis(
      torusaxis,
      torusAngle * 2 * Math.PI
    );

    const torusKnotaxis: Vector3 = new Vector3(0, 1, 0).normalize();
    const torusKnotquat: Quaternion = Quaternion.RotationAxis(
      torusKnotaxis,
      torusKnotAngle * 2 * Math.PI
    );

    const discaxis: Vector3 = new Vector3(1, 0, 1).normalize();
    const discquat: Quaternion = Quaternion.RotationAxis(
      discaxis,
      discAngle * 2 * Math.PI
    );

    const capsuleaxis: Vector3 = new Vector3(1, 0, 0).normalize();
    const capsulequat: Quaternion = Quaternion.RotationAxis(
      capsuleaxis,
      capsuleAngle * 2 * Math.PI
    );

  
  //shape rotation
    runScene.box.rotationQuaternion = quat;
    boxAngle += boxSpeed;
    boxAngle %= 1;

    runScene.cylinder.rotationQuaternion = cylquat;
    cylinderAngle += cylinderSpeed;
    cylinderAngle %= 1;
  
    runScene.ico.rotationQuaternion =Isocquat;
   isoAngle += isoSpeed;
    isoAngle %= 1;
   

   runScene.undergroundTorus.rotationQuaternion = torusquat;
    torusAngle += torusSpeed;
    torusAngle %= 1;

    runScene.undergroundTorusKnot.rotationQuaternion = torusKnotquat;
    torusKnotAngle += torusKnotSpeed;
    torusKnotAngle %= 1;

    runScene.undergroundDisc.rotationQuaternion = discquat;
    discAngle += discSpeed;
    discAngle %= 1;

    runScene.undergroundCapsule.rotationQuaternion = capsulequat;
    capsuleAngle += capsuleSpeed;
    capsuleAngle %= 1;
    

    // move light in ellipse  and cycle luma
    runScene.lightSpot.position = new Vector3(
      lightXpos + 8 * Math.sin(lightAngle * 2 * Math.PI),
      20,
      lightZpos + 10 * Math.cos(lightAngle * 2 * Math.PI)
    );
    runScene.lightSpot.intensity = 0.7 * Math.sin(lightAngle * 2 * Math.PI);
    lightAngle += lightSpeed;
    lightAngle %= 1;

    // vertical oscilation of meshes
    runScene.box.position.y =
      boxPositionY + verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);

    runScene.sphere.position.y =
      spherePositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    verticalAngle += verticalSpeed;
    verticalAngle %= 1;

    runScene.cylinder.position.y =
      spherePositionY - verticalRangeY * Math.sin(verticalAngle * 2 * Math.PI);
    



    
  });
}