import { fetchPostById, submitComment } from './api.js';

const container = document.getElementById('post-container');
const commentsContainer = document.getElementById('comments-container');



const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

if(!postId) {
  container.innerHTML = "<p>Invalid post.</p>";
} else {
  loadPost(postId);
}

async function loadPost(id) {
  try {
    const post = await fetchPostById(id);

    container.innerHTML = `
      <h1>${post.title}</h1>
      <article>${post.content}</article>
    `;

    renderComments(post.comments || []);
  } catch(err) {
    container.innerHTML = "<p>Post not found.</p>"
    console.error(err);
  }
}

function renderComments(comments) {
  if(comments.length === 0) {
    commentsContainer.innerHTML = "<p> No comments yet.</p>";
    return;
  }

  commentsContainer.innerHTML = "";

  comments.forEach(comment => {
    const div = document.createElement("div");
    div.classList.add("comment");

    div.innerHTML = `
      <p><strong>${comment.username}</strong></p>
      <p>${comment.content}</p>
    `;

    commentsContainer.appendChild(div);
  });
}

const form = document.getElementById("comment-form");
const statusText = document.getElementById("comment-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  console.log("Submit clicked");


  const username = document.getElementById("username").value.trim();
  const content = document.getElementById("comment-content").value.trim();

  console.log({ username, content });
  if(!username || !content) {
    statusText.textContent = "All fields are required.";

    return;
  }

  try {
    statusText.textContent = "Submitting...";

    await submitComment(postId, { username, content });

    statusText.textContent = "Comment added!";

    form.reset();

    // Reload post to show new comment
    loadPost(postId);
  } catch (err) {
    statusText.textContent = "Failed to submit comment.";
    console.error(err);
  }
});