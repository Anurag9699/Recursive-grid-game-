# The Recursive Grid

A Next.js implementation of the **Recursive Grid** assignment.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: CSS Modules (Vanilla CSS)
- **Language**: JavaScript

## Features
- **3x3 Interactive Grid**: Click boxes to increment numbers.
- **Ripple Logic**:
  - **Rule A**: Divisible by 3 → Decrement Right neighbor.
  - **Rule B**: Divisible by 5 → Increment Below neighbor.
- **Locked State**: Boxes lock (Red) at value ≥ 15.
- **Responsive Design**: Adapts layout for smaller screens.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open** [http://localhost:3000](http://localhost:3000) with your browser.

## Deployment
This project is deployment-ready for Vercel.
1. Push to GitHub.
2. Import project in Vercel.
3. Deploy.
