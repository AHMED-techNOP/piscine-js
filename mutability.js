const person = {
  name: 'Rick',
  age: 77,
  country: 'US',
}
clone1 = {...person}
clone2 = {...person}

const samePerson = person
person.age += 1
person.country = "FR"

console.log(clone1)
console.log(samePerson)
console.log(clone2)