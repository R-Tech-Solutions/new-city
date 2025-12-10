import React, { useState, useEffect } from 'react';
import { Shield, Heart, Award, TrendingUp, Plus, Edit2, Trash2, Save, X, Eye } from 'lucide-react';

const AboutUsAdmin = () => {
  // Main content state
  const [mainContent, setMainContent] = useState({
    title: '',
    paragraph1: '',
    paragraph2: '',
    visionTitle: '',
    visionText: ''
  });

  // Reasons/Features state
  const [reasons, setReasons] = useState([]);
  const [editingReason, setEditingReason] = useState(null);
  const [newReason, setNewReason] = useState({
    icon: 'Shield',
    title: '',
    description: ''
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // Available icons
  const availableIcons = [
    { name: 'Shield', component: Shield },
    { name: 'Heart', component: Heart },
    { name: 'Award', component: Award },
    { name: 'TrendingUp', component: TrendingUp }
  ];

  // Demo data
  const demoData = {
    mainContent: {
      title: 'Welcome to City Tours Lanka',
      paragraph1: 'We are a premier travel company dedicated to providing unforgettable experiences in the beautiful island of Sri Lanka. With over 15 years of expertise, we specialize in crafting personalized tours that showcase the rich culture, stunning landscapes, and warm hospitality of this paradise island.',
      paragraph2: 'Our team of local experts and travel enthusiasts is committed to delivering exceptional service, ensuring every journey with us is safe, comfortable, and filled with memorable moments. From ancient historical sites to pristine beaches, from wildlife adventures to culinary experiences, we bring you the very best of Sri Lanka.',
      visionTitle: 'Our Vision',
      visionText: 'To be the most trusted and innovative travel partner, creating meaningful connections between travelers and the authentic beauty of Sri Lanka while promoting sustainable tourism practices.'
    },
    reasons: [
      {
        id: 1,
        icon: 'Shield',
        title: 'Trusted & Reliable',
        description: '15+ years of experience with thousands of satisfied customers and excellent safety record.',
        order: 1,
        is_active: true
      },
      {
        id: 2,
        icon: 'Heart',
        title: 'Personalized Service',
        description: 'Customized itineraries tailored to your preferences with 24/7 customer support.',
        order: 2,
        is_active: true
      },
      {
        id: 3,
        icon: 'Award',
        title: 'Award Winning',
        description: 'Recognized as the best tour operator in Sri Lanka for three consecutive years.',
        order: 3,
        is_active: true
      },
      {
        id: 4,
        icon: 'TrendingUp',
        title: 'Best Value',
        description: 'Competitive pricing with no hidden costs and exclusive access to premium locations.',
        order: 4,
        is_active: true
      }
    ]
  };

  // Initialize with demo data
  useEffect(() => {
    setMainContent(demoData.mainContent);
    setReasons(demoData.reasons);
  }, []);

  // Handle main content changes
  const handleMainContentChange = (field, value) => {
    setMainContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Add new reason
  const handleAddReason = async () => {
    if (!newReason.title || !newReason.description) {
      alert('Please fill in all fields');
      return;
    }

    setSaveStatus('saving');
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Create new reason
      const newReasonObj = {
        id: Date.now(), // Generate unique ID
        icon: newReason.icon,
        title: newReason.title,
        description: newReason.description,
        order: reasons.length + 1,
        is_active: true
      };
      
      // Add to local state
      setReasons([...reasons, newReasonObj]);
      
      // Reset form and close modal
      setNewReason({ icon: 'Shield', title: '', description: '' });
      setShowAddModal(false);
      
      // Show success message
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error creating feature:', error);
      alert('Error creating feature. Please try again.');
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  // Delete reason
  const handleDeleteReason = async (id) => {
    if (!window.confirm('Are you sure you want to delete this feature?')) {
      return;
    }

    setSaveStatus('saving');

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));

      // Remove from local state
      setReasons(reasons.filter(r => r.id !== id));
      
      // Show success message
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error deleting feature:', error);
      alert('Error deleting feature. Please try again.');
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  // Update reason
  const handleUpdateReason = (id, field, value) => {
    setReasons(reasons.map(r => 
      r.id === id ? { ...r, [field]: value } : r
    ));
  };

  // Save individual feature changes
  const handleSaveFeature = async (id) => {
    const feature = reasons.find(r => r.id === id);
    if (!feature) return;

    setSaveStatus('saving');

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Update local state
      setReasons(reasons.map(r => 
        r.id === id ? feature : r
      ));
      
      setEditingReason(null);
      
      // Show success message
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error updating feature:', error);
      alert('Error updating feature. Please try again.');
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  // Save all changes
  const handleSaveAll = async () => {
    setSaveStatus('saving');
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // In a real app, you would send this data to your backend
      const dataToSave = {
        mainContent,
        reasons
      };
      
      console.log('Saving data:', dataToSave);
      
      // Show success message
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      console.error('Error saving changes:', error);
      alert('Error saving changes. Please try again.');
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  // Get icon component
  const getIconComponent = (iconName) => {
    const icon = availableIcons.find(i => i.name === iconName);
    return icon ? icon.component : Shield;
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">About Us Management</h1>
              <p className="text-gray-600 mt-2">Manage your About Us page content</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                <Eye size={20} />
                {showPreview ? 'Hide Preview' : 'Preview'}
              </button>
              <button
                onClick={handleSaveAll}
                disabled={saveStatus === 'saving'}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={20} />
                {saveStatus === 'saving' ? 'Saving...' : 'Save All Changes'}
              </button>
            </div>
          </div>
          
          {/* Save Status */}
          {saveStatus && (
            <div className={`mt-4 p-3 rounded-lg ${
              saveStatus === 'saved' ? 'bg-green-100 text-green-700' :
              saveStatus === 'saving' ? 'bg-blue-100 text-blue-700' :
              'bg-red-100 text-red-700'
            }`}>
              {saveStatus === 'saved' ? 'Changes saved successfully!' :
               saveStatus === 'saving' ? 'Saving changes...' :
               'Error saving changes. Please try again.'}
            </div>
          )}
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Preview</h2>
            <div className="border-2 border-gray-200 rounded-lg p-6 bg-gray-50">
              <h3 className="text-3xl font-bold text-gray-800 mb-4">{mainContent.title}</h3>
              <p className="text-gray-600 mb-4">{mainContent.paragraph1}</p>
              <p className="text-gray-600 mb-4">{mainContent.paragraph2}</p>
              <div className="bg-gradient-to-br from-teal-500 to-green-400 p-6 rounded-lg text-white mt-6">
                <h4 className="text-xl font-bold mb-2">{mainContent.visionTitle}</h4>
                <p>{mainContent.visionText}</p>
              </div>
              
              <div className="mt-6">
                <h4 className="text-xl font-bold mb-4 text-gray-800">Why Choose Us</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {reasons.map(reason => {
                    const IconComponent = getIconComponent(reason.icon);
                    return (
                      <div key={reason.id} className="flex items-start gap-3">
                        <div className="bg-gradient-to-br from-orange-400 to-yellow-400 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-800">{reason.title}</h5>
                          <p className="text-sm text-gray-600">{reason.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Main Content</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Page Title
              </label>
              <input
                type="text"
                value={mainContent.title}
                onChange={(e) => handleMainContentChange('title', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter page title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Paragraph
              </label>
              <textarea
                value={mainContent.paragraph1}
                onChange={(e) => handleMainContentChange('paragraph1', e.target.value)}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter first paragraph content"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Second Paragraph
              </label>
              <textarea
                value={mainContent.paragraph2}
                onChange={(e) => handleMainContentChange('paragraph2', e.target.value)}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter second paragraph content"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vision Title
                </label>
                <input
                  type="text"
                  value={mainContent.visionTitle}
                  onChange={(e) => handleMainContentChange('visionTitle', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter vision title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vision Text
                </label>
                <textarea
                  value={mainContent.visionText}
                  onChange={(e) => handleMainContentChange('visionText', e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter vision text"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features/Reasons Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Why Choose Us Features</h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              <Plus size={20} />
              Add New Feature
            </button>
          </div>

          {reasons.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No features added yet. Click "Add New Feature" to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reasons.map((reason) => {
                const IconComponent = getIconComponent(reason.icon);
                return (
                  <div key={reason.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="bg-gradient-to-br from-orange-400 to-yellow-400 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          {editingReason === reason.id ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                value={reason.title}
                                onChange={(e) => handleUpdateReason(reason.id, 'title', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Feature title"
                              />
                              <textarea
                                value={reason.description}
                                onChange={(e) => handleUpdateReason(reason.id, 'description', e.target.value)}
                                rows="2"
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Feature description"
                              />
                              <select
                                value={reason.icon}
                                onChange={(e) => handleUpdateReason(reason.id, 'icon', e.target.value)}
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                {availableIcons.map(icon => (
                                  <option key={icon.name} value={icon.name}>
                                    {icon.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ) : (
                            <>
                              <h3 className="font-semibold text-gray-800">{reason.title}</h3>
                              <p className="text-sm text-gray-600 mt-1">{reason.description}</p>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-2">
                        {editingReason === reason.id ? (
                          <>
                            <button
                              onClick={() => handleSaveFeature(reason.id)}
                              className="text-green-500 hover:text-green-600 transition"
                              title="Save changes"
                            >
                              <Save size={18} />
                            </button>
                            <button
                              onClick={() => setEditingReason(null)}
                              className="text-gray-500 hover:text-gray-600 transition"
                              title="Cancel"
                            >
                              <X size={18} />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => setEditingReason(reason.id)}
                            className="text-blue-500 hover:text-blue-600 transition"
                            title="Edit feature"
                          >
                            <Edit2 size={18} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteReason(reason.id)}
                          className="text-red-500 hover:text-red-600 transition"
                          title="Delete feature"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Add New Reason Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">Add New Feature</h3>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewReason({ icon: 'Shield', title: '', description: '' });
                  }}
                  className="text-gray-500 hover:text-gray-700 transition"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Icon
                  </label>
                  <select
                    value={newReason.icon}
                    onChange={(e) => setNewReason({ ...newReason, icon: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {availableIcons.map(icon => (
                      <option key={icon.name} value={icon.name}>
                        {icon.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newReason.title}
                    onChange={(e) => setNewReason({ ...newReason, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter feature title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={newReason.description}
                    onChange={(e) => setNewReason({ ...newReason, description: e.target.value })}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter feature description"
                  />
                </div>
                
                <div className="flex gap-3 justify-end pt-4">
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setNewReason({ icon: 'Shield', title: '', description: '' });
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddReason}
                    disabled={!newReason.title || !newReason.description}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Add Feature
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutUsAdmin;