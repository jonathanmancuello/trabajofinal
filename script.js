// Likes iniciales
let likes = [13, 37];

function addLike(index) {
  likes[index]++;
  document.getElementsByClassName("likeBtn")[index].innerText = likes[index] + " likes";
}

// Botón login/logout
document.getElementById("loginBtn").addEventListener("click", function() {
  if (this.innerText === "Login") {
    this.innerText = "Logout";
  } else {
    this.innerText = "Login";
  }
});

// Botón add definition que desaparece
document.getElementById("addDefBtn").addEventListener("click", function() {
  this.remove();
});

// Mostrar info según el link clicado
function showInfo(id) {
  // Ocultar todas las info-box
  const allBoxes = document.querySelectorAll(".info-box");
  allBoxes.forEach(box => box.style.display = "none");

  // Mostrar la que corresponde
  const selected = document.getElementById(id);
  if (selected) {
    selected.style.display = "block";
    selected.scrollIntoView({behavior: "smooth"}); // hace scroll automático
  }
}
