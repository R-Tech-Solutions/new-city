import React, { useState, useEffect } from "react";
import { BackendUrl } from "../constants/Variables";
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Eye,
  Upload,
  Linkedin,
  Facebook,
  Instagram,
  User,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

// API base URL - CHANGE THIS TO YOUR DJANGO SERVER URL
const API_BASE_URL = BackendUrl;

// Helper function for image URLs
const getImageUrl = (photoPath) => {
  if (!photoPath || photoPath.trim() === "") {
    return "https://placehold.co/100x100?text=No+Image";
  }
  if (photoPath.startsWith("http")) return photoPath;
  // If it's a relative path, construct full URL
  return `http://127.0.0.1:8000${photoPath.startsWith("/") ? "" : "/"}${photoPath}`;
};

const OurTeamAdmin = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [editingMember, setEditingMember] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  // State for new member form
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    image: "",
    imageFile: null,
    bio: "",
    linkedin: "",
    facebook: "",
    instagram: "",
    order: 0,
    is_active: true,
  });

  // State for edit form
  const [editForm, setEditForm] = useState({
    id: null,
    name: "",
    role: "",
    image: "",
    imageFile: null,
    bio: "",
    linkedin: "",
    facebook: "",
    instagram: "",
    order: 0,
    is_active: true,
  });

  // FETCH ALL TEAM MEMBERS FROM DJANGO API
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setSaveStatus("loading");
        const response = await fetch(`${API_BASE_URL}/team/all/`);

        if (!response.ok) {
          throw new Error("Failed to fetch team members");
        }

        const data = await response.json();
        console.log("API Response:", data);

        // Log each member's image data for debugging
        data.forEach((member, index) => {
          console.log(`Member ${index}:`, {
            name: member.name,
            photo: member.photo,
            hasPhoto: !!member.photo,
            allFields: Object.keys(member),
          });
        });

        setTeamMembers(data);
        setSaveStatus("");
      } catch (error) {
        console.error("Error fetching team members:", error);
        setSaveStatus("error");
        setTimeout(() => setSaveStatus(""), 3000);
      }
    };

    fetchTeamMembers();
  }, []);

  // CREATE: Add new team member to Django
  const handleAddMember = async () => {
    if (!newMember.name || !newMember.role) {
      alert("Please fill at least name and role");
      return;
    }

    setSaveStatus("saving");

    try {
      const formData = new FormData();
      formData.append("name", newMember.name.trim());
      formData.append("role", newMember.role.trim());
      formData.append("description", newMember.bio.trim());
      formData.append("linkedin", newMember.linkedin.trim());
      formData.append("facebook", newMember.facebook.trim());
      formData.append("instagram", newMember.instagram.trim());
      formData.append("is_active", newMember.is_active.toString());

      if (newMember.imageFile) {
        formData.append("photo", newMember.imageFile);
      } else if (newMember.image) {
        // If URL is provided instead of file
        formData.append("image_url", newMember.image);
      }

      const response = await fetch(`${API_BASE_URL}/team/create/`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create team member");
      }

      const createdMember = await response.json();
      setTeamMembers((prev) => [...prev, createdMember]);

      // Reset form
      setNewMember({
        name: "",
        role: "",
        image: "",
        imageFile: null,
        bio: "",
        linkedin: "",
        facebook: "",
        instagram: "",
        order: 0,
        is_active: true,
      });
      setImagePreview("");
      setShowAddModal(false);

      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(""), 2500);
    } catch (error) {
      console.error("Error creating team member:", error);
      alert(error.message || "Failed to create team member. Please try again.");
      setSaveStatus("error");
      setTimeout(() => setSaveStatus(""), 2500);
    }
  };

  // UPDATE: Save edited member to Django
  const handleSaveMember = async () => {
    if (!editForm.name || !editForm.role) {
      alert("Please fill at least name and role");
      return;
    }

    setSaveStatus("saving");

    try {
      const formData = new FormData();
      formData.append("name", editForm.name.trim());
      formData.append("role", editForm.role.trim());
      formData.append("description", editForm.bio.trim());
      formData.append("linkedin", editForm.linkedin.trim());
      formData.append("facebook", editForm.facebook.trim());
      formData.append("instagram", editForm.instagram.trim());
      formData.append("is_active", editForm.is_active.toString());

      if (editForm.imageFile) {
        formData.append("photo", editForm.imageFile);
      } else if (editForm.image && !editForm.image.startsWith("http")) {
        formData.append("image_url", editForm.image);
      }

      const response = await fetch(
        `${API_BASE_URL}/team/update/${editForm.id}/`,
        {
          method: "PUT",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update team member");
      }

      const updatedMember = await response.json();
      setTeamMembers((prev) =>
        prev.map((member) =>
          member.id === editForm.id ? updatedMember : member
        )
      );

      setEditingMember(null);
      setEditForm({
        id: null,
        name: "",
        role: "",
        image: "",
        imageFile: null,
        bio: "",
        linkedin: "",
        facebook: "",
        instagram: "",
        order: 0,
        is_active: true,
      });

      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(""), 2500);
    } catch (error) {
      console.error("Error updating team member:", error);
      alert(error.message || "Failed to update team member. Please try again.");
      setSaveStatus("error");
      setTimeout(() => setSaveStatus(""), 2500);
    }
  };

  // DELETE: Remove team member from Django
  const handleDeleteMember = async (id) => {
    if (!window.confirm("Are you sure you want to delete this team member?"))
      return;

    setSaveStatus("saving");

    try {
      const response = await fetch(`${API_BASE_URL}/team/delete/${id}/`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete team member");
      }

      setTeamMembers((prev) => prev.filter((member) => member.id !== id));
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(""), 2000);
    } catch (error) {
      console.error("Error deleting team member:", error);
      alert("Failed to delete team member. Please try again.");
      setSaveStatus("error");
      setTimeout(() => setSaveStatus(""), 2000);
    }
  };

  // Start editing a member
  const startEditingMember = (member) => {
    setEditingMember(member.id);
    setEditForm({
      id: member.id,
      name: member.name || "",
      role: member.role || "",
      image: member.photo || "",
      imageFile: null,
      bio: member.description || "",
      linkedin: member.linkedin || "",
      facebook: member.facebook || "",
      instagram: member.instagram || "",
      order: member.order || 0,
      is_active: member.is_active !== undefined ? member.is_active : true,
    });
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingMember(null);
    setEditForm({
      id: null,
      name: "",
      role: "",
      image: "",
      imageFile: null,
      bio: "",
      linkedin: "",
      facebook: "",
      instagram: "",
      order: 0,
      is_active: true,
    });
  };

  // Reordering functions
  const moveMemberUp = async (index) => {
    if (index === 0) return;
    const newMembers = [...teamMembers];
    [newMembers[index - 1], newMembers[index]] = [
      newMembers[index],
      newMembers[index - 1],
    ];
    newMembers.forEach((m, idx) => (m.order = idx + 1));
    setTeamMembers(newMembers);
  };

  const moveMemberDown = async (index) => {
    if (index === teamMembers.length - 1) return;
    const newMembers = [...teamMembers];
    [newMembers[index], newMembers[index + 1]] = [
      newMembers[index + 1],
      newMembers[index],
    ];
    newMembers.forEach((m, idx) => (m.order = idx + 1));
    setTeamMembers(newMembers);
  };

  // File selection for new member
  const handleNewImageSelect = (e) => {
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

    setNewMember((prev) => ({ ...prev, imageFile: file, image: "" }));
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  // File selection for edit member
  const handleEditImageSelect = (e) => {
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

    setEditForm((prev) => ({ ...prev, imageFile: file, image: "" }));
  };

  // Handle image error
  const handleImageError = (e) => {
    console.log("Image failed to load, using placeholder");
    e.target.src = "https://placehold.co/100x100?text=Error+Loading";
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Team Management
              </h1>
              <p className="text-gray-600 mt-2">Manage your team members</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                <Eye size={20} />
                {showPreview ? "Hide Preview" : "Preview"}
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                <Plus size={20} />
                Add Team Member
              </button>
            </div>
          </div>

          {/* Status Messages */}
          {saveStatus && (
            <div
              className={`mt-4 p-3 rounded-lg ${
                saveStatus === "saved"
                  ? "bg-green-100 text-green-700"
                  : saveStatus === "saving"
                  ? "bg-blue-100 text-blue-700"
                  : saveStatus === "loading"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {saveStatus === "saved"
                ? "Changes saved successfully!"
                : saveStatus === "saving"
                ? "Saving..."
                : saveStatus === "loading"
                ? "Loading..."
                : "Error saving changes. Please try again."}
            </div>
          )}
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Preview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers
                .filter((m) => m.is_active)
                .map((member) => (
                  <div key={member.id} className="bg-gray-50 rounded-lg p-4 text-center">
                    <img
                      src={getImageUrl(member.photo)}
                      alt={member.name}
                      className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                      onError={handleImageError}
                    />
                    <h3 className="font-bold text-gray-800 text-lg">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4">
                      {member.description || "No description available"}
                    </p>
                    <div className="flex justify-center gap-3">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {member.facebook && (
                        <a
                          href={member.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition"
                        >
                          <Facebook className="w-5 h-5" />
                        </a>
                      )}
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-pink-600 transition"
                        >
                          <Instagram className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Team Members List */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Team Members</h2>

          {teamMembers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <User className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>No team members added yet.</p>
              <p className="text-sm">Click "Add Team Member" to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {teamMembers.map((member, index) => (
                <div
                  key={member.id}
                  className={`border rounded-lg p-4 ${
                    !member.is_active ? "opacity-50 bg-gray-50" : "bg-white"
                  }`}
                >
                  {editingMember === member.id ? (
                    // EDIT FORM
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name *
                          </label>
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm({ ...editForm, name: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Role *
                          </label>
                          <input
                            type="text"
                            value={editForm.role}
                            onChange={(e) =>
                              setEditForm({ ...editForm, role: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter role"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Bio
                        </label>
                        <textarea
                          value={editForm.bio}
                          onChange={(e) =>
                            setEditForm({ ...editForm, bio: e.target.value })
                          }
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Enter bio description"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Profile Image
                          </label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editForm.image}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  image: e.target.value,
                                })
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="Image URL or upload file"
                            />
                            <label className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 cursor-pointer flex items-center gap-2 transition">
                              <Upload className="w-4 h-4" />
                              Upload
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleEditImageSelect}
                                className="hidden"
                              />
                            </label>
                          </div>
                          {editForm.imageFile && (
                            <p className="text-sm text-green-600 mt-1">
                              New image selected: {editForm.imageFile.name}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={editForm.is_active}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                is_active: e.target.checked,
                              })
                            }
                            className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
                            id={`active-${member.id}`}
                          />
                          <label
                            htmlFor={`active-${member.id}`}
                            className="text-sm font-medium text-gray-700"
                          >
                            Active Member
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Linkedin className="inline w-4 h-4 mr-1" />
                            LinkedIn
                          </label>
                          <input
                            type="url"
                            value={editForm.linkedin}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                linkedin: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://linkedin.com/in/username"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Facebook className="inline w-4 h-4 mr-1" />
                            Facebook
                          </label>
                          <input
                            type="url"
                            value={editForm.facebook}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                facebook: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://facebook.com/username"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Instagram className="inline w-4 h-4 mr-1" />
                            Instagram
                          </label>
                          <input
                            type="url"
                            value={editForm.instagram}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                instagram: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://instagram.com/username"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-4 border-t">
                        <button
                          onClick={cancelEditing}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSaveMember}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition flex items-center gap-2"
                        >
                          <Save className="w-4 h-4" />
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    // MEMBER DISPLAY VIEW
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4 flex-1">
                        <img
                          src={getImageUrl(member.photo)}
                          alt={member.name}
                          className="w-20 h-20 object-cover rounded-lg"
                          onError={handleImageError}
                        />
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-gray-800">
                            {member.name}
                            {!member.is_active && (
                              <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                                Inactive
                              </span>
                            )}
                          </h3>
                          <p className="text-blue-600 font-medium">
                            {member.role}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">
                            {member.description || "No description available"}
                          </p>
                          <div className="flex gap-3 mt-2">
                            {member.linkedin && (
                              <a
                                href={member.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-blue-600 transition"
                              >
                                <Linkedin className="w-4 h-4" />
                              </a>
                            )}
                            {member.facebook && (
                              <a
                                href={member.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-blue-600 transition"
                              >
                                <Facebook className="w-4 h-4" />
                              </a>
                            )}
                            {member.instagram && (
                              <a
                                href={member.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-pink-600 transition"
                              >
                                <Instagram className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex flex-col">
                          <button
                            onClick={() => moveMemberUp(index)}
                            disabled={index === 0}
                            className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveMemberDown(index)}
                            disabled={index === teamMembers.length - 1}
                            className="p-1 text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => startEditingMember(member)}
                          className="p-2 text-blue-500 hover:text-blue-600 transition"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-2 text-red-500 hover:text-red-600 transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Member Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-800">
                  Add New Team Member
                </h3>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewMember({
                      name: "",
                      role: "",
                      image: "",
                      imageFile: null,
                      bio: "",
                      linkedin: "",
                      facebook: "",
                      instagram: "",
                      order: 0,
                      is_active: true,
                    });
                    setImagePreview("");
                  }}
                  className="text-gray-500 hover:text-gray-700 transition"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      value={newMember.name}
                      onChange={(e) =>
                        setNewMember({ ...newMember, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role *
                    </label>
                    <input
                      type="text"
                      value={newMember.role}
                      onChange={(e) =>
                        setNewMember({ ...newMember, role: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CEO"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <textarea
                    value={newMember.bio}
                    onChange={(e) =>
                      setNewMember({ ...newMember, bio: e.target.value })
                    }
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Brief description about the team member..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Profile Image
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMember.image}
                      onChange={(e) =>
                        setNewMember({ ...newMember, image: e.target.value })
                      }
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Image URL (optional)"
                    />
                    <label className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 cursor-pointer flex items-center gap-2 transition">
                      <Upload className="w-4 h-4" />
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleNewImageSelect}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {(imagePreview || newMember.image) && (
                    <img
                      src={imagePreview || newMember.image}
                      alt="Preview"
                      className="mt-2 w-32 h-32 object-cover rounded-lg border"
                    />
                  )}
                  {newMember.imageFile && (
                    <p className="text-sm text-green-600 mt-1">
                      Selected: {newMember.imageFile.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Linkedin className="inline w-4 h-4 mr-1" />
                      LinkedIn
                    </label>
                    <input
                      type="url"
                      value={newMember.linkedin}
                      onChange={(e) =>
                        setNewMember({ ...newMember, linkedin: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Facebook className="inline w-4 h-4 mr-1" />
                      Facebook
                    </label>
                    <input
                      type="url"
                      value={newMember.facebook}
                      onChange={(e) =>
                        setNewMember({ ...newMember, facebook: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://facebook.com/username"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <Instagram className="inline w-4 h-4 mr-1" />
                      Instagram
                    </label>
                    <input
                      type="url"
                      value={newMember.instagram}
                      onChange={(e) =>
                        setNewMember({ ...newMember, instagram: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://instagram.com/username"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newMember.is_active}
                    onChange={(e) =>
                      setNewMember({
                        ...newMember,
                        is_active: e.target.checked,
                      })
                    }
                    className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
                    id="active-new"
                  />
                  <label
                    htmlFor="active-new"
                    className="text-sm font-medium text-gray-700"
                  >
                    Active (visible on website)
                  </label>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t">
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setNewMember({
                        name: "",
                        role: "",
                        image: "",
                        imageFile: null,
                        bio: "",
                        linkedin: "",
                        facebook: "",
                        instagram: "",
                        order: 0,
                        is_active: true,
                      });
                      setImagePreview("");
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddMember}
                    disabled={!newMember.name || !newMember.role}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Team Member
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

export default OurTeamAdmin;