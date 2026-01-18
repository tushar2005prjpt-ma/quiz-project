const quiz =[
    {
        q:"what is HTML",
        o:["creat structure", "programing language", "formatting","quary language"],
        a: 0
    },
    {
        q:"what is CSS",
        o:["logic", "creat structure", "formatting","other"],
        a: 2
    },
    {
        q:"what is JS",
        o:["structure", "logic", "formatting","other"],
        a: 1
    },

    {
        q:"which operators are comparison operators",
        o:["&&", "=", "==","||"],
        a: 2
    },

    {
        q:"What is the output of typeof null?",
        o:["null", "object", "undefined","number"],
        a: 1
    },

    {
        q:"Which symbol is used for single-line comments?",
        o:["<*...>", "/* */", "#","//"],
        a: 3
    },

    {
        q:"What does === check?",
        o:["value only", "type only", "value and type","Reference only"],
        a: 2
    },

    {
        q:"Which array method adds elements at the end?",
        o:["push()", "pop()", "shift()","unshift()"],
        a: 0
    },

    {
        q:"Which loop is guaranteed to run at least once?",
        o:["for", "while", "do...while","forEach"],
        a: 2
    },

    {
        q:"Which property changes text color?",
        o:["font-style", "text-color", "color","background-color"],
        a: 2
    },

    {
        q:"Which CSS property controls text size?",
        o:["font-size", "font-weight", "text-style","text-align"],
        a: 0
    },

     {
        q:"Which CSS property makes text bold?",
        o:["font-weight", "font-style", "text-decoration","text-transform"],
        a: 0
    },

     {
        q:"Which property is used to align text center?",
        o:["align", "text-align", "text-center","align-text"],
        a: 1
    },

     {
        q:"Which property sets background color?",
        o:["background-color", "color", "bgcolor","back-color"],
        a: 0
    },

    {
        q:"Which selector targets a class in CSS?",
        o:["#", "@", "*","."],
        a: 3
    },

    {
        q:"what is full form of DOM?",
        o:["Data Object Model", "Digital Object Management", "Document Object Model","Display Object Mode"],
        a: 2
    },

    {
        q:"Which function is used to print to console?",
        o:["console.log()", "print()", "log()","console.print()"],
        a: 0
    },

    {
        q:"console.log('5' + 3);",
        o:["8", "error", "null","53"],
        a: 3
    },

    {
        q:"console.log(1 < 2 < 3);",
        o:["true", "false", "null","error"],
        a: 0
    },

    {
        q:"Which array method remove elements at the start?",
        o:["unshift()", "pop()", "shift()","splice()"],
        a: 2
    },
]

let time = 600; // total time in seconds (2 minutes)
let timerInterval;


let index = 0;
let answer = new Array(quiz.length).fill(null)



let options = document.getElementsByName('option')
// console.log(options)
options.forEach((ele) => {
    ele.addEventListener('change',()=>{
        answer[index] = Number(ele.value)
    })
});
function showquestion(){
    // console.log(answer)


    const question = document.querySelector('#question')
    question.innerHTML = `${index+1}. ${quiz[index].q}`;
  
    document.querySelector('#option1').innerHTML = quiz[index].o[0]
    document.querySelector('#option2').innerHTML = quiz[index].o[1]
    document.querySelector('#option3').innerHTML = quiz[index].o[2]
    document.querySelector('#option4').innerHTML = quiz[index].o[3]


    options.forEach((Option) =>{
        Option.checked = Option.value == answer[index]
    })


    document.querySelector('#prev').disabled = index === 0

    if(index >= quiz.length - 1){
        document.querySelector('#output').style.display = "block" 
        document.querySelector('#next').style.display = "none" 
    }else{
        document.querySelector('#output').style.display = "none"
        document.querySelector('#next').style.display = "block" 
    }
    
}

function nextQuestion(){
    index++;
    showquestion()
}

function prevQuestion(){
    index--;
    showquestion()
}

function Result(){
    clearInterval(timerInterval);

    let score = 0;
    quiz.forEach((opt,i) =>{
        if(opt.a == answer[i]){
            score++;
        }
    });

    const result = `Final Result is = ${score}/${quiz.length}`;
    document.body.innerHTML = result;
}




function startTimer() {
    timerInterval = setInterval(() => {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById('timer').innerHTML =
            `Time: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        time--;

        if (time < 0) {
            clearInterval(timerInterval);
            Result(); // auto submit
        }
    }, 1000);
}

showquestion();
startTimer();





