let questions = [
  {
    questionText: "Which planet is known as the Red Planet?",
    correctAnswer: "Mars",
    incorrectAnswers: ["Venus", "Jupiter", "Mercury"]
  },
  {
    questionText: "What is the capital of Japan?",
    correctAnswer: "Tokyo",
    incorrectAnswers: ["Kyoto", "Osaka", "Nagoya"]
  },
  {
    questionText: "Which instrument has 88 keys?",
    correctAnswer: "Piano",
    incorrectAnswers: ["Guitar", "Violin", "Flute"]
  },
  {
    questionText: "Which gas do plants absorb from the atmosphere?",
    correctAnswer: "Carbon dioxide",
    incorrectAnswers: ["Oxygen", "Nitrogen", "Helium"]
  },
  {
    questionText: "Who wrote 'Romeo and Juliet'?",
    correctAnswer: "William Shakespeare",
    incorrectAnswers: ["Charles Dickens", "Mark Twain", "Jane Austen"]
  },
  {
    questionText: "What is the largest ocean on Earth?",
    correctAnswer: "Pacific Ocean",
    incorrectAnswers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean"]
  }
];

let currentIndex = 0;
const number = document.getElementById("questionNumber");
const question = document.getElementById("question");
const options = document.getElementsByClassName("op");
const labels = document.getElementsByClassName("labels");
const statusDiv = document.getElementById("status");
const nextBtn = document.getElementById("nextBtn");
let question_Section = document.getElementById("question-section")

function displayQuestions() {
    let currentQuestion = questions[currentIndex];
    number.textContent = `Question ${currentIndex + 1}`;
    question.textContent = currentQuestion.questionText;
    statusDiv.textContent = "";
    nextBtn.disabled = true;

    let alloptions = [
        currentQuestion.correctAnswer,...currentQuestion.incorrectAnswers
    ];
    for (let i = alloptions.length - 1; i >= 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [alloptions[i], alloptions[j]] = [alloptions[j], alloptions[i]];
    }

    for (let i = 0; i < options.length; i++){
        options[i].value = alloptions[i];
        options[i].checked = false;
        options[i].disabled = false;
        labels[i].textContent = alloptions[i];
    }
}
for (let i = 0; i<options.length; i++){
    options[i].addEventListener("click", function () {
        for (let j = 0; j < options.length; j++) {
            options[j].disabled = true;
        }
        nextBtn.disabled = false;
        if (options[i].value === questions[currentIndex].correctAnswer) {
            statusDiv.textContent = "Correct";
        }
        else {
            statusDiv.textContent = "Wrong";
        }
    });
}

nextBtn.addEventListener('click', function(){
    currentIndex = currentIndex + 1;
    if (currentIndex < questions.length){
        displayQuestions();

    }
    else{
        statusDiv.textContent = "All questions are over.";
        question_Section.style.display = "none";
        nextBtn.disabled = true;
    }
})
displayQuestions();