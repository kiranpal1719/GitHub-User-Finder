// Search Section
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("search-btn");

// Main Containers
const profileContainer = document.getElementById("profile-container");
const errorContainer = document.getElementById("error-container");

// Profile Info
const photo = document.getElementById("photo");
const nameEl = document.getElementById("name");
const usernameEl = document.getElementById("username");
const bio = document.getElementById("bio");
const locationEl = document.getElementById("location");
const joinedDate = document.getElementById("joined-date");
const profileLink = document.getElementById("profile-link");

// Stats
const followers = document.getElementById("followers");
const following = document.getElementById("following");
const reposCount = document.getElementById("repos");

// Additional Info
const company = document.getElementById("company");
const blog = document.getElementById("blog");
const twitter = document.getElementById("twitter");

const blogContainer = document.getElementById("blog-container");
const twitterContainer = document.getElementById("twitter-container");

// Repositories Section
const reposContainer = document.getElementById("repos-container");

// Events
searchBtn.addEventListener("click", searchUser);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchUser();
  }
});

// Search User
async function searchUser() {
  const username = searchInput.value.trim();

  if (!username) {
    alert("Please enter a username");
    return;
  }

  try {
    profileContainer.classList.add("hidden");
    errorContainer.classList.add("hidden");

    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("User not found");
    }

    const userData = await response.json();

    console.log(userData);

    displayUserData(userData);

    await fetchRepositories(userData.repos_url);

  } catch (error) {
    console.log(error);
    showError();
  }
}

// Fetch Repositories
async function fetchRepositories(reposUrl) {
  reposContainer.innerHTML ='<div class="loading-repos">Loading repositories...</div>';

  try {
    const response = await fetch(reposUrl);
    const repoData = await response.json();

    displayRepos(repoData);

  } catch (error) {
    reposContainer.innerHTML =`<div class="no-repos">${error.message}</div>`;
  }
}

// Display Repositories
function displayRepos(repos) {

  if (repos.length === 0) {
    reposContainer.innerHTML ='<div class="no-repos">No repositories found</div>';
    return;
  }

  reposContainer.innerHTML = "";

  repos.forEach((repo) => {

    const repoCard = document.createElement("div");
    repoCard.className = "repo-card";

    const updatedAt = formatDate(repo.updated_at);

    repoCard.innerHTML = `
      <a href="${repo.html_url}" target="_blank" class="repo-name">
        <i class="fas fa-code-branch"></i>
        ${repo.name}
      </a>

      <p class="repo-description">
        ${repo.description || "No description available"}
      </p>

      <div class="repo-meta">

        ${
          repo.language
            ? `<div class="repo-meta-item"><i class="fas fa-circle"></i>${repo.language}</div>`: ""
        }

        <div class="repo-meta-item">
        <i class="fas fa-star"></i>${repo.stargazers_count}
        </div>

        <div class="repo-meta-item">
          <i class="fas fa-code-fork"></i>
          ${repo.forks_count}
        </div>

        <div class="repo-meta-item">
          <i class="fas fa-history"></i>
          ${updatedAt}
        </div>

      </div>
    `;

    reposContainer.appendChild(repoCard);
  });
}

// Display User Data
function displayUserData(user) {

  photo.src = user.avatar_url;

  nameEl.textContent = user.name || user.login;

  usernameEl.textContent = `@${user.login}`;

  bio.textContent = user.bio || "No bio available";

  locationEl.textContent =
    user.location || "Not specified";

  joinedDate.textContent =
    formatDate(user.created_at);

  profileLink.href = user.html_url;

  followers.textContent = user.followers;

  following.textContent = user.following;

  reposCount.textContent = user.public_repos;

  company.textContent =
    user.company || "Not specified";

  // Blog
  if (user.blog) {

    blog.textContent = user.blog;

    blog.href = user.blog.startsWith("http")
      ? user.blog
      : `https://${user.blog}`;

  } else {

    blog.textContent = "No Website";
    blog.href = "#";
  }

  // Twitter
  if (user.twitter_username) {

    twitter.textContent =`@${user.twitter_username}`;

    twitter.href =`https://twitter.com/${user.twitter_username}`;

  } else {

    twitter.textContent = "No Twitter";
    twitter.href = "#";
  }

  blogContainer.style.display = "flex";
  twitterContainer.style.display = "flex";

  profileContainer.classList.remove("hidden");
}

// Format Date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString();
}

// Error
function showError() {
  errorContainer.classList.remove("hidden");
  profileContainer.classList.add("hidden");
}