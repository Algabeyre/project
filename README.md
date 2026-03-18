# DriveKey - Professional Driving School Web Application

A modern, responsive web application for a professional driving school built with Vite, React, and Tailwind CSS.

## Features

### Pages
- **Home** - Hero section with statistics, benefits, and testimonials
- **Courses** - Browse available driving courses with detailed information
- **Instructors** - View instructor profiles with ratings and experience
- **Booking** - Interactive lesson booking system
- **Contact** - Contact form and business information

### Technical Features
- ✨ Dark/Light mode toggle with persistent storage
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern UI with Tailwind CSS
- 🎭 Smooth animations and transitions
- 🧩 Reusable component architecture
- 🔀 Client-side routing with React Router
- ⚡ Optimized with Vite

## Tech Stack

- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.4.2
- **Styling**: Tailwind CSS 3.4.1
- **Routing**: React Router 6.20.0
- **Icons**: Lucide React 0.292.0
- **Package Manager**: npm

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── Header.jsx     # Navigation header with theme toggle
│   ├── Footer.jsx     # Footer with links and contact info
│   ├── CourseCard.jsx # Course display card
│   ├── InstructorCard.jsx # Instructor profile card
│   └── TestimonialCard.jsx # Student testimonial card
├── pages/             # Page components
│   ├── Home.jsx       # Landing page
│   ├── Courses.jsx    # Courses listing
│   ├── Instructors.jsx # Instructors listing
│   ├── Booking.jsx    # Lesson booking form
│   └── Contact.jsx    # Contact page
├── context/           # React context providers
│   └── ThemeContext.jsx # Dark/light mode management
├── data/              # Static data
│   ├── courses.js     # Course information
│   └── instructors.js # Instructor information
├── App.jsx            # Main app with routing
└── main.jsx           # Entry point
```

## Installation

1. Clone or extract the project
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Production Build

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Features Documentation

### Dark/Light Mode
- Toggle button in header (Sun/Moon icon)
- Preference saved to localStorage
- Respects system preference on first visit
- Applied via `dark` class on HTML element

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Mobile menu for navigation on small screens
- Optimized layouts for all screen sizes

### Animations
- Fade-in effects on page load
- Slide-up animations for elements
- Hover effects on cards and buttons
- Smooth transitions throughout

### Components

#### Header
- Sticky navigation
- Mobile hamburger menu
- Theme toggle
- Logo with gradient icon

#### Footer
- Company information
- Quick links
- Contact details
- Social media links

#### Course Cards
- Course name and description
- Duration and lesson count
- Pricing information
- Book button with routing

#### Instructor Cards
- Instructor avatar (initial)
- Name and specialization
- Star rating display
- Pass rate and student count

## Color Palette

- **Primary**: Blue (#0EA5E9)
- **Secondary**: Gray (#1F2937)
- **Accent**: Cyan (#06B6D4)
- **Dark**: Dark Blue (#0F172A)
- **Light**: Light Gray (#F1F5F9)

## Customization

### Add New Courses
Edit `src/data/courses.js`:
```javascript
{
  id: 7,
  name: 'Your Course',
  description: 'Description',
  duration: '1 hour',
  lessons: 10,
  price: 200,
  type: 'specialist',
}
```

### Add New Instructors
Edit `src/data/instructors.js`:
```javascript
{
  id: 7,
  name: 'Instructor Name',
  experience: '10 years',
  rating: 4.8,
  specialization: 'Specialty',
  passRate: '95%',
  students: 250,
}
```

### Modify Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#YOUR_COLOR',
  // ...
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Code splitting with Vite
- Tree shaking enabled
- Image optimization
- CSS purging (Tailwind)
- Minimal JavaScript bundle

## Future Enhancements

- Payment integration (Stripe)
- Lesson history and progress tracking
- Instructor availability calendar
- Student login/dashboard
- Email notifications
- SMS reminders
- Online theory test preparation
- Video tutorials

## License

All rights reserved © 2024 DriveKey

## Support

For issues or questions, contact: info@drivekey.com
