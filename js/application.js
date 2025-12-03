// Wait till the browser is ready to render the game (avoids glitches)
window.requestAnimationFrame(function () {
  const bar = 1;
  new GameManager(4, KeyboardInputManager, HTMLActuator, LocalStorageManager);
});
