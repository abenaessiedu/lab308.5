//PART 1: THINKING FUNCTIONALLY 
//SUM
const numbers = [10, 20, 30, 40, 50, 60, 70];
let sum = 0; 
numbers.forEach((el) => sum += el); 
console.log(sum); 
//AVERAGE 
const avg = numbers => numbers.reduce((a, b) => a + b) / numbers.length; 
console.log(avg ([10, 20, 30, 40, 50, 60, 70])); 
//RETURN THE LONGEST STRING
let movies = [ 'Spaceballs', 'The Sting', 'Alien', 'Interstellar', 'Contact'];
const longest = movies.reduce((a, b) => a.length >= b.length ? a : b);
console.log(longest); 
//ARRAY LONGER THAN THE NUMBER 
const words = ["spray", "elite", "exuberant", "destruction", "present"];

const result = words.filter((word) => word.length > 6);

console.log(result);
// Expected output: Array ["exuberant", "destruction", "present"] 

//PART 2: THINKING METHODICALLY 
const employee = [
 { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
 { id: "48", name: "Barry", occupation: "Runner", age: "25" },
 { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
 { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
 { id: "7", name: "Bilbo", occupation: "None", age: "111" }]
//AGE
employee.sort((a,b)  => a.age -b.age); 
console.log(employee)
//REMOVE ENTRIES FOR AGES OVER 50
const employee2 = [1, 4, 9, 16];

// Pass a function to map
const mapped = employee2.map((x) => x * 2);
// Filter the array to remove entries with an age greater than 50.
const results = employee2
  .sort((a, b) => Number(a.age) - Number(b.age))
  .filter(emp => Number(emp.age) <= 50);
console.log(results);
//Map the array to change the "occupation" key to "job" and increment every age by 1. 
//Use the reduce method to calculate the sum of the ages. 
const newEmployee = []; 
for (let i = 0; i < employee.length; i++) {
  const currentEmployee = employee[i]; 

  const updatedEmployee = {
    id: currentEmployee.id, 
    name: currentEmployee.name, 
    job: currentEmployee.occupation, 
    age: Number(currentEmployee.age) + 1,
  }; 
  newEmployee.push(updatedEmployee); 
}
console.log(newEmployee);


// then use the result to calculate the average ages. 
const age = newEmployee.map(newEmployee => newEmployee.age); 
//the sum of the ages 
const SUM = age.reduce((acc, age) => acc + age, 0);
//avg. ages 
const averageAge = SUM / age.length; 

console.log(averageAge); 


//PART 3: 
//Take an object and increment its age field.
const Bob = { id: '57', name: 'Bob', job: 'Fry Cook', age: 20 }
function upByAge(value, obj){
  return value + obj.age; 
}
let newAge = upByAge(76, Bob); 
console.log(newAge); 
//Take an object, make a copy, 
// and increment the age field of the copy. Return the copy.
function upByAgeCopy(obj) {
  const copy = { ...obj }; 
  copy.age += 1; 
  return copy; 
}
const Bob2 = { id: '57', name: 'Bob', job: 'Fry Cook', age: 20 };
const newBob = upByAgeCopy(Bob2); 

console.log(newBob); 
console.log(Bob2);