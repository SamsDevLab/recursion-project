#!/usr/bin/env node

const fibs = (num) => {
  const arr = [];

  for (let i = 0; i < num; i++) {
    if (i === 0 || i === 1) {
      arr.push(i);
    } else {
      const secondToLast = arr.at(-2);
      const last = arr.at(-1);
      const newValue = secondToLast + last;
      arr.push(newValue);
    }
  }

  return arr;
};

const iterativeResult = fibs(8);
console.log(iterativeResult);

const fibsRecurse = (n) => {
  if (n > 2) {
    const arr = fibsRecurse(n - 1);
    const result = arr[arr.length - 1] + arr[arr.length - 2];
    arr.push(result);
    return arr;
  } else if (n === 2) {
    return [0, 1];
  } else if (n === 1) {
    return [0];
  } else {
    return [];
  }
};

const recursiveResult = fibsRecurse(8);
console.log(recursiveResult);
