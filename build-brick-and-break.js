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

function repair(ids) {
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]; 
    const brick = document.getElementById(id); 
    if (brick) { 
      if (brick.dataset.foundation === 'true') {
        brick.dataset.repaired = 'in progress'; 
        brick.dataset.repaired = 'true';
      }
    }
  }
}
function destroy() {
  const bricks = document.querySelectorAll('div[id^="brick-"]');
  if (bricks.length > 0) {
    bricks[bricks.length - 1].remove();
  }
}


export { build, repair, destroy };
