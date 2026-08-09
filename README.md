# ⚡ DevSpeed & Time Estimator

![DevSpeed Banner](https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200&auto=format&fit=crop&q=80)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A fast, lightweight, and interactive web tool that calculates the estimated time required to download files based on file size and internet connection speed.

Built with clean, vanilla HTML, CSS, and JavaScript.

---

## 🚀 Features

* **Flexible Units:** Convert file sizes seamlessly between **GB** and **MB**.
* **Accurate Speed Options:** Supports both **Mbps** (ISP network speed) and **MB/s** (actual download speed).
* **Precise Time Breakdown:** Parses total seconds directly into **Hours, Minutes, and Seconds** using exact mathematical modulo operations.
* **Responsive UI:** Clean, modern interface designed for both mobile and desktop screens.

---

## 🧮 How It Works (The Math)

The calculator standardizes all inputs before deriving the total time:

1. **File Size Normalization:**
   $$\text{File}_{MB} = \text{File}_{GB} \times 1024$$

2. **Download Speed Normalization:**
   $$\text{Speed}_{MB/s} = \frac{\text{Speed}_{Mbps}}{8}$$

3. **Time Calculation & Breakdown:**
   $$\text{Total Seconds} = \frac{\text{File}_{MB}}{\text{Speed}_{MB/s}}$$
   * **Hours:** $\lfloor \text{Total Seconds} \div 3600 \rfloor$
   * **Minutes:** $\lfloor (\text{Total Seconds} \bmod 3600) \div 60 \rfloor$
   * **Seconds:** $\lfloor \text{Total Seconds} \bmod 60 \rfloor$

---

## 🛠️ Built With

* **HTML5** – Semantic markup and dynamic forms.
* **CSS3** – Modern layout & sleek styling.
* **JavaScript (ES6+)** – Real-time DOM manipulation & mathematical computations.

---

## 🖥️ Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://your-project-name.vercel.app)

---

## 🚀 Getting Started

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/devspeed-time-estimator.git](https://github.com/your-username/devspeed-time-estimator.git)
