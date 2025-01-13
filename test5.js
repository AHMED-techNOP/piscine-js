function build(num) {
    let brickcount = 0
    let x = setInterval(() => {
        if (brickcount >= num) {
            clearInterval(x)
        }
        let brick = document.createElement('div')
        brick.id = `brick-${ brickcount +1}`
        if ((brickcount+1)%3 === 2) brick.dataset.foundation = true
        document.body.appendChild(brick)
        brickcount++
    }, 100)
}

function repair(...ids) {
    for (let i = 0; i < ids.length; i++) {
       let x = document.getElementById(ids[i])
       if (x.dataset.foundation === true) {
        x.dataset.repaired = 'in progress'
       }else {
        x.dataset.repaired = 'true'
       }
    }
}

function destroy() {
    let bricks = document.querySelectorAll('div')
    if (bricks.length > 0) {
        bricks[bricks.length -1].remove()
    }
}
export {build,repair,destroy}