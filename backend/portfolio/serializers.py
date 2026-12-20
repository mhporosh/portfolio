from rest_framework import serializers

from .models import Activity, ContactMessage, Education, Profile, Project, Skill, SkillCategory


class ProfileSerializer(serializers.ModelSerializer):
    typewriter_phrases = serializers.ListField(source="phrases", child=serializers.CharField())
    phone = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = [
            "name",
            "title",
            "subtitle",
            "hero_intro",
            "about",
            "typewriter_phrases",
            "photo",
            "resume",
            "location",
            "email",
            "secondary_email",
            "phone",
            "github_url",
            "linkedin_url",
            "open_to_work",
            "availability_text",
        ]

    def get_phone(self, obj):
        return obj.phone if obj.show_phone else ""


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["name", "is_highlighted"]


class SkillCategorySerializer(serializers.ModelSerializer):
    skills = SkillSerializer(many=True, read_only=True)

    class Meta:
        model = SkillCategory
        fields = ["id", "name", "icon", "skills"]


class ProjectSerializer(serializers.ModelSerializer):
    tech_stack = serializers.ListField(source="tech_list", child=serializers.CharField())
    highlights = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            "id",
            "slug",
            "title",
            "subtitle",
            "summary",
            "image",
            "image_alt",
            "tech_stack",
            "highlights",
            "github_url",
            "model_url",
            "live_url",
            "is_featured",
        ]

    def get_highlights(self, obj):
        # Uses the prefetched highlights (already ordered by the model's Meta).
        return [highlight.text for highlight in obj.highlights.all()]


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ["id", "degree", "institution", "period", "result", "location", "description"]


class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = ["id", "text"]


class ContactMessageSerializer(serializers.ModelSerializer):
    # Honeypot: real visitors never see or fill this field.
    website = serializers.CharField(required=False, allow_blank=True, write_only=True)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "subject", "message", "website"]

    def validate(self, attrs):
        for field in ("name", "subject", "message"):
            attrs[field] = attrs[field].strip()
            if not attrs[field]:
                raise serializers.ValidationError({field: "This field may not be blank."})
        return attrs
