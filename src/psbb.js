const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function computeMinBuses(arr) {
  // arr: array of integers (family sizes)
  // validate sizes
  for (let s of arr) {
    if (s < 1) return { error: 'Family size must be at least 1' };
    if (s > 4) return { error: 'Family size greater than bus capacity (4) — impossible' };
  }

  let count = [0,0,0,0,0]; // index 0 unused, 1..4
  for (let s of arr) count[s]++;

  let buses = 0;
  // size 4 families
  buses += count[4];

  // size 3 families: each needs a bus; can pair with a size1 (reducing count1)
  buses += count[3];
  count[1] = Math.max(0, count[1] - count[3]);

  // size 2 families: pair them two-by-two
  buses += Math.floor(count[2] / 2);
  if (count[2] % 2 === 1) {
    // one remaining size2 -> needs one bus; can pair with at most one size1
    buses += 1;
    if (count[1] > 0) count[1] = Math.max(0, count[1] - 1);
  }

  // remaining size1 families: each bus can take max 2 families (due to rule)
  if (count[1] > 0) {
    buses += Math.ceil(count[1] / 2);
  }

  return { buses };
}

rl.question('Input the number of families : ', (nRaw) => {
  const n = parseInt(nRaw.trim(), 10);
  rl.question('Input the number of members in the family (separated by a space) : ', (line) => {
    const parts = line.trim().split(/\s+/).filter(x => x.length>0);
    if (parts.length !== n) {
      console.log('\nInput must be equal with count of family');
      rl.close();
      return;
    }
    const arr = parts.map(x => parseInt(x,10));
    for (let v of arr) {
      if (Number.isNaN(v)) {
        console.log('\nInvalid input: all family sizes must be integers.');
        rl.close();
        return;
      }
    }

    const res = computeMinBuses(arr);
    if (res.error) {
      console.log('\n' + res.error);
    } else {
      console.log(`\nMinimum bus required is : ${res.buses}`);
    }

    rl.close();
  });
});