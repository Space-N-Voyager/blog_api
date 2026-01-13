import { fetchPublishedPosts } from "./api.js";

const container = document.getElementById("posts-container");

async function loadPosts() {
  try {
    const posts = await fetchPublishedPosts();

    if(posts.length === 0) {
      container.innerHTML = "<p>No posts yet.</p>"
      return;
    }

    container.innerHTML = "";

    posts.forEach(post => {
      const postDiv = document.createElement("div");
      postDiv.classList.add("post-card");

      postDiv.innerHTML = `
        <h2>${post.title}</h2>
        <p>${post.content.substring(0, 150)}...</p>
        <a href="post.html?id=${post.id}">Read more</a>
      `;

      container.appendChild(postDiv);
    });

  } catch (err) {
    container.innerHTML = "<p>Error loading posts.</p>";
    console.log(err);
  }
}


loadPosts();