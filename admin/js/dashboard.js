import { fetchAllPosts, togglePublish, createPost, deletePost } from "./api.js";

const postsContainer = document.getElementById("posts-container");
const logoutBtn = document.getElementById("logout-btn");


const token = localStorage.getItem("adminToken");
if(!token) {
  window.location.href = "login.html";
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("adminToken");
  window.location.href = "login.html";
});

async function loadPosts() {
  try {
    const posts = await fetchAllPosts();
    renderPosts(posts);
  } catch(err) {
    console.error(err);
    window.location.href = "login.html";
  }
}

function renderPosts(posts) {
  if(posts.length === 0) {
    postsContainer.innerHTML = "<p>No posts yet.</p>";
    return;
  }

  postsContainer.innerHTML = "";

  posts.forEach(post => {
    const div = document.createElement("div");
    div.classList.add("post-card");

    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>Status: <strong>${post.published ? "Published " : "Draft"}</strong></p>
      <button data-id="${post.id}" data-action="toggle">
        ${post.published ? "Unpublish" : "Publish"}
      </button>
      <button data-id="${post.id}" data-action="edit">Edit</button>
      <button data-id="${post.id}" data-action="delete">Delete</button>
    `;

    // const btn = div.querySelector("button");
    // btn.addEventListener("click", async () => {
    //   try {
    //     await togglePublish(post.id, !post.published);
    //     loadPosts();
    //   } catch (err) {
    //     alert("Action failed");
    //   }
    postsContainer.appendChild(div);
    });
}

postsContainer.addEventListener("click", async(e) => {
  const btn = e.target;
  if(!btn.dataset.action) return;

  const postId = btn.dataset.id;

  if(btn.dataset.action === "toggle") {
    try {
      await togglePublish(postId);
      loadPosts();
    } catch (err) {
      alert("Action failed");
    }
  }

  if(btn.dataset.action === "edit") {
    window.location.href = `edit-post.html?id=${postId}`;
  }

  if(btn.dataset.action === "delete") {
    const confirmDelete = confirm("Are you sure? This action cannot be undone.");

    if(!confirmDelete) return;

    try {
      await deletePost(postId);
      loadPosts();
    } catch (err) {
      alert("Failed to delete post");
    }
  }
});

loadPosts();

const form = document.getElementById("create-post-form");
const statusText = document.getElementById("post-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();

  if(!title || !content) {
    statusText.textContent = "All fields are required.";
    return;
  }

  try {
    statusText.textContent = "Creating post...";

    await createPost({ title, content });

    statusText.textContent = "Post created (draft).";
    form.reset();
    loadPosts();
  } catch (err) {
    statusText.textContent = "Failed to create post.";
    console.error(err);
  }
});