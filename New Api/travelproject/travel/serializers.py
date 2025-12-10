import os
from rest_framework import serializers
from .models import *

#CONTACT MESSAGE SERIALIZER
class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = '__all__'

#GALLERY SERIALIZER
class GallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = Gallery
        fields = '__all__'

#OUR TEAM MEMBERS SERIALIZER
class OurteamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = '__all__'
#Welcom Section
class WelcomeSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = WelcomeSection
        fields = '__all__'
#Blog Post
class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = '__all__'
#Get In Touch
class GetInTouchSerializer(serializers.ModelSerializer):
    class Meta:
        model = GetInTouch
        fields = '__all__'
#Our Serivce
class OurServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = OurService
        fields = '__all__'
#Category
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

# Activety for itinerary
class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = '__all__'

#itinerary
class ItineraryDaySerializer(serializers.ModelSerializer):
    activities = ActivitySerializer(many=True, read_only=True)
    
    class Meta:
        model = ItineraryDay
        fields = '__all__'

#sub images
class SubImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = SubImage
        fields = '__all__'

#Tour Inclution
class TourInclusionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourInclusion
        fields = '__all__'
        
#Optional Add
class OptionalAddonSerializer(serializers.ModelSerializer):
    class Meta:
        model = OptionalAddon
        fields = '__all__'

#why With Us
class WhyTravelWithUsSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhyTravelWithUs
        fields = '__all__'
        
#Tour Pakcage
class TourPackageSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_emoji = serializers.CharField(source='category.emoji', read_only=True)
    sub_images = SubImageSerializer(many=True, read_only=True)
    itinerary_days = ItineraryDaySerializer(many=True, read_only=True)
    tour_inclusions = TourInclusionSerializer(many=True, read_only=True)
    optional_addons = OptionalAddonSerializer(many=True, read_only=True)
    why_travel_with_us = WhyTravelWithUsSerializer(many=True, read_only=True)

    class Meta:
        model = TourPackage
        fields = [
            'id', 'category', 'category_name', 'category_emoji', 'duration', 
            'package_name', 'amount', 'main_image', 'tour_summary', 
            'flexible_customizable', 'sub_images', 'itinerary_days', 
            'tour_inclusions', 'optional_addons', 'why_travel_with_us',
            'created_at', 'updated_at'
        ]

# Itinerary Day Create Serializer
# Itinerary Day Serializer for reading
class ItineraryDaySerializer(serializers.ModelSerializer):
    activities = ActivitySerializer(many=True, read_only=True)
    
    class Meta:
        model = ItineraryDay
        fields = '__all__'

# Tour Package CREATE Serializer (COMPLETELY REMOVE itinerary_days)
class TourPackageCreateSerializer(serializers.ModelSerializer):
    sub_images = serializers.ListField(
        child=serializers.ImageField(),
        write_only=True,
        required=False
    )
    tour_inclusions = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )
    optional_addons = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )
    why_travel_with_us = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )

    class Meta:
        model = TourPackage
        fields = [
            'category', 'duration', 'package_name', 'amount', 'main_image',
            'tour_summary', 'flexible_customizable', 'sub_images',
            'tour_inclusions', 'optional_addons', 'why_travel_with_us'
            # NO itinerary_days here
        ]

    def create(self, validated_data):
        # Extract nested data
        sub_images = validated_data.pop('sub_images', [])
        tour_inclusions = validated_data.pop('tour_inclusions', [])
        optional_addons = validated_data.pop('optional_addons', [])
        why_travel_with_us = validated_data.pop('why_travel_with_us', [])
        
        # Create main tour package
        tour_package = TourPackage.objects.create(**validated_data)
        
        # Create sub images
        for image in sub_images:
            SubImage.objects.create(tour_package=tour_package, image=image)
        
        # Create tour inclusions
        for inclusion in tour_inclusions:
            TourInclusion.objects.create(tour_package=tour_package, inclusion=inclusion)
        
        # Create optional addons
        for addon in optional_addons:
            OptionalAddon.objects.create(tour_package=tour_package, addon=addon)
        
        # Create why travel with us reasons
        for reason in why_travel_with_us:
            WhyTravelWithUs.objects.create(tour_package=tour_package, reason=reason)
        
        return tour_package
    
# Add this to your serializers.py
# {
#     "success": false,
#     "error": "cannot pickle 'BufferedRandom' instances"
#  This Error i Add this one}
# Tour Package UPDATE Serializer (FIXED VERSION)
class TourPackageUpdateSerializer(serializers.ModelSerializer):
    # Add these fields to handle updates
    sub_images = serializers.ListField(
        child=serializers.ImageField(),
        write_only=True,
        required=False
    )
    tour_inclusions = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )
    optional_addons = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )
    why_travel_with_us = serializers.ListField(
        child=serializers.CharField(),
        write_only=True,
        required=False
    )

    class Meta:
        model = TourPackage
        fields = [
            'category', 'duration', 'package_name', 'amount', 'main_image',
            'tour_summary', 'flexible_customizable', 'sub_images',
            'tour_inclusions', 'optional_addons', 'why_travel_with_us'
        ]
    
    def update(self, instance, validated_data):
        # Extract nested data
        sub_images = validated_data.pop('sub_images', None)
        tour_inclusions = validated_data.pop('tour_inclusions', None)
        optional_addons = validated_data.pop('optional_addons', None)
        why_travel_with_us = validated_data.pop('why_travel_with_us', None)
        
        # Update basic fields
        instance = super().update(instance, validated_data)
        
        # Handle sub images update if provided
        if sub_images is not None:
            # Delete existing sub images
            instance.sub_images.all().delete()
            # Create new sub images
            for image in sub_images:
                SubImage.objects.create(tour_package=instance, image=image)
        
        # Handle tour inclusions update if provided
        if tour_inclusions is not None:
            # Delete existing tour inclusions
            instance.tour_inclusions.all().delete()
            # Create new tour inclusions
            for inclusion in tour_inclusions:
                TourInclusion.objects.create(tour_package=instance, inclusion=inclusion)
        
        # Handle optional addons update if provided
        if optional_addons is not None:
            # Delete existing optional addons
            instance.optional_addons.all().delete()
            # Create new optional addons
            for addon in optional_addons:
                OptionalAddon.objects.create(tour_package=instance, addon=addon)
        
        # Handle why travel with us update if provided
        if why_travel_with_us is not None:
            # Delete existing reasons
            instance.why_travel_with_us.all().delete()
            # Create new reasons
            for reason in why_travel_with_us:
                WhyTravelWithUs.objects.create(tour_package=instance, reason=reason)
        
        return instance
    
# this is the image is not saving

# Itinerary Day UPDATE Serializer
class ItineraryDayUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ItineraryDay
        fields = ['day', 'title', 'description', 'image']
    
    def update(self, instance, validated_data):
        # Handle image separately to ensure proper file handling
        image_file = validated_data.pop('image', None)
        
        if image_file:
            # Delete old image file if exists
            if instance.image:
                try:
                    old_image_path = instance.image.path
                    if os.path.exists(old_image_path):
                        os.remove(old_image_path)
                except Exception as e:
                    print(f"Warning: Could not delete old image: {e}")
            
            instance.image = image_file
        
        # Update other fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        
        instance.save()
        return instance
    
class LogoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Logo
        fields = '__all__'

# Booking Serializer
class BookingSerializer(serializers.ModelSerializer):
    # For reading: nested package serializer to get all package details
    place = serializers.SerializerMethodField(read_only=True)
    # For writing: accept place ID as integer
    place_id = serializers.IntegerField(write_only=True, required=True)
    
    class Meta:
        model = Booking
        fields = [
            'id', 'user_name', 'email', 'phone', 'arrival_date', 
            'adults', 'children', 'children_ages', 'description', 
            'price', 'status', 'place', 'place_id', 'created_at', 'updated_at'
        ]
    
    def get_place(self, obj):
        """Build complete URL for images"""
        request = self.context.get('request')
        package_data = TourPackageSerializer(obj.place, context={'request': request}).data
        
        # Build complete URLs for images
        if package_data.get('main_image'):
            if request:
                package_data['main_image'] = request.build_absolute_uri(package_data['main_image'])
            else:
                package_data['main_image'] = f"http://127.0.0.1:8000{package_data['main_image']}"
        
        # Fix sub_images URLs
        if package_data.get('sub_images'):
            for sub_image in package_data['sub_images']:
                if sub_image.get('image'):
                    if request:
                        sub_image['image'] = request.build_absolute_uri(sub_image['image'])
                    else:
                        sub_image['image'] = f"http://127.0.0.1:8000{sub_image['image']}"
        
        return package_data
    
    def create(self, validated_data):
        """Override create to handle place_id properly"""
        place_id = validated_data.pop('place_id')
        booking = Booking.objects.create(place_id=place_id, **validated_data)
        return booking