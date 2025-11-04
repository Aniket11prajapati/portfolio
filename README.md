# Aniket Prajapati - Portfolio Website

A modern, interactive 3D portfolio website built with React, Three.js, and Vite. Features an immersive gaming experience where visitors can drive a car and explore skills through billboards.

## 🚀 Features

- **3D Interactive Game**: Drive a car through a 3D world showcasing your skills
- **Modern UI**: Beautiful, responsive design with 3D effects
- **Skills Showcase**: Interactive billboards displaying technologies
- **Projects Gallery**: Featured projects with detailed information
- **Contact Form**: Email integration with EmailJS
- **Responsive Design**: Works seamlessly on all devices

## 🛠️ Technologies Used

- **Frontend**: React 19, Vite
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Email**: EmailJS
- **Styling**: CSS3 with 3D transforms

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/my-portfolio.git
cd my-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

4. Add your assets:
   - Place your profile picture in `public/profile/aniket-prajapati.jpg`
   - Place your resume in `public/resume/Aniket-Prajapati-Resume.pdf`

5. Start the development server:
```bash
npm run dev
```

6. Build for production:
```bash
npm run build
```

## 🎮 Game Controls

- **W / ↑**: Accelerate
- **S / ↓**: Brake/Reverse
- **A / ←**: Turn Left
- **D / →**: Turn Right
- **SPACE**: Pause/Resume

## 📧 EmailJS Setup

For the contact form to work, you need to configure EmailJS:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Create an email template
4. Get your credentials (Service ID, Template ID, Public Key)
5. Add them to your `.env` file

See `EMAILJS_SETUP.md` for detailed instructions.

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Netlify
1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Add environment variables
4. Deploy!

### GitHub Pages
1. Build the project: `npm run build`
2. Follow [Vite GitHub Pages guide](https://vitejs.dev/guide/static-deploy.html#github-pages)

## 📝 License

This project is private and proprietary.

## 👤 Author

**Aniket Prajapati**
- SDE-2
- Full Stack Developer

---

Built with ❤️ using React and Three.js
