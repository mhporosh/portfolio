from django.core.cache import cache
from django.urls import reverse
from rest_framework.test import APITestCase

from .models import ContactMessage, Profile, Project, ProjectHighlight


class PortfolioApiTests(APITestCase):
    def setUp(self):
        cache.clear()  # reset contact-form throttling between tests
        Profile.objects.create(
            name="Test Person",
            title="Engineer",
            hero_intro="Hi",
            about="About",
            email="me@example.com",
            phone="+880 1",
            typewriter_phrases="APIs\n\nApps\n",
        )
        self.project = Project.objects.create(
            title="Visible", slug="visible", tech_stack="Python, Django ,, React"
        )
        ProjectHighlight.objects.create(project=self.project, text="Second", order=2)
        ProjectHighlight.objects.create(project=self.project, text="First", order=1)
        Project.objects.create(title="Hidden", slug="hidden", is_published=False)

    def test_portfolio_payload(self):
        data = self.client.get(reverse("portfolio")).json()
        self.assertEqual(data["profile"]["name"], "Test Person")
        self.assertEqual(data["profile"]["typewriter_phrases"], ["APIs", "Apps"])
        self.assertEqual(data["profile"]["phone"], "", "phone hidden unless show_phone is on")
        self.assertEqual([p["slug"] for p in data["projects"]], ["visible"])
        self.assertEqual(data["projects"][0]["tech_stack"], ["Python", "Django", "React"])
        self.assertEqual(data["projects"][0]["highlights"], ["First", "Second"])

    def test_health_skips_database(self):
        with self.assertNumQueries(0):
            response = self.client.get(reverse("health"))
        self.assertEqual(response.json(), {"status": "ok"})

    def test_unpublished_project_detail_is_404(self):
        self.assertEqual(self.client.get(reverse("project-detail", args=["hidden"])).status_code, 404)
        self.assertEqual(self.client.get(reverse("project-detail", args=["visible"])).status_code, 200)

    def test_profile_is_singleton(self):
        Profile(name="Other", title="x", hero_intro="x", about="x", email="o@example.com").save()
        self.assertEqual(Profile.objects.count(), 1)
        self.assertEqual(Profile.objects.get().name, "Other")

    def test_contact_message_saved(self):
        payload = {"name": " Ada ", "email": "ada@example.com", "subject": "Hello", "message": "Hi there"}
        response = self.client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.get().name, "Ada")

    def test_contact_rejects_blank_and_bad_email(self):
        payload = {"name": "   ", "email": "not-an-email", "subject": "Hi", "message": "x"}
        response = self.client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("email", response.json())
        self.assertFalse(ContactMessage.objects.exists())

    def test_contact_honeypot_is_silently_dropped(self):
        payload = {"name": "Bot", "email": "b@example.com", "subject": "s", "message": "m", "website": "spam"}
        response = self.client.post(reverse("contact"), payload, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertFalse(ContactMessage.objects.exists())
