
//q21 :
console.log('question 20 module car  ***********************  :')
import { counter } from "./encapsulates-counter.js"
counter()



///q22 :
// i will use calaculator module anf mathES6
console.log('question 22 module calaculator ***********************  :')


//common js
// const math = require('./calculator.js');
// console.log('CommonJS Add:', math.summ(2, 3));
// console.log('CommonJS Multiply:', math.mult(2, 3));


//ES6 
// mainES6.mjs
import { add, multiply } from './mathES6.js';

console.log('ES6 Add:', add(2, 3));
console.log('ES6 Multiply:', multiply(2, 3));


/////////////q23 :
 console.log('question 23 module shapes2 and circle2 and square ***********************  :')
import { Circle,Square } from "./shapes2.js";
let c1= new Circle('circle one from re exporting')
console.log(c1)

let s1= new Square('Square one from re exporting')
console.log(s1)



/////////////q24 :
 console.log('question 23 module utilize ***********************  :')

const btn_lazy = document.createElement('button')
btn_lazy.textContent ='this is LazyButton '
document.body.append(btn_lazy)
btn_lazy.style.margin = '20px'
btn_lazy.style.color = 'red' 
import { sum, divide} from "./utils.js";


btn_lazy.onclick = function(){
    const s=sum(20,20)
    alert(`the summation of 20 and 20 is ${s}`)
}




/////////////q25 :
 console.log('question 23 module A B  ***********************  :')


// main.js
import { callB } from './importModulA.js';
import { callA } from './importModulB.js';

callB();  
callA();  



/////////////q27 :
 

 import { url, timeout, retryCount } from "./config.js";

function fetchData() {
  console.log(`Fetching data from: ${url}`);
  console.log(`Timeout is set to: ${timeout}ms`);
  console.log(`Retry count: ${retryCount}`);

  for (let attempt = 1; attempt <= retryCount; attempt++) {
    console.log(`Attempt ${attempt} to fetch data...`);
    // Add actual fetch logic here if you want
  }
}

fetchData();
