from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.contrib import messages

from .models import Profile, Service, Experience, SkillCategory, Certificate
from .forms import ContactForm


def index_view(request):
    profile = Profile.objects.first()

    if profile is None:
        profile = Profile.objects.create()

    services = Service.objects.filter(is_active=True).order_by('order')
    experiences = Experience.objects.all().order_by('order')
    skill_categories = SkillCategory.objects.prefetch_related('skills').all()
    certificates = Certificate.objects.all().order_by('order', 'id')

    if request.method == 'POST':
        form = ContactForm(request.POST)

        if form.is_valid():
            saved_message = form.save()
            message = 'Thank you, ' + saved_message.name + '! Your message has been received.'

            if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
                return JsonResponse({'status': 'success', 'message': message})

            messages.success(request, message)
            return redirect('/#contact')

        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({
                'status': 'error',
                'message': 'Please check the form and try again.',
                'errors': form.errors
            }, status=400)
    else:
        form = ContactForm()

    context = {
        'profile': profile,
        'services': services,
        'experiences': experiences,
        'skill_categories': skill_categories,
        'certificates': certificates,
        'form': form,
    }

    return render(request, 'portfolio/index.html', context)
