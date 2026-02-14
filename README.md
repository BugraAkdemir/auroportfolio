# AuraPortfolio - Premium Developer Template

A modern, high-performance developer portfolio template built with React, TypeScript, and Vite. It features a premium dark theme, glassmorphism UI, 3D interactive elements, and smooth scroll animations.

![Hero Section](screenshot/hero.png)

## 🚀 Features

- **Modern Tech Stack:** Built with React 18, TypeScript, and Vite for blazing fast performance.
- **Premium Design:** Dark theme with gold/amber accents and glassmorphism cards.
- **Interactive UI:**
  - **3D Tilt Cards:** Project cards tilt in 3D space on hover.
  - **Magnetic Buttons:** CTA buttons magnetically pull towards the cursor.
  - **Glitch Text:** Hero name features a cyber-inspired glitch effect on hover.
  - **Custom Cursor:** Animated cursor with hover states.
- **Dynamic Content:** All content is managed in a single file (`src/data/content.tsx`) for easy customization.
- **Fully Responsive:** Optimized for all devices, from mobile phones to large desktop screens.
- **Animations:** Smooth scroll reveals and entrance animations using Framer Motion.

## 📸 Screenshots

### Projects Section

Interactive 3D cards showcasing your work.
![Projects](screenshot/projects.png)

### Tech Stack

Visual bars representing your skill levels.
![Tech Stack](screenshot/tech.png)

### Experience

Timeline of professional journey.
![Experience](screenshot/expe.png)

### About & Stats

Personal bio and key statistics.
![About](screenshot/about.png)

### Contact

Clean contact form and social links.
![Contact](screenshot/contact.png)

## 🛠️ Installation

1. **Clone the repository:**

    ```bash
    git clone https://github.com/yourusername/portfolio-template.git
    cd portfolio-template
    ```

2. **Install dependencies:**

    ```bash
    npm install
    ```

3. **Run locally:**

    ```bash
    npm run dev
    ```

4. **Build for production:**

    ```bash
    npm run build
    ```

## 📝 Customization

You can easily update all the content without touching the code components. Open `src/data/content.tsx` and modify the objects:

```typescript
// src/data/content.tsx

export const heroData = {
  name: "Your Name",
  role: "Your Title",
  // ...
}
```

## 🎨 Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite
- **Styling:** CSS Modules with Variables (No Tailwind required)
- **Animation:** Framer Motion
- **Icons:** Lucide React

## 📄 License

MIT License. Feel free to use this template for your personal portfolio!
