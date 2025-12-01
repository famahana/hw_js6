const URL = "http://localhost:3000/todos";
const container = document.getElementById("todolist");

async function getTodos() {
  try {
    const response = await fetch(URL);
    const todos = await response.json(); 

    container.innerHTML = "";

    const table = document.createElement("table");  
    table.border = "1";
    table.style.borderCollapse = "collapse";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");

    const headers = ["ID", "Title", "Comment", "Status"];

    headers.forEach(text => {
      const th = document.createElement("th");
      th.textContent = text;
      th.style.padding = "8px";
      headRow.appendChild(th);
    });

    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    todos.forEach(todo => {
      const row = document.createElement("tr");

      const idTd = document.createElement("td");
      idTd.textContent = todo.id;

      const titleTd = document.createElement("td");
      titleTd.textContent = todo.title;

      const commentTd = document.createElement("td");
      commentTd.textContent = todo.comments;

      const statusTd = document.createElement("td");
      statusTd.textContent = todo.status;

      [idTd, titleTd, commentTd, statusTd].forEach(td => {
        td.style.padding = "8px";
        row.appendChild(td);
      });

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    container.appendChild(table);

  } catch (err) {
    console.log(err);
  }
}

const btn = document.getElementById("todoBtn");
btn.addEventListener("click", getTodos);