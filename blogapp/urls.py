from django.urls import path
from . import views

# Apps name used in the project here
app_name = 'blogapp'

urlpatterns = [
    # path('', views.homepage, name='homepage'), # urls connect to home page view
    
    # urls connect to about me page view
    path('', views.about_me, name='about_me'),
    path('myeducation/', views.education, name='education'),
    path('skills/', views.skill, name='skill'),
    path('experiences/', views.experience , name='experience'),
    path('projects/', views.projects, name='projects'),
    path('achievemets/', views.achivemets, name='achiev'),
    path('currentFocus/', views.currentFocus, name='currentFocus'),
    path('contactPage/', views.contactPage, name="contactPage"),
    
    
]

