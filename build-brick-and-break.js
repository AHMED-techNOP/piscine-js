function build(arg) {
    let c = 1
   let time = setInterval(() => {
    if  (c === arg) {
        clearInterval(time)
    }
        
        let x = document.createElement('div')
        if (c%3 === 2) {
            x.dataset.foundation = 'true'
        }
        x.id = `brick-${c++}`



        document.body.appendChild(x)
    },100)

}
function repair(...ids) {
    for (let i of ids) {
        let x = document.getElementById(i)
        if (x.dataset.foundation === 'true') {
            x.dataset.repaired = "in progress"
        } else {
            x.dataset.repaired = "true"
        }
    }
}
function destroy() {

    let x = Array.from(document.getElementsByTagName('div'))
    if (x.length > 0) {
        x[x.length-1].remove()
    }
    
}
export {destroy,repair,build}