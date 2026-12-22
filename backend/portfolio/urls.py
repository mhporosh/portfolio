from django.urls import path

from . import views

urlpatterns = [
    path("health/", views.HealthView.as_view(), name="health"),
    path("portfolio/", views.PortfolioView.as_view(), name="portfolio"),
    path("projects/", views.ProjectListView.as_view(), name="project-list"),
    path("projects/<slug:slug>/", views.ProjectDetailView.as_view(), name="project-detail"),
    path("contact/", views.ContactMessageView.as_view(), name="contact"),
]
