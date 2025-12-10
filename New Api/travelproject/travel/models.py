from django.db import models
from django.core.validators import MinValueValidator
# from django.utils import timezone

# users message models
class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=50, blank=True, null=True)
    message = models.TextField()
    
    def __str__(self):
        return self.name
# Gallery
class Gallery(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField(upload_to='gallery/')
    
    def __str__(self):
        return self.title
# Meet Our Team
class TeamMember(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    photo = models.ImageField(upload_to='team/', blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    facebook = models.URLField(blank=True, null=True)
    instagram = models.URLField(blank=True, null=True)
    linkedin = models.URLField(blank=True, null=True)
    
    def __str__(self):
        return self.name
#Welcome Section
class WelcomeSection(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    welcome_image = models.ImageField(upload_to='welcome/')
    
    def __str__(self):
        return self.title
#Blog Page
class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    excerpt = models.TextField()
    content = models.TextField()
    blog_image = models.ImageField(upload_to='blog/')
    author = models.CharField(max_length=100, default='Travel Team')
    date = models.DateField(auto_now_add=True)
    readtime = models.CharField(max_length=50, default='5 min read')
    
    def __str__(self):
        return self.title
    
#Get In Touch
class GetInTouch(models.Model):
    email_address_one = models.EmailField()
    email_address_two = models.EmailField()
    phone_number_one = models.CharField(max_length=50)
    phone_number_two = models.CharField(max_length=50)
    location = models.CharField(max_length=200)
    
    def __str__(self):
        return self.email_address_one

#Our Service
class OurService(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    
    def __str__(self):
        return self.title
# Category
class Category(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=100)
    emoji = models.CharField(max_length=10, default="🏷️")
    description = models.TextField(blank=True, null=True)
    
    class Meta:
        verbose_name = 'Categories'
        ordering = ['name']
        
    def __str__(self):
        return self.id

#tour Package
class TourPackage(models.Model):
    DURATION_CHOICES = [
        ('5', '5 Days / 4 Nights'),
        ('7', '7 Days / 6 Nights'),
        ('8', '8 Days / 7 Nights'),
        ('10', '10 Days / 9 Nights'),
        ('14', '14 Days / 13 Nights'),
        ('18', '18 Days / 18 Nights'),
    ]
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='packages')
    duration = models.CharField(max_length=10, choices=DURATION_CHOICES)
    package_name = models.CharField(max_length=200)
    amount = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    main_image = models.ImageField(upload_to='packages/main')
    tour_summary = models.TextField()
    flexible_customizable = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return self.package_name

#Sub Images
class SubImage(models.Model):
    tour_package = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='sub_images')
    image = models.ImageField(upload_to='packages/sub')
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.tour_package.package_name

#ItineraryDay
class ItineraryDay(models.Model):
    tour_package = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='itinerary_days')
    day = models.PositiveBigIntegerField()
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='packages/itinerary', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['day']
        unique_together = ['tour_package', 'day']
        
    def __str__(self):
        return self.day
    
class Activity(models.Model):
    itinerary_day = models.ForeignKey(ItineraryDay, on_delete=models.CASCADE, related_name='activities')
    activity = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.activity[:50]

#TourInclusion
class TourInclusion(models.Model):
    tour_package = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='tour_inclusions')
    inclusion = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.inclusion[:50]

#TourOptional Add On
class OptionalAddon(models.Model):
    tour_package = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='optional_addons')
    addon = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.addon[:50]

#Why TravelWith Us
class WhyTravelWithUs(models.Model):
    tour_package = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='why_travel_with_us')
    reason = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.reason[:50]

# Gallery
# models.py
class Logo(models.Model):
    logo_image = models.ImageField(upload_to='logo/')  # Changed from logo_image to image

    def __str__(self):
        return self.image.name

# Booking Model
class Booking(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('cancelled', 'Cancelled'),
    ]
    
    user_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=50)
    arrival_date = models.DateField()
    adults = models.PositiveIntegerField(default=1)
    children = models.PositiveIntegerField(default=0)
    children_ages = models.JSONField(default=list, blank=True)
    description = models.TextField(blank=True, null=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    place = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='bookings')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user_name} - {self.place.package_name}"
