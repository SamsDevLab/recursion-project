#!/usr/bin/env node

const merge = (resultLow, resultHigh) => {
  const mergedArr = [];

  i = 0;
  j = 0;

  while (i <= resultLow.length - 1 && j <= resultHigh.length - 1) {
    if (resultLow[i] < resultHigh[j]) {
      mergedArr.push(resultLow[i]);
      i++;
    } else {
      mergedArr.push(resultHigh[j]);
      j++;
    }
  }

  for (; i <= resultLow.length - 1; i++) {
    mergedArr.push(resultLow[i]);
  }
  for (; j <= resultHigh.length - 1; j++) {
    mergedArr.push(resultHigh[j]);
  }

  return mergedArr;
};

const mergeSort = (arr) => {
  const low = 0;
  const high = arr.length;

  if (arr.length === 1) {
    return arr;
  } else if (low < high) {
    const mid = Math.floor(arr.length / 2);
    const newArrLow = arr.slice(low, mid);
    const resultLow = mergeSort(newArrLow);

    const newArrHigh = arr.slice(mid, high);
    const resultHigh = mergeSort(newArrHigh);

    return merge(resultLow, resultHigh);
  }
};

const result = mergeSort([105, 79, 100, 110]);

console.log(result);
