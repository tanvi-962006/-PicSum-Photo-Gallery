# 🖼️ PicSum Photo Gallery

A sleek, paginated photo gallery built with React that fetches stunning images from the [Picsum Photos API](https://picsum.photos/). Browse through pages of beautiful photographs, view photographer credits, and open full-resolution images with a single click.

## ✨ Features

- **📸 Dynamic Image Grid** — Fetches and displays curated photos from Picsum in a responsive layout
- **📄 Pagination** — Navigate through pages of photos with Prev/Next controls
- **🔍 Full-Resolution View** — Click any image to open the original full-size photo
- **👤 Photographer Credits** — Displays the author name beneath each image
- **🎨 Modern UI** — Dark theme with smooth hover animations and clean typography

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite](https://vite.dev/) | Build tool & dev server |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Axios](https://axios-http.com/) | HTTP requests |
| [Picsum Photos API](https://picsum.photos/) | Image source |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/picsum-photo-gallery.git
   cd picsum-photo-gallery
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the dev server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📁 Project Structure

```
project-gallery/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── card.jsx        # Reusable photo card component
│   ├── App.jsx              # Main app with data fetching & pagination
│   ├── index.css            # Global styles
│   └── main.jsx             # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🙌 Acknowledgements

- [Picsum Photos](https://picsum.photos/) for the free image API
- [Unsplash](https://unsplash.com/) photographers for the beautiful images

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
