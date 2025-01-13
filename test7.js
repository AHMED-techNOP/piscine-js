import { styles } from "./pimp-my-style.data";
let i = 0
export function pimp() {
    let button = document.querySelector('button')
    if (!button.classList.contains('unpimp')) {
        if (i < styles.length) {
            button.classList.add(styles[i])
            i++
        }
        if (i === styles.length - 1) {
            button.classList.toggle('unpimp')
        }
    } else {
        if (i > 0) {
            i--
            button.classList.remove(styles[i])
        }
        if (i === 0) {
            button.classList.toggle('unpimp')
        }
    }
}