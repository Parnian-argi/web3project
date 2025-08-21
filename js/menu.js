import axios from "axios";
import { BASEURL } from "./utils";
const menuEL = document.getElementById("menuEL")

async function get (url) {
    try {
        const res  = await axios.get(url);
        const { data : {data} } = res;
        data.forEach((el) => {
            renderMenu(el);
        });

    } catch {}
}

function renderMenu(data){
    menuEL.insertAdjacentHTML("beforeend",`<li><a href="${data.url}">${data.title}</a></li>`

    );
}

function menu() {
    get(`${BASEURL}/api/menus?fields[0]=title&fields[1]=yrl`);
}

export default menu;




async function loadMenu() {
  const response = await fetch("http://localhost:1337/api/menus");
  const data = await response.json();
  const menus = data.data;

  const menuContainer = document.getElementById("menu");

  menus.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.attributes.title;

    const editBtn = document.createElement("button");
    editBtn.textContent = "ویرایش";
    editBtn.onclick = () => editMenu(item.id, item.attributes.title);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "حذف";
    deleteBtn.onclick = () => deleteMenu(item.id);

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    menuContainer.appendChild(li);
  });
}


async function editMenu(id, currentTitle) {
  const newTitle = prompt("عنوان جدید منو:", currentTitle);
  if (!newTitle) return;

  await fetch(`http://localhost:1337/api/menus/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: { title: newTitle } })
  });

  location.reload();
}

async function deleteMenu(id) {
  await fetch(`http://localhost:1337/api/menus/${id}`, {
    method: "DELETE"
  });

  location.reload();
}



async function addMenu(title) {
  await fetch("http://localhost:1337/api/menus", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: { title } })
  });

  location.reload();
}
