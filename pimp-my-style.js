import { styles } from './pimp-my-style.data.js';

let index = 0; 
let adding = true; 

export function pimp() {
  const button = document.querySelector('.button');
  button.classList.toggle('unpimp', !adding);

  if (adding) {
    if (index < styles.length) {
      button.classList.add(styles[index]);
      index++;
    }
    if (index === styles.length) adding = false; 
  } else {
    if (index > 0) {
      index--;
      button.classList.remove(styles[index]);
    }
    if (index === 0) adding = true; 
  }
}
