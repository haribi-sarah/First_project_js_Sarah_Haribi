alert(" ------------ Welcome to Sarah's bank ------------");

class Person {
  constructor(name, age, email, password) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.password = password;
  }
}
class Bankk {
  constructor() {
    this.people = [];
  }
}

let loop = true;
while (loop) {
  let choice = prompt(" What service do u want to do ");
  console.log("the user chose " + choice);
  if (!choice) {
    alert("Invalid inputs");
  } else if (choice.toLowerCase() == "sign up") {
    let name
    let agee
    let email
    while (true) {
       name = prompt("write your name please");
      if (!name || name.trim() == "") {
        alert("You need to write something");
      } else if (name.trim().replaceAll(" ", " ").length < 5) {
        alert("The name must  be  more  than " + 5 + " charachters");
      } else if (name != name.trim()) {
        alert("No leading or trailing spaces allowed ");
      } else if (name.match(/\d/g) || /^[a-zA-Z0-9][a-zA-Z0-9]$/i.test(name)) {
        alert("The name  must not have special characters");
      } else {
        alert("Welcome " + name + " to Sarah's bank");
        break;
      }
    }
    while (true) {
      agee = (prompt("write ur age please"));
      if ( agee.trim() == "") {
        alert("You need to write something");
      } else if (isNaN(agee)) {
        alert("you need to write a number");
      } else if (agee.trim().replaceAll(" ", " ").length > 2) {
        alert("The age must  be  less than " + 2 + " charachters");
      } else if (agee != agee.trim()) {
        alert("No leading or trailing spaces allowed ");
      } else {
        alert("You are " + agee + " years old");
        break;
      }
    }
    while (true) {
      email = (prompt("write ur age please"));
      if ( email.trim() == "") {
        alert("You need to write something");
      }else if (email.trim().replaceAll(" ", " ").length > 2) {
        alert("The age must  be  less than " + 2 + " charachters");
      }else if (email != email.trim()) {
        alert("No leading or trailing spaces allowed ");
      }else {
        alert("You are " + email + " years old");
        break;
      }
    }
  } else if (choice.toLowerCase() == "log in") {
  } else if (choice.toLowerCase() == "change password") {
  } else if (choice.toLowerCase() == "exit") {
    break;
  } else {
    alert("Invalid inputs");
  }
}
