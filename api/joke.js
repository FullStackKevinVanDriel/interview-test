export default async function handler(req, res) {
  try {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: { Accept: "application/json" },
    });
    const data = await response.json();
    res.status(200).json({ joke: data.joke });
  } catch {
    res.status(500).json({ error: "Failed to fetch joke" });
  }
}
