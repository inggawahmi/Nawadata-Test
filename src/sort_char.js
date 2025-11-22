const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question('Input one line of words (S) : ', (line) => {
  const s = line.toLowerCase();
  const vowelsSet = new Set(['a','e','i','o','u']);
  let vowels = '';
  let consonants = '';

  for (let ch of s) {
    // proses hanya huruf a-z, abaikan whitespace dan simbol lain
    if (ch >= 'a' && ch <= 'z') {
      if (vowelsSet.has(ch)) vowels += ch;
      else consonants += ch;
    }
  }

  console.log('\nVowel Characters :');
  console.log(vowels);
  console.log('\nConsonant Characters :');
  console.log(consonants);

  rl.close();
});