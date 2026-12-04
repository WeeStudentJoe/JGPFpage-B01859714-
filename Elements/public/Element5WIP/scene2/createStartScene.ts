//import "@babylonjs/core/Debug/debugLayer";
//import "@babylonjs/inspector";
import { getHavok } from "../havok";
import { createCharacterController } from "./createCharacterController";
import { gui } from "./gui";
import {
  Scene,
  ArcRotateCamera,
  AssetsManager,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Mesh,
  Engine,
  HavokPlugin,
  PhysicsAggregate,
  PhysicsShapeType,
  Color3,
  StandardMaterial,
  Texture,
  AbstractMesh,
  MeshAssetTask,
  TransformNode,
} from "@babylonjs/core";
import type { SceneData } from "./interfaces";

function createLight(scene: Scene) {
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;
  return light;
}

function createGround(scene: Scene) {
  let ground = MeshBuilder.CreateGround(
    "ground",
    { width: 32, height: 32 },
    scene,
  );
  var groundMaterial = new StandardMaterial("groundMaterial", scene);
  ground.material = groundMaterial;
  groundMaterial.diffuseTexture = new Texture(
    "./scene1/assets/nature/gLTF/Rocks_Diffuse.png",
    scene
  );
  // Create a static box shape.
  let groundAggregate = new PhysicsAggregate(
    ground,
    PhysicsShapeType.BOX,
    { mass: 0 },
    scene,
  );
  return groundAggregate;
}

function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 10,
    camTarget = new Vector3(0, 0, 0);
  let camera = new ArcRotateCamera(
    "camera1",
    camAlpha,
    camBeta,
    camDist,
    camTarget,
    scene,
  );
  camera.attachControl(true);
  return camera;
}

function createBox1(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { width: 1, height: 1 }, scene);
  box.position.x = -1;
  box.position.y = 3;
  box.position.z = 1;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./scene1/assets/textures/crate.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  let box1Aggregate = new PhysicsAggregate(
    box,
    PhysicsShapeType.BOX,
    { mass: 0.2, restitution: 0.1, friction: 0.4 },
    scene,
  );
  box1Aggregate.body.setCollisionCallbackEnabled(true);
  return box1Aggregate;
}

function createBox2(scene: Scene) {
  let box = MeshBuilder.CreateBox("box", { width: 1, height: 1 }, scene);
  box.position.x = -0.7;
  box.position.y = 5;
  box.position.z = 1;

  var texture = new StandardMaterial("reflective", scene);
  texture.ambientTexture = new Texture("./scene1/assets/textures/crate.png", scene);
  texture.diffuseColor = new Color3(1, 1, 1);
  box.material = texture;
  let box2Aggregate = new PhysicsAggregate(
    box,
    PhysicsShapeType.BOX,
    { mass: 0.2, restitution: 0.1, friction: 0.4 },
    scene,
  );
  box2Aggregate.body.setCollisionCallbackEnabled(true);
  return box2Aggregate;
}

function mergeAndAggregate(mesh: AbstractMesh[], scene: Scene) {
  // Filter meshes with geometry
  const meshesWithGeometry = mesh.filter(
    (m): m is Mesh => m instanceof Mesh && m.getTotalVertices() > 0,
  );

  if (meshesWithGeometry.length > 0) {
    // MergeMeshes bakes world transforms into vertices, so merged mesh stays at origin
    const mergedMesh = Mesh.MergeMeshes(
      meshesWithGeometry,
      true,
      true,
      undefined,
      false,
      true,
    );
    if (mergedMesh) {
      // Position is already baked into vertices - don't transform again
      new PhysicsAggregate(
        mergedMesh,
        PhysicsShapeType.MESH,
        { mass: 0 },
        scene,
      );
    }
  }
}

function CreatePlatform1(scene: Scene) {
  const platform1 = MeshBuilder.CreateBox(
    "platform1",
    { width: 8, height: 1, depth: 5 },
    scene
  );
  platform1.position.x = 5;
  platform1.position.y = 1;
  platform1.position.z = -5;
  var platform1Material = new StandardMaterial("platform1Material", scene);
  platform1Material.diffuseColor = new Color3(0.2, 0.8, 0.3);
  platform1Material.emissiveColor = new Color3(0.05, 0.2, 0.08);
  platform1.material = platform1Material;
  let platform1Aggregate = new PhysicsAggregate(
    platform1,
    PhysicsShapeType.BOX,
    { mass: 1000, restitution: 0.1, friction: 0.4 },
    scene,
  );
  platform1Aggregate.body.setCollisionCallbackEnabled(true);
  return platform1Aggregate;
}
function CreatePlatform2(scene: Scene) {
  const platform1 = MeshBuilder.CreateBox(
    "platform1",
    { width: 8, height: 2, depth: 5 },
    scene
  );
  platform1.position.x = 5;
  platform1.position.y = 1;
  platform1.position.z = 3;
  var platform1Material = new StandardMaterial("platform1Material", scene);
  platform1Material.diffuseColor = new Color3(0.2, 0.5, 1);
  platform1Material.emissiveColor = new Color3(0.05, 0.12, 0.25);
  platform1.material = platform1Material;
  let platform1Aggregate = new PhysicsAggregate(
    platform1,
    PhysicsShapeType.BOX,
    { mass: 1000, restitution: 0.1, friction: 0.4 },
    scene,
  );
  platform1Aggregate.body.setCollisionCallbackEnabled(true);
  return platform1Aggregate;
}

function CreatePlatform3(scene: Scene) {const platform1 = MeshBuilder.CreateBox(
    "platform1",
    { width: 8, height: 4, depth: 5 },
    scene
  );
  platform1.position.x = -5;
  platform1.position.y = 1;
  platform1.position.z = 3;
  var platform1Material = new StandardMaterial("platform1Material", scene);
  platform1Material.diffuseColor = new Color3(1, 0.25, 0.25);
  platform1Material.emissiveColor = new Color3(0.25, 0.05, 0.05);
  platform1.material = platform1Material;
  let platform1Aggregate = new PhysicsAggregate(
    platform1,
    PhysicsShapeType.BOX,
    { mass: 1000, restitution: 0.1, friction: 0.4 },
    scene,
  );
  platform1Aggregate.body.setCollisionCallbackEnabled(true);
  return platform1Aggregate;
}

function CreatePlatform4(scene: Scene) {const platform1 = MeshBuilder.CreateBox(
    "platform1",
    { width: 8, height: 5, depth: 5 },
    scene
  );
  platform1.position.x = -5;
  platform1.position.y = 1;
  platform1.position.z = -6;
  var platform1Material = new StandardMaterial("platform1Material", scene);
  platform1Material.diffuseColor = new Color3(1, 0.75, 0.2);
  platform1Material.emissiveColor = new Color3(0.25, 0.18, 0.05);
  platform1.material = platform1Material;
  let platform1Aggregate = new PhysicsAggregate(
    platform1,
    PhysicsShapeType.BOX,
    { mass: 1000, restitution: 0.1, friction: 0.4 },
    scene,
  );
  platform1Aggregate.body.setCollisionCallbackEnabled(true);
  return platform1Aggregate;
}

function addAssets(scene: Scene, sceneData: SceneData) {
  // add fixed scene objects here (mass 0)
  const assetsManager = new AssetsManager(scene);

  const farmer: MeshAssetTask = assetsManager.addMeshTask(
    "farmer task",
    "",
    "./scene1/assets/men/",
    "Farmer.gltf",
  );
  farmer.onSuccess = function (task) {
    const root = task.loadedMeshes[0];
    const farmerPivot = new TransformNode("farmer-pivot", scene);
    root!.parent = farmerPivot;
    sceneData.farmer = farmerPivot;
    sceneData.farmerIdleAnimation = task.loadedAnimationGroups.find(
      (animationGroup) => animationGroup.name === "Idle",
    );
    sceneData.farmerWalkAnimation = task.loadedAnimationGroups.find(
      (animationGroup) => animationGroup.name === "Walk",
    );
    sceneData.farmerIdleAnimation?.start(true);
  };

  assetsManager.onTaskErrorObservable.add(function (task) {
    console.log(
      "task failed",
      task.errorObject.message,
      task.errorObject.exception,
    );
  });
  return assetsManager;
}

export default async function createStartScene(engine: Engine) {
  const that: SceneData = { scene: new Scene(engine) };

  const hk = await getHavok();
  that.scene.enablePhysics(new Vector3(0, -9.81, 0), new HavokPlugin(true, hk));

  //that.scene.debugLayer.show();

  that.light = createLight(that.scene);
  that.ground = createGround(that.scene);
  that.camera = createArcRotateCamera(that.scene);
  that.box1 = createBox1(that.scene);
  that.box2 = createBox2(that.scene);
  that.platform1 = CreatePlatform1(that.scene);
  that.platform2 = CreatePlatform2(that.scene);
  that.platform3 = CreatePlatform3(that.scene);
  that.platform4 = CreatePlatform4(that.scene);
  const assetsManager = addAssets(that.scene, that);
  assetsManager.load();
  const toggleJumpHeight = createCharacterController(that);
  gui(that, toggleJumpHeight);
  return that;
}