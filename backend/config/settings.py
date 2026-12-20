"""
Django settings for the portfolio backend.

All environment-specific values come from environment variables (or a local
`backend/.env` file). See `.env.example` for the full list.
"""

import os
from pathlib import Path

import dj_database_url
from django.core.exceptions import ImproperlyConfigured
from django.templatetags.static import static
from django.urls import reverse_lazy
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")


def env_bool(name: str, default: bool = False) -> bool:
    return os.environ.get(name, str(default)).strip().lower() in {"1", "true", "yes", "on"}


def env_list(name: str, default: str = "") -> list[str]:
    return [item.strip() for item in os.environ.get(name, default).split(",") if item.strip()]


DEBUG = env_bool("DJANGO_DEBUG", False)

SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "")
if not SECRET_KEY:
    if not DEBUG:
        raise ImproperlyConfigured("Set DJANGO_SECRET_KEY (required when DJANGO_DEBUG is off).")
    SECRET_KEY = "django-insecure-local-development-only"

ALLOWED_HOSTS = env_list("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1")
CSRF_TRUSTED_ORIGINS = env_list("DJANGO_CSRF_TRUSTED_ORIGINS")

# Render provides the service's public hostname/URL; trust it automatically.
if os.environ.get("RENDER_EXTERNAL_HOSTNAME"):
    ALLOWED_HOSTS.append(os.environ["RENDER_EXTERNAL_HOSTNAME"])
if os.environ.get("RENDER_EXTERNAL_URL"):
    CSRF_TRUSTED_ORIGINS.append(os.environ["RENDER_EXTERNAL_URL"])


# Application definition

INSTALLED_APPS = [
    "unfold",  # admin theme; must come before django.contrib.admin
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # Third party
    "rest_framework",
    "corsheaders",
    # Local
    "portfolio",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"


# Database
# One URL for every environment, e.g.
#   local MySQL:        mysql://root:password@localhost:3306/mhporosh_db
#   production (Neon):  postgresql://user:password@host/dbname?sslmode=require

DATABASE_URL = os.environ.get("DATABASE_URL")
if not DATABASE_URL:
    raise ImproperlyConfigured(
        "Set DATABASE_URL, e.g. mysql://root:password@localhost:3306/mhporosh_db "
        "(copy backend/.env.example to backend/.env)."
    )

DATABASES = {"default": dj_database_url.parse(DATABASE_URL, conn_max_age=600, conn_health_checks=True)}
if DATABASES["default"]["ENGINE"] == "django.db.backends.mysql":
    DATABASES["default"].setdefault("OPTIONS", {}).setdefault("charset", "utf8mb4")


# Password validation

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]


# Internationalization

LANGUAGE_CODE = "en-us"
TIME_ZONE = "Asia/Dhaka"
USE_I18N = True
USE_TZ = True


# Static files (admin CSS/JS) are served by WhiteNoise.
# Uploaded media (photos, project images, CV) go to Cloudinary when
# CLOUDINARY_URL is set (production), otherwise to the local media/ folder.

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
STATICFILES_DIRS = [BASE_DIR / "static"]

MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

USE_CLOUDINARY = bool(os.environ.get("CLOUDINARY_URL"))

STORAGES = {
    "default": {
        "BACKEND": (
            "cloudinary_storage.storage.MediaCloudinaryStorage"
            if USE_CLOUDINARY
            else "django.core.files.storage.FileSystemStorage"
        )
    },
    "staticfiles": {
        "BACKEND": (
            "django.contrib.staticfiles.storage.StaticFilesStorage"
            if DEBUG
            else "whitenoise.storage.CompressedManifestStaticFilesStorage"
        )
    },
}

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"


# Django REST Framework

REST_FRAMEWORK = {
    "DEFAULT_PERMISSION_CLASSES": ["rest_framework.permissions.AllowAny"],
    "DEFAULT_RENDERER_CLASSES": (
        ["rest_framework.renderers.JSONRenderer", "rest_framework.renderers.BrowsableAPIRenderer"]
        if DEBUG
        else ["rest_framework.renderers.JSONRenderer"]
    ),
    "DEFAULT_THROTTLE_RATES": {"contact": os.environ.get("CONTACT_THROTTLE_RATE", "5/hour")},
}


# CORS: the React frontend's origin(s). In local development the Vite dev
# server proxies /api, so this only matters once frontend and API are deployed
# on different domains.

CORS_ALLOWED_ORIGINS = env_list(
    "CORS_ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
)


# Production hardening (active whenever DEBUG is off)

if not DEBUG:
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    SECURE_SSL_REDIRECT = env_bool("DJANGO_SECURE_SSL_REDIRECT", True)
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_CONTENT_TYPE_NOSNIFF = True


# Public portfolio site (used for "View site" links in the admin).
PORTFOLIO_URL = os.environ.get(
    "PORTFOLIO_URL", "http://localhost:5173" if DEBUG else "https://mhporosh.vercel.app"
).rstrip("/")


# Admin theme (Unfold), matched to the portfolio's slate + cyan palette.
# OKLCH values mirror frontend/src/index.css.

UNFOLD = {
    "SITE_TITLE": "Admin",
    "SITE_HEADER": "Admin",
    "SITE_SUBHEADER": "Md. Mehedi Hasan Porash",
    "SITE_SYMBOL": "terminal",
    "SITE_URL": PORTFOLIO_URL,
    "SITE_FAVICONS": [
        {"rel": "icon", "type": "image/svg+xml", "href": lambda request: static("admin-theme/favicon.svg")},
    ],
    "SHOW_HISTORY": True,
    "SHOW_VIEW_ON_SITE": True,
    "STYLES": [lambda request: static("admin-theme/admin.css")],
    "DASHBOARD_CALLBACK": "portfolio.dashboard.dashboard_callback",
    "COLORS": {
        "base": {
            "50": "oklch(98% .006 240)",
            "100": "oklch(96% .01 240)",
            "200": "oklch(91% .015 245)",
            "300": "oklch(84% .02 248)",
            "400": "oklch(72% .02 250)",
            "500": "oklch(58% .025 250)",
            "600": "oklch(46% .03 250)",
            "700": "oklch(36% .025 250)",
            "800": "oklch(27% .022 250)",
            "900": "oklch(21% .02 250)",
            "950": "oklch(15% .02 250)",
        },
        "primary": {
            "50": "oklch(97% .02 205)",
            "100": "oklch(94% .045 205)",
            "200": "oklch(89% .08 205)",
            "300": "oklch(84% .12 205)",
            "400": "oklch(80% .15 205)",
            "500": "oklch(72% .15 205)",
            "600": "oklch(56% .13 210)",
            "700": "oklch(48% .12 212)",
            "800": "oklch(41% .1 214)",
            "900": "oklch(35% .08 216)",
            "950": "oklch(26% .06 218)",
        },
    },
    "SIDEBAR": {
        "show_search": True,
        "show_all_applications": False,
        "navigation": [
            {
                "title": "Overview",
                "items": [
                    {"title": "Dashboard", "icon": "space_dashboard", "link": reverse_lazy("admin:index")},
                    {"title": "View live site", "icon": "open_in_new", "link": PORTFOLIO_URL},
                ],
            },
            {
                "title": "Portfolio content",
                "items": [
                    {"title": "Profile", "icon": "badge", "link": reverse_lazy("admin:portfolio_profile_changelist")},
                    {"title": "Projects", "icon": "folder_code", "link": reverse_lazy("admin:portfolio_project_changelist")},
                    {"title": "Skills", "icon": "psychology", "link": reverse_lazy("admin:portfolio_skillcategory_changelist")},
                    {"title": "Education", "icon": "school", "link": reverse_lazy("admin:portfolio_education_changelist")},
                    {"title": "Activities", "icon": "emoji_events", "link": reverse_lazy("admin:portfolio_activity_changelist")},
                ],
            },
            {
                "title": "Inbox",
                "items": [
                    {
                        "title": "Messages",
                        "icon": "mail",
                        "link": reverse_lazy("admin:portfolio_contactmessage_changelist"),
                        "badge": "portfolio.dashboard.unread_messages_badge",
                    },
                ],
            },
            {
                "title": "Access",
                "collapsible": True,
                "items": [
                    {"title": "Users", "icon": "person", "link": reverse_lazy("admin:auth_user_changelist")},
                    {"title": "Groups", "icon": "group", "link": reverse_lazy("admin:auth_group_changelist")},
                ],
            },
        ],
    },
}
