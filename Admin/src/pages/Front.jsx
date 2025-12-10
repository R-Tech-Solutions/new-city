import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { BackendUrl } from "../constants/Variables";

// Backend API base URL
const API_BASE_URL = BackendUrl; // Adjust this to your Django server URL

const Front = () => {
  const [logo, setLogo] = useState(null);
  const [logos, setLogos] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const updateFileInputRef = useRef(null);

  // Fetch all logos on component mount
  useEffect(() => {
    fetchLogos();
  }, []);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess("");
        setError("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // Fetch all logos from backend
  const fetchLogos = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/logo/all/`);
      setLogos(response.data);
      // Set the first logo as the current logo (or you can modify this logic)
      if (response.data.length > 0) {
        setLogo(response.data[0]);
      } else {
        setLogo(null);
      }
      setError("");
    } catch (err) {
      console.error("Error fetching logos:", err);
      setError("Failed to fetch logos. Please check if the server is running.");
    } finally {
      setLoading(false);
    }
  };

  // Build image URL
  const getImageUrl = (img) => {
    if (!img) return "/placeholder.svg";

    if (typeof img === "string") {
      // If it's already a full URL
      if (img.startsWith("http://") || img.startsWith("https://")) {
        return img;
      }
      // If it's a relative path from Django, prepend the base URL
      if (img.startsWith("/media/") || img.startsWith("media/")) {
        return `http://127.0.0.1:8000${img.startsWith("/") ? "" : "/"}${img}`;
      }
      // If it's just the path without /media/
      return `http://127.0.0.1:8000/media/${img}`;
    }

    if (img instanceof File) {
      return URL.createObjectURL(img);
    }

    return "/placeholder.svg";
  };

  // Notify other components about logo change
  const notifyLogoChange = () => {
    console.log("Logo updated successfully!");
    window.dispatchEvent(new Event("logoUpdated"));
    const updateData = {
      timestamp: Date.now(),
      action: "logo_updated",
    };
    localStorage.setItem("logoUpdate", JSON.stringify(updateData));
  };

  // CREATE - Upload new logo
  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      setError("No file selected. Please choose an image.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    setLoading(true);
    setSuccess("Uploading logo...");

    try {
      const formData = new FormData();
      formData.append("logo_image", file);

      const response = await axios.post(`${API_BASE_URL}/logo/create/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setLogo(response.data);
      setLogos([...logos, response.data]);
      setError("");
      setSuccess("Logo uploaded successfully!");
      if (fileInputRef.current) fileInputRef.current.value = "";
      notifyLogoChange();
    } catch (err) {
      console.error("Error uploading logo:", err);
      if (err.response?.data) {
        setError(`Error: ${JSON.stringify(err.response.data)}`);
      } else {
        setError("Error uploading company logo. Please try again.");
      }
      setSuccess("");
    } finally {
      setLoading(false);
    }
  };

  // UPDATE - Update existing logo
  const handleUpdateLogo = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      setError("No file selected. Please choose an image.");
      return;
    }
    if (!logo) {
      setError("No existing logo to update.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    setLoading(true);
    setSuccess("Updating logo...");

    try {
      const formData = new FormData();
      formData.append("logo_image", file);

      const response = await axios.put(
        `${API_BASE_URL}/logo/update/${logo.id}/`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setLogo(response.data);
      // Update logos array
      setLogos(logos.map((l) => (l.id === logo.id ? response.data : l)));
      setError("");
      setSuccess("Logo updated successfully!");
      if (updateFileInputRef.current) updateFileInputRef.current.value = "";
      notifyLogoChange();
    } catch (err) {
      console.error("Error updating logo:", err);
      if (err.response?.data) {
        setError(`Error: ${JSON.stringify(err.response.data)}`);
      } else {
        setError("Error updating company logo. Please try again.");
      }
      setSuccess("");
    } finally {
      setLoading(false);
    }
  };

  // DELETE - Delete logo
  const handleDeleteLogo = async () => {
    if (!logo) {
      setError("No logo to delete.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete the company logo?")) {
      return;
    }

    setLoading(true);

    try {
      await axios.delete(`${API_BASE_URL}/logo/delete/${logo.id}/`);

      // Remove from logos array
      const updatedLogos = logos.filter((l) => l.id !== logo.id);
      setLogos(updatedLogos);

      // Set next logo or null
      setLogo(updatedLogos.length > 0 ? updatedLogos[0] : null);
      setError("");
      setSuccess("Logo deleted successfully!");
      notifyLogoChange();
    } catch (err) {
      console.error("Error deleting logo:", err);
      if (err.response?.data) {
        setError(`Error: ${JSON.stringify(err.response.data)}`);
      } else {
        setError("Error deleting company logo.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Select a logo from the list
  const handleSelectLogo = (selectedLogo) => {
    setLogo(selectedLogo);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Company Logo Management
      </h2>

      {/* Loading Indicator */}
      {loading && (
        <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4 flex items-center">
          <svg
            className="animate-spin h-5 w-5 mr-3"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Processing...
        </div>
      )}

      {/* Success Message */}
      {success && !loading && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Refresh Button */}
      <button
        onClick={fetchLogos}
        disabled={loading}
        className="mb-4 inline-flex items-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
      >
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Refresh
      </button>

      {!logo ? (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <p className="text-gray-600 mb-4">No logo uploaded yet</p>
          <label className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg cursor-pointer transition-colors">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Upload Logo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
              ref={fileInputRef}
              disabled={loading}
            />
          </label>
          <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 5MB</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col items-center">
            <div className="bg-gray-100 rounded-lg p-4 mb-4">
              <img
                key={logo.logo_image}
                src={getImageUrl(logo.logo_image)}
                alt="Company Logo"
                className="h-32 w-auto object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/placeholder.svg";
                }}
              />
            </div>

            <p className="text-sm text-gray-500 mb-4">Logo ID: {logo.id}</p>

            <div className="flex gap-3 mt-4">
              <label className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg cursor-pointer transition-colors">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Update
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleUpdateLogo}
                  ref={updateFileInputRef}
                  disabled={loading}
                />
              </label>
              <button
                onClick={handleDeleteLogo}
                disabled={loading}
                className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Logos Section */}
      {logos.length > 1 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            All Logos ({logos.length})
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {logos.map((l) => (
              <div
                key={l.id}
                onClick={() => handleSelectLogo(l)}
                className={`cursor-pointer p-2 border-2 rounded-lg transition-all ${
                  logo?.id === l.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img
                  src={getImageUrl(l.logo_image)}
                  alt={`Logo ${l.id}`}
                  className="h-16 w-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/placeholder.svg";
                  }}
                />
                <p className="text-xs text-center text-gray-500 mt-1">
                  ID: {l.id}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> The logo will automatically update in the
          navigation bar after changes.
        </p>
      </div>

      {/* Debug Info */}
      <div className="mt-4 p-4 bg-gray-100 rounded-lg">
        <p className="text-xs text-gray-600">
          <strong>API Base URL:</strong> {API_BASE_URL}
        </p>
        <p className="text-xs text-gray-600">
          <strong>Total Logos:</strong> {logos.length}
        </p>
      </div>
    </div>
  );
};

export default Front;