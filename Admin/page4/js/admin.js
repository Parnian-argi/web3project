window.onload = async function () {
  const token = localStorage.getItem("jwt");
  const usersContainer = document.querySelector(".users-container");

  try {
    const response = await fetch("http://localhost:1337/api/users", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const users = await response.json();

    usersContainer.innerHTML = "<h2>کاربرها</h2>";
    users.forEach(user => {
      const div = document.createElement("div");
      div.className = "user";
      div.textContent = user.username;
      usersContainer.appendChild(div);
    });
  } catch (error) {
    usersContainer.innerHTML += "<p>خطا در دریافت اطلاعات کاربران</p>";
    console.error(error);
  }
};


async function deleteUser(userId) {
  const token = localStorage.getItem("jwt");

  try {
    const response = await fetch(`http://localhost:1337/api/users/${userId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.ok) {
      alert("کاربر حذف شد!");
      location.reload();
    } else {
      alert("خطا در حذف کاربر");
    }
  } catch (error) {
    console.error(error);
  }
}


async function loadRoutes() {
  const token = localStorage.getItem("jwt");
  const routesContainer = document.querySelector(".url-container");

  try {
    const response = await fetch("http://localhost:1337/api/routes", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    const routes = data.data;

    routesContainer.innerHTML = "<h2>مسیرها</h2>";
    routes.forEach(route => {
      const div = document.createElement("div");
      div.className = "url";
      div.textContent = route.attributes.title;

      // دکمه ویرایش
      const editBtn = document.createElement("button");
      editBtn.textContent = "ویرایش";
      editBtn.className = "edit";
      editBtn.onclick = () => editRoute(route.id, route.attributes.title);

      // دکمه حذف
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "حذف";
      deleteBtn.className = "delete";
      deleteBtn.onclick = () => deleteRoute(route.id);

      div.appendChild(editBtn);
      div.appendChild(deleteBtn);
      routesContainer.appendChild(div);
    });
  } catch (error) {
    routesContainer.innerHTML += "<p>خطا در دریافت مسیرها</p>";
    console.error(error);
  }
}


async function editRoute(id, currentTitle) {
  const newTitle = prompt("عنوان جدید مسیر:", currentTitle);
  if (!newTitle) return;

  const token = localStorage.getItem("jwt");

  try {
    const response = await fetch(`http://localhost:1337/api/routes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        data: { title: newTitle }
      })
    });

    if (response.ok) {
      alert("ویرایش موفق!");
      location.reload();
    } else {
      alert("خطا در ویرایش");
    }
  } catch (error) {
    console.error(error);
  }
}

async function deleteRoute(id) {
  const token = localStorage.getItem("jwt");

  try {
    const response = await fetch(`http://localhost:1337/api/routes/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.ok) {
      alert("مسیر حذف شد!");
      location.reload();
    } else {
      alert("خطا در حذف مسیر");
    }
  } catch (error) {
    console.error(error);
  }
}

loadRoutes();
