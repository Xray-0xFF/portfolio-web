
from django.contrib import admin
from django.urls import path
from django.urls import include

urlpatterns = [
    path('admin/', admin.site.urls),
    path("__reload__/", include("django_browser_reload.urls")),
    
    # Connection between urls blogapp and core project urls
    path('', include('blogapp.urls')),
    
    # Connection between urls admin dashboard and core project urls
    #path('', include('admin_dashboard.urls')),
    
]
