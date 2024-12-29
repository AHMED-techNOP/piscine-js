// Build function: creates and displays bricks
function build(amount) {
  let brickCount = 0;
  const interval = setInterval(() => {
    if (brickCount >= amount) {
      clearInterval(interval);
      return;
    }
    const brick = document.createElement('div');
    brick.id = `brick-${brickCount + 1}`;
    if ((brickCount + 1) % 3 === 2) brick.dataset.foundation = 'true';
    document.body.appendChild(brick);
    brickCount++;
  }, 100);
}

// Repair function: repairs bricks by ID
function repair(ids) {
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]; // Access each brick ID
    const brick = document.getElementById(id); // Retrieve the brick element by ID
    if (brick) { // Check if the brick exists
      // Check if the brick is in the middle column using the "foundation" attribute
      if (brick.dataset.foundation === 'true') {
        brick.dataset.repaired = 'in progress'; // Set to "in progress" for middle column
      } else {
        brick.dataset.repaired = 'true'; // Set to "true" for other columns
      }
    }
  }
}


// Destroy function: removes the last brick
function destroy() {
  const bricks = document.querySelectorAll('div[id^="brick-"]');
  if (bricks.length > 0) {
    bricks[bricks.length - 1].remove();
  }
}


export { build, repair, destroy };
