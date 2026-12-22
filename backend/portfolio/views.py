from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .models import Activity, Education, Profile, Project, SkillCategory
from .serializers import (
    ActivitySerializer,
    ContactMessageSerializer,
    EducationSerializer,
    ProfileSerializer,
    ProjectSerializer,
    SkillCategorySerializer,
)


class HealthView(APIView):
    """Cheap wake-up/keep-alive check. Skips the database so Neon can still sleep."""

    authentication_classes = []

    def get(self, request):
        return Response({"status": "ok"})


def published_projects():
    return Project.objects.filter(is_published=True).prefetch_related("highlights")


class PortfolioView(APIView):
    """Everything the public site needs, in one request."""

    def get(self, request):
        context = {"request": request}
        profile = Profile.objects.first()
        categories = SkillCategory.objects.prefetch_related("skills")
        projects = list(published_projects())

        return Response(
            {
                "profile": ProfileSerializer(profile, context=context).data if profile else None,
                "skill_categories": SkillCategorySerializer(categories, many=True, context=context).data,
                "projects": ProjectSerializer(projects, many=True, context=context).data,
                "education": EducationSerializer(Education.objects.all(), many=True).data,
                "activities": ActivitySerializer(Activity.objects.all(), many=True).data,
            }
        )


class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectSerializer
    pagination_class = None

    def get_queryset(self):
        return published_projects()


class ProjectDetailView(generics.RetrieveAPIView):
    serializer_class = ProjectSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return published_projects()


class ContactMessageView(APIView):
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        honeypot = serializer.validated_data.pop("website", "")
        if not honeypot:
            serializer.save()
        # Bots that fill the honeypot get the same answer, so they don't retry.
        return Response({"detail": "Message received."}, status=status.HTTP_201_CREATED)
