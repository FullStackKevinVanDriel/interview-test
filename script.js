// Apply config to DOM and CSS
document.getElementById("title").textContent = CONFIG.TITLE;
document.getElementById("joke-btn").textContent = CONFIG.BUTTON_TEXT;
document.title = CONFIG.TITLE;

document.documentElement.style.setProperty("--color-bg", CONFIG.COLOR_BG);
document.documentElement.style.setProperty(
  "--color-button-bg",
  CONFIG.COLOR_BUTTON_BG,
);
document.documentElement.style.setProperty(
  "--color-button-text",
  CONFIG.COLOR_BUTTON_TEXT,
);
document.documentElement.style.setProperty(
  "--color-joke-text",
  CONFIG.COLOR_JOKE_TEXT,
);

// Fetch jokes
const jokeText = document.getElementById("joke-text");
const jokeBtn = document.getElementById("joke-btn");

async function fetchJoke() {
  jokeText.textContent = "Loading...";

  try {
    const response = await fetch(CONFIG.API_URL, {
      headers: { Accept: "application/json" },
    });
    const data = await response.json();
    jokeText.textContent = data.joke;
  } catch {
    jokeText.textContent = "Could not load joke. Try again!";
  }
}

jokeBtn.addEventListener("click", fetchJoke);
fetchJoke();
