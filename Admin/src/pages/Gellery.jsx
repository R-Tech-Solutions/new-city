import React, { useState, useEffect } from 'react';
import './Gallery.css';
import { BackendUrl } from "../constants/Variables";

// API base URL - CHANGE THIS TO YOUR DJANGO SERVER URL
const API_BASE_URL = BackendUrl;

// Helper function for image URLs - SIMILAR TO YOUR TEAM CODE
const getImageUrl = (imagePath) => {
  if (!imagePath || imagePath.trim() === "") {
    return "https://placehold.co/400x300?text=No+Image";
  }
  if (imagePath.startsWith("http")) return imagePath;
  // If it's a relative path, construct full URL
  return `http://localhost:8000${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
};

function Gallery() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const [photoDetails, setPhotoDetails] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState(null);

  // Fetch gallery photos from backend
  const fetchGalleryPhotos = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/gallery/all/`);
      if (response.ok) {
        const data = await response.json();
        console.log("Gallery API Response:", data);
        
        // Log each photo's image data for debugging
        data.forEach((photo, index) => {
          console.log(`Photo ${index}:`, {
            title: photo.title,
            image: photo.image,
            hasImage: !!photo.image,
            allFields: Object.keys(photo),
          });
        });
        
        setGalleryPhotos(data);
      } else {
        console.error('Failed to fetch gallery photos');
        alert('Failed to load gallery photos');
      }
    } catch (error) {
      console.error('Error fetching gallery photos:', error);
      alert('Error loading gallery photos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGalleryPhotos();
  }, []);

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    const newPreviews = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    
    const newDetails = files.map((file) => ({
      title: file.name.split('.')[0],
      description: ''
    }));
    
    setSelectedFiles(prev => [...prev, ...files]);
    setPreviews(prev => [...prev, ...newPreviews]);
    setPhotoDetails(prev => [...prev, ...newDetails]);
  };

  const updatePhotoDetail = (index, field, value) => {
    setPhotoDetails(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleAddPhotos = async () => {
    if (selectedFiles.length === 0) return;
    
    setUploading(true);
    
    try {
      const uploadPromises = selectedFiles.map(async (file, index) => {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('title', photoDetails[index]?.title || `Photo ${Date.now()}`);
        formData.append('description', photoDetails[index]?.description || '');

        const response = await fetch(`${API_BASE_URL}/gallery/create/`, {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `Failed to upload ${file.name}`);
        }

        return await response.json();
      });

      const newPhotos = await Promise.all(uploadPromises);
      
      // Refresh gallery with new photos
      await fetchGalleryPhotos();
      
      alert(`Successfully added ${newPhotos.length} photo(s) to gallery!`);
      
      // Clear upload section
      setSelectedFiles([]);
      setPreviews([]);
      setPhotoDetails([]);
      
    } catch (error) {
      console.error('Error during upload:', error);
      alert(error.message || 'An error occurred while adding photos.');
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index) => {
    URL.revokeObjectURL(previews[index].preview);
    
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
    setPhotoDetails(prev => prev.filter((_, i) => i !== index));
  };

  const handleDeleteGalleryPhoto = async (id) => {
    if (!window.confirm('Are you sure you want to delete this photo?')) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/gallery/delete/${id}/`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setGalleryPhotos(prev => prev.filter(photo => photo.id !== id));
        alert('Photo deleted successfully!');
      } else {
        throw new Error('Failed to delete photo');
      }
    } catch (error) {
      console.error('Error deleting photo:', error);
      alert('Failed to delete photo.');
    }
  };

  const handleEditPhoto = (photo) => {
    setEditingPhoto({
      ...photo,
      newImage: null
    });
  };

  const handleUpdatePhoto = async (e) => {
    e.preventDefault();
    if (!editingPhoto) return;

    try {
      const formData = new FormData();
      formData.append('title', editingPhoto.title);
      formData.append('description', editingPhoto.description);

      // If a new file is selected for update
      if (editingPhoto.newImage) {
        formData.append('image', editingPhoto.newImage);
      }

      const response = await fetch(`${API_BASE_URL}/gallery/update/${editingPhoto.id}/`, {
        method: 'PUT',
        body: formData,
      });

      if (response.ok) {
        const updatedPhoto = await response.json();
        setGalleryPhotos(prev => 
          prev.map(photo => 
            photo.id === editingPhoto.id ? updatedPhoto : photo
          )
        );
        setEditingPhoto(null);
        alert('Photo updated successfully!');
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update photo');
      }
    } catch (error) {
      console.error('Error updating photo:', error);
      alert(error.message || 'Failed to update photo.');
    }
  };

  const handleEditFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!validTypes.includes(file.type)) {
      alert("Please select a valid image file (JPEG, PNG, GIF, or WebP)");
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert("Image size should be less than 5MB");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setEditingPhoto(prev => ({
      ...prev,
      newImage: file,
      image: previewUrl
    }));
  };

  // Handle image error - SIMILAR TO YOUR TEAM CODE
  const handleImageError = (e) => {
    console.log("Image failed to load, using placeholder");
    e.target.src = "https://placehold.co/400x300?text=Error+Loading";
  };

  // Clean up preview URLs when component unmounts
  useEffect(() => {
    return () => {
      previews.forEach(preview => URL.revokeObjectURL(preview.preview));
      if (editingPhoto?.newImage) {
        URL.revokeObjectURL(editingPhoto.image);
      }
    };
  }, [previews, editingPhoto]);

  return (
    <div className="gallery-container">
      <h2>Gallery Management</h2>
      
      <div className="upload-section">
        <label className="file-input-label">
          <input 
            type="file" 
            multiple 
            onChange={handleFileSelect}
            accept="image/*"
            className="file-input"
            disabled={uploading}
          />
          <span className="file-input-button">
            {uploading ? 'Uploading...' : 'Choose Photos'}
          </span>
        </label>
      </div>

      {previews.length > 0 && (
        <div className="preview-section">
          <h3>Selected Photos ({selectedFiles.length}):</h3>
          <div className="preview-grid">
            {previews.map((preview, index) => (
              <div key={index} className="preview-card">
                <div className="preview-item">
                  <img src={preview.preview} alt={`Preview ${index}`} />
                  <button 
                    className="remove-button"
                    onClick={() => removePhoto(index)}
                    disabled={uploading}
                  >
                    ×
                  </button>
                </div>
                <div className="photo-details">
                  <div className="detail-group">
                    <label className="detail-label">Title</label>
                    <input
                      type="text"
                      placeholder="Enter photo title..."
                      value={photoDetails[index]?.title || ''}
                      onChange={(e) => updatePhotoDetail(index, 'title', e.target.value)}
                      className="detail-input"
                      disabled={uploading}
                    />
                  </div>
                  <div className="detail-group">
                    <label className="detail-label">Description</label>
                    <textarea
                      placeholder="Enter photo description..."
                      value={photoDetails[index]?.description || ''}
                      onChange={(e) => updatePhotoDetail(index, 'description', e.target.value)}
                      className="detail-textarea"
                      disabled={uploading}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button 
            className="upload-button"
            onClick={handleAddPhotos}
            disabled={selectedFiles.length === 0 || uploading}
          >
            {uploading ? 'Uploading...' : `Upload ${selectedFiles.length} Photo${selectedFiles.length !== 1 ? 's' : ''}`}
          </button>
        </div>
      )}

      {/* Edit Modal */}
      {editingPhoto && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Edit Photo</h3>
            <form onSubmit={handleUpdatePhoto}>
              <div className="form-group">
                <label>Image:</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleEditFileChange}
                />
                <img 
                  src={getImageUrl(editingPhoto.image)} 
                  alt="Preview" 
                  className="edit-preview"
                  onError={handleImageError}
                />
                {editingPhoto.newImage && (
                  <p className="image-change-notice">New image selected for upload</p>
                )}
              </div>
              <div className="form-group">
                <label>Title:</label>
                <input
                  type="text"
                  value={editingPhoto.title}
                  onChange={(e) => setEditingPhoto(prev => ({...prev, title: e.target.value}))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  value={editingPhoto.description}
                  onChange={(e) => setEditingPhoto(prev => ({...prev, description: e.target.value}))}
                  rows="4"
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="save-button">Save Changes</button>
                <button 
                  type="button" 
                  className="cancel-button"
                  onClick={() => setEditingPhoto(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="gallery-section">
        <h3>Current Gallery Photos ({galleryPhotos.length})</h3>
        {loading ? (
          <p className="loading">Loading gallery photos...</p>
        ) : galleryPhotos.length === 0 ? (
          <p className="no-photos">No photos in gallery yet. Upload some photos to get started!</p>
        ) : (
          <div className="gallery-grid">
            {galleryPhotos.map((photo) => (
              <div key={photo.id} className="gallery-card">
                <div className="gallery-item">
                  <img 
                    src={getImageUrl(photo.image)} 
                    alt={photo.title || 'Gallery'} 
                    onError={handleImageError}
                  />
                  <div className="gallery-actions">
                    <button
                      className="edit-button"
                      onClick={() => handleEditPhoto(photo)}
                      title="Edit photo"
                    >
                      ✏️
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteGalleryPhoto(photo.id)}
                      title="Delete photo"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="gallery-info">
                  <h4 className="gallery-title" title={photo.title}>
                    {photo.title || 'Untitled'}
                  </h4>
                  {photo.description && (
                    <p className="gallery-description">
                      {photo.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Gallery;