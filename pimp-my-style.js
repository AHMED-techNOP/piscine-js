import { styles } from './pimp-my-style.data.js';

let index = 0; 
export function pimp() {
  const button = document.querySelector('button');

  if (index < styles.length) {
    button.classList.add(styles[index]);
    index++;

    if (index === styles.length) {
      button.classList.add('unpimp');
    }
  } else {
    index--;
    button.classList.remove(styles[index]);

    if (index === 0) {
      button.classList.remove('unpimp');
    }
  }
}
