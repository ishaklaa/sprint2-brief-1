let myInput = document.getElementsByClassName("inp")
let mySubmit = document.getElementsByClassName("sub")
let nameSection = document.getElementsByClassName("nameSection")
let section1 = document.getElementsByClassName("section1")
let nextt = document.getElementsByClassName("next")

let ps = document.querySelectorAll(".opt")
const pages = [

    {
        tittle: "Which of the following is primarily used for structuring the content of a web page?",
        options: ["css", "html", "javascript"],
        
    },
    {
        tittle: "What does CSS stand for?",
        options: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax"],
        
    },
    {
        tittle: "Which language is essential for adding dynamic and interactive elements to a website, such as validating forms or creating animations?",
        options: ["JavaScript", "SQL", "Python"],
        
    }
]

const infos = {
    name: "",
}
let count = 0
mySubmit[0].onclick = submit
function submit(e) {
    e.preventDefault()

    infos.name = myInput.value
    nameSection[0].setAttribute("hidden", true)
    section1[0].removeAttribute("hidden")

    next()

}
function next() {
    document.querySelector("h1").textContent = pages[count].tittle
    for (let j = 0; j < pages[count].options.length; j++) {
        ps[j].textContent = pages[count].options[j]
    }
    count++
}
nextt[0].addEventListener("click", next)
ps.forEach((p)=>{
    p.addEventListener("click" , ()=> {
        pages[count-1].userAnswer = p.textContent;
    } )
})








