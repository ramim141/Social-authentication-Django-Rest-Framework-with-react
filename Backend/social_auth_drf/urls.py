# backend/urls.py
from django.contrib import admin
from django.urls import path, include
from users.views import GoogleLogin

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('dj_rest_auth.urls')),
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')),

    # Social provider redirect endpoints
    path('api/auth/google/', include('allauth.socialaccount.providers.google.urls')),
    path('api/auth/github/', include('allauth.socialaccount.providers.github.urls')),

    # Token exchange endpoint for Google One-Tap / popup flows
    path('api/auth/google/token/', GoogleLogin.as_view(), name='google_login'),
]