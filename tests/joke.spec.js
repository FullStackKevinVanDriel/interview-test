import { test, expect } from "@playwright/test";

// Mock joke responses
const mockJokes = [
  {
    id: "1",
    joke: "Why don't scientists trust atoms? Because they make up everything!",
  },
  {
    id: "2",
    joke: "I'm reading a book about anti-gravity. It's impossible to put down!",
  },
  {
    id: "3",
    joke: "Why did the scarecrow win an award? He was outstanding in his field!",
  },
];

test.describe("Dad Jokes App", () => {
  test.beforeEach(async ({ page }) => {
    // Mock the API endpoint
    let callCount = 0;
    await page.route("/api/joke", async (route) => {
      const joke = mockJokes[callCount % mockJokes.length];
      callCount++;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(joke),
      });
    });
  });

  test("page loads with title and button", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1")).toHaveText("Dad Jokes");
    await expect(page.locator("#joke-btn")).toHaveText(
      "Press Here for Random Joke",
    );
  });

  test("loads a joke on page load", async ({ page }) => {
    await page.goto("/");

    const jokeText = page.locator("#joke-text");
    await expect(jokeText).toHaveText(mockJokes[0].joke);
  });

  test("clicking button fetches a new joke", async ({ page }) => {
    await page.goto("/");

    const jokeText = page.locator("#joke-text");
    await expect(jokeText).toHaveText(mockJokes[0].joke);

    await page.click("#joke-btn");
    await expect(jokeText).toHaveText(mockJokes[1].joke);

    await page.click("#joke-btn");
    await expect(jokeText).toHaveText(mockJokes[2].joke);
  });

  test("joke box is visible", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#joke-box")).toBeVisible();
  });

  test("handles API error gracefully", async ({ page }) => {
    // Override with error response
    await page.route("/api/joke", async (route) => {
      await route.fulfill({ status: 500 });
    });

    await page.goto("/");

    const jokeText = page.locator("#joke-text");
    await expect(jokeText).toHaveText("Could not load joke. Try again!");
  });
});
