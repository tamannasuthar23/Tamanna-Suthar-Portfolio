from django.db import models


class Profile(models.Model):
    name = models.CharField(max_length=100, default="Tamanna Suthar")
    title = models.CharField(max_length=120, default="Software Developer")
    kicker = models.CharField(max_length=60, default="SOFTWARE DEVELOPER")
    hero_headline = models.CharField(
        max_length=200, 
        default="Crafting scalable software and intuitive web experiences."
    )
    hero_bio = models.TextField(
        default="I build robust backend architectures, dynamic full-stack web applications, and high-performance digital products that translate complex logic into seamless experiences."
    )
    about_kicker = models.CharField(max_length=60, default="ABOUT ME")
    about_title = models.CharField(max_length=120, default="Hello!")
    about_bio_p1 = models.TextField(
        default="I am a dedicated and detail-oriented Software Developer with a deep passion for building reliable, secure, and user-centric web applications. I specialize in full-stack engineering with Python and Django, modern frontend interfaces, and database optimization."
    )
    about_bio_p2 = models.TextField(
        default="My developer journey is fueled by continuous learning, architectural clarity, and crafting software that delivers tangible value. When I'm not writing code, I love exploring emerging technologies, mentoring aspiring developers, and refining system design."
    )
    about_script_quote = models.CharField(
        max_length=255, 
        default="Crafting clean code with precision. Let me bring your vision to life."
    )
    strengths = models.TextField(
        default="Clean Architecture & Maintainable Code\nDetail-Oriented & Robust Testing\nStrong Problem Solving & Algorithms\nClear Communication & Collaboration\nRapid Learner & Adaptable to New Stacks",
        help_text="Separate each strength with a new line"
    )
    
    # Stats
    stat_experience_years = models.CharField(max_length=20, default="3+")
    stat_experience_label = models.CharField(max_length=50, default="YEARS OF EXPERIENCE")
    stat_projects_completed = models.CharField(max_length=20, default="25+")
    stat_projects_label = models.CharField(max_length=50, default="PROJECTS DELIVERED")
    stat_commits = models.CharField(max_length=20, default="500+")
    stat_commits_label = models.CharField(max_length=50, default="COMMITS & TASKS")
    stat_commitment = models.CharField(max_length=20, default="100%")
    stat_commitment_label = models.CharField(max_length=50, default="CODE COMMITMENT")
    
    # Contact info & social links
    email = models.EmailField(default="tamannasuthar@example.com")
    phone = models.CharField(max_length=40, default="+1 (555) 345-6789")
    location = models.CharField(max_length=100, default="Available Worldwide / Remote")
    linkedin_url = models.URLField(default="https://linkedin.com/in/tamannasuthar", blank=True)
    github_url = models.URLField(default="https://github.com/tamannasuthar", blank=True)
    resume_url = models.URLField(default="#", blank=True)
    
    # Images
    profile_image = models.ImageField(upload_to='profile/', blank=True, null=True)
    about_image = models.ImageField(upload_to='profile/', blank=True, null=True)
    
    # Fallback static image paths
    static_profile_image = models.CharField(max_length=255, default="images/hero_developer.jpg")
    static_about_image = models.CharField(max_length=255, default="images/workspace_about.jpg")

    class Meta:
        verbose_name = "Portfolio Profile"
        verbose_name_plural = "Portfolio Profile"

    def __str__(self):
        return f"{self.name} - {self.title}"

    def get_strengths_list(self):
        return [s.strip() for s in self.strengths.splitlines() if s.strip()]


class Service(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    icon_svg = models.TextField(
        blank=True,
        help_text="Paste inline SVG markup or SVG path"
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.title


class Experience(models.Model):
    TYPE_CHOICES = [
        ('work', 'Work Experience'),
        ('education', 'Education'),
        ('internship', 'Internship'),
        ('project', 'Projects'),
    ]

    title = models.CharField(max_length=120, help_text="Job title or Degree name")
    organization = models.CharField(max_length=120, help_text="Company or University")
    exp_type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='work')
    period = models.CharField(max_length=60, help_text="e.g. 2024 - Present")
    location = models.CharField(max_length=100, default="Remote")
    description = models.TextField()
    technologies = models.CharField(
        max_length=255, 
        blank=True, 
        help_text="Comma-separated technologies (e.g. Python, Django, REST API)"
    )
    github_url = models.URLField(blank=True, default="")
    live_url = models.URLField(blank=True, default="")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.title} @ {self.organization} ({self.period})"

    def get_tech_list(self):
        if self.technologies:
            return [t.strip() for t in self.technologies.split(',') if t.strip()]
        return []


class SkillCategory(models.Model):
    name = models.CharField(max_length=60)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name_plural = "Skill Categories"
        ordering = ['order', 'id']

    def __str__(self):
        return self.name


class Skill(models.Model):
    category = models.ForeignKey(SkillCategory, related_name='skills', on_delete=models.CASCADE)
    name = models.CharField(max_length=60)
    proficiency = models.PositiveIntegerField(default=90, help_text="0 to 100 percent")
    icon_svg = models.TextField(blank=True, help_text="Inline SVG logo markup")
    badge_color = models.CharField(max_length=30, default="#9e8571", blank=True)
    order = models.PositiveIntegerField(default=0)
    is_featured = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.name} ({self.category.name})"


class Project(models.Model):
    title = models.CharField(max_length=120)
    category = models.CharField(max_length=80, default="Web Application")
    description = models.TextField()
    tech_stack = models.CharField(
        max_length=255, 
        help_text="Comma separated technologies (e.g. Python, Django, SQLite, Vanilla JS)"
    )
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    static_image_name = models.CharField(
        max_length=255, 
        default="images/project_saas.jpg", 
        help_text="Fallback static image if no uploaded file"
    )
    github_url = models.URLField(blank=True, default="#")
    live_demo_url = models.URLField(blank=True, default="#")
    is_featured = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return self.title

    def get_tech_list(self):
        if self.tech_stack:
            return [t.strip() for t in self.tech_stack.split(',') if t.strip()]
        return []


class Certificate(models.Model):
    title = models.CharField(max_length=160)
    issuer = models.CharField(max_length=120)
    issue_date = models.CharField(max_length=60, blank=True)
    credential_type = models.CharField(max_length=80, blank=True)
    description = models.TextField()
    static_image_name = models.CharField(
        max_length=255,
        help_text="Path under static/, e.g. images/certificates/scaler_javascript.jpg"
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return f"{self.title} - {self.issuer}"


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Message from {self.name} ({self.email}) - {self.subject}"
