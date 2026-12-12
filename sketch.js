// 1. Sound variables
let statusText;
let soundFile;
let fft;
let amplitudeAnalyzer;
let audioWaveform;

// 2. Animation variables
let phase = 0;
let waveHeight = 20;
let bassAmount = 0;

// 3. Wave settings
let baseY = 305;


// =====================================
// PRELOAD: Load the MP3 music
// =====================================

function preload() {
  soundFile = loadSound(
    'assets/Music(1).mp3',
    () => {
      console.log('Music loaded successfully!');
    },
    (error) => {
      console.error('Music loading failed:', error);
    }
  );
}


// =====================================
// SETUP
// =====================================

function setup() {
  createCanvas(800, 500);

  // Create audio analysis objects
  fft = new p5.FFT(0.8, 1024);
  fft.setInput(soundFile);

  amplitudeAnalyzer = new p5.Amplitude(0.8);
  amplitudeAnalyzer.setInput(soundFile);

  // Create Play button
  let playButton = createButton('▶ Play');
  playButton.mousePressed(() => {
    userStartAudio();

    if (!soundFile.isPlaying()) {
      soundFile.play();
    }
  });

  // Create Pause button
  let pauseButton = createButton('Ⅱ Pause');
  pauseButton.mousePressed(() => {
    if (soundFile.isPlaying()) {
      soundFile.pause();
    }
  });

  // Create Restart button
  let restartButton = createButton('↻ Restart');
  restartButton.mousePressed(() => {
    userStartAudio();
    soundFile.stop();
    soundFile.play();
  });

  // Style the buttons
  playButton.style('margin', '8px');
  pauseButton.style('margin', '8px');
  restartButton.style('margin', '8px');

  playButton.style('padding', '10px 20px');
  pauseButton.style('padding', '10px 20px');
  restartButton.style('padding', '10px 20px');

  playButton.style('background', '#78B9D0');
  pauseButton.style('background', '#78B9D0');
  restartButton.style('background', '#78B9D0');

  playButton.style('color', 'white');
  pauseButton.style('color', 'white');
  restartButton.style('color', 'white');

  // Project title and status
  let title = createP('TIDES IN SOUND');
  title.style('font-size', '20px');
  title.style('font-weight', 'bold');
  title.style('letter-spacing', '3px');

  statusText = createP('Click Play to start the music');
}


// =====================================
// DRAW
// =====================================

function draw() {

  // 1. Draw the beach
  background(226, 195, 150);


  // 2. Analyse the music
  let level = amplitudeAnalyzer.getLevel();
  let bass = fft.getEnergy('bass');
// Get the actual waveform of the music
audioWaveform = fft.waveform();

 // 3. Convert sound into wave amplitude

// Volume controls the visual amplitude
let volumeHeight = map(
  level, 0.015, 0.12, 0, 75, true
);

// Bass adds extra visual amplitude
let bassHeight = map(
  bass, 0, 255, 0, 30, true
);

// Combine the sound effects
let targetWaveHeight = volumeHeight + bassHeight;

// Smooth the changes
waveHeight = lerp(
  waveHeight, targetWaveHeight, 0.15
);

// Wave movement speed
phase += 0.015 + bass / 255 * 0.04;


  // 4. Draw the ocean
  noStroke();
  fill(75, 170, 205);

  beginShape();

  // Bottom left corner
vertex(0, height);

// Draw waveform across the canvas
for (let i = 0; i < audioWaveform.length; i++) {

  let x = map(i, 0, audioWaveform.length - 1, 0, width);

  let y = getWaveY(i);

  vertex(x, y);
}

// Bottom right corner
vertex(width, height);

endShape(CLOSE);


// 5. Draw the white sea foam
noFill();
stroke(255);
strokeWeight(3);

beginShape();

for (let i = 0; i < audioWaveform.length; i++) {

  let x = map(i, 0, audioWaveform.length - 1, 0, width);

  let y = getWaveY(i);

  vertex(x, y);
}

endShape();


  // 6. Update music status
  if (soundFile.isPlaying()) {
    statusText.html('Music is playing');
  } else {
    statusText.html('Click Play to start the music');
  }
}


// =====================================
// WAVE FUNCTION
// =====================================

function getWaveY(x) {

  let y = baseY

    // Main wave: controlled by music volume
    + sin(x * 0.016 + phase) * waveHeight

    // Secondary wave: adds natural movement
    + sin(x * 0.025 - phase) * waveHeight * 0.22

    // Extra movement: controlled by bass
    + sin(x * 0.04 + phase * 0.7) * bassAmount * 0.25;

  return y;
}
