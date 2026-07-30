# 🚀 SpecLearn - Accessible Space Learning Portal

> **"Empowering Every Child to Reach for the Stars"** ✨

SpecLearn is a next-generation, fully accessible online learning platform designed specifically for children with diverse learning needs and disabilities. Blending an immersive **Space Theme** with cutting-edge **Artificial Intelligence**, SpecLearn makes education inclusive, engaging, and interactive.

---

## 🌟 Core Features

* **🤖 Real-Time AI Tutor (Gemini Powered):** 
  * Integrated directly with the Google Gemini API to give students instant, 24/7 answers to math, science, and grammar questions.
  * Features a smart hybrid fallback system that seamlessly switches to an offline mode if network security or API configurations require it.
* **🎓 Scholarship & Dynamic Pricing System:**
  * Interactive examination hub built right into the dashboard.
  * Students take a merit test, and their **score percentage directly dictates their fee discount** (e.g., 90% score = 90% fee waiver).
* **🔒 Secure Access Control & Locking Hub:**
  * Advanced dashboard state management. Core learning modules (Study Materials, AI Tutor, Assignments) remain locked until the scholarship assessment and enrollment process are finalized.
* **♿ Accessibility-First Design:**
  * Built to accommodate visual, hearing, motor, and cognitive disabilities with high-contrast UI, screen-reader-friendly attributes, and specialized subcategory options.
* **🌌 Immersive Space-Tech UI:**
  * Custom dynamic starfield generator, floating animated planets, interactive nebulae, and high-performance glassmorphism styling using pure HTML5, CSS3, and Vanilla JavaScript.

---

## 📂 Project Architecture

```text
SpecLearn/
│
├── index.html            # Authentication Portal (Login & Registration)
├── dashboard.html        # Main Student Hub (Access Control & Scholarship Exam)
├── ai tutor.html         # Gemini-Powered AI Assistant Interface
├── study materials.html  # Adaptive Learning Library (Locked until unlocked)
├── assignments.html      # Task Submission & Grading Hub
├── forums.html           # Community Discussion Board
├── wellbeing.html        # Mental Health & Relaxation Portal
└── assets/               # Logos, images, and styling resources
🛠️ Tech Stack
Frontend: HTML5, CSS3 (Custom Grid, Glassmorphism, Keyframe Animations), Modern JavaScript (ES6+).

Intelligence: Google Gemini 1.5 Flash API.

State Management: HTML5 localStorage for secure session tracking and user profile persistence.

Design System: WCAG AAA Compliant high-contrast color palettes and responsive mobile layouts.

⚙️ Local Setup & Installation
Clone the repository:

Bash
git clone [https://github.com/dakshu180/SpecLearn.git](https://github.com/dakshu180/SpecLearn.git)
Navigate to the project directory:

Bash
cd SpecLearn
Configure the AI Tutor API Key:

Open ai tutor.html in your text editor.

Locate the API_KEY variable inside the <script> tag:

JavaScript
const API_KEY = "YOUR_GEMINI_API_KEY_HERE";
Paste your free Google AI Studio API key inside the quotes.

Run the Project:

Open index.html directly in any modern web browser or launch it using VS Code's Live Server extension.

🎯 How It Works for Students
Register / Login: Create an account specifying your class, education board, and unique accessibility requirements.

Dashboard Entry: Upon first login, core study modules are locked.

Scholarship Assessment: Click "Take Scholarship Exam" on the dashboard to test your knowledge.

Instant Discount: Based on your score, your annual fees are dynamically discounted. Complete the secure checkout simulation to instantly unlock your complete learning universe! 🚀

🛡️ License & Acknowledgements
Developed with passion by Daksh Jain as an inclusive educational initiative.
SpecLearn © 2026 - All Rights Reserved.


---

Isko save karke ab apne terminal mein wahi purana command chala do:
```bash
git add .
git commit -m "Add epic comprehensive README.md"
git push -u origin main --force
