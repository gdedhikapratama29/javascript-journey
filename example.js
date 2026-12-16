let input = ['flower', 'flow', 'flight']

let prefix = input[0]

for (let i = 0; i < input.length; i++) {
  if (input[i].includes(prefix) === true) {
    prefix = prefix.slice(0, 2)
  }
}

console.log(`output: ${prefix}`)
