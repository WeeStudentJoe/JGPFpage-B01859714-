import {
  Scene,
  Mesh,
  HemisphericLight,
  Camera,
  PhysicsAggregate,
  TransformNode,
  AnimationGroup,

} from "@babylonjs/core";

export interface SceneData {
      scene: Scene;
      light?: HemisphericLight;
      ground?: PhysicsAggregate;
      camera?: Camera;
      box1?: PhysicsAggregate;
      box2?: PhysicsAggregate;
      platform1?: PhysicsAggregate;
      platform2?: PhysicsAggregate;
      platform3?: PhysicsAggregate;
      platform4?: PhysicsAggregate;
      farmer?:TransformNode;
      farmerWalkAnimation?:AnimationGroup;
      farmerIdleAnimation?:AnimationGroup;
      
      
}