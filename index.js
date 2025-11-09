
const historyQuiz = [
  {
    question: "Who was the first President of the United States?",
    options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
    correct: 1 
  },
  {
    question: "In which year did World War II end?",
    options: ["1945", "1939", "1918", "1942"],
    correct: 0
  },
  {
    question: "Which empire was ruled by Alexander the Great?",
    options: ["Roman Empire", "Persian Empire", "Macedonian Empire", "Ottoman Empire"],
    correct: 2
  },
  {
    question: "The Great Wall of China was primarily built to protect against which group?",
    options: ["Mongols", "Huns", "Vikings", "Romans"],
    correct: 0
  },
  {
    question: "Who was known as the 'Iron Lady'?",
    options: ["Angela Merkel", "Indira Gandhi", "Margaret Thatcher", "Golda Meir"],
    correct: 2
  }
];


const answerEl=document.querySelectorAll(".answer")

const optionEls = [
    document.getElementById("option_1"),
    document.getElementById("option_2"),
    document.getElementById("option_3"),
    document.getElementById("option_4")
];


const questionEl=document.getElementById("question")

const submitBtn=document.querySelector("#submit")


let current=0;
let score=0;


    const loadQuiz=()=>{
    const {question,options}= historyQuiz[current];
    console.log(options)
    console.log(question)
    questionEl.innerText=`${current+1}:${question}`;
    optionEls.forEach((el, index) => {
    el.innerText = options[index];
});


    
}
loadQuiz();

// to select the particulart option 
const getselectedOption=()=>{
  let ans;
  answerEl.forEach((el,index)=>{
if(el.checked){
  ans=index;
  
}
  })
  return ans;
}

const deselectedAnswer=()=>{
  answerEl.forEach((curr,index)=>{
  return   curr.checked=false;
  })
}
submitBtn.addEventListener('click',()=>{
  const selectedOptionIndex=getselectedOption();
  console.log(selectedOptionIndex)
  if(selectedOptionIndex==historyQuiz[current].correct){
    score++;
    console.log(score)
  }
  current++;
   if(current< historyQuiz.length){

     loadQuiz();
          deselectedAnswer();
   }
   else{
    quiz.innerHTML=`  <div class="result">
        <h2>Your score:${score}/${historyQuiz.length} Correct Answer</h2>
        <p>Congratulation on completing the quiz</p>
        <button class="reload-button" onclick="location.reload()">Play Again</button>
    </div>`
   }
})





