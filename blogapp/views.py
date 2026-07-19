from django.shortcuts import render



    
# CReate view page about me
def about_me(request) :
    return render(request,'blogapp/aboutme.html')



# Strat view page education
def education(request):
    return render(request, 'blogapp/education.html')




# Start page skills

def skill(request) :
    return render(request, 'blogapp/skills.html')


# Start page Exeperiences 
def experience(request) :
    return render(request,'blogapp/experiences.html')



# Start page projects 
def projects(request) :
    return render(request, 'blogapp/projects.html')


# Start page Achivements
def achivemets(request) :
    return render(request, 'blogapp/achievements.html')



# Start page Current Focus 
def currentFocus(request) :
    return render(request, 'blogapp/currentFocus.html' )

# Start Contact Page 
def contactPage(request):
    return render(request, 'blogapp/contactPage.html')