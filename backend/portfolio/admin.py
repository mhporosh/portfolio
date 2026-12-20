from django.contrib import admin
from django.shortcuts import redirect
from django.urls import reverse

from .models import (
    Activity,
    ContactMessage,
    Education,
    Profile,
    Project,
    ProjectHighlight,
    Skill,
    SkillCategory,
)

admin.site.site_header = "Portfolio Admin"
admin.site.site_title = "Portfolio Admin"
admin.site.index_title = "Manage portfolio content"


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    """Single profile row: the list page jumps straight to its edit form."""

    fieldsets = (
        ("Identity", {"fields": ("name", "title", "subtitle", "photo", "resume")}),
        ("Hero & About", {"fields": ("hero_intro", "typewriter_phrases", "about")}),
        ("Availability", {"fields": ("open_to_work", "availability_text")}),
        (
            "Contact & links",
            {
                "fields": (
                    "location",
                    "email",
                    "secondary_email",
                    ("phone", "show_phone"),
                    "github_url",
                    "linkedin_url",
                )
            },
        ),
    )

    def has_add_permission(self, request):
        return not Profile.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        profile = Profile.objects.first()
        if profile:
            return redirect(reverse("admin:portfolio_profile_change", args=[profile.pk]))
        return redirect(reverse("admin:portfolio_profile_add"))


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    fields = ("name", "is_highlighted", "order")


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "icon", "skill_names", "order")
    list_editable = ("order",)
    inlines = [SkillInline]

    @admin.display(description="Skills")
    def skill_names(self, obj):
        return ", ".join(skill.name for skill in obj.skills.all())

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related("skills")


class ProjectHighlightInline(admin.TabularInline):
    model = ProjectHighlight
    extra = 1
    fields = ("text", "order")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "is_published", "is_featured", "order", "updated_at")
    list_editable = ("is_published", "is_featured", "order")
    list_filter = ("is_published", "is_featured")
    search_fields = ("title", "subtitle", "tech_stack")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [ProjectHighlightInline]
    fieldsets = (
        (None, {"fields": ("title", "slug", "subtitle", "summary")}),
        ("Image", {"fields": ("image", "image_alt")}),
        ("Tech & links", {"fields": ("tech_stack", "github_url", "model_url", "live_url")}),
        ("Visibility", {"fields": ("is_published", "is_featured", "order")}),
    )


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ("degree", "institution", "period", "result", "order")
    list_editable = ("order",)


@admin.register(Activity)
class ActivityAdmin(admin.ModelAdmin):
    list_display = ("text", "order")
    list_editable = ("order",)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("subject", "name", "email", "created_at", "is_read")
    list_filter = ("is_read",)
    search_fields = ("name", "email", "subject", "message")
    readonly_fields = ("name", "email", "subject", "message", "created_at")
    fields = ("name", "email", "subject", "message", "created_at", "is_read")
    actions = ["mark_read", "mark_unread"]

    def has_add_permission(self, request):
        return False

    def change_view(self, request, object_id, form_url="", extra_context=None):
        ContactMessage.objects.filter(pk=object_id, is_read=False).update(is_read=True)
        return super().change_view(request, object_id, form_url, extra_context)

    @admin.action(description="Mark selected messages as read")
    def mark_read(self, request, queryset):
        queryset.update(is_read=True)

    @admin.action(description="Mark selected messages as unread")
    def mark_unread(self, request, queryset):
        queryset.update(is_read=False)
