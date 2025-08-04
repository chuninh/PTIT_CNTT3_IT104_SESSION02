function sum(arr) {
    let total = 0;
    for (let i=0;i<arr.length;i++) {
      if (arr[i] % 2 === 0) {
        total += arr[i];
      }
    }
    return total;
  }
  
  console.log(sum([1, 2, 3, 4, 5, 6]));
  