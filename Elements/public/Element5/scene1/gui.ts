import type { SceneData } from "./interfaces";
import {
  Button,
  AdvancedDynamicTexture,
  TextBlock,
  Grid,
  Rectangle,
} from "@babylonjs/gui/2D";

var text1!: TextBlock; // modified by setText(newtext: string, index: number)
var text3!: TextBlock; // modified by setText(newtext: string, index: number)
var text4!: TextBlock; // modified by setText(newtext: string, index: number)
var text5!: TextBlock;

function createSceneButton(
  name: string,
  index: string,
  x: string,
  y: string,
  toggleJumpHeight: () => boolean,
) {
  var button: Button = Button.CreateSimpleButton(name, index);
  button.left = x;
  button.top = y;
  button.width = "180px";
  button.height = "35px";
  button.color = "white";
  button.cornerRadius = 20;
  button.background = "green";

  button.onPointerClickObservable.add(() => {
    button.textBlock!.text = toggleJumpHeight() ? "Normal Jump": "Boost Jump";
  });
  return button;
}

function createTextBlock(
  name: string,
  index: string,
  left: string,
  top: string,
) {
  let text: TextBlock = new TextBlock(name, index);
  text.text = index;
  text.color = "white";
  text.fontSize = 24;
  text.left = left;
  text.top = top;
  text.width = "100%";
  text.height = "46px";
  text.fontFamily = "Verdana";
  text.textWrapping = true;
  text.highlightColor = "red";
  text.horizontalAlignment = TextBlock.HORIZONTAL_ALIGNMENT_CENTER;
  text.verticalAlignment = TextBlock.VERTICAL_ALIGNMENT_CENTER;
  text.textHorizontalAlignment = TextBlock.HORIZONTAL_ALIGNMENT_CENTER;
  text.onPointerEnterObservable.add(function () {
    text.isHighlighted = true;
  });
  text.onPointerOutObservable.add(function () {
    text.isHighlighted = false;
  });
  return text;
}

export function gui(
  sceneData: SceneData,
  toggleJumpHeight: () => boolean,
): void {
  const scene = sceneData.scene;
  let advancedTexture: AdvancedDynamicTexture =
    AdvancedDynamicTexture.CreateFullscreenUI("myUI", true, scene);
  let button1: Button = createSceneButton(
    "button1",
    "Boost Jump",
    "0px",
    "0px",
    toggleJumpHeight,
  );

 
  scene.getEngine().setHardwareScalingLevel(1 / window.devicePixelRatio);
  advancedTexture.rootContainer.scaleX = window.devicePixelRatio;
  advancedTexture.rootContainer.scaleY = window.devicePixelRatio;

  text1 = createTextBlock("text1", "Move the character and see their position", "1px", "1px");
  text3 = createTextBlock("text3", "Player's X", "1px", "1px");
  text4 = createTextBlock("text4", "Player's Z", "1px", "1px");
  text5 = createTextBlock("text5", "Player's Y", "1px", "1px");


  const grid = new Grid();
  grid.addColumnDefinition(100, true);
  grid.addColumnDefinition(1);
  grid.addColumnDefinition(100, true);
  grid.addRowDefinition(60, true);
  grid.addRowDefinition(60, true);

  const headerGrid = new Grid();
  headerGrid.addColumnDefinition(1);
  headerGrid.addColumnDefinition(180, true);
  headerGrid.addRowDefinition(60, true);

  button1.width = "160px";
  headerGrid.addControl(button1, 0, 1);
  grid.addControl(headerGrid, 0, 1);

  const positionGrid = new Grid();
  positionGrid.addColumnDefinition(0.4);
  positionGrid.addColumnDefinition(0.2);
  positionGrid.addColumnDefinition(0.2);
  positionGrid.addColumnDefinition(0.2);
  positionGrid.addRowDefinition(60, true);

  text1.fontSize = 16;
  const panel1 = new Rectangle();
  panel1.background = "#76d56e88";
  panel1.thickness = 0;
  panel1.addControl(text1);
  positionGrid.addControl(panel1, 0, 0);

  text3.fontSize = 16;
  const panel3 = new Rectangle();
  panel3.background = "#60955b88";
  panel3.thickness = 0;
  panel3.addControl(text3);
  positionGrid.addControl(panel3, 0, 1);

  text4.fontSize = 16;
  const panel4 = new Rectangle();
  panel4.background = "#76d56e88";
  panel4.thickness = 0;
  panel4.addControl(text4);
  positionGrid.addControl(panel4, 0, 2);

  text5.fontSize = 16;
  const panel5 = new Rectangle();
  panel5.background = "#60955b88";
  panel5.thickness = 0;
  panel5.addControl(text5);
  positionGrid.addControl(panel5, 0, 3);

  grid.addControl(positionGrid, 1, 1);

  advancedTexture.addControl(grid);

scene.registerBeforeRender(() => {});
}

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
    // code block
  }
}