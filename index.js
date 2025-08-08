let msgs = document.querySelector(".msg");
let btns = document.getElementById("btn");

btns.addEventListener('click', () => {
  clickmsg();
});

function clickmsg() {
  fetch("https://dummyjson.com/quotes/random")
    .then(res => res.json())
    .then(data => msgs.innerHTML = `${data.quote} - ${data.author}`)
    .catch(err => msgs.innerHTML = err);
}
