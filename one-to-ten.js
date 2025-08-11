 
// q1 : 
console.log('Question 1 : ')

function counter(){
    let cnt =0
    return function innerCounter(){
        console.log(++cnt)
    }
}

let count = counter()
count()
count()
count()
count()
count()



//q2 :
console.log('Question 2 : ')
function outerFunc(){
    let num = 4 

    function innerFunc(){
        num = 10
        console.log(num)
    }
    return innerFunc
}

let result = outerFunc()
result()


//q3 : 
console.log('Question 3 : ')

function createAdder(num){
    let givven_num = 100
    function innerAdder(){
        let answer = givven_num + num
        console.log(answer)
    }
    return innerAdder

}

let createAdderRes = createAdder(50)
createAdderRes()

//q4 : 
// console.log('Question 4 : ')

function delayedGreeting(msg){

    setTimeout(() => {
        console.log('Question 4 : '+msg)
    }, 3000);

}

delayedGreeting('Hellow Safa alawi')

//q5 : 
console.log('Question 5 : ')

function storeValue(){

    let list1 = [1,2,3,4]
    // let newList =[]
    return function storeNewValue(){
        let list2 = [11,22,33,44]

        list1 = [...list1 , ...list2]
        console.log(list1)
    }
}
let v = storeValue()
v()


//q6 : 
// [ F_n = F_{n-1} + F_{n-2} ]
console.log('Question 6 : ')


function Fibonacci(){
    const memo = {};

    function fib(n) {
        if (n in memo) {
            return memo[n];
        }

        if (n === 0) return 0;
        if (n === 1) return 1;

        memo[n] = fib(n - 1) + fib(n - 2);
        return memo[n];
    }

    return fib;

}

const fibo = Fibonacci();

console.log(fibo(5));  
console.log(fibo(10)); 



//q7 : 
console.log('Question 7 : ')

function authenticate(corresct_pass){
    // let corresct_pass = 'safa123'
    return function (entered_pass){
            if(entered_pass === corresct_pass){
            console.log('correct password  ')
        }
        else{
            // throw('this is not correct ')
            console.log('this is not correct ')

        }

    }

}
let correctpass = authenticate('safa123123')

correctpass('safa123123')
correctpass('safa1231re23')
 
//q8 :
console.log('Question 8 : ******************')

function createPerson ( ){
    let name ='safa',age =23
 return {
    getName: function() {
        return name;
    },
    setName: function(newName) {
        name = newName;
    },
    getAge: function() {
        return age;
    },
    setAge: function(newAge) {
        age = newAge;
    }
  };

}

const person = createPerson()
console.log(person.getAge())
person.setAge(22)
console.log(person.getAge())

console.log(person.getName())
person.setName('ali')
 console.log(person.getName())



//q9 :
console.log('Question 9 : ******************')

function callCounter(){
    let cnt =0
    return function calltimes(){
        ++cnt
        console.log(`this is ${cnt} times `)
    }
}

let cnt = callCounter()
cnt()
cnt()
cnt()
cnt()
cnt()
cnt()

//q9 :
console.log('Question 10 : click the button')

let btn1 = document.createElement('button')
btn1.textContent='clicked button'
document.body.append(btn1)

    function buttonClickHandler(){
        let cnt =0
        btn1.onclick = function(){
            console.log(`this is click ${cnt++} times`)    

        }
    }

    buttonClickHandler()
    buttonClickHandler()
    buttonClickHandler()
    buttonClickHandler()
    