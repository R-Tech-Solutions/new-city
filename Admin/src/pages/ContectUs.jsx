import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Edit2, Trash2, Save, X, Loader, AlertCircle, Plus, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { BackendUrl } from "../constants/Variables";


export default function ContactAdminPanel() {
  const [contact, setContact] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [currentContact, setCurrentContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [connectionError, setConnectionError] = useState(false);

  const emptyContact = {
    email_address_one: '',
    email_address_two: '',
    phone_number_one: '',
    phone_number_two: '',
    location: ''
  };

  const api = (path) => {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${BackendUrl}${cleanPath}`;
  };

  // Fetch contact on mount
  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    setLoading(true);
    setError(null);
    setConnectionError(false);
    try {
      const response = await axios.get(api('/getin/all/'));
      const data = Array.isArray(response.data) ? response.data[0] : response.data.data?.[0] || response.data;
      
      if (data && data.id) {
        setContact(data);
      } else {
        setContact(null);
      }
      setConnectionError(false);
    } catch (err) {
      console.error('Error fetching contact:', err);
      
      // More detailed error messages
      if (err.code === 'ECONNREFUSED' || err.message === 'Network Error') {
        setConnectionError(true);
        setError('❌ Backend Connection Failed\n\nMake sure Django is running: python manage.py runserver');
      } else if (err.response?.status === 404) {
        setError('❌ API Endpoint Not Found\n\nExpected URLs:\n/api/getin/all/\n/api/getin/create/\n/api/getin/update/<id>/\n/api/getin/delete/<id>/');
      } else if (err.response?.status === 500) {
        setError('❌ Server Error (500)\n\nCheck Django console for details');
      } else {
        setError(`Failed to load contact: ${err.message}`);
      }
      setContact(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setIsCreating(true);
    setCurrentContact({ ...emptyContact });
    setError(null);
  };

  const handleEdit = () => {
    if (!contact) return;
    setIsEditing(true);
    setCurrentContact({ ...contact });
    setError(null);
  };

  const handleDelete = async () => {
    if (!contact) return;
    
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }

    setLoading(true);
    try {
      await axios.delete(api(`/getin/delete/${contact.id}/`));
      alert('✅ Contact deleted successfully');
      setContact(null);
      await fetchContact();
    } catch (err) {
      console.error('Error deleting contact:', err);
      setError(err.response?.data?.error || 'Failed to delete contact');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNew = async () => {
    // Validation
    if (!currentContact.email_address_one || !currentContact.phone_number_one || !currentContact.location) {
      setError('⚠️ Please fill in all required fields (Email, Phone, Location)');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const payload = {
        email_address_one: currentContact.email_address_one.trim(),
        email_address_two: currentContact.email_address_two?.trim() || '',
        phone_number_one: currentContact.phone_number_one.trim(),
        phone_number_two: currentContact.phone_number_two?.trim() || '',
        location: currentContact.location.trim()
      };

      await axios.post(api('/getin/create/'), payload);
      
      alert('✅ Contact created successfully');
      setIsCreating(false);
      setCurrentContact(null);
      setError(null);
      await fetchContact();
    } catch (err) {
      console.error('Error creating contact:', err);
      
      if (err.code === 'ECONNREFUSED') {
        setError('❌ Cannot connect to backend. Make sure Django is running.');
      } else if (err.response?.status === 404) {
        setError('❌ API endpoint not found. Check URL path.');
      } else {
        const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Failed to create contact';
        setError(`❌ ${errorMsg}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveUpdate = async () => {
    // Validation
    if (!currentContact.email_address_one || !currentContact.phone_number_one || !currentContact.location) {
      setError('⚠️ Please fill in all required fields (Email, Phone, Location)');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const payload = {
        email_address_one: currentContact.email_address_one.trim(),
        email_address_two: currentContact.email_address_two?.trim() || '',
        phone_number_one: currentContact.phone_number_one.trim(),
        phone_number_two: currentContact.phone_number_two?.trim() || '',
        location: currentContact.location.trim()
      };

      await axios.put(api(`/getin/update/${currentContact.id}/`), payload);
      
      alert('✅ Contact updated successfully');
      setIsEditing(false);
      setCurrentContact(null);
      setError(null);
      await fetchContact();
    } catch (err) {
      console.error('Error updating contact:', err);
      
      if (err.code === 'ECONNREFUSED') {
        setError('❌ Cannot connect to backend. Make sure Django is running.');
      } else if (err.response?.status === 404) {
        setError('❌ API endpoint not found. Check URL path.');
      } else {
        const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Failed to update contact';
        setError(`❌ ${errorMsg}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setIsCreating(false);
    setCurrentContact(null);
    setError(null);
  };

  const handleChange = (field, value) => {
    setCurrentContact({ ...currentContact, [field]: value });
  };

  if (loading && !contact && !isCreating && !isEditing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading contact information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Connection Error Alert */}
        {connectionError && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-4 rounded-lg mb-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-semibold">Connection Error</p>
                <p className="text-sm mt-1">Backend server is not running. Start Django with: <code className="bg-yellow-200 px-2 py-1 rounded">python manage.py runserver</code></p>
              </div>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-semibold">Error</p>
                <p className="text-sm mt-1">{error}</p>
              </div>
              <button 
                onClick={() => setError(null)} 
                className="text-red-700 hover:text-red-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Debug Info - Show when backend isn't working */}
        {error && error.includes('URL routes') && (
          <div className="bg-blue-100 border border-blue-400 text-blue-800 px-4 py-4 rounded-lg mb-4 font-mono text-xs">
            <p className="font-bold mb-2">📋 Quick Fix:</p>
            <p className="mb-2">Add to your Django urls.py:</p>
            <pre className="bg-blue-50 p-3 rounded overflow-x-auto">
{`from django.urls import path
from . import views

urlpatterns = [
    path('api/get-in-touch/all/', views.get_all_contact),
    path('api/get-in-touch/create/', views.create_contact),
    path('api/get-in-touch/update/<int:id>/', views.update_contact),
    path('api/get-in-touch/delete/<int:id>/', views.delete_contact),
]`}
            </pre>
          </div>
        )}

        {/* Main Panel */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                📞 Contact Information
              </h1>
              <p className="text-gray-600">
                Manage your primary contact details displayed on the website
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchContact}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Loader className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
              {!contact && (
                <button
                  onClick={handleCreate}
                  disabled={loading || isEditing || isCreating}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Contact
                </button>
              )}
            </div>
          </div>

          {/* Contact Display */}
          {contact && !isEditing ? (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border-2 border-blue-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Mail className="w-6 h-6 text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-800">Email Addresses</h3>
                  </div>
                  <div className="space-y-3 ml-8">
                    <div>
                      <p className="text-sm text-gray-600">Primary</p>
                      <p className="font-semibold text-gray-800">{contact.email_address_one}</p>
                    </div>
                    {contact.email_address_two && (
                      <div>
                        <p className="text-sm text-gray-600">Secondary</p>
                        <p className="font-semibold text-gray-800">{contact.email_address_two}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Phone className="w-6 h-6 text-green-600" />
                    <h3 className="text-lg font-bold text-gray-800">Phone Numbers</h3>
                  </div>
                  <div className="space-y-3 ml-8">
                    <div>
                      <p className="text-sm text-gray-600">Primary</p>
                      <p className="font-semibold text-gray-800">{contact.phone_number_one}</p>
                    </div>
                    {contact.phone_number_two && (
                      <div>
                        <p className="text-sm text-gray-600">Secondary</p>
                        <p className="font-semibold text-gray-800">{contact.phone_number_two}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-6 h-6 text-red-600" />
                    <h3 className="text-lg font-bold text-gray-800">Location</h3>
                  </div>
                  <p className="text-gray-700 ml-8 whitespace-pre-line">{contact.location}</p>
                </div>
              </div>

              <div className="flex gap-3 mt-8 ml-8">
                <button
                  onClick={handleEdit}
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  disabled={loading}
                  className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ) : !isEditing && !isCreating ? (
            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-xl">
              <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-semibold mb-2">No contact information yet</p>
              <p className="text-sm mb-6">Add your first contact by clicking the "Add Contact" button above.</p>
              <button
                onClick={handleCreate}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Contact
              </button>
            </div>
          ) : null}
        </div>

        {/* Edit/Create Form */}
        {(isEditing || isCreating) && currentContact && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-blue-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {isCreating ? '➕ Add New Contact' : '✏️ Edit Contact'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Email Address One */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Primary Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={currentContact.email_address_one || ''}
                  onChange={(e) => handleChange('email_address_one', e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., contact@example.com"
                  required
                />
              </div>

              {/* Email Address Two */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Secondary Email (optional)
                </label>
                <input
                  type="email"
                  value={currentContact.email_address_two || ''}
                  onChange={(e) => handleChange('email_address_two', e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., support@example.com"
                />
              </div>

              {/* Phone Number One */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Primary Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={currentContact.phone_number_one || ''}
                  onChange={(e) => handleChange('phone_number_one', e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., +1 (555) 123-4567"
                  required
                />
              </div>

              {/* Phone Number Two */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Secondary Phone (optional)
                </label>
                <input
                  type="tel"
                  value={currentContact.phone_number_two || ''}
                  onChange={(e) => handleChange('phone_number_two', e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., +1 (555) 987-6543"
                />
              </div>

              {/* Location */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location/Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={currentContact.location || ''}
                  onChange={(e) => handleChange('location', e.target.value)}
                  className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 123 Main Street, City, Country"
                  rows="4"
                  required
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={isCreating ? handleSaveNew : handleSaveUpdate}
                disabled={loading}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5" />
                {loading ? 'Saving...' : (isCreating ? 'Create Contact' : 'Save Changes')}
              </button>
              <button
                onClick={handleCancel}
                disabled={loading}
                className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-400 transition-all disabled:opacity-50"
              >
                <X className="w-5 h-5" />
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}