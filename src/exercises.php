<?php
include __DIR__ . '/exercises/note-recognition/note-recognition.html';
include __DIR__ . '/exercises/scale-identification/scale-identification.html';
include __DIR__ . '/exercises/key-signature/key-signature-identification.html';

echo __DIR__
?>


<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Exercise</title>
    <link rel="stylesheet" type="text/css" href="/src/css/styles.css" />
    <script src="/src/exercises/exercises.js"></script>
  </head>
  <body>
    <header>
      <h1>Exercises</h1>
      <a href="index.html" class="navigation-button">Home</a>
    </header>

    <div id="exercise-container">
      <div id="exercise-list">
        <button class="exercise-button">Note Recognition</button>
        <button class="exercise-button">Scale Identification</button>
        <button class="exercise-button">Key Signature Identification</button>
      </div>

      <!-- grid view -->
      <!-- list of exercises takes up left third -->
      <!-- exercise itself takes up right two thirds -->
      <div id="exercise-body">
        <h2 id="exercise-name">Exercise Name</h2>
        <p id="exercise-description">A short description of the exercise</p>

        <div id="exercise-player-container">
          <!-- alphaTab stuff goes here -->
        </div>

	<script type="module">
	</script>
      </div>
    </div>
  </body>
</html>
