const JOKE_API_URL = "https://official-joke-api.appspot.com/random_joke";

const jokeContentEl = document.getElementById("joke-content");
const jokeStatusEl = document.getElementById("joke-status");
const jokeButtonEl = document.getElementById("joke-button");

async function fetchRandomJoke() {
  setLoading(true);

  try {
    const response = await fetch(JOKE_API_URL, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    if (!data || !data.setup || !data.punchline) {
      throw new Error("Unexpected API response");
    }

    renderJoke(data.setup, data.punchline);
  } catch (error) {
    console.error("Error fetching joke:", error);
    renderError(
      "We couldn’t reach the joke server. Please check your connection and try again."
    );
  } finally {
    setLoading(false);
  }
}

function renderJoke(setup, punchline) {
  // Trigger re-animation by resetting content
  jokeContentEl.innerHTML = "";

  const setupEl = document.createElement("p");
  setupEl.className = "joke-setup";
  setupEl.textContent = setup;

  const punchlineEl = document.createElement("p");
  punchlineEl.className = "joke-punchline";
  punchlineEl.textContent = punchline;

  jokeContentEl.appendChild(setupEl);
  jokeContentEl.appendChild(punchlineEl);

  // Re-trigger fade-in animation
  jokeContentEl.style.animation = "none";
  // Force reflow
  // eslint-disable-next-line no-unused-expressions
  jokeContentEl.offsetHeight;
  jokeContentEl.style.animation = "";
}

function renderError(message) {
  jokeContentEl.innerHTML = "";

  const errorEl = document.createElement("p");
  errorEl.className = "joke-error";
  errorEl.textContent = message;

  jokeContentEl.appendChild(errorEl);

  jokeContentEl.style.animation = "none";
  // eslint-disable-next-line no-unused-expressions
  jokeContentEl.offsetHeight;
  jokeContentEl.style.animation = "";
}

function setLoading(isLoading) {
  if (isLoading) {
    jokeStatusEl.style.visibility = "visible";
    jokeButtonEl.disabled = true;
  } else {
    jokeStatusEl.style.visibility = "hidden";
    jokeButtonEl.disabled = false;
  }
}

// Attach event listeners
jokeButtonEl.addEventListener("click", () => {
  fetchRandomJoke();
});

// Initial load
fetchRandomJoke();

