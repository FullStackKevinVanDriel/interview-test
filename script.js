const jokeText = document.getElementById("joke-text");
const jokeBtn = document.getElementById("joke-btn");

async function fetchJoke() {
  jokeText.textContent = "Loading...";

  try {
    const response = await fetch("/api/joke");
    const data = await response.json();
    jokeText.textContent = data.joke;
  } catch (err) {
    jokeText.textContent = "Could not load joke. Try again!";
  }
}

jokeBtn.addEventListener("click", fetchJoke);
fetchJoke();
