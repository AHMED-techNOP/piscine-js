import { styles } from './DOM/pimp-my-style.data.js';

let index = 0; 
let adding = true; 
export function pimp() {
  const button = document.querySelector('button');

  if (button.classList.contains('unpimp')) {
    if (index < styles.length) {
      button.classList.add(styles[index]);
      index++;
    }
    if (index === styles.length) {
      button.classList.toggle('unpimp')
    } // Switch to removing
  } else {
    if (index > 0) {
      index--;
      button.classList.remove(styles[index]);
    }
    if (index === 0) {
      button.classList.toggle('unpimp')
    } // Switch to adding
  }
}
