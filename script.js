
var selectField = document.getElementById("selectField");
var selectText = document.getElementById("selectText");
var options = document.getElementsByClassName("options");
var list = document.getElementById("list");
var arrowIcon = document.getElementById("arrowIcon");

selectField.onclick = function () {
  list.classList.toggle("show");
  arrowIcon.classList.toggle("rotate");
};

selectField.onclick = function(){
list.classList.toggle("hide");
arrowIcon.classList.toggle("rotate");
}

for (let option of options) {
  option.onclick = function () {
    selectText.innerHTML = this.querySelector("p").textContent;
    list.classList.remove("show");
    arrowIcon.classList.remove("rotate");
    list.classList.toggle("hide");
arrowIcon.classList.toggle("rotate");
  };
}
