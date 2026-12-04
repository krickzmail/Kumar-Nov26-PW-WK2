let testData = ["Test@gmail.com", 35, "test", 67, 91, "KR", 54, 9087654321]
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
}else {
    console.log("Element is not present in the Array list")
}

//6 Use indexOf() to find the position of an element
console.log("expect element placed in the array with the following position:", testData.indexOf(91))

//7 Use join() to convert array into string
console.log("After join:", testData.join(","))

//8 Use reverse() to reverse the array
console.log("After reverse:", testData.reverse())

// String Reverse Example
let a = "ECNALUBMA"
let str = a.toLowerCase()
console.log(str)

let str1 = str.split("")
console.log(str1)

let revstr1 = str1.reverse()
console.log(revstr1)

let tstring = revstr1.join("")
console.log(tstring)

//9 Use sort() to sort the array
let b = [2, 1, 7, 3, 5]
console.log(b.sort((a,b)=>(a-b)))

let c = ["test", "doc", "final", "array"]
console.log(c.sort())

let d = ["zen", 5, 9087654321, "KR1"]
console.log(d.sort())
