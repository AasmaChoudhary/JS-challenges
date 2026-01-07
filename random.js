let questionText = document.getElementById("question-text");
let categoryText = document.getElementById("category-text");
let difficultyText = document.getElementById("difficulty-text");
let errorText = document.getElementById("error-text");
let answer = document.getElementById("showAnswer");
let answerText = document.getElementById("answer");
let next = document.getElementById("nextQuestion");


let questionObj = {};

function fetchQuestion(){
    fetch(`https://the-trivia-api.com/v2/questions?limit=1`)
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        questionObj  = data[0];
        displayQuestion()
        answerText.innerText = "";
        errorText.innerText = "";
        answer.disabled = false;
        next.disabled = true;
        // questionText.innerText = questionObj.question.text;
        // categoryText.innerText = questionObj.category;
        // difficultyText.innerText = questionObj.difficulty;
        console.log(data);
    })
    .catch(function(){
        errorText.innerText = "error in fetching";
    })
}
answer.addEventListener('click', function(){
    answerText.innerText = questionObj.correctAnswer;
    answer.disabled = true;
    next.disabled = false; 
})

next.addEventListener('click', function(){
    answer.disabled = false;
    next.disabled = true;
    answerText.innerText = " ";
    fetchQuestion();
})
function displayQuestion(){
    questionText.innerText = questionObj.question.text;
    categoryText.innerText = questionObj.category;
    difficultyText.innerText = questionObj.difficulty;
}
fetchQuestion();