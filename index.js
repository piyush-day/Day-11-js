// 3D Array
// let arr = [
//     [
//         [1, 2], 
//         [3, 4], 
//         [5, 6],
//     ],
// ];

// // console.log(arr);

// console.log(arr [0] [1]); 


// question
[
    [
        [1, 2],
        [2, 5],
    ],
];
// [1,2,2,5] output

const arr = [
    [
        [1, 2],
        [2, 5],
    ],
];

// Flatten the array
const flattened = arr.flat(2); // 2 levels deep
console.log(flattened); // Output: [1, 2, 2, 5]
