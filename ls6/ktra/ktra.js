let name = "Quy, Nam, Lan, Hung, Nam";

// let students = [];

let students = name.split(",");
console.log(students.includes('Lan', 0));
let key=false;
// students.reverse();

// if (students.includes("Lan", 0)) {
//   console.log("Ten Lan ton tai trong mang");
// } else {
//   console.log("Ten Lan khong ton tai trong mang");
// }
for(let i=0;i<students.length;i++){
    if(students[i] == "Lan"){
        key =true;
    }
}
if(key==true){
console.log("Ten Lan ton tai trong mang");
} else {
  console.log("Ten Lan khong ton tai trong mang");
}


for (let i = 0; i < students.length; i++) {
  if (students[i] == "Nam") {
    console.log(indexOf(students[i]));
  } else {
    continue;
  }
  break;
}

//cau2
let numbs = [100, 200, 300, 400]
for(const numb of numbs){
    console.log(numb);

}
for(const number in numbs){
    console.log(number);
}