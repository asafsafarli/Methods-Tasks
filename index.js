
// PART 1

let pet = "golden retriever";
let result = pet.toUpperCase();
console.log(result); // "GOLDEN RETRIEVER"


let question = "Can you solve this problem?";
let result = question.length;
console.log(result) // 27


let activity = "This game is boring"
let result = activity.replace("boring", "exciting")
console.log(result) // "This game is exciting"


let headline = "Choose Your Adventure!"
let result = headline.slice(12, 21)
console.log(result) // Adventure

// Part 2

let desserts = ["Ice Cream", "Pie", "Pudding"]
desserts.push("Cake")
console.log(desserts) // ["Ice Cream", "Pie", "Pudding", "Cake"]


let cities = ["London", "New York", "Tokyo"];
let result = cities.includes("Paris");
console.log(result); // false

let cars = ["Sedan", "Coupe"]
let trucks = ["Pickup", "SUV"]
let result = cars.concat(trucks)
console.log(result) // ["Sedan", "Coupe", "Pickup", "SUV"]


let desserts = ["Ice Cream", "Pie", "Pudding", "Cake"];
let index = desserts.indexOf("Pie");
console.log(index); // 1


// Bonus task
let word = "Technology"
let reversed = word.split("").reverse().join("")
console.log(reversed) // "ygolonhceT"