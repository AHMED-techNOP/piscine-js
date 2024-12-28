function filterShortStateName(arr) {
    return arr.filter(el => el.length < 7)
}


function filterStartVowel(arr) {
    return arr.filter(el => ['a','e','i','o','u','A','E','I','O','U'].includes(el[0]))
}

function filter5Vowels(arr) {
    return arr.filter(el => {
        let c = 0
        el.split("").filter(ell => {
            if (/[aeiou]/i.test(ell)) {
                c++
            }
        })
        return c >= 5
    })
}

function filter1DistinctVowel(arr) {
    return arr.filter(el => {
         let c = 0
         if ((/[eiou]/i.test(el) && /[a]/i.test(el)) || (/[aiou]/i.test(el) && /[e]/i.test(el)) || (/[aeou]/i.test(el) && /[i]/i.test(el)) || (/[aeiu]/i.test(el) && /[o]/i.test(el)) || (/[aeio]/i.test(el) && /[u]/i.test(el))  ) {
                c++
            }
        return c == 0
    })
}


function multiFilter(arr) {
    return arr.filter(el => {
        if (el.capital.length >= 8 && /[^aeiou]/i.test(el.name[0]) &&  /[aeiou]/i.test(el.name) && el.region !== "South") {
            return true; 
        }
        return false; 
    });
}


console.log(multiFilter([
    { tag: 'CA', name: 'California', capital: 'Sacramento', region: 'West' },
    { tag: 'HI', name: 'Hawaii', capital: 'Honolulu', region: 'West' },
    {
      tag: 'MO',
      name: 'Missouri',
      capital: 'Jefferson City',
      region: 'Midwest',
    },
    {
      tag: 'PA',
      name: 'Pennsylvania',
      capital: 'Harrisburg',
      region: 'Northeast',
    },
    {
      tag: 'RI',
      name: 'Rhode Island',
      capital: 'Providence',
      region: 'Northeast',
    },
  ])

);
