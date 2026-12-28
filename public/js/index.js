alert(" ------------ Welcome to Sarah's bank ------------");

class Person {
  constructor(name, age, email, password) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.password = password;
  }
}

let loop = true;
while (loop) {
  let choice = prompt(" What service do u want to do ");
  console.log("the user chose " + choice);
  if (!choice) {
    alert("Invalid inputs");
  } else if (choice.toLowerCase() == "sign up") {
    let name;
    let agee;
    let email;
    while (true) {
      name = prompt("write your name please");
      if (!name || name.trim() == "") {
        alert("You need to write something");
      } else if (name.replaceAll(" ", " ").length < 5) {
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
      agee = prompt("write ur age please");
      if (agee.trim() == "") {
        alert("You need to write something");
      } else if (isNaN(agee)) {
        alert("you need to write a number");
      } else if (agee.replaceAll(" ", " ").length > 2) {
        alert("The age must  be  less than " + 2 + " charachters");
      } else if (agee != agee.trim()) {
        alert("No leading or trailing spaces allowed ");
      } else {
        alert("You are " + agee + " years old");
        break;
      }
    }
    while (true) {
      email = prompt("write ur email please");
      if (email.trim() == "") {
        alert("You need to write something");
      } else if (email.split("@").length !== 2) {
        alert("email must contain only one @");
      } else if (email.length < 10) {
        alert("The email must  at least  10 charachters");
      } else if (email != email.trim()) {
        alert("No leading or trailing spaces allowed ");
      } else if (email.includes(" ")) {
        alert("No spaces allowed in the middle");
      } else {
        email = email.toLowerCase();
        alert("email valid");
        break;
      }
    }
    while (true) {
      let password = prompt("write ur password plz");
      if (password.trim() === "") {
        alert(" the password is required");
      } else if (password !== password.trim()) {
        alert("the password must not start or end with spaces");
      } else if (password.includes(" ")) {
        alert("password must not contain spaces");
      } else if (password.length < 8) {
        alert("password must contain at least 8 characters");
      } else if (!/[@#-+*/]/.test(password)) {
        alert("password must contain at least one special character");
      } else {
        alert("valid password");
        break;
      }
    }
    while (true) {
      let confirmed_password = prompt("Confirm your passsword please ");
      if (confirmed_password !== password) {
        alert("passwords doesnt match");
      } else {
        alert("password is confirmed");
        break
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
