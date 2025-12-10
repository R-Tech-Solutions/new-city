from django.urls import path
from . import views


urlpatterns = [
    
    #MESSAGE CRUD #CREATE
    path('contact/create/', views.create_message, name='create_message'),
    path('contact/all/', views.get_all_messages, name='all-messages'),
    path('contact/<int:id>/', views.get_message, name='single-message'),
    path('contact/update/<int:id>/', views.update_message, name='update-message'),
    path('contact/delete/<int:id>/', views.delete_message, name='delete-message'),
    
    #GALLERY
    path('gallery/create/', views.create_gallery, name='create-gallery'),
    path('gallery/all/', views.get_all_gallery, name='all-gallery'),
    path('gallery/<int:id>/', views.get_gellery, name='single-gallery'),
    path('gallery/update/<int:id>/', views.update_gallery, name='update-gallery'),
    path('gallery/delete/<int:id>/', views.delete_gallery, name='delete-gallery'),
    
    #OUR TEAM MEMBERS
    path('team/create/',views.create_team, name='create-team'),
    path('team/all/', views.get_all_team, name='all-team'),
    path('team/<int:id>/', views.get_team, name='get-team'),
    path('team/update/<int:id>/', views.update_team, name='update-team'),
    path('team/delete/<int:id>/', views.delete_team, name='delete-team'),
    
    #WELCOME
    path('welcome/create/', views.create_welcome, name='create-welcome'),
    path('welcome/all/', views.get_all_welcome, name='all-welcome'),
    path('welcome/<int:id>/', views.get_welcome, name='get-welcome'),
    path('welcome/update/<int:id>/', views.update_welcome, name='update-welcome'),
    path('welcome/delete/<int:id>/', views.delete_welcome, name='delete-welcome'),
    
    #BLOGPOST
    path('blog/create/', views.create_blog, name='create-blog'),
    path('blog/all/', views.get_all_blog, name='all-blog'),
    path('blog/<int:id>/', views.get_blog, name='get-blog'),
    path('blog/update/<int:id>/', views.update_blog, name='update-blog'),
    path('blog/delete/<int:id>/', views.delete_blog, name='delete-blog'),
    
    #GET IN TOUCH
    path('getin/create/', views.create_contact, name='create-contact'),
    path('getin/all/', views.get_all_contact, name='all-contact'),
    path('getin/<int:id>/', views.get_contact, name='get-contact'),
    path('getin/update/<int:id>/', views.update_contact, name='update-contact'),
    path('getin/delete/<int:id>/', views.delete_contact, name='delete-conatct'),
    
    #SERVICE
    path('service/create/', views.create_service, name='create-service'),
    path('service/all/', views.get_all_service, name='all-service'),
    path('service/<int:id>/', views.get_service, name='get-service'),
    path('service/update/<int:id>/', views.update_service, name='update-service'),
    path('service/delete/<int:id>/', views.delete_service, name='delete-service'),
    
    #Tour Package URLs
    path('tour-packages/create/', views.create_tour_package, name='create_tour_package'),
    path('tour-packages/all/',views.get_all_tour_packages, name='get_all_tour_packages'),
    path('tour-packages/<int:id>/',views.get_tour_package, name='get_tour_package'),
    path('tour-packages/update/<int:id>/', views.update_tour_package, name='update_tour_package'),
    path('tour-packages/delete/<int:id>/', views.delete_tour_package, name='delete_tour_package'),
    
    #Category URLs
    path('categories/create/', views.create_category, name='create_category'),
    path('categories/all/', views.get_all_categories, name='get_all_categories'),
    path('categories/<str:id>/',views.get_category, name='get_category'),
    path('categories/update/<str:id>/', views.update_category, name='update_category'),
    path('categories/delete/<str:id>/',views.delete_category, name='delete_category'),
    
    #Itinerary URLs
    path('tour-packages/<int:package_id>/itinerary-days/create/',views.create_itinerary_day, name='create_itinerary_day'),
    path('tour-packages/<int:package_id>/itinerary-days/',views.get_itinerary_days, name='get_itineray_day'),
    path('tour-packages/<int:package_id>/itinerary-days/<int:day_id>/update/',views.update_itinerary_day, name='update_itinerary_day'),
    path('tour-packages/<int:package_id>/itinerary-days/<int:day_id>/delete/', views.delete_itinerary_day, name='delete_itinerary_dasy'),
    
    
    #Logo Urls
    path('logo/create/', views.create_logo, name='create_logo'),  # Fixed name
    path('logo/all/', views.get_all_logos, name='get_all_logos'),  # Fixed name
    path('logo/<int:id>/', views.get_logo, name='get_logo'),  # Fixed name
    path('logo/update/<int:id>/', views.update_logo, name='update_logo'),  # Fixed name
    path('logo/delete/<int:id>/', views.delete_logo, name='delete_logo'),  # Fixed name

    #Bookings URLs
    path('bookings/create/', views.create_booking, name='create_booking'),
    path('bookings/all/', views.get_all_bookings, name='get_all_bookings'),
    path('bookings/<int:id>/', views.get_booking, name='get_booking'),
    path('bookings/update/<int:id>/', views.update_booking, name='update_booking'),
    path('bookings/delete/<int:id>/', views.delete_booking, name='delete_booking'),
]