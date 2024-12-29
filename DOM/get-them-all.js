export function getArchitects() {
    let r = []
    let nr = []
    
    let data = document.getElementsByTagName('a')
    for (let ele of data) {
            r.push(ele) 
    }
    let data2 = document.getElementsByTagName('span')
    for (let ele of data2) {
        nr.push(ele) 
}
    return [r,nr]
}

export function getClassical() {
    let arr1 = Array.from(document.getElementsByClassName('classical'))
    let arr2 = Array.from(document.querySelectorAll('a,span:not(.classical)'))
    return [arr1,arr2]
}

export function getActive() {
    let arr1 = Array.from(document.getElementsByClassName('classical'))
    let Active = arr1.filter( ele => ele.classList.contains('active')  )
    let NonActive = arr1.filter( ele => !ele.classList.contains('active')  )
    return [Active,NonActive]
}

export function getBonannoPisano() {
    let BonannoPisano = document.getElementById('BonannoPisano')
    let arr1 = Array.from(document.getElementsByClassName('classical'))
    let Active = arr1.filter( ele => ele.classList.contains('active') && ele !== BonannoPisano)
    return [BonannoPisano,Active]
}