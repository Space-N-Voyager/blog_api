import { fetchPostById, updatePost } from "./api.js";

const form = document.getElementById("edit-post-form");
const statusText = document.getElementById("status");

const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

const token = localStorage.getItem("adminToken");
if(!token || !postId) {
  window.location.href = "login.html";
}

loadPost();
 
async function loadPost() {
  try {
    const post = await fetchPostById(postId);

    document.getElementById("title").value = post.title;
    document.getElementById("content").value = post.content;
  } catch (err) {
    statusText.textContent = "Failed to load post.";
    console.log(err);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();

  if(!title || !content) {
    statusText.textContent = "All fields are required";
    return;
  }

  try {
    statusText.textContent = "Updating post...";

    await updatePost(postId, { title, content });

    statusText.textContent = "Post updated successfully";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);
  } catch (err) {
    statusText.textContent = "Update failed";
    console.error(err);
  } 
})