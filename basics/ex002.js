const maior = (a, b, c) => {
    const arr = [a, b, c];
    let maiorNum = arr[0];

    for (let index = 1; index < arr.length; index++) {
        if (arr[index] > maiorNum) {
            maiorNum = arr[index];
        }
    }
    return maiorNum;
};

console.log(maior(7, 13, 22));
