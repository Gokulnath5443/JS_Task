
// sample task



// 1.Print all numbers 1–50, but skip multiples of 5.
// for(let i=1;i<=50;i++){
//     if(i%5==0)continue;                                          
//     console.log(i);
// }



// 2.Print multiplication table for a given number 7.
// let j=7;
// for(let i=1;i<=10;i++){                                   
//     console.log(`${i}X${j}=${i*j}`);
// }



// 3.Find the sum of all odd numbers up to 100.
// Ans1 : not equal to 0
// for(let i=1;i<=100;i++){
//     if(i%2!==0){
//     console.log(i);
// }
// }

// ans2:equal to 1
// for(let i=1;i<=100;i++){
//     if(i%2==1)
//     console.log(i);
// }

// ans3:equal to 0 is skiped
// for(let i=1;i<=100;i++){
//     if(i%2==0)continue;
//     console.log(i);
// }



// 4.Display characters of a string one by one using for...of.
// for (let char of "gokul nath"){
//     console.log (char);
// }


// 5.Use switch to print month name based on month number.

// let month= prompt("enter your number:")

// switch(month){
// case "1":
//     console.log("january");
//     break;
// case "2":
//     console.log("february");
//     break;
// case "3":
//     console.log("march");
//     break;
// case "4":
//     console.log("april");
//     break;
// case "5":
//     console.log("may");
//     break;
// case "6":
//     console.log("june");
//     break;
// case "7":
//     console.log("july");
//     break;
// case "8":
//     console.log("aguest");
//     break;
// case "9":
//     console.log("september");
//     break;
// case "10":
//     console.log("october");
//     break;
// case "11":
//     console.log("november");
//     break;
// case "12":
//     console.log("december");
//     break;    
// }


// Advanced: Print a triangle pattern using nested loops.
//  rows = 5;
// for (let i = 1; i <= rows; i++) {
//   let pattern = '';
//   for (let k = 1; k <= rows - i; k++) {
//     pattern += ' ';
//   }
//   for (let j = 1; j <= i; j++) {
//     pattern += '* ';
//   }
//   console.log(pattern);
// }

// Mini Project:
// Number Guessing Game

// const number = 5;
// let guessingNumber;
// let attempts = 0;
// while(true) {
//     guessingNumber = parseInt(prompt("Guess a number between 1 to 10: "));
//     attempts++;
//     if (guessingNumber === number) {
//         alert(Congratulations! You guessed the number ${number} in ${attempts} attempts.);
//         break;
//     } else if (guessingNumber < number) {
//         alert("Too low! Try again.");
//     } else {
//         alert("Too high! Try again.");
//     }
// }




//<<<<<<<<<<<<<</,,,,,<<<< bala anna section>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



// sample 1:whwre is biggest num
// let a=5,b=7,c=9
//   if (a >b && a >c) {
//     console.log(a);
//   } else if (b > a && b > c) {
//     console.log(b);
//   } else {
//      console.log(`${c} is bigest number`);
//   }
 

// task 
// 1. Write a program that gets a number n from the user. The task is to print the
// number from 1 to n by mentioning it as odd or even number.

// let n=(prompt("enter your number="))
// for (let i=n;i<=n;i++){
//     if(i%2==0)
//         {
//         console.log(`${i}-even`);
//     }
//     else{
//         console.log(`${i}-odd`);
//     }
// }


// 2. Get a number input n from the user. Print the numbers 1 to n with the

// let n=(prompt("enter your number="))
// for (let i=1;i<=n;i++){
//    if ( i%5==0 && i%3==0){
//     console.log("FizzBuzz")
//    }
//    else if ( i%3==0){
//     console.log("Fizz")
//    }
//    else if ( i%5==0){
//     console.log("Buzz")
//    }
//    else{
//     console.log(i)
//    }
// }


// 3.Get a number as input from the user. Check whether the number is odd
// number or even number.
// let n=(prompt("enter your number="))
// for (let i=n;i<=n;i++){
//     if(i%2==0)
//         {
//         console.log(`${i}-even`);
//     }
//     else{
//         console.log(`${i}-odd`);
//     }
// }



// 4.Get 3 numbers from the users as num1, num2, num3. Check which one is the
// largest number.

// let a=(prompt("enter your number:"))
// let b=(prompt("enter your number:"))
// let c=(prompt("enter your number:"))

// if( a>b && a>c)
// {
// console.log("a is bigest number")
// }
// else if(b>a && b>c)
//    {
// console.log("b is bigest number")
// } 
// else {
//     console.log("c is biggest number")
// }


// 5. Get a number from the users. Check whether the number is divisible by both 3
// and 5.

// let i=(prompt("enter your number :"))
//  if ( i%3==0 && i%5==0){
//     console.log("if the number is divisible by 3 both 5")
// }
// else if ( i%3==0){
//     console.log("if the number is divisible by 3")
// }
// else if ( i%5==0){
//     console.log("if the number is divisible by 5")
// }
// else{
//     console.log("if all the above condition fails")
// }

// 6. Get 5 numbers as input from user and store it in the variable a, b, c, d, e.
// Execute the following operation and display the result a + b - c * d / e

// let a=10,b=5,c=4,d=7,e=3 ;
// {
// console.log(a + b - c * d / e);
// }






