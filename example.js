let input = ['flower', 'flow', 'flight']

let prefix = 'fl'

let hasil = []

for(let i = 0; i < input.length; i++) {
  if(input[i].includes(prefix) === true) {
    hasil.push(i)
  }
}

console.log(hasil)
