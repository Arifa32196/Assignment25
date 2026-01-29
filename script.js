// Questions
let questionArr = [
    {
        ques : "1.Which error is not disclosed by trial balance?",
        opt1 : "Error of casting",
        opt2 : "Error of principle",
        opt3 : "Error of balancing",
        ans : "Error of principle"
    },
    {
        ques : "2.Inventory ko kaunse value par record kiya jata hai?",
        opt1 : "Cost",
        opt2 : "Market value",
        opt3 : "Cost ya NRV (jo kam ho)",
        ans : "Cost ya NRV (jo kam ho)"
    },
    {
        ques : "3.Capital expenditure ka example kaunsa hai?",
        opt1 : "Salaries",
        opt2 : "Machinery purchase",
        opt3 : "Rent",
        ans : "Machinery purchase"
    },
    {
       ques : "4.Bad debts ka effect hota hai:",
        opt1 : "Asset increase",
        opt2 : "Profit increase",
        opt3 : "Profit decrease",
        ans: "Profit decrease"
    },
    {
        ques : "5.Which concept requires consistency in accounting methods?",
        opt1  : "Prudence",
        opt2 : "Accrual",
        opt3 : "Consistency",
        ans : "Consistency"
    },
    {
        ques : "6.Financial statements usually prepare ki jati hain for:",
        opt1 : "Management only",
        opt2 : "Government only",
        opt3  : "Stakeholders",
        ans : "Stakeholders"
    },
    {
        ques : "7.Revenue ko us waqt recognize kiya jata hai jab wo earn ho jaye, chahe cash receive ho ya na ho. Ye kaunsa concept hai?",
        opt1 : "Cash Basis",
        opt2 : "Prudence",
        opt3 : "Accrual",
        ans : "Accrual"
    },
    {
        ques : "8.Depreciation ka purpose kya hai?",
        opt1 : "Asset value barhana",
        opt2 : "Cost ko useful life mein allocate karna",
        opt3 : "Tax avoid karna",
        ans : "Cost ko useful life mein allocate karna"
    },
    {
        ques : "9.When price increases and demand decreases, it shows:",
        opt1 : "Positive relationship",
        opt2 : "Inverse Relationship",
        opt3 : "Constant Demand",
        ans : "Inverse Relationship"
    },
    {
        ques : "10.Professional behavior requires a CA student to act with:",
        opt1  :"Confidentiality and integrity",
        opt2 : "Flexibility in ethics",
        opt3 : "Personal interest",
        ans : "Confidentiality and integrity"
    }
]

// Variables
let index = 0
let score = 0
let time = 3
let quizEnd = false
let wrongAns = []

let questions1 = document.getElementById("question")
let opt1 = document.getElementById("opt1")
let opt2 = document.getElementById("opt2")
let opt3 = document.getElementById("opt3")
let timer = document.getElementById("timer")
let nextBtn = document.getElementById("nextBtn")

//to start quiz
function startQuiz(){
    showQuestion()
    startTimer()
}

//For Timer
let interval
function startTimer(){
    clearInterval(interval)
      interval = setInterval(function (){
        timer.innerText = "Time : " + time
        time--
        if(time < 0 ){
            clearInterval(interval)
            nextQuestion()
        }

    },1000)
}

//To show questions
function showQuestion(){
    if(index >= questionArr.length){
        endQuiz()
        return
    }
    questions1.innerText = questionArr[index].ques
    opt1.innerText = questionArr[index].opt1
    opt2.innerText = questionArr[index].opt2
    opt3.innerText = questionArr[index].opt3

   time=10
    startTimer()
    clearOptions()
}

// To enable button
function enableBtn(){
    nextBtn.disabled = false
}

// for nextQuestion\
function nextQuestion(){
let options = document.getElementsByName("option")
for(let i = 0; i < options.length; i++) {
    let opt = options[i]

    if (opt.checked) {
        let selected = questionArr[index]["opt" + opt.value]
        if (selected === questionArr[index].ans) {
            score++
        } else {
            wrongAns.push({
                question: questionArr[index].ques,
                selected: selected,
                correct: questionArr[index].ans
            })
        }
    }
}
    index++
    showQuestion()
}


// clear options
function clearOptions(){
    let options = document.getElementsByName("option")
    for(let i = 0; i < options.length; i++){
        options[i].checked = false

    }
    nextBtn.disabled = true
}

function endQuiz(){
    if(quizEnd)
        return
    quizEnd = true


    Swal.fire({
        title:"Quiz Finished!",
        text:`your score ${score}/10`,
        icon:"success",
        showCancelButton: true,
        confirmButtonText: "Show Wrong Answers",
        cancelButtonText: "No Thanks"

    }).then(function(result){
        if(result.isConfirmed){
            showWrongAnswers()
        }
    })

}

// show wrong answers
function showWrongAnswers(){
    if(wrongAns.length === 0){
        Swal.fire("Perfect! 🎉", "No wrong answers", "success");
        return
    }

    let html = ""
    for(let i = 0; i < wrongAns.length; i++){
        let item = wrongAns[i]
        html += "<p><b>Q:</b>" + item.question + "<br>❌Wrong answer : " + item.selected + "<br>✅Correct Answers" + item.correct + "</p><hr>"
    }

    Swal.fire({
        title: "Wrong Answers",
        html: html,
        width: "60%",
        icon: "error"
    })}

