const arr = [1, 2, 3]
arr[1] = 10
console.log(arr);


let arr2 = ['string1', 'string2', 'string3']
console.log(arr2.push('string4'));

const arr3 = [1, 2, 3 ,4 ,5]
let sum = 0
for (let i = 0; i < arr3.length; i += 1){
    sum = sum + Number(arr3[i])
    
}
console.log(sum);


const arr4 = [1, 2, 3 ,4 ,5]
for (let i = 0; i < arr3.length; i += 1){
    console.log(Number(arr4[i]));
}


const arr5 = ['str1', 'string2', 'str3' , 'string4' ,'string5']
for (let i = 0; i < arr5.length; i += 1){
    if (arr5[i].length > 5){
    console.log(arr5[i]);

    }
}

const arr6 = [1, 5, 3, 13, 12, 6, 2, 63, 8, 4]
let max = arr6[0]
for (let i = 1; i < arr6.length; i++) {
    if (arr6[i] > max) {
        max = arr6[i]
    }
}
console.log(max)


const arr7 = [1, 5, 3, 13, 12, 6, 2, 63, 8, 4]
for (let i = 1; i < arr7.length; i++) {
    if (arr7[i] % 2 === 0) {
        console.log(arr7[i]);
        
    }
}