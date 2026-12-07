const testData = ["Test@gmail.com", 35, "test", 67, 91, "KR", 54, 9087654321]
//1 Use push() to add elements into an array
testData.push("Javascript")
console.log("After push:", testData)

//2 Use pop() to remove the last element
testData.pop()
console.log("After pop:", testData)

//3 Use shift() to remove the first element
testData.shift()
console.log("After shift:", testData)

//4 Use unshift() to add an element at the beginning
testData.unshift("add")
console.log("After unshift:", testData)

//5 Use includes() to check whether an element exists
if (testData.includes(67)) {
    console.log("Element is present in the Array list")
} else {
    console.log("Element is not present in the Array list")
}

//6 Use indexOf() to find the position of an element
console.log("Index of 91:", testData.indexOf(91))

//7 Use join() to convert array into string
console.log("After join:", testData.join(","))

//8 Use reverse() to reverse the array
// reverse() changes the original array
const reversedTestData = testData.reverse()
console.log("After reverse:", reversedTestData)

// String Reverse Example
const vehicleName = "ECNALUBMA"
const lowerCaseVehicleName = vehicleName.toLowerCase()
console.log(lowerCaseVehicleName)

const vehicleCharacters = lowerCaseVehicleName.split("")
console.log(vehicleCharacters)

// reverse() changes vehicleCharacters itself
const reversedCharacters = vehicleCharacters.reverse()
console.log(reversedCharacters)

const reversedVehicleName = reversedCharacters.join("")
console.log(reversedVehicleName)

//9 Use sort() to sort the array
// Numeric sort requires a compare function
const numbers = [2, 1, 7, 3, 5]
console.log(numbers.sort((a, b) => (a - b)))

// Default sort compares strings alphabetically
const words = ["test", "doc", "final", "array"]
console.log(words.sort())

// Mixed values are converted to strings before sorting
const mixedValues = ["zen", 5, 9087654321, "KR1"]
console.log(mixedValues.sort())
