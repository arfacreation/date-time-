function datetime() {
    let ne= new Date()
    let date = ne.getDate()
    let month = ne.getMonth()+1
   let  year  = ne.getFullYear()
    let hours =ne.getHours() 
    let min = ne.getMinutes()
    let time =  " " ;
    if (hours>=12) {
hours = hours%12
  time = "PM"        
    }else{
        hours = hours
        time = "AM"
    }

alert("Date: " + date +"/"+ month+"/"+ year+" \n"+"Time: "+hours +":"+min + " "+time )
}


function date() {
    let ne = new Date()
     let date = ne.getDate()
    let month = ne.getMonth()+1
   let  year  = ne.getFullYear()   
alert( "Date : "+date + "/ " + month + "/ " + year + " .")

}

function time() {
    let ne = new Date()
      let hours =ne.getHours() 
    let min = ne.getMinutes()
    let time =  " " ;
    if (hours>=12) {
hours = hours%12
  time = "PM"        
    }else{
        hours = hours
        time = "AM"
    }
    alert("Time: "+hours +":"+min + " "+time)
}

function greet() {
    let ne = new Date()
    let hours =ne.getHours() 

    if (hours >= 5 && hours < 12) {
        alert("Good Morning!");
    } else if (hours >= 12 && hours < 17) {
        alert("Good Afternoon!");
    } else if (hours >= 17 && hours < 21) {
        alert("Good Evening!");
    } else {
        alert("Good Night!");
    }
}


function age(){
let birth = document.getElementById("birth").value 
let today= document.getElementById("date").value
let cb = new Date(birth).getFullYear()
let ab = new Date(today).getFullYear()
let mb = new Date(birth).getMonth()
let mt = new Date(today).getMonth()
let month = mt-mb
let final =  ab-cb
alert("year " + final + " Month " + month );
}

function timer() {
let then = new Date("1 january ,2026 00:00")
 let now = new Date()
let distance= then - now

let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);
  console.log("Hour: " + hours + " Minutes: "+ minutes + " Seconds: " + seconds)
  
  setInterval(timer,1000)
}


function pass() {
    let pastDate = new Date("2023-01-01")
let today = new Date()
let get = today - pastDate
let days = Math.floor(get / (1000 * 60 * 60 * 24))
console.log(days)
}

function week() {
    let day = new Date(prompt("Pleas enter a day"))
let week =day.getDay()
if (week==0) {
    alert("Weekend Enjoy!")
} else if (week ==6) {
        alert("Weekend Enjoy!")
}else{
        alert("Weekdays Work Please")
}

}

function birthday() {
    let date = new Date()
    let birth = new Date(prompt("PLease tell us your Birthday date year month"))
    let month = date.getMonth();
    let dat = date.getDate();
    let bM = birth.getMonth();
    let bD= birth.getDate();
if (bM==month && bD==dat ) {
    alert("Happy Birthday!")
}else{
    alert("Normal Day Not Birthday")
}

}
function count() {
  let year = +(prompt("Enter year "));
  let month =+(prompt("Enter month number "));
  let days= new Date(year, month,0).getDate();
  let fridayCount = 0;

  for (let day = 1; day <= days; day++) {
    let date = new Date(year, month - 1, day);
    if (date.getDay() === 5) {
      fridayCount++;
    }
  }
  alert("Number of Fridays: " + fridayCount);
}

