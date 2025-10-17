
const title = document.getElementById("title")
const btn = document.getElementById("btn")
const main = document.getElementById("main")
console.log(title.textContent);



    
    const newText = document.createElement("h")
    const text = prompt ("text kriting")
    newText.textContent = text  
    newText.classList.toggle("container")
    main.appendChild(newText)
    

