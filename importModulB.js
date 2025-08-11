 import { greetFromA } from './importModulA.js';

export function greetFromB() {
  console.log("Hello from Module B!");
}

export function callA() {
  console.log("Module B calling Module A...");
  greetFromA();  
}
