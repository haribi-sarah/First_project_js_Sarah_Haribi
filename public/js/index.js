alert(" ------------ Welcome to Sarah's bank ------------");

class Person {
  constructor(name, age, email, password) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.password = password;
  }
}
let user1
let loop = true;
while (loop) {
  let choice = prompt(" What service do u want to do  1: sign up | 2 : Log in | 3 : Exit");
  console.log("the user chose " + choice);
  if (!choice) {
    alert("Invalid inputs");
  } else if (choice.toLowerCase() == 1) {
    let name;
    let agee;
    let email;
    let password;
    let confirmed_password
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
      password = prompt("write ur password plz");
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
      confirmed_password = prompt("Confirm your passsword please ");
      if (confirmed_password !== password) {
        console.log("passwords doesnt match");
        // ("passwords doesnt match");
      } else {
        alert("password is confirmed");
        break
      }
    }

    user1 =  new Person(name , agee , email , password);

  } else if (choice.toLowerCase() == 2) {
    while (true) {
        let log_name = prompt("write your email to log in")
    if (log_name != user1.email) {
        alert("The email is wrong")
    }else{
        let log_pass = prompt("write your password to log in")
        if (log_pass != user1.password) {
            alert("The password is wrong")
        }else{
            let numero = Math.round(Math.random() * 99999)
            alert("the amount you have in your account is " + numero )
            let menu = prompt("which operation you want to do / 1:log out | 2 : Withdraw Money | 3 : Deposit Money | 4 : Take a Loan | 5 :  Invest | 6 : History | 7 : exit ")
            while (true) {
                if (menu == 1) {
                    alert ("-------------log out-------------")
                    break
                    
                } else if (menu == 2){
                    alert ("-------------withdraw money-------------")
                    let withdrawing = prompt("How much do you want to withdraw from your account ")
                    if (withdrawing > numero) {
                        alert("you can't withdraw more than you have ")
                    }else { 
                        let numero = numero - withdrawing
                        alert("You withdrawed " + withdrawing + "and now you have " + numero + "on your account")
                    }
                } else if (menu == 3){
                    alert ("-------------deposit money-------------")
                    let depositing = prompt("How much do you want to deposit into your account ")
                    if (depositing > 1000) {
                        alert("you can't withdraw more than you have ")
                    }else { 
                        let num_depo = num_depo + depositing
                        alert("You deposited " + depositing + "and now you have " + num_depo + "on your account")
                    }
                } else if (menu == 4){
                    alert ("-------------take a loan-------------")
                    let loan = prompt("how much money you want to take from us")
                    let up = loan * 0.2
                    if (loan > up ) {
                        alert("You can't take a loan of more than 20% of what you already have")
                    }else{
                        numero = numero + loan
                        alert("you took a loan of " + loan +" and now you have " + numero + "on your account")
                        numero = numero - numero*0.1
                    }
                } else if (menu == 5){
                    alert ("-------------invest-------------")
                } else if (menu == 6){
                    alert ("-------------history-------------")
                }else if (menu == 7) {
                    alert ("-------------Exiting-------------")
                    break
                } else{
                    alert("Invalid inputs")
                }
            }break
        }
    }
    }
  } else if (choice.toLowerCase() == 3) {
    break;
  } else {
    alert("Invalid inputs");
  }
}

