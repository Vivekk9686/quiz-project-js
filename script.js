const quiz = [
  {
    question: "What is JavaScript?",
    options: [" A programming language", "• A database", "• A markup language", "• An OS"],
    answer: "A programming language"
  },
  {
    question: "Which keyword declares a variable?",
    options: ["• var", "• int", "• string", "• float"],
    answer: "var"
  },
  {
    question: "Which symbol is used for comments?",
    options: ["• //", "• <!-- -->", "• ##", "• **"],
    answer: "//"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["• Netscape", "• Google", "• Microsoft", "• Apple"],
    answer: "Netscape"
  },
  {
    question: "Which method prints to console?",
    options: ["• console.log()", "• print()", "• echo()", "• log()"],
    answer: "console.log()"
  },
  {
    question: "Which is a primitive type?",
    options: ["• String", "• Object", "• Array", "• Function"],
    answer: "String"
  },
  {
    question: "Which operator is used for equality?",
    options: ["• ==", "• =", "• ====", "• !="],
    answer: "=="
  },
  {
    question: "Which is used for strict equality?",
    options: ["• ===", "• ==", "• !=", "• >="],
    answer: "==="
  },
  {
    question: "How to declare constant?",
    options: ["• const", "• let", "• var", "• constant"],
    answer: "const"
  },
  {
    question: "Which loop repeats until condition false?",
    options: ["• while", "• if", "• switch", "• forEach"],
    answer: "while"
  },
  {
    question: "Which keyword defines function?",
    options: ["• function", "• def", "• func", "• method"],
    answer: "function"
  },
  {
    question: "Which array method adds element?",
    options: ["• push()", "• pop()", "• shift()", "• slice()"],
    answer: "push()"
  },
  {
    question: "Which removes last element?",
    options: ["• pop()", "• push()", "• shift()", "• map()"],
    answer: "pop()"
  },
  {
    question: "Which is not data type?",
    options: ["• float", "• number", "• string", "• boolean"],
    answer: "float"
  },
  {
    question: "Which keyword for block scope?",
    options: ["• let", "• var", "• const", "• both let & const"],
    answer: "both let & const"
  },
  {
    question: "Which converts JSON to object?",
    options: ["• JSON.parse()", "• JSON.stringify()", "• parseJSON()", "• toObject()"],
    answer: "JSON.parse()"
  },
  {
    question: "Which converts object to JSON?",
    options: ["• JSON.stringify()", "• JSON.parse()", "• stringify()", "• convert()"],
    answer: "JSON.stringify()"
  },
  {
    question: "Which is event?",
    options: ["• click", "• color", "• font", "• style"],
    answer: "click"
  },
  {
    question: "Which selects element by id?",
    options: ["• getElementById()", "• querySelectorAll()", "• getElements()", "• selectId()"],
    answer: "getElementById()"
  },
  {
    question: "Which symbol for arrow function?",
    options: ["• =>", "• ->", "• ==", "• ::"],
    answer: "=>"
  },
  {
    question: "Which method loops array?",
    options: ["• forEach()", "• loop()", "• each()", "• repeat()"],
    answer: "forEach()"
  },
  {
    question: "Which keyword stops loop?",
    options: ["• break", "• stop", "• end", "• exit"],
    answer: "break"
  },
  {
    question: "Which keyword skips iteration?",
    options: ["• continue", "• skip", "• next", "• pass"],
    answer: "continue"
  },
  {
    question: "Which is comparison operator?",
    options: ["• >", "• +", "• =", "• *"],
    answer: ">"
  },
  {
    question: "Which stores multiple values?",
    options: ["• Array", "• String", "• Number", "• Boolean"],
    answer: "Array"
  },
  {
    question: "Which method joins array?",
    options: ["• join()", "• merge()", "• concat()", "• combine()"],
    answer: "join()"
  },
  {
    question: "Which keyword used for async?",
    options: ["• async", "• await", "• promise", "• delay"],
    answer: "async"
  },
  {
    question: "Which waits for promise?",
    options: ["• await", "• async", "• wait()", "• then()"],
    answer: "await"
  },
  {
    question: "Which is not loop?",
    options: ["• if", "• for", "• while", "• do-while"],
    answer: "if"
  },
  {
    question: "Which is correct variable name?",
    options: ["• myVar", "• 1var", "• var-name", "• @var"],
    answer: "myVar"
  }
];

const startSection = document.querySelector('#start-section');
const quizQus = document.querySelector('.quiz-qus');
const quizOptions = document.querySelector('.quiz-options');

let currentQus = 0;

const handleStartQuiz = ()=>{
    
  startSection.classList.add('d-none');
  quizOptions.classList.remove('d-none')
  handleNextQus();
}

const handleNextQus = ()=>{
    quizQus.textContent = quiz[currentQus].question

    let optionList = quiz[currentQus].options

    quizOptions.innerHTML = '';
    
    optionList.forEach((option)=>{
      const li = document.createElement('li');

      li.innerHTML = `
      <input type="radio" name="ans" value="${option}" />
      <label class="form-check-label" for="${option}">${option}</label>
        `;

        quizOptions.append(li);
    })

    console.log(currentQus);
    
    if(currentQus < quiz.length - 1)
    {
        currentQus++;
    }
}