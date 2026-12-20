<div align="center">

# Md. Mehedi Hasan Porash 

Software Engineer · Backend Developer (Django)

### 🌐 [mhporosh.vercel.app](https://mhporosh.vercel.app/)

[![GitHub](https://img.shields.io/badge/GitHub-mhporosh-181717?logo=github)](https://github.com/mhporosh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Md.%20Mehedi%20Hasan%20Porash-0A66C2?logo=linkedin)](https://www.linkedin.com/in/md-mehedi-hasan-porosh)

</div>

![Homepage](docs/screenshots/home.png)

## About

I built this portfolio to showcase my projects, skills and education. It's also a full-stack project of
its own. Every piece of content on the site (profile, projects, skills, education and activities) lives
in a PostgreSQL database and is served through a REST API that I built with Django REST Framework. The
React frontend reads that API, so I update the live site from the Django admin without touching code.

## What's inside

**Homepage**
- Hero section with my photo, a typing animation and quick stats (projects, live demos, technologies)
- Terminal-style card that shows my profile as JSON and a sample API call
- About section with my professional summary
- Selected projects, technical skills by category, and an education timeline with extra-curricular activities
- Contact form; messages are saved to the database and appear in the admin

**Projects page:** every project, with live search and filtering by technology

**Project pages:** a detailed page for each project with highlights, tech stack, and source, model and
live demo links

**Also**
- Dark and light themes
- Responsive layout for mobile, tablet and desktop
- Scroll reveal animations that respect the reduced-motion setting
- Rate limiting and a bot trap on the contact form

**Admin panel:** a custom-themed Django admin that matches the portfolio's look, so I can manage the
whole site from one place
- Dashboard with a welcome banner, content stats, a project overview with status tags, quick actions,
  a profile checklist and the latest messages
- Sidebar grouped into content and inbox, with an unread message badge and global search
- Image thumbnails in the project list, publish/hide actions and a "View on site" link for each project
- Contact inbox with New/Read labels; a message is marked as read when I open it
- Dark and light modes and a themed login page

## Screenshots

| Projects | Project details |
| --- | --- |
| ![Projects page](docs/screenshots/projects.png) | ![Project details](docs/screenshots/project-detail.png) |

![Technical skills](docs/screenshots/skills.png)

### Admin panel

![Admin dashboard](docs/screenshots/admin-dashboard.png)

| Login | Projects |
| --- | --- |
| ![Admin login](docs/screenshots/admin-login.png) | ![Project list](docs/screenshots/admin-projects.png) |

| Editing a project | Messages |
| --- | --- |
| ![Editing a project](docs/screenshots/admin-project-edit.png) | ![Contact messages](docs/screenshots/admin-messages.png) |

## Tech stack

| Layer | Technologies |
| --- | --- |
| **Backend** | Python, Django 5.2, Django REST Framework, Gunicorn, WhiteNoise |
| **Frontend** | React 18, Vite, React Router, Tailwind CSS, Lucide icons |
| **Database** | PostgreSQL on Neon (production), MySQL (local development) |
| **Media storage** | Cloudinary |
| **Hosting** | Vercel (frontend), Render (API) |
| **Admin** | Django admin with Unfold, custom dashboard and theme |

### Backend

- **Django** handles the data models, the admin and media uploads (profile photo, CV, project images),
  which are stored on **Cloudinary**.
- **Django REST Framework** serves the content as JSON:

  | Method | Endpoint | Returns |
  | --- | --- | --- |
  | `GET` | `/api/portfolio/` | Profile, skills, projects, education and activities in one response |
  | `GET` | `/api/projects/` | All published projects |
  | `GET` | `/api/projects/<slug>/` | A single project |
  | `POST` | `/api/contact/` | Saves a contact message |

- Every edit is made in the **Django admin**: profile details, projects (including ordering and
  visibility), skills, education and incoming messages. I themed it with **Unfold** and my own CSS to
  match the portfolio, and built a custom dashboard on top of it.
- The database connection is configured with a single `DATABASE_URL` setting, so the same code runs on
  MySQL locally and PostgreSQL in production.
- In production it runs on **Gunicorn**, with **WhiteNoise** serving the admin's static files.

### Frontend

- **React** with **React Router** for the pages, and one API request that loads all the content
- **Tailwind CSS** with an OKLCH color theme for dark and light modes
- Reusable components: project cards, skill badges, the terminal card and the contact form

### Database

- **PostgreSQL** (Neon) in production and **MySQL** in local development, with tables for the profile,
  skill categories and skills, projects and their highlights, education, activities, and contact messages

## Deployment

| Part | Platform | URL |
| --- | --- | --- |
| Frontend | Vercel | [mhporosh.vercel.app](https://mhporosh.vercel.app/) |
| REST API & admin | Render | [mhporosh-api.onrender.com/api/portfolio/](https://mhporosh-api.onrender.com/api/portfolio/) |
| Database | Neon (PostgreSQL) | Private |
| Media files | Cloudinary | Private |

Every push to `main` redeploys the frontend and the API automatically, and database migrations run as
part of the API build.

## Contact

- **Email:** [porosh.diu.cse@gmail.com](mailto:porosh.diu.cse@gmail.com)
- **GitHub:** [github.com/mhporosh](https://github.com/mhporosh)
- **LinkedIn:** [linkedin.com/in/md-mehedi-hasan-porosh](https://www.linkedin.com/in/md-mehedi-hasan-porosh)
