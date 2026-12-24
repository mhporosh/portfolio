"""
Fill the database with the content from the CV.

    python manage.py seed_portfolio
    python manage.py seed_portfolio --photo path/to/photo.png --resume path/to/cv.pdf

Without options, the photo and CV in backend/seed/ are used, but only if the
profile doesn't have one yet (so files uploaded in the admin are kept).

Safe to re-run: rows are matched by a natural key and updated in place.
Anything you add later in the admin (new projects, skills, ...) is left alone.
"""

from io import BytesIO
from pathlib import Path

from django.core.files.base import ContentFile
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from PIL import Image

from portfolio.models import (
    Activity,
    Education,
    Profile,
    Project,
    ProjectHighlight,
    Skill,
    SkillCategory,
)

SEED_DIR = Path(__file__).resolve().parents[3] / "seed"
DEFAULT_PHOTO = SEED_DIR / "profile.png"
DEFAULT_RESUME = SEED_DIR / "resume.pdf"

PROFILE = {
    "name": "Md. Mehedi Hasan Porash",
    "title": "Software Engineer",
    "subtitle": "Backend Developer (Django)",
    "hero_intro": (
        "I build scalable REST APIs and full-stack web applications with Django, "
        "Django REST Framework and React, and I'm growing toward AI/ML-integrated applications."
    ),
    "about": (
        "Recent Computer Science and Engineering graduate with a strong foundation in Python and "
        "backend development, built through hands-on academic and personal projects. Developed "
        "full-stack web applications using Django, Django REST Framework, React, PostgreSQL and MySQL, and an "
        "end-to-end deep learning project from data collection to model deployment on Hugging Face "
        "and Streamlit. Eager to start my career as a Software Engineer / Backend Developer, building "
        "scalable REST APIs while growing toward AI/ML-integrated applications development."
    ),
    "typewriter_phrases": "REST APIs\nDjango backends\nfull-stack web apps\nAI-powered apps",
    "location": "Uttara, Dhaka-1230, Bangladesh",
    "email": "porosh.diu.cse@gmail.com",
    "secondary_email": "porash22205101755@diu.edu.bd",
    "phone": "+880 1716-008149",
    "show_phone": False,
    "github_url": "https://github.com/mhporosh",
    "linkedin_url": "https://www.linkedin.com/in/md-mehedi-hasan-porosh",
    "open_to_work": True,
    "availability_text": "Open to opportunities",
}

# (category, icon, [(skill, highlighted), ...])
SKILLS = [
    (
        "Languages",
        "code",
        [
            ("Python", True),
            ("JavaScript", False),
            ("TypeScript", False),
            ("SQL", False),
            ("C", False),
            ("C++", False),
            ("Java", False),
        ],
    ),
    (
        "Backend",
        "server",
        [
            ("Django", True),
            ("Django REST Framework", True),
            ("RESTful APIs", False),
            ("Django ORM", False),
            ("Django Channels", False),
            ("WebSockets", False),
            ("Authentication", False),
            ("JWT", False),
            ("Role-Based Access Control", False),
        ],
    ),
    (
        "Frontend",
        "layout",
        [
            ("React", True),
            ("TanStack Query", False),
            ("Tailwind CSS", False),
            ("Bootstrap", False),
            ("HTML", False),
            ("CSS", False),
        ],
    ),
    (
        "Databases",
        "database",
        [("MySQL", True), ("PostgreSQL", False), ("Firebase", False), ("Relational Database Design", False)],
    ),
    (
        "AI / ML",
        "brain",
        [
            ("TensorFlow", False),
            ("Keras", False),
            ("PyTorch", False),
            ("Scikit-learn", False),
            ("CNNs", False),
            ("NumPy", False),
            ("Pandas", False),
            ("Hugging Face Hub", False),
            ("Streamlit", False),
        ],
    ),
    (
        "DevOps & Tools",
        "wrench",
        [
            ("Git", False),
            ("GitHub", False),
            ("Docker (Basic)", False),
            ("Linux", False),
            ("Bash Scripting", False),
            ("Render", False),
            ("Vercel", False),
            ("Netlify", False),
            ("Neon", False),
            ("Cloudinary", False),
            ("Jupyter Notebook", False),
        ],
    ),
    (
        "CS Fundamentals",
        "book",
        [("OOP", False), ("Data Structures & Algorithms", False), ("DBMS", False), ("System Analysis & Design", False)],
    ),
]

PROJECTS = [
    {
        "slug": "brain-tumor-classification",
        "image_alt": "Streamlit app classifying an uploaded brain MRI as Meningioma with 99.90% confidence",
        "title": "Brain Tumor Classification from MRI Images Using Deep Learning",
        "subtitle": "End-to-end deep learning pipeline, from hospital data to a deployed model",
        "summary": (
            "Classifies brain MRI scans into Glioma, Meningioma, Pituitary Tumor or No Tumor with a "
            "fine-tuned InceptionResNetV2 model served through Hugging Face and Streamlit."
        ),
        "tech_stack": (
            "Python, TensorFlow, Keras, CNN, Transfer Learning, InceptionResNetV2, "
            "Hugging Face Model Hub, Streamlit"
        ),
        "github_url": "https://github.com/mhporosh/brain-tumor-ai-prediction",
        "model_url": "https://huggingface.co/mhporosh/brain-tumor-ai-prediction-model",
        "live_url": "https://brain-tumor-ai-prediction.streamlit.app/",
        "highlights": [
            "Built an end-to-end deep learning pipeline in a research team following the SDLC, collecting "
            "real hospital MRI data into a 4,642-image dataset across 4 classes (Glioma, Meningioma, "
            "Pituitary Tumor, No Tumor).",
            "Cleaned the dataset and applied image preprocessing and data augmentation; trained and compared "
            "pretrained CNN architectures, including InceptionResNetV2, and explored hybrid feature-fusion approaches.",
            "Evaluated models using accuracy, precision, recall, F1-score and confusion matrices.",
            "Deployed the trained InceptionResNetV2 model to Hugging Face Model Hub and integrated it into a "
            "separate Streamlit web app that loads the hosted model and predicts tumor class from uploaded MRI images.",
        ],
    },
    {
        "slug": "basadekho",
        "image_alt": "BasaDekho house search page in Bangla, with area, tenant type and bedroom filters above a to-let post",
        "title": "BasaDekho: House Rental Platform for Bangladesh",
        "subtitle": "From to-let post to monthly bills, in Bangla",
        "summary": (
            "Full-stack rental platform in Bangla where tenants search to-let posts, chat live with "
            "landlords and send rent requests, and both sides manage the tenancy and monthly bills."
        ),
        "tech_stack": (
            "Python, Django, Django REST Framework, React, TypeScript, PostgreSQL, "
            "Django Channels (WebSockets), JWT, Tailwind CSS, TanStack Query, Cloudinary"
        ),
        "github_url": "https://github.com/mhporosh/basadekho",
        "model_url": "",
        "live_url": "https://basadekho.vercel.app/",
        "highlights": [
            "Built a full-stack rental platform that covers the whole flow: to-let posts and area-based search, "
            "rent requests, the tenancy with its police-station tenant form, monthly bills and two-way reviews.",
            "Added live chat with photos, typing indicators and read receipts, plus instant notifications, over "
            "one authenticated WebSocket per user with Django Channels.",
            "Protected tenant data with role-based access to each flat, encrypted NID and passport numbers, and "
            "database constraints such as one running tenancy per flat and one bill per type per month.",
        ],
    },
    {
        "slug": "pharmacy-management-system",
        "title": "Pharmacy Management System",
        "subtitle": "Full-stack inventory, sales and staff management",
        "summary": (
            "Decoupled Django REST Framework backend and React frontend for running a pharmacy: "
            "medicine inventory, invoice-based sales and a role-based staff hierarchy."
        ),
        "tech_stack": "Python, Django, Django REST Framework, React (Vite), MySQL",
        "github_url": "https://github.com/mhporosh/pharmacy-management",
        "model_url": "",
        "live_url": "",
        "highlights": [
            "Developed a full-stack pharmacy management system with a decoupled Django REST Framework backend "
            "and React frontend, structured into modular Django apps (accounts, medicines, sales) with "
            "CORS-enabled API access.",
            "Designed the MySQL schema: custom user model (AbstractUser) with role-based staff hierarchy "
            "(Owner, Manager, Pharmacist, Cashier) and medicine inventory with indexed search, stock and expiry tracking.",
            "Built REST APIs for medicine inventory, invoice-based sales with line items, and staff/user management.",
        ],
    },
    {
        "slug": "smart-air-cargo",
        "image_alt": "Smart Air Cargo Services homepage hero: Moving the World, Air, Sea, Land",
        "title": "Smart Air Cargo - Freight Forwarding Management System",
        "subtitle": "Shipment, customer and cargo tracking for a freight forwarder",
        "summary": (
            "Cargo management system that centralizes a freight forwarder's shipment operations, "
            "customers and cargo tracking."
        ),
        "tech_stack": "Python, Django, Django REST Framework, React, MySQL, Tailwind CSS",
        "github_url": "",
        "model_url": "",
        "live_url": "https://smart-air-cargo.vercel.app/",
        "is_featured": False,  # projects page only, not the homepage
        "highlights": [
            "Built a cargo management system for a freight forwarder, centralizing shipment operations, "
            "customers and cargo tracking.",
            "Implemented the Django REST Framework backend on MySQL, serving a responsive React and Tailwind CSS frontend.",
            "Designed a scalable, user-friendly solution to support day-to-day freight forwarding operations.",
        ],
    },
]

EDUCATION = [
    {
        "degree": "B.Sc. in Computer Science and Engineering",
        "institution": "Daffodil International University",
        "period": "2026",
        "result": "CGPA: 3.26 / 4.00",
        "location": "Dhaka, Bangladesh",
    },
    {
        "degree": "H.S.C. (Science)",
        "institution": "Uttara High School & College",
        "period": "2021",
        "result": "GPA: 5.00 / 5.00",
        "location": "Dhaka, Bangladesh",
    },
    {
        "degree": "S.S.C. (Science)",
        "institution": "Uttarkhan Govt. Secondary School",
        "period": "2019",
        "result": "GPA: 4.61 / 5.00",
        "location": "Dhaka, Bangladesh",
    },
]

ACTIVITIES = [
    "Participated in DIU Computer & Programming Club (CPC) and DIU Data Science Club activities.",
    "Participated in the Take-Off and Unlock the Algorithm (DIU CPC) programming contests.",
]


def web_photo(path: Path) -> ContentFile:
    """Shrink a large portrait to a web-friendly JPEG."""
    with Image.open(path) as image:
        image = image.convert("RGB")
        image.thumbnail((900, 1200))
        buffer = BytesIO()
        image.save(buffer, format="JPEG", quality=85, optimize=True, progressive=True)
    return ContentFile(buffer.getvalue())


class Command(BaseCommand):
    help = "Load the CV content (profile, skills, projects, education, activities) into the database."

    def add_arguments(self, parser):
        parser.add_argument("--photo", type=Path, help=f"Profile photo. Default: {DEFAULT_PHOTO}")
        parser.add_argument("--resume", type=Path, help=f"CV file (PDF). Default: {DEFAULT_RESUME}")

    @transaction.atomic
    def handle(self, *args, **options):
        profile, _ = Profile.objects.update_or_create(pk=1, defaults=PROFILE)

        photo = options["photo"] or DEFAULT_PHOTO
        if options["photo"] and not photo.exists():
            raise CommandError(f"Photo not found: {photo}")
        if photo.exists() and (options["photo"] or not profile.photo):
            profile.photo.delete(save=False)
            profile.photo.save("profile.jpg", web_photo(photo), save=True)
            self.stdout.write(f"Photo set from {photo}")

        resume = options["resume"] or DEFAULT_RESUME
        if options["resume"] and not resume.exists():
            raise CommandError(f"Resume not found: {resume}")
        if resume.exists() and (options["resume"] or not profile.resume):
            profile.resume.delete(save=False)
            profile.resume.save("Md-Mehedi-Hasan-Porash-CV.pdf", ContentFile(resume.read_bytes()), save=True)
            self.stdout.write(f"Resume set from {resume}")

        for cat_order, (name, icon, skills) in enumerate(SKILLS):
            category, _ = SkillCategory.objects.update_or_create(
                name=name, defaults={"icon": icon, "order": cat_order}
            )
            for skill_order, (skill, highlighted) in enumerate(skills):
                Skill.objects.update_or_create(
                    category=category,
                    name=skill,
                    defaults={"is_highlighted": highlighted, "order": skill_order},
                )

        for order, data in enumerate(PROJECTS):
            data = dict(data)
            highlights = data.pop("highlights")
            project, _ = Project.objects.update_or_create(
                slug=data.pop("slug"), defaults={**data, "order": order}
            )
            # Screenshot from seed/projects/<slug>.png, unless one was uploaded in the admin.
            image = SEED_DIR / "projects" / f"{project.slug}.png"
            if image.exists() and not project.image:
                project.image.save(image.name, ContentFile(image.read_bytes()), save=True)
                self.stdout.write(f"Image set for {project.slug}")
            project.highlights.all().delete()
            ProjectHighlight.objects.bulk_create(
                ProjectHighlight(project=project, text=text, order=i) for i, text in enumerate(highlights)
            )

        for order, data in enumerate(EDUCATION):
            Education.objects.update_or_create(
                degree=data["degree"],
                institution=data["institution"],
                defaults={**data, "order": order},
            )

        for order, text in enumerate(ACTIVITIES):
            Activity.objects.update_or_create(text=text, defaults={"order": order})

        self.stdout.write(self.style.SUCCESS("Portfolio content loaded."))
