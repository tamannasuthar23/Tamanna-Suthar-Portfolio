from django.contrib import admin
from .models import (
    Profile,
    Service,
    Experience,
    SkillCategory,
    Skill,
    Project,
    Certificate,
    ContactMessage
)


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    fieldsets = (
        ('Header & Identity', {
            'fields': ('name', 'title', 'kicker', 'hero_headline', 'hero_bio', 'profile_image', 'static_profile_image')
        }),
        ('About Me Section', {
            'fields': ('about_kicker', 'about_title', 'about_bio_p1', 'about_bio_p2', 'about_script_quote', 'strengths', 'about_image', 'static_about_image')
        }),
        ('Statistics Counter', {
            'fields': (
                ('stat_experience_years', 'stat_experience_label'),
                ('stat_projects_completed', 'stat_projects_label'),
                ('stat_commits', 'stat_commits_label'),
                ('stat_commitment', 'stat_commitment_label'),
            )
        }),
        ('Contact & Social Profiles', {
            'fields': ('email', 'phone', 'location', 'linkedin_url', 'github_url', 'resume_url')
        }),
    )

    def has_add_permission(self, request):
        # Limit to 1 profile instance for convenience
        count = Profile.objects.count()
        if count >= 1:
            return False
        return super().has_add_permission(request)


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    search_fields = ('title', 'description')


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('title', 'organization', 'exp_type', 'period', 'order')
    list_editable = ('order',)
    list_filter = ('exp_type',)
    search_fields = ('title', 'organization', 'description', 'technologies')


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    fields = ('name', 'proficiency', 'order', 'is_featured')


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'order')
    list_editable = ('order',)
    inlines = [SkillInline]


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'proficiency', 'order', 'is_featured')
    list_editable = ('proficiency', 'order', 'is_featured')
    list_filter = ('category', 'is_featured')
    search_fields = ('name', 'category__name')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'is_featured', 'order', 'created_at')
    list_editable = ('is_featured', 'order')
    list_filter = ('is_featured', 'category')
    search_fields = ('title', 'description', 'tech_stack')


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ('title', 'issuer', 'issue_date', 'order')
    list_editable = ('order',)
    search_fields = ('title', 'issuer', 'description')


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at', 'is_read')
    list_editable = ('is_read',)
    list_filter = ('is_read', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')
    readonly_fields = ('name', 'email', 'subject', 'message', 'created_at')
