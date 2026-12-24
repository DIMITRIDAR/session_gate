//This task combines several calculations and logical operations without using ''if''

const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

//The code below must clarify, if a member is of legal age or not- code works correctly, it outputs false
//when checking the variable isAdult, because 17 is less than 18

const isAdult = age >= 18;
console.log(`Member is of legal age: ${isAdult}`);

//Next code outputs true, if a person is eligible for discount or is of legal age and is member - written
//works perfectly, cause between two conditions one of them is true and one is false, so the final result
//is false

const canDiscount = isAdult && isMember;
console.log(`Customer can get a discount: ${canDiscount}`);

//Next code checks whether a customer can get in free or has to pay - works. Both conditions
//are true, so the final result is true

const freeEntry = !isAdult || isMember;
console.log(`Can get in free:${freeEntry}`);

//In this case we calculate how much money should be added on the item - works perfectly. Calculates
// items fee correctly

const itemsFee = itemCount * baseFee;
console.log(`Items fee: ${itemsFee}`);

//Next case is about how many items are left over after packing them into bundle sizes - works!
//We've got 7 items and after dividing it by 4, we get 3 as a remainder
const leftover = itemCount % bundleSize;
console.log(`Items left over: ${leftover}`);

//This written code outputs the number of full bundle sizes - works excellent
const fullBundles = (itemCount - leftover) / bundleSize;
console.log(`Number of full bundles:${fullBundles}`);

//In this code we calculate the total amount of fee - works 100% !
// prettier-ignore
const totalFee = entryFee + (itemCount * baseFee);
console.log(`The amount of total fee: ${totalFee}`);

//in this code we will find out if the number of items is even or odd - works!
const isEvenCount = itemCount % 2 === 0;
console.log(`Number of items is even: ${isEvenCount}`);

//In this final coding we will output the results of plus sign, when adding string and number, also
//the result of using function Number() and it advantages.
//When a string and a number are added, they just get concatenated and nothing else happens
//When a function Number() is used, it converts a string into a number and does typical mathematical
//addition.
//The function parseInt converts almost any types of strig, that begins with numbers and outputs
//an integer
console.log(coinsText + 5, Number(coinsText) + 5);
console.log(String(itemCount));
console.log(parseInt("12.9"));
