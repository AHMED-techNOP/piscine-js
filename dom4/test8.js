import { colors } from "./fifty-shades-of-cold.data.js";

export function generateClasses() {
    let x = document.createElement('style')
    let stylll = ''
    colors.forEach(color => { 
        stylll += `.${color} { background: ${color} }\n`
    });
    x.textContent = stylll
    document.head.appendChild(x)
}

export function generateClasses() {
    let r = ['aqua', 'blue', 'turquoise', 'green', 'cyan', 'navy', 'purple']
    colors.forEach(color => { 
        if (r.some(key => color.includes(key))) {
            let x = document.createElement('div')
            x.className = color
            x.textContent = color
            document.body.appendChild(div)
        }
    });
}

export function choseShade(shade) {
    const allDivs = document.querySelectorAll('div');
    allDivs.forEach(div => {
        div.className = shade
        
    });
}