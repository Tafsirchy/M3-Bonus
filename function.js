// console.log("hello world");


function hello(){
    console.log("I am a function");
}
hello();

function moneyBag(){
    var money = 100;
    console.log('I have '+ money +' taka');
}
moneyBag();


function sum(input1, input2){
    var result = input1 + input2;
    console.log('Sum is: ',result);
    return result;
}
// sum(10,20);
// sum(100,200);

const results = sum(20,30);
console.log(results);