const baseUrl = "http://localhost:3000/";

async function GetUsers() {
    try {
        const res = await fetch(baseUrl + "users");
        const data = await res.json();
        const container = document.querySelector(".containerusers");
        if (container) {
            container.innerHTML = "";
        }
        length = data.length;
        data.forEach(user => {
            const card = document.createElement("div");
            card.className = "carduser";
            card.innerHTML = `
                <img src="${user.img}" alt="${user.name}" />
                <div class="carduser-content">
                    <h2>${user.name}</h2>
                    <div class="carduser-meta">
                        <span><i class="fas fa-birthday-cake"></i> ${user.age} years</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${user.city}</span>
                    </div>
                    <p>Professional user profile card with complete information.</p>
                    <button class="deletebutton" onclick="DeleteUsers('${user.id}')">Delete User</button>

                </div>
            `;
            if (container) {
                container.appendChild(card);
            }
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        const container = document.querySelector(".containerusers");
        if (container) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #64748b;">Unable to load users. Please check your server connection.</p>';
        }
    }
}


if (document.querySelector('.containerusers')) {
    GetUsers();
}
async function PostUsers() {
    try {
        const addedUser = {

            name: document.getElementById("name").value,
            age: parseInt(document.getElementById("age").value),
            city: document.getElementById("city").value,
            img: document.getElementById("img").value,
        };
        const res = await fetch(baseUrl + "users", {
            method: "POST",
            body: JSON.stringify(addedUser),
        });
        const data = await res.json();
        alert("User added successfully!");
        document.getElementById("userForm").reset();
        document.querySelector(".containerusers").innerHTML = "";
        const container = document.querySelector(".containerusers");
        if (container) container.innerHTML = "";
        await GetUsers();
    } catch (error) {
        console.error("Error adding user:", error);

    }
}

const userForm = document.getElementById("userForm");
if (userForm) {

    userForm.addEventListener("submit", function (e) {
        e.preventDefault();
        PostUsers();
    });

}
async function DeleteUsers(id) {

    try {
        const res = await fetch(baseUrl + "users/" + id, {
            method: "DELETE",
        });
        alert("User deleted successfully!");
        document.querySelector(".containerusers").innerHTML = "";

        GetUsers();
    } catch (error) {
        console.error("Error deleting user:", error);
        alert("Please try again.");
    }
}


async function GetPosts() {
    try {
        const res = await fetch("http://localhost:3000/posts");
        const data = await res.json();
        const container = document.querySelector(".container-posts");
        if (container) {

            container.innerHTML = "";
        }
        data.forEach(post => {
            const card = document.createElement("div");
            card.className = "cardpost";
            card.innerHTML = `
                <img src="${post.img}" />
                <div class="cardpost-content">
                    <h2>${post.title}</h2>
                    <div class="cardpost-meta">
                        <span><i class="fas fa-user"></i> ${post.author}</span>
                        <span><i class="fas fa-hashtag"></i> Post #${post.id}</span>
                    </div>
                    <p>Engaging content shared by ${post.author}.</p>
                    <div class="cardpost-actions">
                        <button class="deletebutton" onclick="DeletePost('${post.id}')">Delete</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error("Error fetcing posts:", error);
        const container = document.querySelector(".container-posts");
        if (container) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #64748b;">Unable to load posts. Please check your server connection.</p>';
        }
    }
}

if (document.querySelector('.container-posts')) {
    GetPosts();
}



async function DeletePost(id) {

    try {
        const res = await fetch(baseUrl + "posts/" + id, {
            method: "DELETE",
        });

        alert("Post deleted successfully!");
        const container = document.querySelector('.container-posts');
            if (container) {
                container.innerHTML = '';
                await GetPosts();
            }
        } catch (error) {
            console.error("Error deleting post:", error);
        }
    }

async function AddPost() {
    try {
        const newPost = {
            title: document.getElementById("title").value,
            author: document.getElementById("author").value,
            img: document.getElementById("imgpost").value,
        };
        const res = await fetch(baseUrl + "posts", {
            method: "POST",
            body: JSON.stringify(newPost),
        });
        if (!res.ok) throw new Error('Failed to create post');
        const data = await res.json();
        alert("Post published successfully!");
        document.getElementById("postForm").reset();
        window.location.href = 'posts.html';
    } catch (error) {
        console.error("Error adding post:", error);
        alert('Could not publish post.');
    }
}
postForm=document.getElementById("postForm")
if (postForm) {
    postForm.addEventListener("submit",function (e) {
        e.preventDefault()
        AddPost();
    })
}

