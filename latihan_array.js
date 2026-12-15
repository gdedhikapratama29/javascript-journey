let dataArray = ['dika', 19, 'gym dan basket', 'suka makan', 160.6, 'nama saya dimas', 'david suka gay', 18, true, false, false, true]

let tipeString = []
let tipeAngka = []
let tipeBool = []

for (let i = 0; i < dataArray.length; i++) {
  if (typeof dataArray[i] === 'string') {
    tipeString.push(dataArray[i])
  } else if (typeof dataArray[i] === 'number') {
    tipeAngka.push(dataArray[i])
  } else if (typeof dataArray[i] === 'boolean') {
    tipeBool.push(dataArray[i])
  }
}

console.log(tipeString)
console.log(tipeBibul)
console.log(tipeBool)
