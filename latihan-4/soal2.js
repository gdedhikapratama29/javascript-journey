let kalimat = 'halo, nama saya dhika doe'
let ceker = []
let kata = ""

for(let i = 0; i < kalimat.length; i++) {
  if(kalimat[i] !== " ") {
    kata += kalimat[i]
  } else {
    ceker.push(kata)
    kata = ""
  }
}

ceker.push(kata)
console.log(kata)
