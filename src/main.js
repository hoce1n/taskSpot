import "./style.css";

let tasks = [
  {
    id: "b836d45f-2c4b-4350-8943-1785c7ad5968",
    title: "hocein",
    done: false,
  },
];
/*
id: string
title: string
done: bool
*/

function addTasks(title) {
  tasks.push({
    id: crypto.randomUUID(),
    title: title.trim(),
    done: false,
  });
  render()
}

const app = document.getElementById("app");
const h1 = document.createElement("h1");
h1.textContent = "taskSpot";
const form = document.createElement("form");
const input = document.createElement("input");
input.id = "input";
input.type = "text";
const ul = document.createElement("ul");
const li = document.createElement("li")

function render() {
  ul.innerHTML = ""
  tasks.forEach((task) => {
    li.dataset.id = task.id
    li.textContent = task.title
    ul.appendChild(li)
  }) 
}


form.appendChild(input);
app.append(h1, form, ul);
render()

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!input.value.trim()) return;
  addTasks(input.value);
  input.value = null
});

ul.addEventListener("click", (e) => {
  const item = ul.closest("li");
  console.log(item);
  
})
