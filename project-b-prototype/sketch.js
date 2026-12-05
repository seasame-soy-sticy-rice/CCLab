let room;
let laptopOn = false;
let laptopDetail = false;
let windowOpen = false;
let windowProgress = 0;
let dogPetUntil = 0;
let dogState = "resting";
let dogStateUntil = 0;
let dogNextBlinkFrame = 0;
let dogBlinkUntil = 0;
let dogHearts = [];
let lampOn = true;
let bananaHovered = false;
let cupWasHovered = false;
let cupBounceStart = -1;
let sceneZoom = 1.0;
const MIN_ZOOM = 1.0;
const MAX_ZOOM = 1.35;
const W = 480;
const H = 320;



function setup() {
  createCanvas(1000, 600);
  noSmooth();
  room = createGraphics(W, H);
  room.noSmooth();
  setupMemory();
}



function draw() {
  room.clear();
  drawRoom();
  drawWindow();
  drawWindowState();
  drawDesk();
  drawDeskObjects();
  drawLaptopStatus();
  drawDog();
  drawDogFeedback();
  if (laptopDetail) {
    drawLaptopDetail();
  }
  let displayW = width * sceneZoom;
  let displayH = height * sceneZoom;
  let displayX = (width - displayW) / 2;
  let displayY = (height - displayH) / 2;
  if (memoryActive) {
    let memoryImage = drawMemory(room);
    image(memoryImage, displayX, displayY, displayW, displayH);
    drawMemoryGlitch(memoryImage, displayX, displayY, displayW, displayH);
  } else {
    image(room, displayX, displayY, displayW, displayH);
  }
}



function drawRoom() {
  room.background("#d9a99e");
  room.noStroke();
  room.fill("#d9aaa1");
  room.rect(0, 0, 310, 225);
  room.fill("#e8bdb0");
  room.rect(310, 0, 170, 225);
  room.fill("#bd8e8a");
  room.rect(306, 0, 5, 225);
  room.fill("#e8beb0");
  room.rect(0, 220, 480, 5);
  room.fill("#a8755d");
  room.rect(0, 225, 480, 95);
  room.fill("#bd8b6d");
  for (let x = 0; x < 480; x += 65) {
    room.rect(x, 228, 1, 92);
    room.rect(x + 8, 265, 28, 1);
  }
  room.fill("#956750");
  room.rect(0, 225, 480, 3);
}




function drawWindow() {
  let sunlight = sin(frameCount * 0.008) * 8;
  room.fill("#8b5f4d");
  room.rect(320, 24, 132, 142);
  room.fill(177 + sunlight, 195 + sunlight, 205 + sunlight);
  room.rect(326, 30, 120, 130);
  room.fill("#9a6951");
  room.rect(316, 160, 142, 8);
  room.fill("#d5a17c");
  room.rect(320, 157, 132, 5);
  room.fill("#8e624f");
  room.rect(383, 30, 4, 130);
}



function drawWindowState() {
  let target = 0;
  if (windowOpen === true) {
    target = 1;
  }
  windowProgress = lerp(windowProgress, target, 0.06);
  if (windowProgress > 0.01) {
    room.push();
    let shift = windowProgress * 24;
    room.fill("#8b5f4d");
    room.rect(383 + shift, 30, 5, 130);
    room.fill("#a8c5d1");
    room.rect(390 + shift, 34, 48, 122);
    room.fill("#d5e0d8");
    room.rect(394 + shift, 38, 3, 112);
    room.fill("#f0d4a0");
    room.rect(388 + shift, 91, 4, 12);
    room.pop();
  }
  drawBreeze();
}


function drawBreeze() {
  let strength = windowProgress;
  if (strength < 0.02) {
    return;
  }
  room.push();
  room.noFill();
  let breezeStrength = 100 * strength;
  room.stroke(235, 244, 235, breezeStrength);
  room.strokeWeight(1.5);
  room.bezier(335, 105, 305 + sin(frameCount * 0.025) * 8, 95, 285, 125 + sin(frameCount * 0.035) * 10, 245, 115 + sin(frameCount * 0.025) * 7);
  room.stroke(220, 235, 235, breezeStrength * 0.8);
  room.bezier(340, 125, 315, 145 + sin(frameCount * 0.03) * 7, 285, 135 + sin(frameCount * 0.025) * 8, 265, 150 + sin(frameCount * 0.03) * 6);
  room.stroke(255, 235, 220, breezeStrength * 0.65);
  room.bezier(350, 85, 325, 75 + sin(frameCount * 0.02) * 5, 305, 100 + sin(frameCount * 0.03) * 8, 285, 95 + sin(frameCount * 0.02) * 5);
  room.pop();
  for (let i = 0; i < 3; i++) {
    let offset = i * 47;
    let particleX = 330 - ((frameCount * 0.55 + offset) % 105);
    let particleY = 115 + sin(frameCount * 0.035 + i * 2) * 18;
    room.noStroke();
    room.fill(255, 239, 207, 150 * strength);
    room.rect(particleX, particleY, 2, 2);
  }
}




function drawDesk() {
  room.fill("#bc8054");
  room.rect(18, 148, 270, 11);
  room.fill("#e2aa73");
  room.rect(18, 145, 270, 5);
  room.fill("#87583e");
  room.rect(18, 159, 270, 5);
  room.fill("#956344");
  room.rect(30, 163, 12, 75);
  room.rect(260, 163, 12, 75);
  room.fill("#b77c52");
  room.rect(33, 164, 5, 70);
  room.rect(263, 164, 5, 70);
}


function drawDeskObjects() {
  drawLamp(43, 143);
  drawCup(88, 145);
  drawLaptop(155, 145);
  drawBanana(250, 145);
}



function drawLamp(x, y) {
  let lightIsOn = isLampLit(lampOn);
  room.fill("#946b55");
  room.rect(x + 13, y - 10, 8, 10);
  room.rect(x + 7, y - 1, 20, 3);

  if (lightIsOn) {
    room.fill("#f7d69c");
    room.rect(x + 4, y - 36, 26, 20);
    room.rect(x, y - 31, 34, 12);
    room.fill(255, 224, 158, 35);
    room.rect(x - 5, y - 48, 45, 45);
  } else {
    room.fill("#80685f");
    room.rect(x + 4, y - 36, 26, 20);
    room.rect(x, y - 31, 34, 12);
  }
}



function drawCup(x, y) {
  y += getCupBounceOffset();
  room.fill("#f3e2cf");
  room.rect(x, y - 23, 28, 24);
  room.fill("#d3aa94");
  room.rect(x + 3, y - 20, 22, 17);
  room.noFill();
  room.stroke("#f3e2cf");
  room.strokeWeight(4);
  room.rect(x + 25, y - 18, 9, 13);
  room.noStroke();
}


function getCupBounceOffset() {
  if (cupBounceStart < 0) {
    return 0;
  }
  let elapsed = frameCount - cupBounceStart;
  let totalFrames = 36;
  if (elapsed >= totalFrames) {
    cupBounceStart = -1;
    return 0;
  }
  let progress = elapsed / totalFrames;
  let bounce = abs(sin((elapsed / 18) * PI));
  return -bounce * 6 * (1 - progress);
}



function drawLaptop(x, y) {
  room.fill("#554d68");
  room.rect(x, y - 68, 77, 61);
  room.fill("#8d88a9");
  room.rect(x + 4, y - 64, 69, 53);
  room.fill("#8da9cb");
  room.rect(x + 7, y - 61, 63, 47);
  room.fill("#d8d8e6");
  room.rect(x + 19, y - 42, 20, 5);
  room.rect(x + 25, y - 47, 13, 5);
  room.fill("#e9c6bd");
  room.rect(x + 47, y - 33, 15, 5);
  room.fill("#625b70");
  room.quad(x - 5, y - 7, x + 82, y - 7, x + 91, y + 1, x - 10, y + 1);
  room.fill("#a49bb0");
  room.rect(x + 4, y - 5, 70, 3);
}



function drawBanana(x, y) {
  room.push();
  room.translate(x + 17, y - 7);
  let tilt = 0;
  if (bananaHovered === true) {
    tilt = sin(frameCount * 0.16) * 0.16;
  }
  room.rotate(tilt);
  room.translate(-(x + 17), -(y - 7));

  room.fill("#f0cf53");
  room.beginShape();
  room.vertex(x, y - 4);
  room.vertex(x + 8, y - 12);
  room.vertex(x + 20, y - 15);
  room.vertex(x + 31, y - 11);
  room.vertex(x + 34, y - 5);
  room.vertex(x + 25, y - 7);
  room.vertex(x + 16, y - 6);
  room.vertex(x + 7, y + 1);
  room.endShape(CLOSE);
  room.fill("#ffe68a");
  room.rect(x + 10, y - 10, 12, 3);
  room.fill("#70513c");
  room.rect(x + 1, y - 5, 4, 4);
  room.pop();
}




function drawDog() {
  updateDogIdleState();
  let sleeping = dogState === "sleeping";
  let curious = dogState === "curious";
  let bananaLook = dogState === "banana";
  let breathSpeed = 0.045;
  let breathAmount = 1.0;
  if (sleeping === true) {
    breathSpeed = 0.025;
    breathAmount = 0.7;
  }
  let breathing = sin(frameCount * breathSpeed) * breathAmount;
  let tailAmplitude = 0.10;
  if (sleeping === true) {
    tailAmplitude = 0.025;
  } else if (curious === true) {
    tailAmplitude = 0.36;
  } else if (bananaLook === true) {
    tailAmplitude = 0.18;
  }
  let tailWag = sin(frameCount * 0.12) * tailAmplitude;
  let earAmplitude = 1.0;
  if (sleeping === true) {
    earAmplitude = 0.3;
  } else if (curious === true) {
    earAmplitude = 2.2;
  }
  let earMove = sin(frameCount * 0.045) * earAmplitude;
  let headLift = 0;
  if (sleeping === true) {
    headLift = 2;
  } else if (curious === true) {
    headLift = -5;
  } else if (bananaLook === true) {
    headLift = -2;
  }
  let headTilt = 0;
  if (sleeping === true) {
    headTilt = 0.04;
  } else if (curious === true) {
    headTilt = -0.10;
  } else if (bananaLook === true) {
    headTilt = -0.13;
  }
  let blinking = updateDogBlink();
  let eyesClosed = sleeping || blinking;
  let gazeX = 0;
  let gazeY = 0;
  if (bananaLook === true) {
    gazeX = -2;
    gazeY = -3;
  } else if (curious === true) {
    gazeX = -1;
    gazeY = -2;
  }
  room.push();
  room.translate(315, 258 + breathing);
  room.noStroke();
  room.rectMode(CORNER);
  room.fill(65, 44, 42, 45);
  room.rect(-52, 24, 108, 7);
  room.push();
  room.translate(39, -12);
  room.rotate(tailWag);
  room.fill("#29272c");
  room.rect(0, 0, 17, 7);
  room.rect(12, -3, 10, 8);
  room.fill("#eee7df");
  room.rect(19, -3, 6, 8);
  room.pop();
  room.fill("#29272c");
  room.rect(-14, -27, 60, 34);
  room.rect(-7, -32, 46, 8);
  room.rect(35, -22, 15, 22);
  room.fill("#eee7df");
  room.rect(-5, -10, 38, 14);
  room.rect(2, -5, 27, 9);
  room.fill("#38343a");
  room.rect(5, -27, 25, 7);
  room.rect(32, -22, 10, 8);
  room.fill("#29272c");
  room.rect(28, -2, 15, 19);
  room.rect(41, -1, 12, 18);
  room.fill("#eee7df");
  room.rect(27, 13, 17, 6);
  room.rect(40, 12, 14, 7);
  room.fill("#29272c");
  room.rect(-12, -3, 15, 22);
  room.rect(4, -2, 14, 22);
  room.fill("#f1e9df");
  room.rect(-15, 14, 19, 8);
  room.rect(2, 14, 19, 8);
  room.push();
  room.translate(-31, -32 + headLift);
  room.rotate(headTilt);
  room.translate(31, 32);
  room.fill("#252329");
  room.rect(-57, -42 + earMove, 13, 22);
  room.rect(-62, -31 + earMove, 9, 12);
  room.rect(-18, -42 - earMove, 13, 22);
  room.rect(-15, -31 - earMove, 9, 12);
  room.fill("#564347");
  room.rect(-58, -30 + earMove, 6, 12);
  room.rect(-15, -30 - earMove, 6, 12);
  room.fill("#29272c");
  room.rect(-53, -50, 43, 38);
  room.rect(-49, -54, 35, 5);
  room.fill("#eee7df");
  room.rect(-35, -49, 9, 19);
  room.rect(-38, -42, 15, 8);
  room.fill("#242328");
  room.rect(-49, -48, 10, 12);
  room.rect(-17, -48, 7, 12);
  room.fill("#b99a75");
  room.rect(-46, -37, 9, 4);
  room.rect(-25, -37, 9, 4);
  room.fill("#eee7df");
  room.rect(-49, -27, 35, 14);
  room.rect(-45, -19, 27, 8);
  room.rect(-41, -14, 18, 5);

  if (eyesClosed) {
    room.fill("#29252a");
    room.rect(-44, -34, 7, 2);
    room.rect(-26, -34, 7, 2);
  } else {
    room.fill("#242126");
    room.rect(-44 + gazeX, -35 + gazeY, 6, 7);
    room.rect(-26 + gazeX, -35 + gazeY, 6, 7);
    room.fill("#fff3df");
    room.rect(-43 + gazeX, -35 + gazeY, 2, 2);
    room.rect(-25 + gazeX, -35 + gazeY, 2, 2);
  }

  room.fill("#f3ece3");
  room.rect(-41, -22, 23, 12);
  room.rect(-38, -25, 17, 5);
  room.fill("#29252a");
  room.rect(-34, -24, 9, 6);
  room.fill("#65565a");
  room.rect(-32, -24, 3, 2);
  room.fill("#65565a");
  room.rect(-30, -18, 2, 5);
  room.rect(-34, -14, 5, 2);
  room.rect(-28, -14, 5, 2);
  room.fill("#8f8279");
  room.rect(-40, -17, 2, 2);
  room.rect(-21, -17, 2, 2);
  room.pop();

  if (sleeping) {
    let sleepZ = sin(frameCount * 0.04) * 2;
    room.fill("#e4d9e5");
    room.textSize(9);
    room.textFont("monospace");
    room.text("z", -69, -52 - sleepZ);
    room.text("Z", -78, -62 - sleepZ);
  }
  room.pop();
}



function updateDogIdleState() {
  if (dogStateUntil === 0) {
    dogStateUntil = frameCount + random(360, 600);
  }
  if (frameCount < dogStateUntil) {
    return;
  }
  if (dogState === "resting") {
    let choice = random();
    if (choice < 0.35) {
      dogState = "sleeping";
      dogStateUntil = frameCount + random(240, 360);
    } else if (choice < 0.68) {
      dogState = "curious";
      dogStateUntil = frameCount + random(90, 150);
    } else {
      dogState = "banana";
      dogStateUntil = frameCount + random(150, 210);
    }
  } else {
    dogState = "resting";
    dogStateUntil = frameCount + random(360, 600);
  }
}




function updateDogBlink() {
  if (dogNextBlinkFrame === 0) {
    dogNextBlinkFrame = frameCount + random(180, 360);
  }
  if (dogBlinkUntil === 0 && frameCount >= dogNextBlinkFrame) {
    dogBlinkUntil = frameCount + 5;
  }
  if (dogBlinkUntil > 0 && frameCount >= dogBlinkUntil) {
    dogBlinkUntil = 0;
    dogNextBlinkFrame = frameCount + random(180, 440);
  }
  return dogBlinkUntil > 0;
}



function drawDogFeedback() {
  for (let i = dogHearts.length - 1; i >= 0; i--) {
    let heart = dogHearts[i];
    let progress = (frameCount - heart.startFrame) / heart.duration;
    if (progress >= 1) {
      dogHearts.splice(i, 1);
      continue;
    }
    let floatY = progress * heart.floatDistance;
    let heartFade = 255 * (1 - progress);
    room.push();
    room.fill(232, 93, 117, heartFade);
    room.noStroke();
    room.textAlign(CENTER, CENTER);
    room.textSize(heart.size);
    room.text(heart.symbol || "❤️", heart.x, heart.y - floatY);
    room.pop();
  }
}



function mouseMoved() {
  let pos = getRoomMousePosition();
  let overWindow = pos.x > 320 && pos.x < 452 && pos.y > 24 && pos.y < 165;
  updateWindowHover(overWindow);
  if (memoryActive || laptopDetail) {
    bananaHovered = false;
    cupWasHovered = false;
    return;
  }
  bananaHovered = pos.x > 245 && pos.x < 290 && pos.y > 125 && pos.y < 153;
  let overCup = pos.x > 84 && pos.x < 126 && pos.y > 118 && pos.y < 151;
  if (overCup === true && cupWasHovered === false) {
    cupBounceStart = frameCount;
  }
  cupWasHovered = overCup;
}



function mouseOut() {
  updateWindowHover(false);
  bananaHovered = false;
  cupWasHovered = false;
}




function getRoomMousePosition() {
  let centerX = width / 2;
  let centerY = height / 2;
  let originalX = (mouseX - centerX) / sceneZoom + centerX;
  let originalY = (mouseY - centerY) / sceneZoom + centerY;
  return {
    x: (originalX / width) * W,
    y: (originalY / height) * H
  }
}

function drawLaptopStatus() {
  if (laptopOn === false) {
    return;
  }
  room.push();
  room.noStroke();
  room.fill("#a8c98b");
  room.rect(226, 139, 3, 3);
  room.fill(190, 220, 235, 18);
  room.rect(162, 84, 63, 47);
  room.pop();
}

function drawLaptopDetail() {
  room.push();
  room.textAlign(LEFT, BASELINE);
  room.noStroke();
  room.fill(38, 34, 48, 225);
  room.rect(0, 0, W, H);
  room.fill("#e8d8cb");
  room.rect(35, 20, 410, 280);
  room.fill(40, 32, 42, 50);
  room.rect(40, 25, 410, 280);
  room.fill("#8b7890");
  room.rect(35, 20, 410, 25);
  room.fill("#f0b5a8");
  room.rect(45, 29, 6, 6);
  room.fill("#e9d18e");
  room.rect(57, 29, 6, 6);
  room.fill("#b5cba6");
  room.rect(69, 29, 6, 6);
  room.fill("#fff0e5");
  room.textSize(9);
  room.textFont("monospace");
  room.text("how to become a functioning adult", 180, 36);
  room.fill("#f8eee5");
  room.rect(48, 53, 384, 20);
  room.fill("#8c7c85");
  room.textSize(8);
  room.text("https://brain.exe/home", 58, 66);
  room.fill("#f5e9df");
  room.rect(48, 83, 230, 155);
  room.fill("#796779");
  room.textSize(10);
  room.text("RECENTLY SEARCHED", 60, 101);
  room.fill("#b99a8e");
  room.rect(60, 108, 205, 1);
  room.fill("#665c68");
  room.textSize(9);
  room.text("Good restaurants in Shanghai", 60, 127);
  room.text("Brazilian Jiu-jitsu submissions", 60, 153);
  room.text("How to lose weight by eating ice cream", 60, 179);
  room.text("Puppy kick & bark during sleep", 60, 205);
  room.text("Banana cake discount, Taobao", 60, 229);
  room.fill("#e9e2ed");
  room.noStroke();
  room.rect(290, 83, 142, 155);
  room.fill("#55445f");
  room.textSize(11);
  room.textAlign(LEFT);
  room.text("TO-DO", 303, 101);
  room.stroke("#b7a6bb");
  room.line(303, 108, 419, 108);
  room.noStroke();
  room.fill("#403847");
  room.textSize(10);
  room.textAlign(LEFT);
  room.noFill();
  room.stroke("#8b748f");
  room.rect(304, 120, 8, 8);
  room.rect(304, 145, 8, 8);
  room.rect(304, 170, 8, 8);
  room.rect(304, 195, 8, 8);
  room.noStroke();
  room.fill("#403847");
  room.text("Data analysis", 317, 128);
  room.text("Buy dog treats", 317, 153);
  room.text("CCLab prototype", 317, 178);
  room.text("Leg & glute day", 317, 203);
  room.fill("#f3dca8");
  room.rect(48, 249, 384, 35);
  room.fill("#8b705e");
  room.textSize(9);
  room.text("Cook tofu soup tonight, walk puppy for 30min, 5mg Dayvigo", 60, 270);
  room.fill("#8b7890");
  room.rect(155, 301, 170, 17);
  room.fill("#f7e9dc");
  room.textSize(8);
  room.textAlign(CENTER, CENTER);
  room.text("CLICK TO ENTER MEMORY", 240, 309);
  room.textAlign(LEFT, BASELINE);


  room.pop();
}




function mousePressed() {
  let pos = getRoomMousePosition();
  let x = pos.x;
  let y = pos.y;

  if (memoryActive) {
    if (x > 250 && x < 370 && y > 205 && y < 300) {
      recordMemoryAction("dog");
    } else if (x > 245 && x < 290 && y > 125 && y < 153) {
      recordMemoryAction("banana");
    } else if (x > 84 && x < 126 && y > 118 && y < 151) {
      recordMemoryAction("cup");
    } else if (x > 155 && x < 232 && y > 77 && y < 139) {
      recordMemoryAction("laptop");
    }
    return;
  }

  if (laptopDetail) {
    if (x > 155 && x < 325 && y > 296 && y < 320) {
      laptopDetail = false;
      startMemory();
    } else {
      laptopDetail = false;
    }
    return;
  }

  if (x > 38 && x < 82 && y > 91 && y < 147) {
    if (lampOn === true) {
      lampOn = false;
    } else {
      lampOn = true;
    }
    return;
  }

  if (x > 250 && x < 370 && y > 205 && y < 300) {
    dogPetUntil = frameCount + 90;
    recordMemoryAction("dog");
    let dogResponse = "❤️";
    let heartCount = floor(random(1, 4));
    for (let i = 0; i < heartCount; i++) {
      dogHearts.push({
        x: random(285, 345),
        y: random(190, 210),
        size: random(9, 15),
        floatDistance: random(15, 30),
        duration: random(45, 75),
        startFrame: frameCount,
        symbol: dogResponse
      });
    }
    return;
  }

  if (x > 155 && x < 232 && y > 77 && y < 139) {
    laptopOn = true;
    recordMemoryAction("laptop");
  }
}



function doubleClicked() {
  if (memoryActive || laptopDetail) {
    return;
  }

  let pos = getRoomMousePosition();
  if (pos.x > 155 && pos.x < 232 && pos.y > 77 && pos.y < 139) {
    laptopOn = true;
    laptopDetail = true;
    recordMemoryAction("laptop");
  }
}




// memory stage //
// Memory state. These variables are shared by the functions below.
let memoryBuffer;
let memoryActive = false;
let memoryStartFrame = 0;
let dogInteractions = 0;
let laptopInteractions = 0;
let windowInteractions = 0;
let windowWasHovered = false;
let questionUntil = 0;
let laptopOffline = false;
let windowBlockedUntil = 0;
let memoryDogInteractions = 0;
let memoryLaptopInteractions = 0;
let memoryWindowInteractions = 0;
let memoryBananaInteractions = 0;
let bananaRotStart = -1;
let cupBroken = false;
let cupShards = [];
let lastBandCycle = "";
let bandHeights = [];
let memoryActionOrder = [];

function setupMemory() {
  memoryBuffer = createGraphics(W, H);
  memoryBuffer.noSmooth();
  memoryBuffer.background("#241e2b");
}


function startMemory() {
  memoryActive = true;
  memoryStartFrame = frameCount;
  windowOpen = false;
  questionUntil = 0;
  laptopOffline = false;
  windowBlockedUntil = 0;
  memoryDogInteractions = 0;
  memoryLaptopInteractions = 0;
  memoryWindowInteractions = 0;
  memoryBananaInteractions = 0;
  bananaRotStart = -1;
  cupBroken = false;
  cupShards = [];
  lastBandCycle = "";
  bandHeights = [];
  memoryActionOrder = [];
  windowWasHovered = false;
  bananaHovered = false;
  cupWasHovered = false;
  cupBounceStart = -1;
  memoryBuffer.background("#241e2b");
}


function isLampLit(normalState) {
  if (memoryActive === false) {
    return normalState;
  }

  let stage = getMemoryStage();
  let interval = 18;
  if (stage === 0) {
    interval = 72;
  } else if (stage === 1) {
    interval = 48;
  } else if (stage === 2) {
    interval = 30;
  }
  let phase = (frameCount - memoryStartFrame) % interval;
  let isFlicker = phase < 2 || (stage > 0 && phase >= 5 && phase < 7);
  if (normalState === true) {
    if (isFlicker === true) {
      return false;
    }
    return true;
  }
  if (isFlicker === true) {
    return true;
  }
  return false;
}

function getMemoryStage() {
  let timeInMemory = frameCount - memoryStartFrame;
  if (timeInMemory < 360) {
    return 0;
  }
  if (timeInMemory < 600) {
    return 1;
  }
  if (timeInMemory < 840) {
    return 2;
  }
  return 3;
}


function rememberMemoryAction(action) {
  let actionWasRemembered = false;
  for (let i = 0; i < memoryActionOrder.length; i++) {
    if (memoryActionOrder[i] === action) {
      actionWasRemembered = true;
    }
  }
  if (actionWasRemembered === false) {
    memoryActionOrder.push(action);
  }
}

function getGlitchDirection() {
  if (memoryActionOrder[0] === "laptop") {
    return -1;
  }
  return 1;
}

function updateWindowHover(isHovered) {
  if (isHovered === true && windowWasHovered === false) {
    windowInteractions++;
    if (memoryActive) {
      memoryWindowInteractions++;
      rememberMemoryAction("window");
      windowBlockedUntil = frameCount + 120;
    }
  }

  if (memoryActive) {
    windowOpen = false;
  } else {
    windowOpen = isHovered;
  }
  windowWasHovered = isHovered;
}

function recordMemoryAction(action) {
  if (action === "dog") {
    dogInteractions++;
    if (memoryActive) {
      memoryDogInteractions++;
      questionUntil = frameCount + 150;
    }
    return dogInteractions;
  }

  if (action === "laptop") {
    laptopInteractions++;
    if (memoryActive) {
      memoryLaptopInteractions++;
      rememberMemoryAction("laptop");
      laptopOffline = true;
    }
    return laptopInteractions;
  }

  if (action === "window") {
    windowInteractions++;
    if (memoryActive) {
      windowBlockedUntil = frameCount + 120;
    }
    return windowInteractions;
  }

  if (action === "banana") {
    if (memoryActive) {
      memoryBananaInteractions++;
      if (bananaRotStart < 0) {
        bananaRotStart = frameCount;
      }
    }
    return memoryBananaInteractions;
  }

  if (action === "cup") {
    if (memoryActive === true && cupBroken === false) {
      cupBroken = true;
      cupShards = makeCupShards();
    }
    if (cupBroken === true) {
      return 1;
    }
    return 0;
  }

  return 0;
}


function drawRottenBanana(target, amount) {
  let x = 250;
  let y = 145;
  let peelColor;

  if (amount < 0.45) {
    peelColor = lerpColor(color("#f0cf53"), color("#9f9a4a"), amount / 0.45);
  } else {
    peelColor = lerpColor(color("#9f9a4a"), color("#604337"), (amount - 0.45) / 0.55);
  }

  target.push();
  target.noStroke();
  target.fill(peelColor);
  target.beginShape();
  target.vertex(x, y - 4);
  target.vertex(x + 8, y - 12);
  target.vertex(x + 20, y - 15);
  target.vertex(x + 31, y - 11);
  target.vertex(x + 34, y - 5);
  target.vertex(x + 25, y - 7);
  target.vertex(x + 16, y - 6);
  target.vertex(x + 7, y + 1);
  target.endShape(CLOSE);

  let highlight = lerpColor(color("#ffe68a"), peelColor, amount * 0.7);
  target.fill(highlight);
  target.rect(x + 10, y - 10, 12, 3);

  let spots = [
    [8, -8, 3, 2],
    [15, -12, 3, 2],
    [22, -9, 3, 2],
    [18, -5, 4, 2],
    [27, -6, 3, 2]
  ];
  let spotCount = floor(amount * spots.length);
  target.fill(65, 46, 34, 210);
  for (let i = 0; i < spotCount; i++) {
    let spot = spots[i];
    target.rect(x + spot[0], y + spot[1], spot[2], spot[3]);
  }

  target.fill(lerpColor(color("#70513c"), color("#332826"), amount));
  target.rect(x + 1, y - 5, 4, 4);
  target.pop();
}



function makeCupShards() {
  return [
    { x: 88, y: 123, vx: -0.8, vy: -2.6, angle: 0, spin: -0.12, color: "#f3e2cf", points: [[0, 0], [11, 1], [6, 8]] },
    { x: 98, y: 121, vx: 0.1, vy: -3.1, angle: 0, spin: 0.09, color: "#d3aa94", points: [[0, 1], [10, 0], [8, 7]] },
    { x: 107, y: 124, vx: 1.1, vy: -2.4, angle: 0, spin: 0.16, color: "#f3e2cf", points: [[0, 0], [9, 2], [7, 8]] },
    { x: 89, y: 132, vx: -1.5, vy: -1.4, angle: 0, spin: -0.18, color: "#d3aa94", points: [[1, 0], [9, 1], [5, 8]] },
    { x: 99, y: 132, vx: 0.2, vy: -1.8, angle: 0, spin: 0.13, color: "#f3e2cf", points: [[0, 0], [10, 2], [6, 8]] },
    { x: 108, y: 134, vx: 1.3, vy: -1.0, angle: 0, spin: 0.2, color: "#f3e2cf", points: [[0, 0], [8, 1], [6, 7]] },
    { x: 116, y: 128, vx: 1.8, vy: -1.8, angle: 0, spin: 0.16, color: "#f3e2cf", points: [[0, 0], [5, 1], [7, 5], [3, 8]] }
  ];
}

function eraseCupFromSource(source) {
  source.noStroke();
  source.fill("#d9aaa1");
  source.rect(86, 120, 43, 25);
  source.fill("#e2aa73");
  source.rect(86, 145, 43, 5);
}

function drawCupShards(target) {
  for (let i = 0; i < cupShards.length; i++) {
    let shard = cupShards[i];
    shard.vy += 0.12;
    shard.x += shard.vx;
    shard.y += shard.vy;
    shard.angle += shard.spin;

    if (shard.y > 150) {
      shard.y = 150;
      shard.vy = 0;
      shard.vx *= 0.88;
      shard.spin *= 0.8;
    }

    target.push();
    target.translate(shard.x, shard.y);
    target.rotate(shard.angle);
    target.noStroke();
    target.fill(shard.color);
    target.beginShape();
    for (let j = 0; j < shard.points.length; j++) {
      let point = shard.points[j];
      target.vertex(point[0], point[1]);
    }
    target.endShape(CLOSE);
    target.pop();
  }
}

function drawPixelatedRegion(source, x, y, regionW, regionH, gridSize) {
  memoryBuffer.noStroke();
  for (let py = y; py < y + regionH; py += gridSize) {
    for (let px = x; px < x + regionW; px += gridSize) {
      let sampleX = min(px + floor(gridSize / 2), W - 1);
      let sampleY = min(py + floor(gridSize / 2), H - 1);
      memoryBuffer.fill(source.get(sampleX, sampleY));
      memoryBuffer.rect(px, py, gridSize, gridSize);
    }
  }
}



function drawMemoryFeedback(stage) {
  if (cupBroken === false) {
    memoryBuffer.push();
    memoryBuffer.noStroke();
    memoryBuffer.fill("#615652");
    memoryBuffer.textAlign(CENTER, CENTER);
    memoryBuffer.textSize(6);
    memoryBuffer.text("CLICK CUP", 102, 160);
    memoryBuffer.pop();
  }

  if (bananaRotStart < 0) {
    memoryBuffer.push();
    memoryBuffer.noStroke();
    memoryBuffer.fill("#615652");
    memoryBuffer.textAlign(CENTER, CENTER);
    memoryBuffer.textSize(6);
    memoryBuffer.text("CLICK BANANA", 267, 120);
    memoryBuffer.pop();
  }

  if (frameCount < questionUntil) {
    memoryBuffer.push();
    memoryBuffer.noStroke();
    memoryBuffer.fill("#615652");
    memoryBuffer.textAlign(CENTER, CENTER);
    memoryBuffer.textSize(14);
    let jitter = 0;
    if (stage > 0 && frameCount % 18 < 3) {
      jitter = random(-3, 3);
    }
    memoryBuffer.text("?", 292 + jitter, 199);
    memoryBuffer.text("?", 340 - jitter, 208);
    memoryBuffer.pop();
  }

  if (laptopOffline) {
    memoryBuffer.push();
    memoryBuffer.noStroke();
    memoryBuffer.fill("#241e2b");
    memoryBuffer.rect(158, 81, 72, 50);
    memoryBuffer.textAlign(CENTER, CENTER);
    memoryBuffer.textFont("monospace");
    memoryBuffer.fill("#df8191");
    memoryBuffer.textSize(11);
    let shift = 0;
    if (stage > 0 && frameCount % 24 < 3) {
      shift = random(-3, 3);
    }
    memoryBuffer.text("404", 194 + shift, 101);
    memoryBuffer.fill("#74b9c4");
    memoryBuffer.textSize(5);
    memoryBuffer.text("NO INTERNET", 194 - shift, 117);
    memoryBuffer.pop();
  }

  if (frameCount < windowBlockedUntil) {
    memoryBuffer.push();
    memoryBuffer.noStroke();
    memoryBuffer.fill("#615652");
    memoryBuffer.textAlign(CENTER, CENTER);
    memoryBuffer.textSize(7);
    memoryBuffer.text("WINDOW LOCKED", 385, 174);
    memoryBuffer.pop();
  }
}



function drawMemory(source) {
  let timeInMemory = frameCount - memoryStartFrame;
  let stage = getMemoryStage();

  if (bananaRotStart >= 0) {
    let rotAmount = min((frameCount - bananaRotStart) / 600, 1);
    drawRottenBanana(source, rotAmount);
  }
  if (cupBroken) {
    eraseCupFromSource(source);
    drawCupShards(source);
  }

  memoryBuffer.clear();
  memoryBuffer.image(source, 0, 0);

  if (memoryWindowInteractions > 0) {
    let direction = getGlitchDirection();
    let driftAmount = (stage + 1) * 1.5;
    let driftX = sin(frameCount * 0.35) * driftAmount * direction;
    memoryBuffer.push();
    if (stage === 0) {
      memoryBuffer.tint(255, 38);
    } else {
      memoryBuffer.tint(255, 58);
    }
    memoryBuffer.image(source, driftX, 0);
    memoryBuffer.pop();
  }

  if (stage === 2) {
    let localGrid = floor(map(min(timeInMemory - 600, 240), 0, 240, 5, 20));
    if (memoryDogInteractions > 0) {
      drawPixelatedRegion(source, 255, 205, 115, 100, localGrid);
    }
    if (memoryLaptopInteractions > 0) {
      drawPixelatedRegion(source, 150, 75, 90, 75, localGrid);
    }
    if (memoryWindowInteractions > 0) {
      drawPixelatedRegion(source, 315, 20, 145, 155, localGrid);
    }
    if (memoryBananaInteractions > 0) {
      drawPixelatedRegion(source, 245, 125, 45, 25, localGrid);
    }
    if (cupBroken) {
      drawPixelatedRegion(source, 84, 118, 48, 42, localGrid);
    }
  }

  if (stage === 3) {
    let globalGrid = floor(map(min(timeInMemory - 840, 360), 0, 360, 8, 34));
    drawPixelatedRegion(source, 0, 0, W, H, globalGrid);
  }

  drawMemoryFeedback(stage);

  return memoryBuffer;
}



function drawMemoryGlitch(source, displayX, displayY, displayW, displayH) {
  let stage = getMemoryStage();
  let interactionCount = memoryDogInteractions + memoryLaptopInteractions + memoryWindowInteractions;
  let baseInterval = 9;
  if (stage === 0) {
    baseInterval = 48;
  } else if (stage === 1) {
    baseInterval = 24;
  } else if (stage === 2) {
    baseInterval = 16;
  }
  let glitchInterval = max(7, baseInterval - memoryLaptopInteractions * 7 - memoryWindowInteractions * 3);
  let flashLength = 6;
  if (stage === 0) {
    flashLength = 2;
  } else if (stage === 1) {
    flashLength = 4;
  } else if (stage === 2) {
    flashLength = 5;
  }
  if (frameCount % glitchInterval >= flashLength) {
    return;
  }

  let cycle = floor(frameCount / glitchInterval);
  let bandCount = stage + 1;
  let cycleKey = stage + "-" + glitchInterval + "-" + cycle;
  if (cycleKey !== lastBandCycle) {
    lastBandCycle = cycleKey;
    bandHeights = [];
    for (let i = 0; i < bandCount; i++) {
      let isWide = random() < 0.35;
      let bandHeight;
      if (isWide === true) {
        bandHeight = random(8, 14 + stage * 3);
      } else {
        bandHeight = random(2, 6 + stage);
      }
      bandHeights.push(floor(bandHeight));
    }
  }

  let maxShift = min(2 + interactionCount * 2 + stage * 3, 22);
  let scaleX = displayW / W;
  let scaleY = displayH / H;

  push();
  noStroke();
  for (let i = 0; i < bandCount; i++) {
    let bandY = floor(noise(cycle * 100 + i * 13 + 7) * H);
    let bandHeight = bandHeights[i];
    let shift = (floor(noise(cycle * 50 + i * 11 + 13) * maxShift * 2) - maxShift) * getGlitchDirection();

    tint(255, 65, 90, 105);
    image(source, displayX + shift * scaleX, displayY + bandY * scaleY,
      displayW, bandHeight * scaleY, 0, bandY, W, bandHeight);
    tint(60, 210, 255, 85);
    image(source, displayX - shift * scaleX, displayY + bandY * scaleY,
      displayW, bandHeight * scaleY, 0, bandY, W, bandHeight);

    if (stage >= 1 && i === 0) {
      tint(130, 80, 255, 55);
      image(source, displayX + shift * 0.5 * scaleX, displayY + bandY * scaleY,
        displayW, bandHeight * scaleY, 0, bandY, W, bandHeight);
    }
  }
  pop();
}