import { test, expect } from "@playwright/test";

const mockJokes = [
  {
    joke: "Why don't scientists trust atoms? Because they make up everything!",
  },
  {
    joke: "I'm reading a book about anti-gravity. It's impossible to put down!",
  },
  {
    joke: "Why did the scarecrow win an award? He was outstanding in his field!",
  },
];

const EXPECTED_API_URL = "https://icanhazdadjoke.com/";

test.describe("Dad Jokes App", () => {
  test.beforeEach(async ({ page }) => {
    let callCount = 0;
    await page.route(EXPECTED_API_URL, async (route) => {
      const joke = mockJokes[callCount % mockJokes.length];
      callCount++;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(joke),
      });
    });
  });

  test("API URL is configured correctly", async ({ page }) => {
    await page.goto("/");
    const apiUrl = await page.evaluate(() => CONFIG.API_URL);
    expect(
      apiUrl,
      `API_URL should be "${EXPECTED_API_URL}" but was "${apiUrl}"`,
    ).toBe(EXPECTED_API_URL);
  });

  test("page loads with title and button", async ({ page }) => {
    await page.goto("/");

    const title = await page.locator("h1").textContent();
    expect(title, `Title should be "Dad Jokes" but was "${title}"`).toBe(
      "Dad Jokes",
    );

    const buttonText = await page.locator("#joke-btn").textContent();
    expect(
      buttonText,
      `Button should be "Press Here for Random Joke" but was "${buttonText}"`,
    ).toBe("Press Here for Random Joke");
  });

  test("colors are applied correctly", async ({ page }) => {
    await page.goto("/");

    const bgColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-bg")
        .trim(),
    );
    expect(
      bgColor,
      `Background color should be "#0057B8" but was "${bgColor}"`,
    ).toBe("#0057B8");

    const buttonBg = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-button-bg")
        .trim(),
    );
    expect(
      buttonBg,
      `Button background should be "#FFD700" but was "${buttonBg}"`,
    ).toBe("#FFD700");

    const buttonTextColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-button-text")
        .trim(),
    );
    expect(
      buttonTextColor,
      `Button text color should be "#0057B8" but was "${buttonTextColor}"`,
    ).toBe("#0057B8");
  });

  test("loads a joke on page load", async ({ page }) => {
    await page.goto("/");

    const jokeText = await page.locator("#joke-text").textContent();
    const expected = mockJokes[0].joke;
    expect(jokeText, `Joke should be "${expected}" but was "${jokeText}"`).toBe(
      expected,
    );
  });

  test("clicking button fetches a new joke", async ({ page }) => {
    await page.goto("/");

    const firstJoke = await page.locator("#joke-text").textContent();
    expect(
      firstJoke,
      `First joke should be "${mockJokes[0].joke}" but was "${firstJoke}"`,
    ).toBe(mockJokes[0].joke);

    await page.click("#joke-btn");

    const secondJoke = await page.locator("#joke-text").textContent();
    expect(
      secondJoke,
      `Second joke should be "${mockJokes[1].joke}" but was "${secondJoke}"`,
    ).toBe(mockJokes[1].joke);
  });

  test("joke box is visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#joke-box")).toBeVisible();
  });

  test("handles API error gracefully", async ({ page }) => {
    await page.route("https://icanhazdadjoke.com/", (route) =>
      route.fulfill({ status: 500 }),
    );
    await page.goto("/");

    const errorText = await page.locator("#joke-text").textContent();
    expect(
      errorText,
      `Error message should be "Could not load joke. Try again!" but was "${errorText}"`,
    ).toBe("Could not load joke. Try again!");
  });
});
