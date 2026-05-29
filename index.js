let student = ["shubh", "anajali", "shivani", "Annapurna"];
let house = [];

for (const istudent of students) {
  if (student.length < 6) {
    house.append("Gryffindor");
  } else if (student.length < 8) {
    house.append("halarput");
  } else if (student.length < 12) {
    house.append("noob");
  }
}
console.log(house);

function saveNoteToLocalStorage(note) {
  localStorage.setItem("note", note);
}

if (localStorage.getItem("name")) {
  a = localStorage.getItem("name");
  document.write("Welcome" + a);
} else {
  let a = prompt("Enter your name");
  localStorage.setItem("name", a);
  document.write("welcome" + a);
}
