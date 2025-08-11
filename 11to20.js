
console.log('\n')
console.log('\n')
console.log('\n')
console.log('Module ')
// q11 :

console.log('question 11 module math ************************ :')
import { add } from "./math.js"
console.log('the summation from import file is : '+add(2,3))



//q12 
console.log('question 12 module utils ************************ :')

import {divide,multiply,sum} from "./utils.js"
console.log('the summation from import file is : '+sum(2,3))
console.log('the multiply from import file is : '+multiply(2,3))
console.log('the divide from import file is : '+divide(3,3))



//q13
console.log('question 13 module greet ***********************  :')

import { greet } from "./greet.js"
let greeting = greet('safa')
console.log(greeting)


//q14 :
console.log('question 14 module book ***********************  :')
import { book } from "./book.js"
console.log(`the book title is ${book.title}
            , the book author is : ${book.author}
            and the book price is ${book.price}`)


//q15 
console.log('question 15 module circle ***********************  :')
import { PI } from "./circle.js"
function circumference_calculation(r){
    return 2 * PI * r 

}

let circumference = circumference_calculation(3)
console.log(`the PI value is =  ${PI}`)
console.log(`the circumference for circle is =  ${circumference}`)



//q16
console.log('question 16 module helper ***********************  :')

let btn2 = document.createElement('button')
btn2.textContent= 'this is helper event btn '
document.body.append(btn2)

btn2.onclick = async function(){
    const module = await import('./helper.js')
    module.msq()
}


//q17
console.log('question 17 module shapes ***********************  :')
import {Square , Circle} from "./shapes.js"
// Square.name = 'square1'
// Circle.name = 'Circle1'
// console.log(Square.name)
// console.log(Circle.name)



function print_type(name){
    let shape;
    switch (name){
    case 'Circle':
        
        shape = new Circle('circle1')
        console.log(shape.name)
        break;
    
    case 'Square' :
        shape = new Square('square1')
        console.log(shape.name)
                break;


}

}

print_type('Circle')
print_type('Square')



//q18 :
console.log('question 18 module calculator  ***********************  :')
import { subtract, div , mult , summ } from "./calculator.js"

function calculate(num1,num2 , opertation){
    
    switch (opertation){
        case '+':
            return summ(num1,num2)
            break;

        case '-':
            return subtract(num1,num2)
            break;

        case '*':
            return mult(num1,num2)
            break;

        case '/':
            return div(num1,num2)
            break;
        
    }

}

let cal1 = calculate(5,5,'+')
console.log(` the addition result (5 + 5 )is : ${cal1}`)

let cal2 = calculate(5,5,'*')
console.log(` the multiply result (5 * 5 )is : ${cal2}`)


let cal3 = calculate(5,5,'-')
console.log(` the subtraction result (5 - 5 )is : ${cal3}`)

let cal4 = calculate(5,5,'/')
console.log(` the division result (5 / 5 )is : ${cal4}`)



//q19 :
/*
Iam already do this in current file :)
*/


//q20 :
console.log('question 20 module car  ***********************  :')
import {car} from "./car-object.js"
console.log(` the color of the car is :${car.color}`)
console.log(` the type of the car is :${car.type}`)
console.log(` the price of the car is :${car.price}`)
