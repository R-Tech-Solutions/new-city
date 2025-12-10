from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import *
from .serializers import *
import os
from django.conf import settings
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
#Start the Users Message
#CREATE - Add the new message
@api_view(['POST'])
def create_message(request):
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

#READ ALL - Get all message
@api_view(['GET'])
def get_all_messages(request):
    messages = ContactMessage.objects.all()
    serializer = ContactMessageSerializer(messages, many=True)
    return Response(serializer.data)

#READ ONE - Get Single Message
@api_view(['GET'])
def get_message(request, id):
    try:
        message = ContactMessage.objects.get(id=id)
        serializer = ContactMessageSerializer(message)
        return Response(serializer.data)
    except ContactMessage.DoesNotExist:
        return Response({'error': 'Message not found'}, status=status.HTTP_404_NOT_FOUND)

#UPDATE- edit message
@api_view(['PUT'])
def update_message(request, id):
    try:
        message = ContactMessage.objects.get(id=id)
        serializer = ContactMessageSerializer(message, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except ContactMessage.DoesNotExist:
        return Response({'error': 'Message not found'}, status=status.HTTP_404_NOT_FOUND)
    
    
#DELETE - Remove message
@api_view(['DELETE'])
def delete_message(request, id):
    try:
        message = ContactMessage.objects.get(id=id)
        message.delete()
        return Response({'message': 'Message deleted successfully'},status=status.HTTP_204_NO_CONTENT)
    except ContactMessage.DoesNotExist:
        return Response({'error': 'Message not found'}, status=status.HTTP_404_NOT_FOUND)
#End the Users Message


#start the Gallery
#CREATE - Add the Gellery image
@api_view(['POST'])
def create_gallery(request):
    serializer = GallerySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

#READ GALLERY
@api_view(['GET'])
def get_all_gallery(request):
    galleries = Gallery.objects.all()
    serializer = GallerySerializer(galleries, many=True)
    return Response(serializer.data)

#READ ONE BY ONE
@api_view(['GET'])
def get_gellery(request, id):
    try:
        gallery = Gallery.objects.get(id=id)
        serializer = GallerySerializer(gallery)
        return Response(serializer.data)
    except Gallery.DoesNotExist:
        return Response({'error': 'Gallery not found'}, status=status.HTTP_404_NOT_FOUND)
    
#UPDATE 
@api_view(['PUT'])
def update_gallery(request, id):
    try:
        gallery = Gallery.objects.get(id=id)
        #old image delete
        old_image = gallery.image.path if gallery.image else None
        serializer = GallerySerializer(gallery, data=request.data)
        if serializer.is_valid():   
            serializer.save()
            # Remove old image file if new one uploaded
            if 'image' in request.FILES and old_image and os.path.exists(old_image):
                os.remove(old_image)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Gallery.DoesNotExist:
        return Response({'error': 'Gallery not found'}, status=status.HTTP_404_NOT_FOUND)

#DELETE - reomve gellery
@api_view(['DELETE'])
def delete_gallery(request, id):
    try:
        gallery = Gallery.objects.get(id=id)
        #Delete the image file form media folder
        image_path = os.path.join(settings.MEDIA_ROOT, gallery.image.name)
        if os.path.exists(image_path):
            os.remove(image_path)
        gallery.delete()
        return Response({'message': 'Gallery deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except Gallery.DoesNotExist:
        return Response({'error': 'Gallery not found'}, status=status.HTTP_404_NOT_FOUND)
#end the GallerY

#Our Team Member Start
#CREATE - Add the Team Member
@api_view(['POST'])
def create_team(request):
    serializer = OurteamMemberSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
#READ ALL - Get all Team Member
@api_view(['GET'])
def get_all_team(request):
    teams = TeamMember.objects.all()
    serializer = OurteamMemberSerializer(teams, many=True)
    return Response(serializer.data)

#READ ONE - Get Single Team Member
@api_view(['GET'])
def get_team(request, id):
    try:
        team = TeamMember.objects.get(id=id)
        serializer = OurteamMemberSerializer(team)
        return Response(serializer.data)
    except TeamMember.DoesNotExist:
        return Response({'error': 'Team member not found'}, status=status.HTTP_404_NOT_FOUND)

#UPDATE- edit Team Member
@api_view(['PUT'])
def update_team(request, id):
    try:
        team = TeamMember.objects.get(id=id)
        #old image delete
        old_image = team.photo.path if team.photo else None
        serializer = OurteamMemberSerializer(team, data=request.data)
        if serializer.is_valid():
            serializer.save()
            # remove the old image if new one uploaded
            if 'photo' in request.FILES and old_image and os.path.exists(old_image):
                os.remove(old_image)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except TeamMember.DoesNotExist:
        return Response({'error': 'Team member not found'}, status=status.HTTP_404_NOT_FOUND)
    
#DELETE -remove OurTeamember
@api_view(['DELETE'])
def delete_team(request, id):
    try:
        team = TeamMember.objects.get(id=id)
        #Delete the image file form media folder
        image_path = os.path.join(settings.MEDIA_ROOT, team.photo.name)
        if os.path.exists(image_path):
            os.remove(image_path)
        team.delete()
        return Response({'message': 'Team member deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except TeamMember.DoesNotExist:
        return Response({'error': 'Team member not found'}, status=status.HTTP_404_NOT_FOUND)
#Our Team Member End

#Welcome Section Start
#CREATE - Add the new Welcome Section
@api_view(['POST'])
def create_welcome(request):
    serializer = WelcomeSectionSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
# READ ALL - Get All Welcome Section
@api_view(['GET'])
def get_all_welcome(request):
    welcome = WelcomeSection.objects.all()
    serializer = WelcomeSectionSerializer(welcome, many=True)
    return Response(serializer.data)
#READ ONE - Get Single Welcome Section
@api_view(['GET'])
def get_welcome(request, id):
    try:
        welcome = WelcomeSection.objects.get(id=id)
        serializer = WelcomeSectionSerializer(welcome)
        return Response(serializer.data)
    except WelcomeSection.DoesNotExist:
        return Response({'error': 'Welcome section not found'}, status=status.HTTP_404_NOT_FOUND)

#UPDAT- edit welcome
@api_view(['PUT'])
def update_welcome(request, id):
    try:
        welcome = WelcomeSection.objects.get(id=id)
        #old image delete
        old_image = welcome.welcome_image.path if welcome.welcome_image else None
        serializer = WelcomeSectionSerializer(welcome, data=request.data)
        if serializer.is_valid():
            serializer.save()
            # remove the old image if new one uploaded
            if 'welcome_image' in request.FILES and old_image and os.path.exists(old_image):
                os.remove(old_image)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except WelcomeSection.DoesNotExist:
        return Response({'error': 'Welcome section not found'})
#DELETE -Remove Welcome
@api_view(['DELETE'])
def delete_welcome(request, id):
    try:
        welcome = WelcomeSection.objects.get(id=id)
        #DELETE THE IMAGE FILE FROM MEDIA Folder
        image_path = os.path.join(settings.MEDIA_ROOT, welcome.welcome_image.name)
        if os.path.exists(image_path):
            os.remove(image_path)
        welcome.delete()
        return Response({'message': 'Welcome section deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except WelcomeSection.DoesNotExist:
        return Response({'error': 'Welcome section not found'}, status=status.HTTP_404_NOT_FOUND)
#Welcome Section End

#Blog Post Start
#CREATE BLOG- Add the New Blog
@api_view(['POST'])
def create_blog(request):
    serializer = BlogPostSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
#READ BLOG ALL
@api_view(['GET'])
def get_all_blog(request):
    blogs = BlogPost.objects.all()
    serializer = BlogPostSerializer(blogs, many=True)
    return Response(serializer.data)
#READ BLOG ONE BY ONE
@api_view(['GET'])
def get_blog(request, id):
    try:
        blogs = BlogPost.objects.get(id=id)
        serializer = BlogPostSerializer(blogs)
        return Response(serializer.data)
    except BlogPost.DoesNotExist:
        return Response({'error': 'Blog not found'}, status=status.HTTP_404_NOT_FOUND)
    
#UPDATE THE BLOG
@api_view(['PUT'])
def update_blog(request, id):
    try:
        blogs = BlogPost.objects.get(id=id)
        #od image delete
        old_image = blogs.blog_image.path if blogs.blog_image else None
        serializer = BlogPostSerializer(blogs, data=request.data)
        if serializer.is_valid():
            serializer.save()
            #remove old image
            if 'blog_image' in request.FILES and old_image and os.path.exists(old_image):
                os.remove(old_image)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except BlogPost.DoesNotExist:
        return Response({'error': 'Blog not found'}, status=status.HTTP_404_NOT_FOUND)

#DELETE THE BLOG
@api_view(['DELETE'])
def delete_blog(request, id):
    try:
        blogs = BlogPost.objects.get(id=id)
        #DELETE THE IMAGE FILE FROM MEDIA FOLDER
        image_path = os.path.join(settings.MEDIA_ROOT, blogs.blog_image.name)
        if os.path.exists(image_path):
            os.remove(image_path)
        blogs.delete()
        return Response({'message': 'Blog deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except BlogPost.DoesNotExist:
        return Response({'error': 'Blog not found'}, status=status.HTTP_404_NOT_FOUND)
#Blog Post End

#Get In Touch Start
#CREATE - Add the New Get In Touch
@api_view(['POST'])
def create_contact(request):
    serializer = GetInTouchSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

#READ ALL GET IN TOUCH
@api_view(['GET'])
def get_all_contact(request):
    contacts = GetInTouch.objects.all()
    serializer = GetInTouchSerializer(contacts, many=True)
    return Response(serializer.data)

#READ ONE GET IN TOUCH
@api_view(['GET'])
def get_contact(request, id):
    try:
        contact = GetInTouch.objects.get(id=id)
        serializer = GetInTouchSerializer(contact)
        return Response(serializer.data)
    except GetInTouch.DoesNotExist:
        return Response({'error': 'Contact not found'}, status=status.HTTP_404_NOT_FOUND)

#UPDATE - Edit Get In Touch
@api_view(['PUT'])
def update_contact(request, id):
    try:
        contact = GetInTouch.objects.get(id=id)
        serializer = GetInTouchSerializer(contact, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except GetInTouch.DoesNotExist:
        return Response({'error': 'Contact not found'}, status=status.HTTP_404_NOT_FOUND)
    
@api_view(['DELETE'])
def delete_contact(request, id):
    try:
        contact = GetInTouch.objects.get(id=id)
        contact.delete()
        return Response({'message': 'Contact deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except GetInTouch.DoesNotExist:
        return Response({'error': 'Contact not found'}, status=status.HTTP_404_NOT_FOUND)
#Get In Touch End

#OUR Services Start
#CREATE - Add the New Service
@api_view(['POST'])
def create_service(request):
    serializer = OurServiceSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

#READ ALL SERVICES
@api_view(['GET'])
def get_all_service(request):
    service = OurService.objects.all()
    serializer = OurServiceSerializer(service, many=True)
    return Response(serializer.data)

#READ ONE SERVICE
@api_view(['GET'])
def get_service(request, id):
    try:
        service = OurService.objects.get(id=id)
        serializer = OurServiceSerializer(service)
        return Response(serializer.data)
    except OurService.DoesNotExist:
        return Response({'error': 'Service not found'}, status=status.HTTP_404_NOT_FOUND)
    
#UPDATE Service
@api_view(['PUT'])
def update_service(request, id):
    try:
        service = OurService.objects.get(id=id)
        serializer = OurServiceSerializer(service, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except OurService.DoesNotExist:
        return Response({'error': 'Service not found'}, status=status.HTTP_404_NOT_FOUND)
    
#DELETE Service
@api_view(['DELETE'])
def delete_service(request, id):
    try:
        service = OurService.objects.get(id=id)
        service.delete()
        return Response({'message': 'Message deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except OurService.DoesNotExist:
        return Response({'error': 'Message not found'}, status=status.HTTP_404_NOT_FOUND)
#OUR Services End

#PACKAGES START
#CREATE - add new package
@api_view(['POST'])
def create_tour_package(request):
    try:
        print("=" * 50)
        print("DEBUG: CREATE TOUR PACKAGE REQUEST")
        print("=" * 50)
        
        # Debug: Print all data and files
        print("DEBUG: Request DATA keys:", list(request.data.keys()))
        print("DEBUG: Request FILES keys:", list(request.FILES.keys()))
        
        # Print all files with their exact keys
        for key, file in request.FILES.items():
            print(f"DEBUG: FILE - {key}: {file.name} (size: {file.size})")
        
        # Step 1: First create the tour package without itinerary days
        package_serializer = TourPackageCreateSerializer(data=request.data)
        
        if not package_serializer.is_valid():
            print("DEBUG: Package serializer errors:", package_serializer.errors)
            return Response({'success': False, 'errors': package_serializer.errors}, status=status.HTTP_400_BAD_REQUEST)
        
        # Create the tour package
        tour_package = package_serializer.save()
        print(f"DEBUG: Tour package created with ID: {tour_package.id}")
        
        # Step 2: Now handle itinerary days separately
        itinerary_days_created = []
        i = 0
        
        while True:
            # Check if we have more itinerary days using different possible key formats
            day_key_1 = f'itinerary_days[{i}][day]'
            day_key_2 = f'itinerary_days[{i}].day'
            day_key_3 = f'itinerary_days.{i}.day'
            
            day_number = None
            used_key = None
            
            # Try different key formats
            for key_format in [day_key_1, day_key_2, day_key_3]:
                if key_format in request.data:
                    day_number = request.data.get(key_format)
                    used_key = key_format
                    break
            
            if not day_number:
                print(f"DEBUG: No more itinerary days found at index {i}")
                break
            
            print(f"DEBUG: Processing itinerary day {i} (using key: {used_key})")
            
            # Extract day data using the same key pattern
            base_key = used_key.replace('[day]', '').replace('.day', '')
            
            title = request.data.get(f'{base_key}[title]') or request.data.get(f'{base_key}.title', '')
            description = request.data.get(f'{base_key}[description]') or request.data.get(f'{base_key}.description', '')
            
            print(f"DEBUG: Day {i} - day: {day_number}, title: {title}")
            print(f"DEBUG: Description length: {len(description)}")
            
            # Get the image file - try multiple key formats
            image_file = None
            image_keys_to_try = [
                f'{base_key}[image]',
                f'{base_key}.image',
                f'itinerary_days[{i}][image]',
                f'itinerary_days.{i}.image'
            ]
            
            for image_key in image_keys_to_try:
                if image_key in request.FILES:
                    image_file = request.FILES[image_key]
                    print(f"DEBUG: ✅ FOUND IMAGE for day {i}: {image_key} -> {image_file.name}")
                    break
            
            if not image_file:
                print(f"DEBUG: ❌ NO IMAGE found for day {i}. Tried keys: {image_keys_to_try}")
                # Print all available file keys for debugging
                print(f"DEBUG: Available file keys: {list(request.FILES.keys())}")
            
            # Validate required fields
            if not day_number:
                tour_package.delete()
                return Response({
                    'success': False, 
                    'error': f'Day number is required for itinerary day {i}'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Create the itinerary day
            try:
                itinerary_day = ItineraryDay.objects.create(
                    tour_package=tour_package,
                    day=day_number,
                    title=title,
                    description=description,
                    image=image_file  # This can be None if no image
                )
                itinerary_days_created.append(itinerary_day)
                print(f"DEBUG: ✅ Itinerary day {i} created successfully. Image: {'Yes' if image_file else 'No'}")
            except Exception as e:
                tour_package.delete()
                return Response({
                    'success': False, 
                    'error': f'Error creating itinerary day {i}: {str(e)}'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            i += 1
        
        print(f"DEBUG: Created {len(itinerary_days_created)} itinerary days")
        print("=" * 50)
        
        # Return the complete package data
        full_serializer = TourPackageSerializer(tour_package)
        return Response({
            'success': True, 
            'data': full_serializer.data,
            'message': f'Tour package created with {len(itinerary_days_created)} itinerary days'
        })
        
    except Exception as e:
        print(f"DEBUG: ❌ Exception occurred: {str(e)}")
        import traceback
        traceback.print_exc()
        
        if 'tour_package' in locals():
            tour_package.delete()
        return Response({'success': False, 'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    
    
#READ ALL Tour Packages
@api_view(['GET'])
def get_all_tour_packages(request):
    packages = TourPackage.objects.all()
    
    #Filter by category if provided
    category = request.GET.get('category')
    if category:
        packages = packages.filter(category_id=category)
        
    #Searcdh by Package Name or summary
    search = request.GET.get('search')
    if search:
        packages =packages.filter(
            models.Q(package_name__icontains=search) |
            models.Q(tour_summary__icontains=search)    
        )
    serializer = TourPackageSerializer(packages, many=True)
    return Response({'success':True, 'data':serializer.data})

#READ ONE Tour Package
@api_view(['GET'])
def get_tour_package(request, id):
    try:
        package = TourPackage.objects.get(id=id)
        serializer = TourPackageSerializer(package)
        return Response({'success':True, 'data':serializer.data})
    except TourPackage.DoesNotExist:
        return Response({'success':False, 'data':'Tour Package not found'}, status=status.HTTP_404_NOT_FOUND)

#UPDATE Tour Package
# UPDATE Tour Package - FIXED VERSION
# UPDATE Tour Package - USING PROPER SERIALIZER
# UPDATE Tour Package - WITH ITINERARY DAYS SUPPORT
# UPDATE Tour Package - ULTRA DEBUG VERSION
# UPDATE Tour Package - FIXED VERSION
# UPDATE Tour Package - COMPLETE VERSION WITH IMAGE DELETION
@api_view(['PUT', 'PATCH'])
def update_tour_package(request, id):
    try:
        package = TourPackage.objects.get(id=id)
        
        print("\n" + "=" * 100)
        print("🔄 UPDATE TOUR PACKAGE REQUEST")
        print("=" * 100)
        print(f"📦 Package ID: {id}")
        print(f"📦 Package Name: {package.package_name}")
        
        # Print ALL request data and files
        print("\n📋 ALL REQUEST.DATA:")
        for key, value in request.data.items():
            if len(str(value)) > 100:
                print(f"   {key}: {str(value)[:100]}... (truncated)")
            else:
                print(f"   {key}: {value}")
        
        print("\n📁 ALL REQUEST.FILES:")
        for key, file in request.FILES.items():
            print(f"   {key}: {file.name} (size: {file.size}, type: {file.content_type})")
        
        # ========== STEP 1: Handle main_image deletion (SAME AS ITINERARY DAY) ==========
        print(f"\n" + "=" * 100)
        print("🖼️ PROCESSING MAIN IMAGE...")
        print("=" * 100)
        
        if 'main_image' in request.FILES:
            new_main_image = request.FILES['main_image']
            print(f"   ✅ New main image found: {new_main_image.name}")
            
            # Store old image path for deletion
            old_main_image_path = None
            if package.main_image:
                try:
                    old_main_image_path = package.main_image.path
                    print(f"   Current main image: {package.main_image.name}")
                except:
                    print(f"   Current main image: None")
            
            # Delete old main image if exists
            if old_main_image_path and os.path.exists(old_main_image_path):
                try:
                    os.remove(old_main_image_path)
                    print(f"   ✅ Deleted old main image: {old_main_image_path}")
                except Exception as e:
                    print(f"   ⚠️ Could not delete old main image: {e}")
            
            # Assign new main image
            package.main_image = new_main_image
            print(f"   ✅ Assigned new main image")
        else:
            print(f"   ℹ️ No new main image provided")
        
        # ========== STEP 2: Handle sub_images deletion (SAME AS ITINERARY DAY) ==========
        print(f"\n" + "=" * 100)
        print("🖼️ PROCESSING SUB IMAGES...")
        print("=" * 100)
        
        # Check for sub_images in request.FILES
        new_sub_images = request.FILES.getlist('sub_images')
        
        if new_sub_images:
            print(f"   ✅ New sub images found: {len(new_sub_images)} files")
            
            # Store old sub image paths for deletion
            old_sub_image_paths = []
            for sub_image in package.sub_images.all():
                if sub_image.image:
                    try:
                        old_sub_image_paths.append(sub_image.image.path)
                        print(f"   Current sub image: {sub_image.image.name}")
                    except:
                        pass
            
            # Delete old sub images from filesystem
            for old_path in old_sub_image_paths:
                if os.path.exists(old_path):
                    try:
                        os.remove(old_path)
                        print(f"   ✅ Deleted old sub image: {old_path}")
                    except Exception as e:
                        print(f"   ⚠️ Could not delete old sub image: {e}")
            
            # Delete old sub image records from database
            package.sub_images.all().delete()
            print(f"   ✅ Deleted old sub image records from database")
            
            # Create new sub images
            for image in new_sub_images:
                SubImage.objects.create(tour_package=package, image=image)
                print(f"   ✅ Created new sub image: {image.name}")
        else:
            print(f"   ℹ️ No new sub images provided")
        
        # ========== STEP 3: Update other package fields ==========
        print(f"\n" + "=" * 100)
        print("📝 UPDATING OTHER PACKAGE FIELDS...")
        print("=" * 100)
        
        # Update basic fields if provided
        if 'category' in request.data:
            package.category_id = request.data['category']
            print(f"   ✅ Updated category: {request.data['category']}")
            
        if 'duration' in request.data:
            package.duration = request.data['duration']
            print(f"   ✅ Updated duration: {request.data['duration']}")
            
        if 'package_name' in request.data:
            package.package_name = request.data['package_name']
            print(f"   ✅ Updated package_name: {request.data['package_name']}")
            
        if 'amount' in request.data:
            package.amount = request.data['amount']
            print(f"   ✅ Updated amount: {request.data['amount']}")
            
        if 'tour_summary' in request.data:
            package.tour_summary = request.data['tour_summary']
            print(f"   ✅ Updated tour_summary")
            
        if 'flexible_customizable' in request.data:
            package.flexible_customizable = request.data['flexible_customizable']
            print(f"   ✅ Updated flexible_customizable")
        
        # Save package with updated fields
        package.save()
        print(f"   💾 Package saved successfully")
        
        # ========== STEP 4: Handle tour_inclusions ==========
        tour_inclusions = request.data.getlist('tour_inclusions') if hasattr(request.data, 'getlist') else request.data.get('tour_inclusions')
        if tour_inclusions:
            print(f"\n   📝 Updating tour_inclusions...")
            package.tour_inclusions.all().delete()
            for inclusion in tour_inclusions:
                TourInclusion.objects.create(tour_package=package, inclusion=inclusion)
            print(f"   ✅ Updated {len(tour_inclusions)} tour inclusions")
        
        # ========== STEP 5: Handle optional_addons ==========
        optional_addons = request.data.getlist('optional_addons') if hasattr(request.data, 'getlist') else request.data.get('optional_addons')
        if optional_addons:
            print(f"\n   📝 Updating optional_addons...")
            package.optional_addons.all().delete()
            for addon in optional_addons:
                OptionalAddon.objects.create(tour_package=package, addon=addon)
            print(f"   ✅ Updated {len(optional_addons)} optional addons")
        
        # ========== STEP 6: Handle why_travel_with_us ==========
        why_travel_with_us = request.data.getlist('why_travel_with_us') if hasattr(request.data, 'getlist') else request.data.get('why_travel_with_us')
        if why_travel_with_us:
            print(f"\n   📝 Updating why_travel_with_us...")
            package.why_travel_with_us.all().delete()
            for reason in why_travel_with_us:
                WhyTravelWithUs.objects.create(tour_package=package, reason=reason)
            print(f"   ✅ Updated {len(why_travel_with_us)} reasons")
        
        # ========== STEP 7: Handle itinerary days (YOUR EXISTING CODE) ==========
        print(f"\n" + "=" * 100)
        print("📅 PROCESSING ITINERARY DAYS...")
        print("=" * 100)
        
        itinerary_updates = []
        i = 0
        
        while True:
            day_key = f'itinerary_days[{i}][day]'
            
            if day_key not in request.data:
                print(f"\n   ⏹️  No more itinerary days found at index {i}")
                break
            
            day_number = request.data.get(day_key)
            print(f"\n   " + "-" * 80)
            print(f"   📝 Processing Itinerary Day {i}")
            print(f"   " + "-" * 80)
            print(f"   Day number: {day_number}")
            
            base_key = f'itinerary_days[{i}]'
            title = request.data.get(f'{base_key}[title]', '')
            description = request.data.get(f'{base_key}[description]', '')
            
            print(f"   Title: {title}")
            print(f"   Description length: {len(description)}")
            
            # Get image file
            image_file = None
            image_key = f'{base_key}[image]'
            if image_key in request.FILES:
                image_file = request.FILES[image_key]
                print(f"   🖼️  Image found: {image_file.name} (size: {image_file.size})")
            else:
                print(f"   ℹ️  No image provided for this day")
            
            try:
                itinerary_day = ItineraryDay.objects.get(
                    tour_package=package, 
                    day=day_number
                )
                print(f"   ✅ Found existing itinerary day (ID: {itinerary_day.id})")
                
                # Store old image path for deletion
                old_image_path = None
                if itinerary_day.image:
                    try:
                        old_image_path = itinerary_day.image.path
                        print(f"   Current image: {itinerary_day.image.name}")
                    except:
                        print(f"   Current image: None")
                
                # Update fields
                itinerary_day.title = title
                itinerary_day.description = description
                
                # Handle image update
                if image_file:
                    # Delete old image if exists
                    if old_image_path and os.path.exists(old_image_path):
                        try:
                            os.remove(old_image_path)
                            print(f"   ✅ Deleted old itinerary image: {old_image_path}")
                        except Exception as e:
                            print(f"   ⚠️ Could not delete old itinerary image: {e}")
                    
                    itinerary_day.image = image_file
                    print(f"   ✅ Updated image")
                
                itinerary_day.save()
                print(f"   💾 Saved itinerary day updates")
                
                itinerary_updates.append({
                    'day': day_number,
                    'id': itinerary_day.id,
                    'updated': True,
                    'image_updated': bool(image_file)
                })
                
            except ItineraryDay.DoesNotExist:
                print(f"   ➕ Creating new itinerary day for day {day_number}")
                
                try:
                    itinerary_day = ItineraryDay.objects.create(
                        tour_package=package,
                        day=day_number,
                        title=title,
                        description=description,
                        image=image_file
                    )
                    print(f"   ✅ Created new itinerary day (ID: {itinerary_day.id})")
                    
                    itinerary_updates.append({
                        'day': day_number,
                        'id': itinerary_day.id,
                        'updated': True,
                        'image_updated': bool(image_file),
                        'action': 'created'
                    })
                    
                except Exception as e:
                    print(f"   ❌ Error creating itinerary day: {str(e)}")
                    itinerary_updates.append({
                        'day': day_number,
                        'updated': False,
                        'error': str(e)
                    })
            
            i += 1
        
        print(f"\n" + "=" * 100)
        print(f"✅ UPDATE COMPLETE")
        print(f"✅ Processed {len(itinerary_updates)} itinerary days")
        print("=" * 100 + "\n")
        
        # Return the complete updated package
        full_serializer = TourPackageSerializer(package)
        return Response({
            'success': True, 
            'data': full_serializer.data,
            'message': 'Tour package updated successfully',
            'itinerary_updates': itinerary_updates
        }, status=status.HTTP_200_OK)
        
    except TourPackage.DoesNotExist:
        return Response({
            'success': False, 
            'error': 'Tour Package Not Found'
        }, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        print(f"\n❌ EXCEPTION: {str(e)}")
        import traceback
        traceback.print_exc()
        return Response({
            'success': False, 
            'error': str(e)
        }, status=status.HTTP_400_BAD_REQUEST)

#DELETE Tour Package
@api_view(['DELETE'])
def delete_tour_package(request, id):
    try:
        package = TourPackage.objects.get(id=id)
        
        # Delete Main image file
        if package.main_image:
            image_path = os.path.join(settings.MEDIA_ROOT, package.main_image.name)
            if os.path.exists(image_path):
                os.remove(image_path)
                
        #Delete All Sub Images
        for sub_image in package.sub_images.all():
            if sub_image.image:
                sub_path = os.path.join(settings.MEDIA_ROOT, sub_image.image.name)
                if os.path.exists(sub_path):
                    os.remove(sub_path)
                    
        # Delete itinerary Day Images
        for day in package.itinerary_days.all():
            if day.image:
                day_image_path = os.path.join(settings.MEDIA_ROOT, day.image.name)
                if os.path.exists(day_image_path):
                    os.remove(day_image_path)
        package.delete()
        return Response({'success':True, 'message':'Tour Package Deleted Successfully'}, status=status.HTTP_204_NO_CONTENT)
    except TourPackage.DoesNotExist:
        return Response({'success':False, 'error':'Tour Package Not Found'}, status=status.HTTP_404_NOT_FOUND)
#PACKAGES END

#Category start
#CREATE - Add the Category
@api_view(['POST'])
def create_category(request):
    serializer = CategorySerializer(data=request.data)
    if serializer.is_valid():
        #Ceck if category whit same Id already exists
        if Category.objects.filter(id=serializer.validated_data['id']).exists():
             return Response({'success': False,'error': f"Category with ID '{serializer.validated_data['id']}' already exists"}, status=status.HTTP_400_BAD_REQUEST)
        serializer.save()
        return Response({'success':True, 'data':serializer.data}, status=status.HTTP_201_CREATED)
    return Response({'success':False, 'errors':serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

#READ all Categories
@api_view(['GET'])
def get_all_categories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response({'success':True, 'data':serializer.data})

#READ one Category
@api_view(['GET'])
def get_category(request, id):
    try:
        category = Category.objects.get(id=id)
        serializer = CategorySerializer(category)
        return Response({'success':True, 'data':serializer.data})
    except Category.DoesNotExist:
        return Response({'success': False, 'error': 'Category not found'}, status=status.HTTP_404_NOT_FOUND)
    
#UPDATE Category
@api_view(['PUT'])
def update_category(request, id):
    try:
        #Get the old category
        old_category = Category.objects.get(id=id)
        old_data = CategorySerializer(old_category).data #save old data for refernece
        
        serializer = CategorySerializer(data=request.data)
        if serializer.is_valid():
            new_id = serializer.validated_data['id']
            
            #DELETE the old category
            old_category.delete()
            print(f"DEBUG: Deleted old category with ID: {id}")
            
            #CREATE New Category
            category = serializer.save()
            print(f"DEBUG: Creating new category with ID: {category.id}")
            
            return Response({'success':True, 'message':'Category completely replaced', 'old_data':old_data, 'new_data':serializer.data})
        return Response({'success': False, 'errors':serializer.errors}, status=status.HTTP_400_BAD_REQUEST)
    except Category.DoesNotExist:
        return Response({'success':False, 'error':'Category not found'}, status=status.HTTP_404_NOT_FOUND)

    
#DELETE Category
@api_view(['DELETE'])
def delete_category(request, id):
    try:
        category = Category.objects.get(id=id)
        category.delete()
        return Response({'success':True, 'message':'Category delted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except Category.DoesNotExist:
        return Response({'success':False, 'error':'Category not found'},status=status.HTTP_404_NOT_FOUND)
#Category end
# Itinerary day End
#CREATE - Add Itinerary Day to Tour Pakcage
@api_view(['POST'])
def create_itinerary_day(request, package_id):
    try:
        tour_package = TourPackage.objects.get(id=package_id)
        serializer = ItineraryDayCreateSerializer(data=request.data)
        if serializer.is_valid():
            itinerary_day = serializer.save(tour_package=tour_package)
            return Response({'success':True, 'data':ItineraryDaySerializer(itinerary_day).data},status=status.HTTP_201_CREATED)
        return Response({'success':False, 'errors':serializer.errors},status=status.HTTP_400_BAD_REQUEST)
    except TourPackage.DoesNotExist:
        return Response({'success':False, 'error':'Tour Package not found'}, status=status.HTTP_404_NOT_FOUND)

# DELETE Itinerary Day (Add this new view)
@api_view(['DELETE'])
def delete_itinerary_day(request, package_id, day_id):
    try:
        itinerary_day = ItineraryDay.objects.get(id=day_id, tour_package_id=package_id)
        
        # Delete Itinerary day image file
        if itinerary_day.image:
            image_path = os.path.join(settings.MEDIA_ROOT, itinerary_day.image.name)
            if os.path.exists(image_path):
                os.remove(image_path)
            
        itinerary_day.delete()
        return Response({'success':True, 'message':'Itinerary day deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except ItineraryDay.DoesNotExist:
        return Response({'success':False, 'error':'Itinerary day not found'},status=status.HTTP_404_NOT_FOUND)

# UPDATE Itinerary Day (Add this new view)
# UPDATE Itinerary Day - DIRECT APPROACH
# UPDATE Itinerary Day - FIXED VERSION WITH ENHANCED DEBUGGING
@api_view(['PUT', 'PATCH'])
def update_itinerary_day(request, package_id, day_id):
    try:
        itinerary_day = ItineraryDay.objects.get(id=day_id, tour_package_id=package_id)
        
        print("=" * 80)
        print("DEBUG: UPDATING ITINERARY DAY")
        print("=" * 80)
        print(f"DEBUG: Package ID: {package_id}, Day ID: {day_id}")
        print(f"DEBUG: Current image before update: {itinerary_day.image.name if itinerary_day.image else 'None'}")
        print(f"DEBUG: Request method: {request.method}")
        print(f"DEBUG: Content-Type: {request.content_type}")
        print(f"DEBUG: Request DATA keys: {list(request.data.keys())}")
        print(f"DEBUG: Request FILES keys: {list(request.FILES.keys())}")
        
        # Print detailed info about each file
        for key, file in request.FILES.items():
            print(f"DEBUG: FILE '{key}': name={file.name}, size={file.size}, content_type={file.content_type}")
        
        # Store old image info BEFORE making any changes
        old_image_path = None
        old_image_name = None
        if itinerary_day.image:
            try:
                old_image_path = itinerary_day.image.path
                old_image_name = itinerary_day.image.name
                print(f"DEBUG: Old image path: {old_image_path}")
                print(f"DEBUG: Old image exists on disk: {os.path.exists(old_image_path)}")
            except Exception as e:
                print(f"DEBUG: Could not get old image info: {e}")
        
        # Update text fields
        updated_fields = []
        if 'day' in request.data:
            itinerary_day.day = request.data['day']
            updated_fields.append('day')
        if 'title' in request.data:
            itinerary_day.title = request.data['title']
            updated_fields.append('title')
        if 'description' in request.data:
            itinerary_day.description = request.data['description']
            updated_fields.append('description')
        
        print(f"DEBUG: Updated text fields: {updated_fields}")
        
        # Handle image update
        image_updated = False
        if 'image' in request.FILES:
            new_image = request.FILES['image']
            print(f"DEBUG: ✅ New image file found!")
            print(f"DEBUG: New image name: {new_image.name}")
            print(f"DEBUG: New image size: {new_image.size} bytes")
            print(f"DEBUG: New image content type: {new_image.content_type}")
            
            # Delete old image BEFORE assigning new one
            if old_image_path and os.path.exists(old_image_path):
                try:
                    os.remove(old_image_path)
                    print(f"DEBUG: ✅ Deleted old image BEFORE save: {old_image_path}")
                except Exception as e:
                    print(f"DEBUG: ⚠️ Could not delete old image before save: {e}")
            
            # Assign new image
            itinerary_day.image = new_image
            image_updated = True
            print(f"DEBUG: New image assigned to model field")
        else:
            print(f"DEBUG: ❌ NO image file in request.FILES")
            print(f"DEBUG: Available keys in request.FILES: {list(request.FILES.keys())}")
            print(f"DEBUG: Available keys in request.data: {list(request.data.keys())}")
        
        # Save the model
        try:
            itinerary_day.save()
            print(f"DEBUG: ✅ Model saved successfully")
            print(f"DEBUG: Image after save: {itinerary_day.image.name if itinerary_day.image else 'None'}")
            
            if image_updated:
                # Verify the new image exists
                if itinerary_day.image:
                    new_path = itinerary_day.image.path
                    print(f"DEBUG: New image path: {new_path}")
                    print(f"DEBUG: New image exists on disk: {os.path.exists(new_path)}")
                    if os.path.exists(new_path):
                        print(f"DEBUG: New image file size on disk: {os.path.getsize(new_path)} bytes")
        except Exception as save_error:
            print(f"DEBUG: ❌ Error during save: {str(save_error)}")
            raise
        
        # Refresh from database to ensure we have latest data
        itinerary_day.refresh_from_db()
        print(f"DEBUG: After refresh_from_db, image: {itinerary_day.image.name if itinerary_day.image else 'None'}")
        
        print("=" * 80)
        
        # Return response
        response_serializer = ItineraryDaySerializer(itinerary_day)
        return Response({
            'success': True,
            'data': response_serializer.data,
            'message': 'Itinerary day updated successfully',
            'image_updated': image_updated
        })
        
    except ItineraryDay.DoesNotExist:
        return Response({
            'success': False, 
            'error': 'Itinerary day not found'
        }, status=status.HTTP_404_NOT_FOUND)
    except Exception as e:
        print(f"DEBUG: ❌ Exception occurred: {str(e)}")
        import traceback
        traceback.print_exc()
        return Response({
            'success': False, 
            'error': str(e)
        }, status=status.HTTP_400_BAD_REQUEST)
    
# READ ALL Itinerary Days for a Tour Package
@api_view(['GET'])
def get_itinerary_days(request, package_id):
    try:
        tour_package = TourPackage.objects.get(id=package_id)
        itinerary_days = tour_package.itinerary_days.all().order_by('day')
        serializer = ItineraryDaySerializer(itinerary_days, many=True)
        return Response({'success':True,'data':serializer.data})
    except TourPackage.DoesNotExist:
        return Response({'success':False, 'error': 'Tour pakage not found'}, status=status.HTTP_404_NOT_FOUND)
    
            
# Itinerary day Start


# Logo Start
# CREATE - add the Logo
@api_view(['POST'])
def create_logo(request):
    serializer = LogoSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# READ logo
@api_view(['GET'])
def get_all_logos(request):
    logos = Logo.objects.all()
    serializer = LogoSerializer(logos, many=True)
    return Response(serializer.data)

# Read One by one
@api_view(['GET'])
def get_logo(request, id):
    try:
        logo = Logo.objects.get(id=id)
        serializer = LogoSerializer(logo)
        return Response(serializer.data)
    except Logo.DoesNotExist:
        return Response({'success': False, 'error': 'Logo not found'}, status=status.HTTP_404_NOT_FOUND)

# UPDATE Logo
@api_view(['PUT'])
def update_logo(request, id):
    try:
        logo = Logo.objects.get(id=id)
        # old image delete - FIXED reference
        old_image = logo.logo_image.path if logo.logo_image else None  # Changed to logo_image
        serializer = LogoSerializer(logo, data=request.data)
        if serializer.is_valid():
            serializer.save()
            # Remove the old image in the path
            if 'logo_image' in request.FILES and old_image and os.path.exists(old_image):  # Changed to logo_image
                os.remove(old_image)
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Logo.DoesNotExist:
        return Response({'error': 'Logo not found'}, status=status.HTTP_404_NOT_FOUND)

# Delete the Logo
@api_view(['DELETE'])
def delete_logo(request, id):
    try:
        logo = Logo.objects.get(id=id)
        # Delete the image in the media folder - FIXED reference
        if logo.logo_image:  # Changed to logo_image
            image_path = os.path.join(settings.MEDIA_ROOT, logo.logo_image.name)
            if os.path.exists(image_path):
                os.remove(image_path)
        logo.delete()
        return Response({'success': True, 'message': 'Logo deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
    except Logo.DoesNotExist:
        return Response({'error': 'Logo not found'}, status=status.HTTP_404_NOT_FOUND)
# Logo End

# BOOKINGS START
# CREATE - Add new booking
@api_view(['POST'])
def create_booking(request):
    try:
        print("\n" + "="*80)
        print("📦 CREATING NEW BOOKING")
        print("="*80)
        print("Raw Request Data Received:")
        for key, value in request.data.items():
            print(f"  {key}: {value} (type: {type(value).__name__})")
        
        serializer = BookingSerializer(data=request.data)
        
        if not serializer.is_valid():
            print(f"❌ Serializer validation FAILED:")
            for field, errors in serializer.errors.items():
                print(f"   {field}: {errors}")
            return Response({
                'success': False,
                'errors': serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Save booking
        booking = serializer.save()
        print(f"✅ Booking saved successfully with ID: {booking.id}")
        
        # Send notification email to admin
        print("\n📧 Attempting to send admin notification email...")
        send_booking_notification_to_admin(booking)
        
        print("="*80 + "\n")
        return Response({
            'success': True,
            'data': serializer.data,
            'message': 'Booking created successfully! Admin has been notified.'
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        print(f"❌ UNEXPECTED EXCEPTION: {str(e)}")
        print(f"   Exception Type: {type(e).__name__}")
        import traceback
        traceback.print_exc()
        print("="*80 + "\n")
        return Response({
            'success': False,
            'error': str(e)
        }, status=status.HTTP_400_BAD_REQUEST)

# READ ALL - Get all bookings
@api_view(['GET'])
def get_all_bookings(request):
    try:
        bookings = Booking.objects.all()
        
        # Filter by status if provided
        status_filter = request.GET.get('status')
        if status_filter:
            bookings = bookings.filter(status=status_filter)
        
        # Search by user name or email
        search = request.GET.get('search')
        if search:
            bookings = bookings.filter(
                models.Q(user_name__icontains=search) |
                models.Q(email__icontains=search)
            )
        
        serializer = BookingSerializer(bookings, many=True, context={'request': request})
        return Response({
            'success': True,
            'data': serializer.data
        })
    except Exception as e:
        return Response({
            'success': False,
            'error': str(e)
        }, status=status.HTTP_400_BAD_REQUEST)

# READ ONE - Get single booking
@api_view(['GET'])
def get_booking(request, id):
    try:
        booking = Booking.objects.get(id=id)
        serializer = BookingSerializer(booking, context={'request': request})
        return Response({
            'success': True,
            'data': serializer.data
        })
    except Booking.DoesNotExist:
        return Response({
            'success': False,
            'error': 'Booking not found'
        }, status=status.HTTP_404_NOT_FOUND)

# UPDATE - Edit booking
@api_view(['PUT', 'PATCH'])
def update_booking(request, id):
    try:
        booking = Booking.objects.get(id=id)
        old_status = booking.status
        
        serializer = BookingSerializer(booking, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            
            # Send email if status changed to 'approved'
            if old_status != 'approved' and booking.status == 'approved':
                send_booking_approval_email(booking)
            
            return Response({
                'success': True,
                'data': serializer.data,
                'message': 'Booking updated successfully'
            })
        return Response({
            'success': False,
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    except Booking.DoesNotExist:
        return Response({
            'success': False,
            'error': 'Booking not found'
        }, status=status.HTTP_404_NOT_FOUND)


def send_booking_approval_email(booking):
    """Send approval email to customer"""
    try:
        subject = f"Booking Approved - {booking.place.package_name}"
        
        # Email context
        context = {
            'user_name': booking.user_name,
            'package_name': booking.place.package_name,
            'arrival_date': booking.arrival_date.strftime('%B %d, %Y'),
            'adults': booking.adults,
            'children': booking.children,
            'total_price': booking.price,
            'email': booking.email,
            'phone': booking.phone
        }
        
        # HTML email template
        html_message = f"""
        <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background-color: #00A6A6; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }}
                    .content {{ background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }}
                    .booking-details {{ background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #00A6A6; }}
                    .booking-details p {{ margin: 8px 0; }}
                    .label {{ font-weight: bold; color: #00A6A6; }}
                    .footer {{ background-color: #333; color: white; padding: 15px; text-align: center; border-radius: 0 0 5px 5px; font-size: 12px; }}
                    .button {{ background-color: #00A6A6; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 15px; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🎉 Booking Approved!</h1>
                    </div>
                    
                    <div class="content">
                        <p>Dear {context['user_name']},</p>
                        
                        <p>Great news! Your booking has been <strong>approved</strong>. We're excited to have you with us!</p>
                        
                        <div class="booking-details">
                            <h3>Booking Details</h3>
                            <p><span class="label">Package:</span> {context['package_name']}</p>
                            <p><span class="label">Arrival Date:</span> {context['arrival_date']}</p>
                            <p><span class="label">Adults:</span> {context['adults']}</p>
                            <p><span class="label">Children:</span> {context['children']}</p>
                            <p><span class="label">Total Price:</span> ${context['total_price']}</p>
                        </div>
                        
                        <div class="booking-details">
                            <h3>Contact Information</h3>
                            <p><span class="label">Email:</span> {context['email']}</p>
                            <p><span class="label">Phone:</span> {context['phone']}</p>
                        </div>
                        
                        <p>Our team will contact you shortly with further details and instructions for your trip.</p>
                        
                        <p>If you have any questions, please don't hesitate to reach out to us.</p>
                        
                        <p>Best regards,<br><strong>Travel Team</strong></p>
                    </div>
                    
                    <div class="footer">
                        <p>&copy; 2025 Travel Company. All rights reserved.</p>
                        <p>Thank you for choosing us for your next adventure!</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        # Send email
        send_mail(
            subject=subject,
            message=strip_tags(html_message),
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[booking.email],
            html_message=html_message,
            fail_silently=True,
        )
        print(f"✅ Approval email sent to {booking.email}")
        
    except Exception as e:
        print(f"⚠️ Email sending skipped (development mode): {str(e)}")

def send_booking_notification_to_admin(booking):
    """Send booking notification email to admin"""
    try:
        print("\n" + "="*80)
        print("📧 SENDING ADMIN NOTIFICATION EMAIL")
        print("="*80)
        print(f"Booking ID: {booking.id}")
        print(f"Customer: {booking.user_name}")
        print(f"Email: {booking.email}")
        print(f"Email Backend: {settings.EMAIL_BACKEND}")
        print(f"Email Host: {settings.EMAIL_HOST}")
        print(f"From Email: {settings.EMAIL_HOST_USER}")
        
        subject = f"🎉 New Booking Received - {booking.place.package_name}"
        
        # Get category info safely
        category_name = booking.place.category.name if booking.place.category else "N/A"
        category_emoji = booking.place.category.emoji if booking.place.category else ""
        
        html_message = f"""
        <html>
            <head>
                <style>
                    body {{ font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; background-color: #f5f5f5; }}
                    .container {{ max-width: 800px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }}
                    .header h1 {{ margin: 0; font-size: 28px; }}
                    .content {{ background-color: white; padding: 30px; border: 1px solid #ddd; border-top: none; }}
                    .section {{ margin-bottom: 25px; }}
                    .section h3 {{ color: #667eea; font-size: 16px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 2px solid #667eea; padding-bottom: 10px; margin-bottom: 15px; }}
                    .info-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }}
                    .info-item {{ background-color: #f9f9f9; padding: 12px; border-radius: 5px; }}
                    .label {{ font-weight: bold; color: #667eea; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }}
                    .value {{ color: #333; font-size: 15px; margin-top: 5px; }}
                    .package-card {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }}
                    .package-card h4 {{ margin-top: 0; font-size: 18px; }}
                    .action-required {{ background-color: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; border-radius: 5px; margin-top: 20px; }}
                    .action-required h4 {{ color: #856404; margin-top: 0; }}
                    .action-button {{ display: inline-block; background-color: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 10px; }}
                    .footer {{ background-color: #f5f5f5; padding: 20px; text-align: center; border: 1px solid #ddd; border-top: none; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }}
                    .status-badge {{ display: inline-block; background-color: #ffc107; color: #333; padding: 8px 15px; border-radius: 20px; font-weight: bold; font-size: 12px; margin-top: 10px; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🎉 New Booking Received!</h1>
                        <p style="margin: 10px 0 0 0; font-size: 16px;">A customer has made a new booking</p>
                    </div>
                    
                    <div class="content">
                        <div class="package-card">
                            <h4 style="margin: 0; margin-bottom: 10px;">📦 {booking.place.package_name}</h4>
                            <p style="margin: 5px 0;">{category_emoji} {category_name}</p>
                            <p style="margin: 5px 0; font-size: 14px; opacity: 0.9;">Duration: {booking.place.duration}</p>
                        </div>

                        <div class="section">
                            <h3>👤 Customer Information</h3>
                            <div class="info-grid">
                                <div class="info-item">
                                    <div class="label">Name</div>
                                    <div class="value">{booking.user_name}</div>
                                </div>
                                <div class="info-item">
                                    <div class="label">Email</div>
                                    <div class="value">{booking.email}</div>
                                </div>
                                <div class="info-item">
                                    <div class="label">Phone</div>
                                    <div class="value">{booking.phone}</div>
                                </div>
                                <div class="info-item">
                                    <div class="label">Booking ID</div>
                                    <div class="value">#{booking.id}</div>
                                </div>
                            </div>
                        </div>

                        <div class="section">
                            <h3>📅 Trip Details</h3>
                            <div class="info-grid">
                                <div class="info-item">
                                    <div class="label">Arrival Date</div>
                                    <div class="value">{booking.arrival_date.strftime('%B %d, %Y')}</div>
                                </div>
                                <div class="info-item">
                                    <div class="label">Total Travelers</div>
                                    <div class="value">{booking.adults + booking.children} people ({booking.adults} adults, {booking.children} children)</div>
                                </div>
                            </div>
                        </div>

                        <div class="section">
                            <h3>💰 Pricing</h3>
                            <div class="info-grid">
                                <div class="info-item">
                                    <div class="label">Base Price (per person)</div>
                                    <div class="value">${booking.place.amount}</div>
                                </div>
                                <div class="info-item">
                                    <div class="label">Total Price</div>
                                    <div class="value" style="color: #667eea; font-size: 18px; font-weight: bold;">${booking.price}</div>
                                </div>
                            </div>
                        </div>

                        {f'<div class="section"><h3>📝 Special Requests</h3><div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; color: #333;">{booking.description}</div></div>' if booking.description else ''}

                        <div class="action-required">
                            <h4>⚠️ Action Required</h4>
                            <p>Please log in to your admin panel to review and approve this booking.</p>
                            <p>The customer is awaiting confirmation. A quick response will improve customer satisfaction.</p>
                            <div class="status-badge">PENDING APPROVAL</div>
                        </div>
                    </div>
                    
                    <div class="footer">
                        <p>&copy; 2025 Travel Company. All rights reserved.</p>
                        <p>This is an automated notification. Please do not reply to this email.</p>
                        <p>If you did not expect this booking, please contact your system administrator.</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        admin_email = 'nashad04online@gmail.com'
        
        # Send the email
        result = send_mail(
            subject=subject,
            message=strip_tags(html_message),
            from_email=settings.EMAIL_HOST_USER,
            recipient_list=[admin_email],
            html_message=html_message,
            fail_silently=False
        )
        
        print(f"✅ ADMIN EMAIL SENT!")
        print(f"   Result Code: {result} (1 = success, 0 = failed)")
        print(f"   Recipient: {admin_email}")
        print(f"   Subject: {subject}")
        print("="*80 + "\n")
        
        return True
        
    except Exception as e:
        print(f"❌ ADMIN EMAIL FAILED!")
        print(f"   Error: {str(e)}")
        print(f"   Exception Type: {type(e).__name__}")
        import traceback
        traceback.print_exc()
        print("="*80 + "\n")
        return False

# DELETE - Remove booking
@api_view(['DELETE'])
def delete_booking(request, id):
    try:
        booking = Booking.objects.get(id=id)
        booking.delete()
        return Response({
            'success': True,
            'message': 'Booking deleted successfully'
        }, status=status.HTTP_204_NO_CONTENT)
    except Booking.DoesNotExist:
        return Response({
            'success': False,
            'error': 'Booking not found'
        }, status=status.HTTP_404_NOT_FOUND)

# BOOKINGS END