# Dad Jokes

A simple web app that fetches random dad jokes.

## Interview Questions

1. Why can't we get the application started without error?

2. When we do get it started, what is the next error, how do we detect, and where are the clues to fix it?

3. When we run tests, why do they fail? Assume the tests are correct and the code has errors.

4. It's possible that all things are corrected, but still the browser won't display the results. Why could this be and how to correct it?


## Prerequisites
- [Node.js](https://nodejs.org/) installed

## Setup
```bash
# 1. Install dependencies
npm install

# 2. Create the environment variables for the config file
cp .env.example .env
```

## Run
```bash
npm start
```
Then open http://localhost:3000 in your browser.

To stop the app, press `Ctrl+C` in the terminal.

## Test
```bash
npm test
```
Tests will run and exit automatically when complete.

To stop tests early, press `Ctrl+C`.

## Configuration
Edit `.env` to change settings. The `config.js` file is auto-generated from `.env` each time you run `npm start` or `npm test`.

## Files
```
index.html          Page
style.css           Styles
script.js           Frontend
generate-config.js  Reads .env, writes config.js
.env.example        Config template
tests/              Playwright tests
```

