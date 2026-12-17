let nama = ['aci', 'mael', 'andra', 'ganen', 'leku', 'fery', 'rio', 'dastin', 'rama', 'jong-un']

let prefix = 'a'

let hasil = []

for (let i = 0; i < nama.length; i++) {
  if (nama[i].includes(prefix) === true) {
    hasil.push(i)
  }
}

console.log(hasil)
