# Portfolio Dashboard 🚀

A modern React + TypeScript web application showcasing best practices in component architecture, responsive design, and modern web development.

## Features

✨ **Modern Tech Stack**
- React 18 with TypeScript
- Vite for lightning-fast development
- Responsive design
- CSS3 with modern styling

📱 **Responsive Layout**
- Mobile-first approach
- Adaptive grid system
- Touch-friendly interface

🎨 **Beautiful UI**
- Gradient headers
- Smooth animations and transitions
- Dark/Light mode support
- Professional typography

🚀 **Performance**
- Fast build times with Vite
- Optimized bundle size
- Zero-config setup

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio-dashboard.git
cd portfolio-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint checks

## Project Structure

```
portfolio-dashboard/
├── src/
│   ├── components/         # Reusable React components
│   ├── pages/             # Page-level components
│   ├── styles/            # CSS stylesheets
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── public/                # Static assets
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Project dependencies
```

## Customization

### Adding New Components

Create a new file in `src/components/`:

```typescript
// src/components/MyComponent.tsx
export function MyComponent() {
  return <div>My Component</div>
}
```

### Styling

Styles are organized in `src/styles/`. You can:
- Use CSS Modules
- Use regular CSS
- Add Tailwind CSS (optional)

## Deployment

### Deploy to GitHub Pages

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/portfolio-dashboard/',
  // ... rest of config
})
```

2. Build the project:
```bash
npm run build
```

3. Deploy the `dist/` folder to GitHub Pages

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
```

Then drag and drop the `dist/` folder to Netlify.

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS3** - Styling
- **Node.js** - Runtime

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Portfolio: [your-portfolio.com](https://your-portfolio.com)

## Acknowledgments

- Vite for the amazing build tool
- React team for the incredible library
- The open-source community

---

**Made with ❤️ using React + TypeScript**
