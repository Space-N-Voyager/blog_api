const API_BASE_URL = "http://localhost:3000"

export async function fetchPublishedPosts() {
  const res = await fetch(`${API_BASE_URL}/posts`);

  if(!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export async function fetchPostById(postId) {
  const res = await fetch(`${API_BASE_URL}/posts/${postId}`);
  if(!res.ok) {
    throw new Error("Post not found");
  }

  return res.json();
}

export async function submitComment(postId, data) {
  const res = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if(!res.ok) {
    throw new Error("Failed to submit comment");
  }

  return res.json();
}