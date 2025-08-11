 import { greetFromB } from './importModulB.js';

export function greetFromA() {
  console.log("Hello from Module A!");
}

export function callB() {
  console.log("Module A calling Module B...");
  greetFromB();  
}
