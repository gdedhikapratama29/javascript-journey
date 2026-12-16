let kalimat = 'ikat'
let hasil = ''

for (let i = kalimat.length - 1; i >= 0; i--) {
  hasil += kalimat[i]
}
console.log(hasil)


if(hasil === kalimat) {
  console.log('polindrom')
} else {
  console.log('tidak polindrom')
}
