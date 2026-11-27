const numbers = [1, 2, 3, 4, 5];

function removeElement(array, item) {
    const index = array.indexOf(item);

    if (index !== -1) {
        array.splice(index, 1);
    }
}

function removeElements(array, ...items) {
    for (const item of items) {
        removeElement(array, item);
    }
}

function unique(array) {
    return [...new Set(array)];
}

function difference(array1, array2) {
    return array1.filter((item) => !array2.includes(item));
}

removeElement(numbers, 1)
console.log(numbers)