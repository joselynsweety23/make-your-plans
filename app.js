let user=null

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"))
document.getElementById(id).classList.add("active")
}

function toggleTheme(){
document.body.classList.toggle("dark")
}

function login(){
let u=username.value
let p=password.value

let users=JSON.parse(localStorage.getItem("users")||"{}")

if(!users[u]) users[u]=p
if(users[u]!==p){alert("wrong password");return}

localStorage.setItem("users",JSON.stringify(users))
localStorage.setItem("activeUser",u)

user=u
welcome.innerText="Hello "+u
loadAll()
}

function key(k){return user+"_"+k}

/* ---------------- TASKS ---------------- */

function addTask(){
let arr=JSON.parse(localStorage.getItem(key("tasks"))||"[]")

arr.push({
text:taskInput.value,
priority:priority.value
})

localStorage.setItem(key("tasks"),JSON.stringify(arr))

updateStreak()
unlockSticker()
growPet()
confetti()

renderTasks()
}

function renderTasks(){
let arr=JSON.parse(localStorage.getItem(key("tasks"))||"[]")

taskList.innerHTML=""

arr.forEach(t=>{
taskList.innerHTML+=`
<div class="card">
${t.text} ⭐${t.priority}
</div>`
})
}

/* ---------------- STREAK ---------------- */

function updateStreak(){
let s=parseInt(localStorage.getItem(key("streak"))||0)
s++
localStorage.setItem(key("streak"),s)
streak.innerText=s
}

/* ---------------- PET ---------------- */

function growPet(){
let s=parseInt(localStorage.getItem(key("streak"))||0)

if(s<3) pet.innerText="🥚"
else if(s<6) pet.innerText="🐣"
else if(s<10) pet.innerText="🐥"
else pet.innerText="🐰"
}

/* ---------------- STICKERS ---------------- */

function unlockSticker(){
let icons=["🌸","⭐","🧸","🍓","🐰","🦄"]

let s=JSON.parse(localStorage.getItem(key("stick"))||"[]")

s.push(icons[Math.floor(Math.random()*icons.length)])

localStorage.setItem(key("stick"),JSON.stringify(s))

stickers.innerText=s.join(" ")
}

/* ---------------- MOOD ---------------- */

function saveMood(){
localStorage.setItem(key("mood"),moodSelect.value)
homeMood.innerText=moodSelect.value
}

/* ---------------- TIMETABLE ---------------- */

function loadTable(){
let days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]

table.innerHTML=""

days.forEach((d,i)=>{
let v=localStorage.getItem(key("day"+i))||""

table.innerHTML+=`
<div class="cell">
<b>${d}</b>
<textarea onchange="saveDay(${i},this.value)">
${v}
</textarea>
</div>`
})
}

function saveDay(i,v){
localStorage.setItem(key("day"+i),v)
}

/* ---------------- STUDY TRACKER ---------------- */

function addStudy(){
let arr=JSON.parse(localStorage.getItem(key("study"))||"[]")

arr.push({
subject:subject.value,
hours:hours.value
})

localStorage.setItem(key("study"),JSON.stringify(arr))

renderStudy()
drawChart()
}

function renderStudy(){
let arr=JSON.parse(localStorage.getItem(key("study"))||"[]")

studyList.innerHTML=""

arr.forEach(s=>{
studyList.innerHTML+=`
<div class="card">
${s.subject} - ${s.hours} hrs
</div>`
})
}

/* ---------------- CHART ---------------- */

function drawChart(){
let arr=JSON.parse(localStorage.getItem(key("study"))||"[]")

let ctx=chart.getContext("2d")

ctx.clearRect(0,0,chart.width,chart.height)

let x=10

arr.forEach(s=>{
let h=s.hours*10
ctx.fillStyle="#ff8fc4"
ctx.fillRect(x,150-h,20,h)
x+=30
})
}

/* ---------------- EXAMS ---------------- */

function addExam(){
let arr=JSON.parse(localStorage.getItem(key("exam"))||"[]")

arr.push({
name:examName.value,
date:examDate.value
})

localStorage.setItem(key("exam"),JSON.stringify(arr))

loadExam()
}

function loadExam(){
let arr=JSON.parse(localStorage.getItem(key("exam"))||"[]")

examList.innerHTML=""

arr.forEach(e=>{
let diff=Math.floor((new Date(e.date)-new Date())/86400000)

examList.innerHTML+=`
<div class="card">
${e.name} - ${diff} days
</div>`
})
}

/* ---------------- ASSIGN ---------------- */

function addAssign(){
let arr=JSON.parse(localStorage.getItem(key("assign"))||"[]")

arr.push({
subject:sub.value,
name:assign.value,
date:assignDate.value
})

localStorage.setItem(key("assign"),JSON.stringify(arr))

loadAssign()
}

function loadAssign(){
let arr=JSON.parse(localStorage.getItem(key("assign"))||"[]")

assignList.innerHTML=""

arr.forEach(a=>{
assignList.innerHTML+=`
<div class="card">
${a.subject} - ${a.name} (${a.date})
</div>`
})
}

/* ---------------- NOTES ---------------- */

function saveNote(){
let arr=JSON.parse(localStorage.getItem(key("notes"))||"[]")

arr.push({
subject:noteSub.value,
text:noteText.value
})

localStorage.setItem(key("notes"),JSON.stringify(arr))

loadNotes()
}

function loadNotes(){
let arr=JSON.parse(localStorage.getItem(key("notes"))||"[]")

noteList.innerHTML=""

arr.forEach(n=>{
noteList.innerHTML+=`
<div class="card">
<b>${n.subject}</b><br>
${n.text}
</div>`
})
}

/* ---------------- CONFETTI ---------------- */

function confetti(){
let canvas=document.getElementById("confetti")
let ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

for(let i=0;i<100;i++){
ctx.fillStyle=`hsl(${Math.random()*360},100%,70%)`
ctx.fillRect(
Math.random()*canvas.width,
Math.random()*canvas.height,
5,5
)
}

setTimeout(()=>{
ctx.clearRect(0,0,canvas.width,canvas.height)
},500)
}

/* ---------------- LOAD ---------------- */

function loadAll(){
renderTasks()
loadTable()
renderStudy()
drawChart()
loadExam()
loadAssign()
loadNotes()

homeMood.innerText=localStorage.getItem(key("mood"))||"No mood"
stickers.innerText=(JSON.parse(localStorage.getItem(key("stick"))||"[]")).join(" ")

streak.innerText=localStorage.getItem(key("streak"))||0
growPet()
}

/* ---------------- AUTO LOAD ---------------- */

window.onload=function(){
user=localStorage.getItem("activeUser")

if(user){
welcome.innerText="Hello "+user
loadAll()
}

/* break reminder */
setInterval(()=>{
alert("Take a cute break! 🌸")
},2700000)

}
function setTheme(t){
document.body.className=t
}
function generatePlan(){

let subs=aiSubjects.value.split(",")

let plan=""

subs.forEach(s=>{
s=s.trim()

plan+=`
<div class="card">
📚 ${s} — Study 1.5 hrs
</div>`
})

plan+=`
<div class="card">
🔁 Revision — 30 mins
</div>
`

aiPlan.innerHTML=plan
}