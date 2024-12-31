function generateLetters() {
    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for (let i = 0; i < 120; i++) {
        let x = document.createElement('div')
        let ind = Math.floor( Math.random() * 26)
        x.textContent = alphabet[ind]
        x.style.fontSize = (11 + i)+"px"
        if (i < 40) {
            x.style.fontWeight = 300
        } else if (i < 80) {
            x.style.fontWeight = 400
        } else {
            x.style.fontWeight = 600
        }
        document.body.appendChild(x)
    }
}
export {generateLetters}