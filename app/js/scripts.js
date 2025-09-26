var tabs = document.querySelectorAll("nav a");
var contentPara = document.querySelector(".content");

function makeActive(event) {
  if (!event.target.matches("nav a")) return;

  makeInactive();
  event.target.classList.add("active");

  var currentHash = window.location.hash.substring(1);
  contentPara.innerHTML = data[currentHash];
}

function makeInactive() {
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
  }
}

contentPara.innerHTML = data.cuisines;

document.addEventListener("click", makeActive);
