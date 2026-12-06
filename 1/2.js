readFile(1, 1, function (input)
{
    console.log(Object.entries(input
        .reduce((a, c) => { a[c] = (a[c] || 0) + 1; return a; }, {}) //add to dictionary with key: id, value: count
    ).sort((a, b) => a[1] - b[1]) //sort by lowest count
        .slice(0, 3) // first 3
        .map(n => +n[0]) // grab ids
        .reduce((a, c) => a * c, 1)); //product
},);