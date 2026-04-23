theme = document.getElementById('theme')
theme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.contains("dark")?theme.innerHTML = '<i class="fa-solid fa-moon"></i>':theme.innerHTML = '<i class="fa-solid fa-sun"></i>';
});
// menu
const menu=document.querySelector('.menu')
menu.addEventListener('click',()=>{
  menu.classList.toggle('active')
  document.querySelector('nav ul').classList.toggle('active')
})