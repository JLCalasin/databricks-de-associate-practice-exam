# Databricks Practice Exam — Project Guide

This is a static browser-based practice exam based on questionnaires and answer from an existing repository of 'https://github.com/strat-training/databricks-de-associate-certification' . It requires no server, build tools, or installation. Keep the folder structure intact and open `index.html` in a modern browser.

## Folder structure

```text
Databricks-Practice-Exam/
├── index.html   # Main page; connects all files
├── css/
│   └── styles.css                  # Colors, layout, typography, responsive styling
├── js/
│   └── app.js                      # Exam behavior, navigation, scoring, review
├── questions/
│   └── question-bank.js            # Question text and A/B/C/D choices only
├── answers/
│   └── answer-key.js               # Correct answer letters, explanations, source links
└── README.md                       # This guide
```

## How the files connect

The brand name in the top-left header is a home link. Selecting it returns to the setup screen.

The main HTML references the files in this order:

1. `css/styles.css` for the design.
2. `questions/question-bank.js` to load the questions.
3. `answers/answer-key.js` to load answer letters and explanations.
4. `js/app.js` to run the exam after the question and answer data are available.

**Do not rename or move folders unless you also update the paths in the HTML file.** Keep all folders beside the main HTML file.

## Run the website

1. Extract the ZIP package.
2. Make sure the folders `css`, `js`, `questions`, and `answers` are beside `index.html`.
3. Open `index.html` in Chrome, Edge, Firefox, or another modern browser.
4. If you update a file, save it and refresh the browser.

## Where to edit

### Change the design — `css/styles.css`

Edit colors, fonts, spacing, borders, buttons, cards, and mobile layout here. The `:root` section near the top contains shared color variables.

### Add or edit question text — `questions/question-bank.js`

Each question has an ID, domain, title, exam weight, question text, and four choices. Example structure:

```js
{
  id: "D1-001",
  domain: 1,
  domainTitle: "Databricks Intelligence Platform",
  weight: "6%",
  question: "Your question text goes here",
  choices: {
    A: "First choice",
    B: "Second choice",
    C: "Third choice",
    D: "Fourth choice"
  }
}
```

Keep choice labels exactly `A`, `B`, `C`, and `D`. The display order is fixed to A, B, C, D; the question sequence can still be randomized.

### Change correct answers and explanations — `answers/answer-key.js`

This file is separate from the question bank. The question ID is the key that connects the two files. Example:

```js
"D1-001": {
  answer: "C",
  explanation: "Why option C is correct.",
  source: "https://example.com/reference"
}
```

When adding a question, add a matching answer-key entry with the **same ID**. The `answer` value must be one of `A`, `B`, `C`, or `D`. Keep the explanation and source inside that question's answer-key entry.

### Change how the exam works — `js/app.js`

This file controls the exam setup, random question order, answer selection, navigation, flagging, submission, scoring, results, and answer review. Edit this file only when you want to change the app's behavior.

### Change the page title or file paths — `index.html`

The main HTML contains the page structure and references the CSS, question bank, answer key, and app JavaScript. If you rename a file or folder, update its corresponding `href` or `src` path here.

## Important rules when adding questions

1. Give every question a unique ID, such as `D2-033`.
2. Add the question and choices to `questions/question-bank.js`.
3. Add the matching ID and correct answer to `answers/answer-key.js`.
4. Make sure the correct answer letter matches the intended choice.
5. Do not leave trailing commas or missing quotes/brackets.
6. Keep the four choice labels in A/B/C/D order.
7. Test the new question in the browser and submit a session to verify scoring and review.

## Current exam behavior

- 150 questions across 7 domains.
- Question order is randomized for each session.
- Answer choices always appear in A, B, C, D order.
- Answers and explanations are hidden until the session is submitted.
- You can navigate, change selections, and flag questions before submitting.
- Results include score, domain breakdown, and answer explanations.
- Best scores are saved in the current browser using `localStorage`.

## Important security note

Separating `answers/answer-key.js` keeps the answer key organized and out of the main HTML, but it does **not** make the answers secret. Because this is a static website, anyone with access to the files or browser developer tools can open the answer-key file. Do not use this setup for a secure, proctored exam. Hiding answers until submission is a user-interface feature, not server-side protection.

## Troubleshooting

- **Page looks unstyled:** confirm `css/styles.css` exists at that exact path.
- **Questions do not load:** confirm `questions/question-bank.js` is present and loaded before `js/app.js`.
- **Scoring or answer review fails:** confirm each question ID has a matching entry in `answers/answer-key.js`.
- **Buttons do not work:** open browser developer tools (usually F12) and check the Console for JavaScript errors.
- **File not found errors:** keep the folder names and file names exactly as shown above.

Make a backup of the whole project folder before making major changes.


## Question bank organization

Questions are separated by domain in `questions/domains/`:

- `domain-1.js` — Databricks Intelligence Platform
- `domain-2.js` — Data Ingestion and Loading
- `domain-3.js` — Data Transformation and Modeling
- `domain-4.js` — Working with Lakeflow Jobs
- `domain-5.js` — Implementing CI/CD
- `domain-6.js` — Troubleshooting, Monitoring, and Optimization
- `domain-7.js` — Governance and Security

`questions/question-bank.js` is the central reference file. It combines the seven domain arrays into `BANK`, which the exam application uses. The HTML loads the domain files first, then `question-bank.js`, then the answer key and application script. Edit the appropriate domain file when changing questions, and keep question IDs aligned with `answers/answer-key.js`.

