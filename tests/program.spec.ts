import { test, expect } from '@playwright/test';

test ('Program duplicate test vk2212 time 1616', async () => {
    let str = "programmingg";
    let visited: boolean[] = [];

for (let i = 0; i < str.length; i++) {

    if (visited[i]) continue;

    let count = 1;

    for (let j = i + 1; j < str.length; j++) {

        if (str[i] === str[j]) {
            count++;
            visited[j] = true;
        }
    }

    if (count >= 1) {
        console.log(str[i] + " = " + count);
    }
}
})


test ('Program pallindrome through inbulit function test 2212 at 1650', async () => {
let str = "madam";
let reversedStr = str.split('').reverse().join('');

if (str === reversedStr) {
    console.log(str + " is a palindrome.");
} else {
    console.log(str + " is not a palindrome.");
}
})


test ('Program pallindrome through for loop', async () => {
let str = "madam";
let reversedStr = '';

for (let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
}
if (str === reversedStr) {
    console.log(str + " is a palindrome.");
} else {
    console.log(str + " is not a palindrome.");
}
})



test ('Program non repeating character', {tag: '@program4'}, async () => {
    let str = "programmingg";
    let visited: boolean[] = [];

for (let i = 0; i < str.length; i++) {

    if (visited[i]) continue;

    let count = 1;

    for (let j = i + 1; j < str.length; j++) {

        if (str[i] === str[j]) {
            count++;
            visited[j] = true;
        }
    }

    if (count === 1) {
        console.log(str[i] + " = " + count);
    }
}
})


test ('Program to reverse each word in a sentence', {tag: '@program5'}, async () => {
    let sentence = "Hello World";
    let words = sentence.split(" ");
    let reversedWords = [];

    for (let i = 0; i < words.length; i++) {
        let reversedWord = '';
        for (let j = words[i].length - 1; j >= 0; j--) {
            reversedWord += words[i][j];
        }
        reversedWords.push(reversedWord);
    }

    let reversedSentence = reversedWords.join(" ");
    console.log(reversedSentence);
})



test('Program to reverse each word in a sentence through inbuilt function', { tag: '@program6' }, async () => {

    let sentence = "Pankaj Jain";

    let reversedSentence = sentence
        .split(" ")
        .map(word => word.split("").reverse().join(""))
        .join(" ");

    console.log(reversedSentence);

});


test ('Find the largest and smallest numbers in an array', {tag: '@program7'}, async () => {
    let arr = [3, 5, 1, 8, 2];
    let largest = arr[0];
    let smallest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }   

        if (arr[i] < smallest) {
            smallest = arr[i];
        }   

    }

    console.log("Largest number: " + largest);
    console.log("Smallest number: " + smallest);
})



test ('Find the largest and smallest numbers in an array through inbuilt function', {tag: '@program8'}, async () => {
    let arr = [3, 5, 10, 8, 10.001];  

    let largest = Math.max(...arr);
    let smallest = Math.min(...arr);        

    console.log("Largest number: " + largest);
    console.log("Smallest number: " + smallest);
})

test(' Sort an array without using sort()', { tag: '@program9' }, async () => {
    let arr = [5, 2, 8, 1, 4];
    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    console.log("Sorted array: " + arr);
});

test('Sort array ascending and descending', { tag: '@program10' }, async () => {

    let arr1 = [5, 2, 8, 1, 4];
    arr1.sort((a, b) => a - b);
    console.log("Ascending: " + arr1);

    let arr2 = [5, 2, 8, 1, 4];
    arr2.sort((a, b) => b - a);
    console.log("Descending: " + arr2);

});

test('Program to find the prime numbers', { tag: '@program11' }, async () => {
    let number = 3;
    let isPrime = number > 1;

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    console.log(isPrime ? "Prime" : "Not Prime");
});