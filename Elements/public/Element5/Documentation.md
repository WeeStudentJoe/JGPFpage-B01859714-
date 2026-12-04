My fith element includes 2 scenes that the user can swap between in the one web page.
these 2 Scenes both have a player controller that can be moved around using the WASD keys, the player can also jump using the spacebar.
the only difference between these scenes is the enviorment, The first enviorment is a small one with some trees, ground and boxes.
The user can see the player's position and has the abilty to increase their jump force, this is all shown on the GUI on both scenes.
The second one however is larger and instead of trees has 4 platforms the player can jump on.
I wanted a enviorment that the user can freely move around in and have the gaming aspect of platforming.


the code in this element is what's used in Element 4 sharing the same code for the player controller, GUI and collisions.
I simply created the 4 new platforms for scene 2 and gave them different postions and sizes

```js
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
```
As for the GUI this was created using the one we were taught in class, Instead of tracking the a cube's postion I made it so it tracks the player's instead.

```js

     scene.onBeforeRenderObservable.add(() => {
    const position = characterController.getPosition();
    setText(`Player's X: ${position.x.toFixed(2)}`, 3);
    setText(`Player's Z: ${position.z.toFixed(2)}`, 4);
    setText(`Player's Y: ${position.y.toFixed(2)}`, 5);


```
the character controller imports the the SetText function in the GUI typescript
```js

    export function setText(newtext: string, index: number) {
  switch (index) {
    case 1:
      text1.text = newtext;
      break;
    case 3:
      text3.text = newtext;
      break;
    case 4:
      text4.text = newtext;
      break;
    case 5:
      text5.text = newtext;
      break;

    default:

```
The assets used in this elements were provided in class while learning element 4. these assets include the famer model and animation, the tree model and texture and the ground texture. The platforms in scene 2 do not have any texture only colour I wanted bright colours to encourge playfullness. 