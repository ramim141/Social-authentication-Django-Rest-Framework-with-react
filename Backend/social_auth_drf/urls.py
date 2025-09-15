# backend/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('dj_rest_auth.urls')),
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')),

    # Add these for social auth
    path('api/auth/google/', include('allauth.socialaccount.providers.google.urls')),
    path('api/auth/github/', include('allauth.socialaccount.providers.github.urls')),
]