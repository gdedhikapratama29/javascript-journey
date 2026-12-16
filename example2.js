let strs = ['dog', 'racecar', 'car']

let prefix = strs[0]

for (let i = 1; i < strs.length; i++) {
  while (!strs[i].startsWith(prefix)) {
    prefix = prefix.slice(0, -1)
  }
}

console.log(`awalan yang sama = "${prefix}"`)
