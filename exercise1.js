//CREATE A FUNCTION THAT LOOPS THROUGH AN ARRAY THEN SORTS THE ARRAY.THE ARRAY MUST BE A PARAMETER IN THE FUNCTION(PRINT ALL ARRAYS)[15,20,19,50,-1,200]

 let MyArray = [15,20,19,50,-1,200]
function SortArray(Array) {
   
    for (let i = 0; i< Array.length; i++) {
        const element = Array[i];
        console.log(element)
         }
    const sortedarray = Array.sort()
    console.log(sortedarray)
}

SortArray(MyArray);
const Users = {
    user1:{
    "name":"Sean",
    "age": 24
},  
user2:{
    "name":"Tom",
    "age":34
}
};

console.log(Users.user1.age + Users.user2.age);