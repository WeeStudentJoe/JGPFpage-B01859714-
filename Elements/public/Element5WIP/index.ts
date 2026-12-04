import { Engine } from "@babylonjs/core";
import createScene1 from "./scene1/createStartScene";
import createScene2 from "./scene2/createStartScene";
import createGui from "./gui/createStartGui";


const CanvasName = "renderCanvas";

const canvas = document.createElement("canvas");
canvas.id = CanvasName;
canvas.width = 800; // Set internal resolution
canvas.height = 400;

canvas.classList.add("background-canvas");
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.minHeight = "100vh";
document.body.style.margin = "0";
document.body.appendChild(canvas);

const scenes: any[] = [];

const eng = new Engine(canvas, true, {}, true);
const gui = createGui(eng);

(async function main() {
  scenes[0] = await createScene1(eng);
  scenes[1] = await createScene2(eng);
  setSceneIndex(0);
})();

export default function setSceneIndex(i: number) {
  console.log("Switching to scene index:", i, scenes[i]);
  eng.stopRenderLoop();
  eng.runRenderLoop(() => {
    scenes[i].scene.render();
    gui.scene.autoClear = false;
    gui.scene.render();
  });
}