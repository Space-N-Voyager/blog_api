const API_BASE_URL = "http://localhost:3000";

export async function loginAdmin(credentials) {
  const res = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials)
  });

  if(!res.ok) {
    throw new Error("Invalid login");
  }


  return res.json();
}

function getToken() {
  return localStorage.getItem("adminToken");
}

export async function fetchAllPosts() {
  const res = await fetch(`${API_BASE_URL}/posts/all`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  if(!res.ok) {
    throw new Error("Unauthorized");
  }

  return res.json();
}


export async function togglePublish(postId, publish) {
  const res = await fetch(
    `${API_BASE_URL}/posts/${postId}/${publish ? "publish" : "unpublish"}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );

  if(!res.ok) {
    throw new Error("Failed to update post");
  }

  return res.json();
}

export async function createPost(post) {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(post)
  });

  if(!res.ok) {
    throw new Error("Failed to create post");
  }

  return res.json();
}

export async function fetchPostById(id) {
  const res = await fetch(`${API_BASE_URL}/posts/${id}`);

  if(!res.ok) throw new Error("Failed to fetch post");

  return res.json();
}


export async function updatePost(id, data) {
  const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(data)
  });

  if(!res.ok) throw new Error("Failed to update post");
}

export async function deletePost(id) {
  const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  if(!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }
}