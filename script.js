const flashcards = [

{
question:"What is HTML?",
answer:"Hyper Text Markup Language"
},

{
question:"What is CSS?",
answer:"Cascading Style Sheets"
},

{
question:"What is JavaScript?",
answer:"Programming Language for Web Development"
},

{
question:"What is AI?",
answer:"Artificial Intelligence"
},

{
question:"What is Data Science?",
answer:"Extracting knowledge from data"
}

];

const motivationTexts = [

"🚀 Keep Learning!",
"🔥 You're doing great!",
"⭐ One card closer to mastery!",
"💡 Knowledge is power!",
"🎯 Stay focused!"
];

let currentIndex = 0;
let score = 0;

const question =
document.getElementById("question");

const answer =
document.getElementById("answer");

const card =
document.getElementById("card");

function loadCard(){

question.textContent =
flashcards[currentIndex].question;

answer.textContent =
flashcards[currentIndex].answer;

document.getElementById("progress")
.textContent =
`Card ${currentIndex+1} of ${flashcards.length}`;

document.getElementById("motivation")
.textContent =
motivationTexts[
Math.floor(
Math.random()*motivationTexts.length
)
];

card.classList.remove("flip");
}

function flipCard(){

card.classList.toggle("flip");

if(card.classList.contains("flip")){

score++;

document.getElementById("score")
.textContent = score;
}
}

function nextCard(){

currentIndex =
(currentIndex+1)
% flashcards.length;

loadCard();
}

function prevCard(){

currentIndex =
(currentIndex-1+
flashcards.length)
% flashcards.length;

loadCard();
}

function addCard(){

const q =
document.getElementById("newQuestion").value;

const a =
document.getElementById("newAnswer").value;

if(q && a){

flashcards.push({
question:q,
answer:a
});

document.getElementById("newQuestion").value="";
document.getElementById("newAnswer").value="";

alert("Flashcard Added!");
}
}

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

loadCard();