from django.test import TestCase, Client
from django.urls import reverse
from portfolio.models import Profile, Service, Experience, SkillCategory, Skill, Project, ContactMessage


class PortfolioTests(TestCase):
    def setUp(self):
        self.client = Client()
        self.profile = Profile.objects.create(
            name="Tamanna Suthar",
            title="Software Developer",
            email="tamanna@example.com"
        )
        self.service = Service.objects.create(
            title="Backend Development",
            description="High-performance backend engineering.",
            order=1
        )
        self.experience = Experience.objects.create(
            title="Full-Stack Engineer",
            organization="Innovate Corp",
            exp_type="work",
            period="2024 - Present",
            description="Developing web apps."
        )
        self.cat = SkillCategory.objects.create(name="Programming Languages", order=1)
        self.skill = Skill.objects.create(category=self.cat, name="Python", proficiency=95)
        self.project = Project.objects.create(
            title="Analytics Engine",
            category="Web Application",
            description="Real-time dashboard",
            tech_stack="Python, Django, SQLite"
        )

    def test_index_page_status_code(self):
        response = self.client.get(reverse('portfolio:index'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Tamanna Suthar")
        self.assertContains(response, "Software Developer")
        self.assertContains(response, "Backend Development")
        self.assertContains(response, "Analytics Engine")
        self.assertContains(response, "Python")

    def test_contact_form_valid_submission(self):
        post_data = {
            'name': 'Sarah Connor',
            'email': 'sarah@example.com',
            'subject': 'Full-Stack Project Collaboration',
            'message': 'Hello Tamanna, I would love to collaborate on a new Django project with you!'
        }
        response = self.client.post(reverse('portfolio:index'), data=post_data)
        # Should redirect to /#contact
        self.assertEqual(response.status_code, 302)
        self.assertEqual(ContactMessage.objects.count(), 1)
        msg = ContactMessage.objects.first()
        self.assertEqual(msg.name, 'Sarah Connor')
        self.assertEqual(msg.email, 'sarah@example.com')
        self.assertEqual(msg.is_read, False)

    def test_contact_form_ajax_submission(self):
        post_data = {
            'name': 'Alex Rivers',
            'email': 'alex@example.com',
            'subject': 'Freelance Software Development',
            'message': 'We have an upcoming project and would love to hire you.'
        }
        response = self.client.post(
            reverse('portfolio:index'), 
            data=post_data,
            headers={'X-Requested-With': 'XMLHttpRequest'}
        )
        self.assertEqual(response.status_code, 200)
        json_data = response.json()
        self.assertEqual(json_data['status'], 'success')
        self.assertIn('Thank you, Alex Rivers', json_data['message'])

    def test_contact_form_invalid_submission(self):
        post_data = {
            'name': '',
            'email': 'invalid-email',
            'subject': '',
            'message': 'short'
        }
        response = self.client.post(
            reverse('portfolio:index'), 
            data=post_data,
            headers={'X-Requested-With': 'XMLHttpRequest'}
        )
        self.assertEqual(response.status_code, 400)
        json_data = response.json()
        self.assertEqual(json_data['status'], 'error')
        self.assertIn('name', json_data['errors'])
        self.assertIn('email', json_data['errors'])
