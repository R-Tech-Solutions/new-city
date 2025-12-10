import React, { useState, useEffect } from 'react';
import { BackendUrl } from "../constants/Variables";

const UserAccess = () => {
  const [backendUrl] = useState(BackendUrl); // Update with your backend URL
  const [welcome, setWelcome] = useState({ title: '', description: '', welcome_image: null });
  const [welcomeList, setWelcomeList] = useState([]);
  const [welcomeLoading, setWelcomeLoading] = useState(false);
  const [welcomeError, setWelcomeError] = useState(null);
  const [welcomeSuccess, setWelcomeSuccess] = useState(false);
  const [editingWelcomeId, setEditingWelcomeId] = useState(null);

  // State for services
  const [service, setService] = useState({ 
    title: '', 
    description: '', 
  });
  const [serviceList, setServiceList] = useState([]);
  const [serviceLoading, setServiceLoading] = useState(false);
  const [serviceError, setServiceError] = useState(null);
  const [serviceSuccess, setServiceSuccess] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState(null);

  // Fetch welcome sections and services on component mount
  useEffect(() => {
    fetchWelcomeSections();
    fetchServices();
  }, []);

  // Welcome Section Handlers
  const handleWelcomeInputChange = (event) => {
    const { name, value } = event.target;
    setWelcome(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWelcomeFileChange = (event) => {
    setWelcome(prev => ({
      ...prev,
      welcome_image: event.target.files[0]
    }));
  };

  const fetchWelcomeSections = async () => {
    try {
      setWelcomeLoading(true);
      const response = await fetch(`${backendUrl}/welcome/all/`);
      if (!response.ok) throw new Error('Failed to fetch welcome sections');
      const data = await response.json();
      setWelcomeList(data);
    } catch (err) {
      setWelcomeError('Failed to load welcome sections: ' + err.message);
    } finally {
      setWelcomeLoading(false);
    }
  };

  const handleDeleteWelcome = async (id) => {
    try {
      const response = await fetch(`${backendUrl}/welcome/delete/${id}/`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete welcome section');
      await fetchWelcomeSections();
      setWelcomeSuccess('Welcome section deleted successfully');
    } catch (err) {
      setWelcomeError('Failed to delete welcome section: ' + err.message);
    }
  };

  const handleEditWelcome = (item) => {
    setWelcome({
      title: item.title,
      description: item.description,
      welcome_image: null // Don't pre-fill image for editing
    });
    setEditingWelcomeId(item.id);
    setWelcomeError(null);
    setWelcomeSuccess(false);
  };

  const handleWelcomeSubmit = async (e) => {
    e.preventDefault();
    setWelcomeLoading(true);
    setWelcomeError(null);
    setWelcomeSuccess(false);

    if (!welcome.title.trim() || !welcome.description.trim()) {
      setWelcomeError('Please fill in all required fields.');
      setWelcomeLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('title', welcome.title);
    formData.append('description', welcome.description);
    if (welcome.welcome_image) {
      formData.append('welcome_image', welcome.welcome_image);
    }

    try {
      let response;
      if (editingWelcomeId) {
        // Try PUT method first for updates
        response = await fetch(`${backendUrl}/welcome/update/${editingWelcomeId}/`, {
          method: 'PUT',
          body: formData,
        });

        // If PUT fails with 405, try PATCH
        if (response.status === 405) {
          response = await fetch(`${backendUrl}/welcome/update/${editingWelcomeId}/`, {
            method: 'PATCH',
            body: formData,
          });
        }
      } else {
        response = await fetch(`${backendUrl}/welcome/create/`, {
          method: 'POST',
          body: formData,
        });
      }

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server returned ${response.status}: ${errorText}`);
      }

      await fetchWelcomeSections();
      setWelcome({ title: '', description: '', welcome_image: null });
      setEditingWelcomeId(null);
      setWelcomeSuccess(editingWelcomeId ? 'Welcome section updated successfully!' : 'Welcome section added successfully!');
    } catch (err) {
      setWelcomeError('Failed to save welcome section: ' + err.message);
      console.error('Update error:', err);
    } finally {
      setWelcomeLoading(false);
    }
  };

  // Service Handlers
  const handleServiceInputChange = (e) => {
    const { name, value } = e.target;
    setService(prev => ({ ...prev, [name]: value }));
  };

  const fetchServices = async () => {
    try {
      setServiceLoading(true);
      const response = await fetch(`${backendUrl}/service/all/`);
      if (!response.ok) throw new Error('Failed to fetch services');
      const data = await response.json();
      setServiceList(data);
    } catch (err) {
      setServiceError('Failed to load services: ' + err.message);
    } finally {
      setServiceLoading(false);
    }
  };

  const handleServiceEdit = (item) => {
    setService({ 
      title: item.title, 
      description: item.description,
    });
    setEditingServiceId(item.id);
    setServiceError(null);
    setServiceSuccess(false);
  };

  const handleServiceDelete = async (id) => {
    try {
      const response = await fetch(`${backendUrl}/service/delete/${id}/`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete service');
      await fetchServices();
      setServiceSuccess('Service deleted successfully');
    } catch (err) {
      setServiceError('Failed to delete service: ' + err.message);
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setServiceLoading(true);
    setServiceError(null);
    setServiceSuccess(false);

    if (!service.title.trim() || !service.description.trim()) {
      setServiceError('Please fill in all required fields.');
      setServiceLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('title', service.title);
    formData.append('description', service.description);

    try {
      let response;
      if (editingServiceId) {
        // Try PUT method first for updates
        response = await fetch(`${backendUrl}/service/update/${editingServiceId}/`, {
          method: 'PUT',
          body: formData,
        });

        // If PUT fails with 405, try PATCH
        if (response.status === 405) {
          response = await fetch(`${backendUrl}/service/update/${editingServiceId}/`, {
            method: 'PATCH',
            body: formData,
          });
        }
      } else {
        response = await fetch(`${backendUrl}/service/create/`, {
          method: 'POST',
          body: formData,
        });
      }

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Server returned ${response.status}: ${errorText}`);
      }

      await fetchServices();
      setService({ title: '', description: '' });
      setEditingServiceId(null);
      setServiceSuccess(editingServiceId ? 'Service updated successfully!' : 'Service added successfully!');
    } catch (err) {
      setServiceError('Failed to save service: ' + err.message);
      console.error('Service update error:', err);
    } finally {
      setServiceLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Welcome Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-4">Welcome Sections</h2>
        
        {welcomeError && (
          <div className="mb-4 p-3 text-red-700 bg-red-100 rounded-md">
            {welcomeError}
            <button
              onClick={() => fetchWelcomeSections()}
              className="ml-4 bg-blue-500 text-white px-2 py-1 rounded text-sm"
            >
              Retry
            </button>
          </div>
        )}
        {welcomeSuccess && (
          <div className="mb-4 p-3 text-green-700 bg-green-100 rounded-md">
            {welcomeSuccess}
          </div>
        )}

        <form onSubmit={handleWelcomeSubmit} className="bg-white p-6 rounded-md shadow-md space-y-6 mb-8">
          <div className="border p-4 rounded-md relative">
            <h2 className="text-lg font-semibold mb-4">
              {editingWelcomeId ? `Editing Welcome Section ${editingWelcomeId}` : 'New Welcome Section'}
            </h2>
            
            <div className="mb-4">
              <label htmlFor="welcome-title" className="block text-gray-700 font-medium mb-2">
                Title
              </label>
              <input
                type="text"
                id="welcome-title"
                name="title"
                value={welcome.title}
                onChange={handleWelcomeInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="welcome-description" className="block text-gray-700 font-medium mb-2">
                Description
              </label>
              <textarea
                id="welcome-description"
                name="description"
                value={welcome.description}
                onChange={handleWelcomeInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                rows="4"
                required
              ></textarea>
            </div>

            <div className="mb-4">
              <label htmlFor="welcome-image" className="block text-gray-700 font-medium mb-2">
                Welcome Image
              </label>
              <input
                type="file"
                id="welcome-image"
                accept="image/*"
                onChange={handleWelcomeFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required={!editingWelcomeId}
              />
              {welcome.welcome_image && (
                <p className="mt-2 text-sm text-gray-600">
                  Selected file: {welcome.welcome_image.name}
                </p>
              )}
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              disabled={welcomeLoading}
            >
              {welcomeLoading ? (editingWelcomeId ? 'Updating...' : 'Adding...') : (editingWelcomeId ? 'Update Welcome Section' : 'Add Welcome Section')}
            </button>

            {editingWelcomeId && (
              <button
                type="button"
                onClick={() => {
                  setWelcome({ title: '', description: '', welcome_image: null });
                  setEditingWelcomeId(null);
                  setWelcomeError(null);
                  setWelcomeSuccess(false);
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <h3 className="text-xl font-bold mb-2">Welcome Sections List</h3>

        {welcomeLoading && <div className="text-center">Loading welcome sections...</div>}
        
        {!welcomeLoading && welcomeList.length === 0 ? (
          <div className="text-center">No welcome sections available.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-md shadow-md">
              <thead>
                <tr>
                  <th className="px-4 py-2 border-b">Title</th>
                  <th className="px-4 py-2 border-b">Description</th>
                  <th className="px-4 py-2 border-b">Image</th>
                  <th className="px-4 py-2 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {welcomeList.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="px-4 py-2">{item.title}</td>
                    <td className="px-4 py-2">{item.description}</td>
                    <td className="px-4 py-2">
                      {item.welcome_image ? (
                        <img 
                          src={`${backendUrl}${item.welcome_image}`} 
                          alt={item.title} 
                          className="w-16 h-16 object-cover"
                        />
                      ) : (
                        <span>No Image</span>
                      )}
                    </td>
                    <td className="px-4 py-2 space-x-2">
                      <button
                        type="button"
                        onClick={() => handleEditWelcome(item)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteWelcome(item.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Services Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-4">Our Services</h2>
        
        {serviceLoading && (
          <div className="mb-4 p-3 text-blue-700 bg-blue-100 rounded-md">
            Loading services...
          </div>
        )}
        {serviceError && (
          <div className="mb-4 p-3 text-red-700 bg-red-100 rounded-md">
            {serviceError}
            <button
              onClick={() => fetchServices()}
              className="ml-4 bg-blue-500 text-white px-2 py-1 rounded text-sm"
            >
              Retry
            </button>
          </div>
        )}
        {serviceSuccess && (
          <div className="mb-4 p-3 text-green-700 bg-green-100 rounded-md">
            {serviceSuccess}
          </div>
        )}

        <form onSubmit={handleServiceSubmit} className="bg-white p-6 rounded-md shadow-md space-y-6 mb-8">
          <div className="border p-4 rounded-md relative">
            <h2 className="text-lg font-semibold mb-4">
              {editingServiceId ? `Editing Service ${editingServiceId}` : 'New Service'}
            </h2>
            
            <div className="mb-4">
              <label htmlFor="service-title" className="block text-gray-700 font-medium mb-2">
                Title
              </label>
              <input
                type="text"
                id="service-title"
                name="title"
                value={service.title}
                onChange={handleServiceInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="service-description" className="block text-gray-700 font-medium mb-2">
                Description
              </label>
              <textarea
                id="service-description"
                name="description"
                value={service.description}
                onChange={handleServiceInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                rows="4"
                required
              ></textarea>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              disabled={serviceLoading}
            >
              {serviceLoading ? (editingServiceId ? 'Updating...' : 'Adding...') : (editingServiceId ? 'Update Service' : 'Add Service')}
            </button>

            {editingServiceId && (
              <button
                type="button"
                onClick={() => {
                  setService({ title: '', description: '' });
                  setEditingServiceId(null);
                  setServiceError(null);
                  setServiceSuccess(false);
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <h3 className="text-xl font-bold mb-2">Services List</h3>

        {serviceLoading && <div className="text-center">Loading services...</div>}
        
        {!serviceLoading && serviceList.length === 0 ? (
          <div className="text-center">No services available.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-md shadow-md">
              <thead>
                <tr>
                  <th className="px-4 py-2 border-b">Title</th>
                  <th className="px-4 py-2 border-b">Description</th>
                  <th className="px-4 py-2 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {serviceList.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="px-4 py-2">{item.title}</td>
                    <td className="px-4 py-2">{item.description}</td>
                    <td className="px-4 py-2 space-x-2">
                      <button
                        type="button"
                        onClick={() => handleServiceEdit(item)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleServiceDelete(item.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserAccess;