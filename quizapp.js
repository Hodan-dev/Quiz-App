const questions = [
    {
        question:"which is the largest animal in the world",
        answers:[
            {text:"shark", correct:false},
            {text:"Blue Whale", correct:true},
            {text:"Elephant", correct:false},
            {text:"Giraffe", correct:false},
        ]
    },
    {
        question:"which is the smallest continent in the world",
        answers:[
            {text:"Asia", correct:false},
            {text:"Australia", correct:true},
            {text:"Arctic", correct:false},
            {text:"Africa", correct:false},
        ]
    },
    {
        question:"Which language is used for web page structure?",
        answers:[
            {text:"CSS", correct:false},
            {text:"HTML", correct:true},
            {text:"Python", correct:false},
            {text:"Java", correct:false},
        ]
    },
    {
        question:"Which programming language is mainly used for styling web pages?",
        answers:[
            {text:"C++", correct:false},
            {text:"HTML", correct:false},
            {text:"CSS", correct:true},
            {text:"JavaScript", correct:false},
        ]
    }
];

const questionElement=document.getElementById("question"

);
const answerButtons=document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

let currentQuestionIndex=0;
let Score=0;
function startQuiz(){
    currentQuestionIndex=0;
    Score=0;
    nextButton.innerHTML="Next";
    ShowQuestion();
}
function ShowQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo + "." + currentQuestion.question;
    currentQuestion.answers.forEach(answer =>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button
            .dataset.correct=answer.correct;
        }
        button.addEventListener("click", selectAnswer)
    });

} 
function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        Score++;
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled= true;
    })
    nextButton.style.display= "block";
}

function showScore(){
  resetState();
  questionElement.innerHTML = `you scored ${Score} out of ${questions.length}!`;
  nextButton.innerHTML = "play Again";
  nextButton.style.display = "block";
}


function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        ShowQuestion();
    }else{
        showScore();
    }
}
nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){

        handleNextButton();

    }else{
        startQuiz();
    }
});
startQuiz();