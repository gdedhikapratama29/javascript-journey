let mobil = ['toyota', 'suzuki', 'daihatsu', 'toyota', 'hino', 'nissan', 'byd', 'bmw']

let mobilGanjil = []
let mobilGenap = []

for (let i = 0; i < mobil.length; i++) {
  if (i % 2 === 0) {
    mobilGenap.push(mobil[i])
  } else {
    mobilGanjil.push(mobil[i])
  }
}

console.log(mobilGanjil)
console.log(mobilGenap)
