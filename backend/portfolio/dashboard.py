"""Data for the admin dashboard and sidebar (wired up in settings.UNFOLD)."""

from django.conf import settings
from django.urls import reverse

from .models import Activity, ContactMessage, Education, Profile, Project, Skill


def unread_messages_badge(request):
    count = ContactMessage.objects.filter(is_read=False).count()
    return count or None


def _admin_url(name, *args):
    return reverse(f"admin:portfolio_{name}", args=args)


def dashboard_callback(request, context):
    profile = Profile.objects.first()
    projects = list(Project.objects.prefetch_related("highlights"))
    published = [p for p in projects if p.is_published]
    unread = ContactMessage.objects.filter(is_read=False).count()

    checklist = []
    if profile:
        checklist = [
            {"label": "Profile photo", "done": bool(profile.photo)},
            {"label": "CV for download", "done": bool(profile.resume)},
            {"label": "About text", "done": bool(profile.about.strip())},
            {"label": "GitHub & LinkedIn links", "done": bool(profile.github_url and profile.linkedin_url)},
            {"label": "Every project has an image", "done": all(p.image for p in published)},
        ]

    context.update(
        {
            "portfolio_url": settings.PORTFOLIO_URL,
            "profile": profile,
            "profile_url": _admin_url("profile_change", profile.pk) if profile else _admin_url("profile_add"),
            "stats": [
                {
                    "label": "Projects",
                    "value": len(published),
                    "hint": f"{len(projects) - len(published)} hidden" if len(projects) > len(published) else "all published",
                    "icon": "folder_code",
                    "url": _admin_url("project_changelist"),
                },
                {
                    "label": "Skills",
                    "value": Skill.objects.count(),
                    "hint": "across categories",
                    "icon": "psychology",
                    "url": _admin_url("skillcategory_changelist"),
                },
                {
                    "label": "Education",
                    "value": Education.objects.count(),
                    "hint": f"{Activity.objects.count()} activities",
                    "icon": "school",
                    "url": _admin_url("education_changelist"),
                },
                {
                    "label": "Unread messages",
                    "value": unread,
                    "hint": f"{ContactMessage.objects.count()} total",
                    "icon": "mail",
                    "url": _admin_url("contactmessage_changelist") + "?is_read__exact=0",
                    "alert": unread > 0,
                },
            ],
            "projects": [
                {
                    "title": p.title,
                    "url": _admin_url("project_change", p.pk),
                    "image": p.image.url if p.image else "",
                    "published": p.is_published,
                    "featured": p.is_featured,
                    "highlights": len(p.highlights.all()),
                    "links": sum(bool(u) for u in (p.github_url, p.model_url, p.live_url)),
                }
                for p in projects
            ],
            "messages_recent": ContactMessage.objects.all()[:5],
            "messages_url": _admin_url("contactmessage_changelist"),
            "checklist": checklist,
            "checklist_done": sum(item["done"] for item in checklist),
            "quick_actions": [
                {"label": "Add project", "icon": "add_circle", "url": _admin_url("project_add")},
                {"label": "Edit profile", "icon": "badge", "url": _admin_url("profile_change", profile.pk) if profile else _admin_url("profile_add")},
                {"label": "Manage skills", "icon": "psychology", "url": _admin_url("skillcategory_changelist")},
                {"label": "Add education", "icon": "school", "url": _admin_url("education_add")},
            ],
        }
    )
    return context
