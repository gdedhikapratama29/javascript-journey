let nama = ['dika', 19, 'pagutan', 2026, false, 'ngegym']

let tipeString = []
let tipeBibul = []
let tipeBool = []

for (let i = 0; i < nama.length; i++) {
  if(typeof(nama[i]) === 'string') {
    tipeString.push(nama[i])
  } else if(typeof(nama[i]) === 'number') {
    tipeBibul.push(nama[i])
  } else if (typeof(nama[i]) === 'boolean'){
    tipeBool.push(nama[i])
  }
}

console.log(tipeString)
console.log(tipeBibul)
console.log(tipeBool)
