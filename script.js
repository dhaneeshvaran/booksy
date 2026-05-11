//selecting pop-box,popup-overlay,button
var popupoverlay = document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopbutton = document.getElementById("add-popup")

addpopbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})


var cancelbutton=document.getElementById("cancel-popup")
cancelbutton.addEventListener("click",function(event)
{
event.preventDefault()
  popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//container book-title-entry  book-author-entry book-description-entry  add-book
var container = document.querySelector(".container")
var addtitlebook = document.getElementById("book-title-entry")
var bookautho = document.getElementById("book-author-entry")
var bookdescription = document.getElementById("book-description-entry")
var addbook = document.getElementById("add-book")

addbook.addEventListener("click",function( event)
{
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = `<h2> ${addtitlebook.value} </h2>
<h5>${bookautho.value} </h5>
<p>${bookdescription.value} </p>
<button onclick="deletbook(event)">delete</button>`
    container.append(div)
      popupoverlay.style.display="none"
    popupbox.style.display="none"
}
)

function deletbook(event)
{
    event.target.parentElement.remove()
}
