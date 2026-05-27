# ANSWERS.md — Tip Calculator

## 1. How to run the project

To run this project locally:

1.⁠ ⁠Install dependencies:
```bash
npm install
2.⁠ ⁠Start the development server:
~bash
npm run dev
3.⁠ ⁠Open in browser:
 http://localhost:5173

No extra setup is required.

⸻

2.⁠ ⁠Stack & design choices

I used React with TypeScript because it makes state management predictable and helps avoid errors in numeric calculations like bill amount, tip percentage, and number of people.

Key design decisions:

1.⁠ ⁠Single-screen layout
I kept the entire app on one screen with inputs at the top and results below. This makes it simple and fast to use as a calculator without navigation.

2.⁠ ⁠Live updating calculations
All values update instantly as the user types, without needing a calculate button. This improves user experience and makes the app feel responsive.

⸻

3.⁠ ⁠Responsive & accessibility

On mobile devices (360px width), the layout stacks vertically so all inputs are easy to read and interact with. On larger screens (1440px), the content is centered with a fixed width for better readability.

Accessibility consideration:

All form inputs use proper labels so they can be understood by screen readers.

One limitation:

I did not implement ARIA live regions for dynamic result updates. This would improve screen reader feedback for changing values.

⸻

4.⁠ ⁠AI usage

I used AI (ChatGPT) to help generate the initial structure of the React app and basic calculation logic.

What I modified:

•⁠  ⁠Added preset tip buttons (10%, 15%, 20%)
•⁠  ⁠Improved validation for invalid and empty inputs
•⁠  ⁠Added reset functionality
•⁠  ⁠Improved UI behavior so inputs update smoothly

⸻

5.⁠ ⁠Honest gap

The app is fully functional but the UI is not highly polished.

Improvements I would make with more time:

•⁠  ⁠Split the app into reusable components
•⁠  ⁠Improve spacing, typography, and visual design
•⁠  ⁠Add more refined mobile-first styling
•⁠  ⁠Improve accessibility using ARIA live regions for results
