from django.conf import settings
from django.core.files.storage import default_storage
from django.db import models


def document_storage():
    """PDFs must be stored as Cloudinary "raw" files (free plans block PDF images)."""
    if settings.USE_CLOUDINARY:
        from cloudinary_storage.storage import RawMediaCloudinaryStorage

        return RawMediaCloudinaryStorage()
    return default_storage


class Profile(models.Model):
    """Personal info shown across the site. There is only ever one row."""

    name = models.CharField(max_length=150)
    title = models.CharField(max_length=120, help_text="Main role, e.g. Software Engineer.")
    subtitle = models.CharField(
        max_length=150, blank=True, help_text="Secondary role, e.g. Backend Developer (Django)."
    )
    hero_intro = models.TextField(help_text="One or two sentences under the big hero heading.")
    about = models.TextField(help_text="Professional summary for the About section.")
    typewriter_phrases = models.TextField(
        blank=True,
        help_text='Hero animation: "I build ___". One phrase per line.',
    )
    photo = models.ImageField(upload_to="profile/", blank=True)
    resume = models.FileField(
        upload_to="resume/",
        storage=document_storage,
        blank=True,
        help_text="CV file (PDF) for the Download CV button.",
    )

    location = models.CharField(max_length=150, blank=True)
    email = models.EmailField()
    secondary_email = models.EmailField(blank=True)
    phone = models.CharField(max_length=30, blank=True)
    show_phone = models.BooleanField(
        default=False, help_text="Show the phone number publicly on the contact page."
    )
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)

    open_to_work = models.BooleanField(default=True)
    availability_text = models.CharField(max_length=80, default="Open to opportunities", blank=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "profile"
        verbose_name_plural = "profile"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        self.pk = 1  # singleton
        super().save(*args, **kwargs)

    @property
    def phrases(self):
        return [line.strip() for line in self.typewriter_phrases.splitlines() if line.strip()]


class SkillCategory(models.Model):
    class Icon(models.TextChoices):
        CODE = "code", "Code"
        SERVER = "server", "Server"
        LAYOUT = "layout", "Layout"
        DATABASE = "database", "Database"
        BRAIN = "brain", "Brain (AI/ML)"
        WRENCH = "wrench", "Wrench (tools)"
        BOOK = "book", "Book"
        CLOUD = "cloud", "Cloud"
        CPU = "cpu", "CPU"

    name = models.CharField(max_length=80)
    icon = models.CharField(max_length=20, choices=Icon.choices, default=Icon.CODE)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "skill categories"

    def __str__(self):
        return self.name


class Skill(models.Model):
    category = models.ForeignKey(SkillCategory, on_delete=models.CASCADE, related_name="skills")
    name = models.CharField(max_length=80)
    is_highlighted = models.BooleanField(
        default=False,
        help_text="Show as a floating badge on the hero photo and in the terminal card (up to 5 are used).",
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Project(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, help_text="Used in the project's URL.")
    subtitle = models.CharField(max_length=200, blank=True)
    summary = models.TextField(blank=True, help_text="Short description for project cards.")
    image = models.ImageField(upload_to="projects/", blank=True)
    image_alt = models.CharField(max_length=200, blank=True)
    tech_stack = models.CharField(
        max_length=500,
        blank=True,
        help_text="Comma-separated, in display order, e.g. Python, Django, React, MySQL.",
    )
    github_url = models.URLField("GitHub URL", blank=True)
    model_url = models.URLField("model URL", blank=True, help_text="e.g. a Hugging Face model page.")
    live_url = models.URLField("live demo URL", blank=True)

    is_featured = models.BooleanField(default=True, help_text="Show on the homepage.")
    is_published = models.BooleanField(default=True, help_text="Untick to hide everywhere.")
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "-created_at"]

    def __str__(self):
        return self.title

    def get_absolute_url(self):
        return f"{settings.PORTFOLIO_URL}/projects/{self.slug}"

    @property
    def tech_list(self):
        return [item.strip() for item in self.tech_stack.split(",") if item.strip()]


class ProjectHighlight(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="highlights")
    text = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.text[:60]


class Education(models.Model):
    degree = models.CharField(max_length=200)
    institution = models.CharField(max_length=200)
    period = models.CharField(max_length=50, blank=True, help_text='e.g. "2022 - 2026" or "2026".')
    result = models.CharField(max_length=50, blank=True, help_text='e.g. "CGPA: 3.26 / 4.00".')
    location = models.CharField(max_length=150, blank=True)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "education"

    def __str__(self):
        return f"{self.degree}, {self.institution}"


class Activity(models.Model):
    """Extra-curricular activities, contests, clubs."""

    text = models.CharField(max_length=300)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "extra-curricular activity"
        verbose_name_plural = "extra-curricular activities"

    def __str__(self):
        return self.text


class ContactMessage(models.Model):
    name = models.CharField(max_length=120)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField(max_length=5000)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name}: {self.subject}"
