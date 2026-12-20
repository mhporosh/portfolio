from django.contrib import admin
from django.contrib.auth.admin import GroupAdmin as BaseGroupAdmin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth.models import Group, User
from django.shortcuts import redirect
from django.urls import reverse
from django.utils.html import format_html
from unfold.admin import ModelAdmin, TabularInline
from unfold.decorators import action, display
from unfold.forms import AdminPasswordChangeForm, UserChangeForm, UserCreationForm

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


def thumbnail(file_field, *, width=72, height=40, rounded="6px"):
    if not file_field:
        return "-"
    return format_html(
        '<img src="{}" alt="" style="width:{}px;height:{}px;object-fit:cover;border-radius:{};'
        'border:1px solid var(--pf-border)">',
        file_field.url,
        width,
        height,
        rounded,
    )


admin.site.index_title = "Dashboard"

# ---------------------------------------------------------------- Auth (themed)

admin.site.unregister(User)
admin.site.unregister(Group)


@admin.register(User)
class UserAdmin(BaseUserAdmin, ModelAdmin):
    form = UserChangeForm
    add_form = UserCreationForm
    change_password_form = AdminPasswordChangeForm


@admin.register(Group)
class GroupAdmin(BaseGroupAdmin, ModelAdmin):
    pass


# ---------------------------------------------------------------- Profile


@admin.register(Profile)
class ProfileAdmin(ModelAdmin):
    """Single profile row: the list page jumps straight to its edit form."""

    warn_unsaved_form = True
    fieldsets = (
        ("Identity", {"fields": ("name", "title", "subtitle", "photo", "resume")}),
        ("Hero & About", {"fields": ("hero_intro", "typewriter_phrases", "about")}),
        ("Availability", {"fields": ("open_to_work", "availability_text")}),
        (
            "Contact & links",
            {
                "fields": (
                    "location",
                    ("email", "secondary_email"),
                    ("phone", "show_phone"),
                    ("github_url", "linkedin_url"),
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


# ---------------------------------------------------------------- Skills


class SkillInline(TabularInline):
    model = Skill
    extra = 1
    fields = ("name", "is_highlighted", "order")


@admin.register(SkillCategory)
class SkillCategoryAdmin(ModelAdmin):
    list_display = ("name", "icon_label", "skill_names", "order")
    list_editable = ("order",)
    inlines = [SkillInline]

    @display(description="Icon", label=True)
    def icon_label(self, obj):
        return obj.get_icon_display()

    @display(description="Skills")
    def skill_names(self, obj):
        return ", ".join(skill.name for skill in obj.skills.all())

    def get_queryset(self, request):
        return super().get_queryset(request).prefetch_related("skills")


# ---------------------------------------------------------------- Projects


class ProjectHighlightInline(TabularInline):
    model = ProjectHighlight
    extra = 1
    fields = ("text", "order")


@admin.register(Project)
class ProjectAdmin(ModelAdmin):
    list_display = ("image_preview", "title", "status", "is_featured", "order", "updated_at")
    list_display_links = ("image_preview", "title")
    list_editable = ("is_featured", "order")
    list_filter = ("is_published", "is_featured")
    search_fields = ("title", "subtitle", "tech_stack")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [ProjectHighlightInline]
    warn_unsaved_form = True
    actions = ["publish", "unpublish"]
    fieldsets = (
        (None, {"fields": ("title", "slug", "subtitle", "summary")}),
        ("Image", {"fields": ("image", "image_alt")}),
        ("Tech & links", {"fields": ("tech_stack", "github_url", "model_url", "live_url")}),
        ("Visibility", {"fields": (("is_published", "is_featured"), "order")}),
    )

    @display(description="Image")
    def image_preview(self, obj):
        return thumbnail(obj.image)

    @display(description="Status", label={"Published": "success", "Hidden": "warning"})
    def status(self, obj):
        return "Published" if obj.is_published else "Hidden"

    @action(description="Publish selected projects")
    def publish(self, request, queryset):
        queryset.update(is_published=True)

    @action(description="Hide selected projects")
    def unpublish(self, request, queryset):
        queryset.update(is_published=False)


# ---------------------------------------------------------------- Education & activities


@admin.register(Education)
class EducationAdmin(ModelAdmin):
    list_display = ("degree", "institution", "period", "result", "order")
    list_editable = ("order",)


@admin.register(Activity)
class ActivityAdmin(ModelAdmin):
    list_display = ("text", "order")
    list_editable = ("order",)


# ---------------------------------------------------------------- Messages


@admin.register(ContactMessage)
class ContactMessageAdmin(ModelAdmin):
    list_display = ("read_state", "subject", "name", "email", "created_at")
    list_display_links = ("subject",)
    list_filter = ("is_read",)
    search_fields = ("name", "email", "subject", "message")
    readonly_fields = ("name", "email", "subject", "message", "created_at")
    fields = ("name", "email", "subject", "message", "created_at", "is_read")
    actions = ["mark_read", "mark_unread"]

    @display(description="", label={"New": "info", "Read": "default"})
    def read_state(self, obj):
        return "Read" if obj.is_read else "New"

    def has_add_permission(self, request):
        return False

    def change_view(self, request, object_id, form_url="", extra_context=None):
        ContactMessage.objects.filter(pk=object_id, is_read=False).update(is_read=True)
        return super().change_view(request, object_id, form_url, extra_context)

    @action(description="Mark selected messages as read")
    def mark_read(self, request, queryset):
        queryset.update(is_read=True)

    @action(description="Mark selected messages as unread")
    def mark_unread(self, request, queryset):
        queryset.update(is_read=False)
