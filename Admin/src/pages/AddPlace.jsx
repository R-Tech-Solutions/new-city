"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  X,
  Calendar,
  DollarSign,
  Image as ImageIcon,
  List,
  Star,
  Heart,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  FolderOpen,
  Tag,
  Info,
  RefreshCw,
} from "lucide-react";
import { BackendUrl } from "../constants/Variables";
import axios from "axios";

// ===== DEBUG HELPER =====
const debugItinerary = (label, data) => {
  console.group(`🔍 ${label}`);
  console.log("Full data:", data);
  if (data?.itinerary_days) {
    console.log("Itinerary days count:", data.itinerary_days.length);
    data.itinerary_days.forEach((day, idx) => {
      console.log(`Day ${idx + 1}:`, {
        day: day.day,
        title: day.title,
        description: day.description,
        activities: day.activities,
        image: day.image,
      });
    });
  }
  console.groupEnd();
};

// ===== UI COMPONENTS =====
const Button = ({
  children,
  onClick,
  className,
  variant = "default",
  size = "default",
  disabled = false,
  type = "button",
}) => {
  const variantClasses = {
    outline: "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50",
    ghost: "bg-transparent hover:bg-gray-100",
    default: "bg-indigo-600 text-white hover:bg-indigo-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-green-600 text-white hover:bg-green-700",
    warning: "bg-yellow-500 text-white hover:bg-yellow-600",
  };
  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    lg: "text-base px-4 py-3",
    icon: "p-2",
    default: "text-sm px-3 py-2",
  };
  return (
    <button
      type={type}
      className={`rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transform hover:scale-105
        ${variantClasses[variant]} 
        ${sizeClasses[size]} 
        ${disabled ? "opacity-50 cursor-not-allowed" : ""} 
        ${className || ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

const Input = ({
  id,
  name,
  value,
  onChange,
  className,
  placeholder,
  type = "text",
  required = false,
  disabled = false,
  maxLength,
  accept,
  multiple = false,
}) => {
  const baseClass =
    `w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ` +
    `${disabled ? "bg-gray-100 cursor-not-allowed" : ""} ${className || ""}`;

  if (type === "file") {
    return (
      <input
        id={id}
        name={name}
        type="file"
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        accept={accept}
        multiple={multiple}
        className={baseClass}
      />
    );
  }

  return (
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      maxLength={maxLength}
      className={baseClass}
    />
  );
};

const Label = ({ htmlFor, children, required = false, className }) => (
  <label
    htmlFor={htmlFor}
    className={`block text-sm font-medium text-gray-700 mb-1 ${
      className || ""
    }`}
  >
    {children} {required && <span className="text-red-500">*</span>}
  </label>
);

const Textarea = ({
  id,
  name,
  value,
  onChange,
  rows = 3,
  className,
  placeholder,
  required = false,
}) => (
  <textarea
    id={id}
    name={name}
    value={value}
    onChange={onChange}
    rows={rows}
    placeholder={placeholder}
    required={required}
    className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
      className || ""
    }`}
  />
);

const Select = ({ name, value, onChange, children, required = false }) => (
  <div className="relative">
    <select
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full px-3 py-2 border border-gray-300 rounded-md appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      {children}
    </select>
    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
      <svg
        className="w-5 h-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  </div>
);

const FormSection = ({ title, icon: Icon, children }) => (
  <div className="mb-6">
    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200">
      {Icon && <Icon className="w-5 h-5 text-indigo-600" />}
      <h3 className="text-lg font-bold text-gray-800">{title}</h3>
    </div>
    <div className="space-y-4">{children}</div>
  </div>
);

const BulletPointManager = ({
  items,
  onChange,
  placeholder = "Enter item",
  label = "Items",
}) => {
  const handleAdd = () => onChange([...items, ""]);
  const handleRemove = (index) => onChange(items.filter((_, i) => i !== index));
  const handleChange = (index, value) => {
    const updated = [...items];
    updated[index] = value;
    onChange(updated);
  };

  return (
    <div>
      <Label>{label}</Label>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <Input
              value={item}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder={`${placeholder} ${index + 1}`}
              className="flex-1"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleRemove(index)}
              className="text-red-500"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAdd}
          className="w-full border-dashed"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add {label}
        </Button>
      </div>
    </div>
  );
};

const ImageUploader = ({
  images,
  onChange,
  label = "Images",
  multiple = false,
}) => {
  const handleAdd = () => onChange([...images, null]);
  const handleRemove = (index) =>
    onChange(images.filter((_, i) => i !== index));

  const handleChange = (index, file) => {
    const updated = [...images];
    if (file) {
      updated[index] = file;
    } else {
      updated[index] = null;
    }
    onChange(updated);
  };

  const isFile = (item) => {
    return item instanceof File;
  };

  const getPreviewUrl = (image) => {
    if (isFile(image)) {
      return URL.createObjectURL(image);
    }
    return resolveImageUrl(image);
  };

  return (
    <div>
      <Label>{label}</Label>
      <div className="space-y-2">
        {images.map((image, index) => (
          <div
            key={index}
            className="flex items-center gap-2 p-2 border rounded bg-gray-50"
          >
            {image && (
              <div className="w-16 h-16 border rounded overflow-hidden flex-shrink-0">
                <img
                  src={getPreviewUrl(image)}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <Input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleChange(index, file);
                }}
                className="w-full"
              />
              {image && isFile(image) && (
                <p className="text-xs text-green-600 mt-1">
                  ✅ File ready: {image.name} (
                  {(image.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleRemove(index)}
              className="text-red-500 flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}
        {(multiple || images.length === 0) && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAdd}
            className="w-full border-dashed"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Image
          </Button>
        )}
      </div>
      {images.filter((img) => img instanceof File).length > 0 && (
        <p className="text-xs text-green-600 mt-2">
          ✅ {images.filter((img) => img instanceof File).length} file(s) ready
          for upload
        </p>
      )}
    </div>
  );
};

// ===== ITINERARY MANAGER - FIXED VERSION =====
const ItineraryManager = ({ itinerary, onChange }) => {
  const handleAddDay = () => {
    const newDay = {
      day: itinerary.length + 1,
      title: "",
      description: "",
      activities: [""],
      image: null,
    };
    console.log("➕ Adding new day:", newDay);
    onChange([...itinerary, newDay]);
  };

  const handleRemoveDay = (index) => {
    console.log(`🗑️ Removing day at index ${index}`);
    onChange(itinerary.filter((_, i) => i !== index));
  };

  const handleChangeDay = (index, field, value) => {
    console.log(`✏️ Updating day ${index}, field: ${field}, value:`, value);
    const updated = [...itinerary];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleAddActivity = (dayIndex) => {
    console.log(`➕ Adding activity to day ${dayIndex}`);
    const updated = [...itinerary];
    updated[dayIndex].activities.push("");
    onChange(updated);
  };

  const handleRemoveActivity = (dayIndex, activityIndex) => {
    console.log(`🗑️ Removing activity ${activityIndex} from day ${dayIndex}`);
    const updated = [...itinerary];
    updated[dayIndex].activities = updated[dayIndex].activities.filter(
      (_, i) => i !== activityIndex
    );
    onChange(updated);
  };

  const handleChangeActivity = (dayIndex, activityIndex, value) => {
    console.log(
      `✏️ Updating activity ${activityIndex} in day ${dayIndex}:`,
      value
    );
    const updated = [...itinerary];
    updated[dayIndex].activities[activityIndex] = value;
    onChange(updated);
  };

  const handleImageChange = (dayIndex, file) => {
    console.log(`📸 Setting image for day ${dayIndex}:`, file?.name);
    const updated = [...itinerary];
    updated[dayIndex].image = file;
    onChange(updated);
  };

  return (
    <div>
      <Label>Day-by-Day Itinerary</Label>
      <p className="text-xs text-gray-500 mb-3">
        Create a detailed day-by-day plan for your tour package
      </p>
      <div className="space-y-4">
        {itinerary.map((day, dayIndex) => (
          <div
            key={dayIndex}
            className="border-2 border-indigo-200 rounded-lg p-4 bg-gradient-to-br from-indigo-50 to-purple-50"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-md font-bold text-indigo-900 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Day {day.day}
              </h4>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => handleRemoveDay(dayIndex)}
                className="text-red-500 hover:bg-red-100"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-3">
              {/* Day Title */}
              <div>
                <Label htmlFor={`day-title-${dayIndex}`} required>
                  Day Title
                </Label>
                <Input
                  id={`day-title-${dayIndex}`}
                  value={day.title}
                  onChange={(e) =>
                    handleChangeDay(dayIndex, "title", e.target.value)
                  }
                  placeholder={`e.g., Arrival in Colombo & City Tour`}
                  className="font-semibold"
                />
              </div>

              {/* Day Description */}
              <div>
                <Label htmlFor={`day-description-${dayIndex}`} required>
                  Description
                </Label>
                <Textarea
                  id={`day-description-${dayIndex}`}
                  value={day.description}
                  onChange={(e) =>
                    handleChangeDay(dayIndex, "description", e.target.value)
                  }
                  placeholder="Describe what happens on this day..."
                  rows={3}
                />
              </div>

              {/* Activities */}
              <div>
                <Label>Activities</Label>
                <div className="space-y-2">
                  {day.activities.map((activity, activityIndex) => (
                    <div
                      key={activityIndex}
                      className="flex items-center gap-2"
                    >
                      <span className="text-indigo-600 font-bold">•</span>
                      <Input
                        value={activity}
                        onChange={(e) =>
                          handleChangeActivity(
                            dayIndex,
                            activityIndex,
                            e.target.value
                          )
                        }
                        placeholder={`Activity ${activityIndex + 1}`}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          handleRemoveActivity(dayIndex, activityIndex)
                        }
                        className="text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddActivity(dayIndex)}
                    className="w-full border-dashed"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add Activity
                  </Button>
                </div>
              </div>

              {/* Day Image */}
              <div>
                <Label htmlFor={`day-image-${dayIndex}`}>Day Image</Label>
                {day.image && (
                  <div className="mb-2">
                    <div className="relative w-full h-48 border rounded-lg overflow-hidden">
                      <img
                        src={resolveImageUrl(day.image)}
                        alt={`Day ${day.day} preview`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.error(`Failed to load day ${day.day} image`);
                          e.target.src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ddd' width='200' height='200'/%3E%3Ctext fill='%23999' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle'%3ENo Image%3C/text%3E%3C/svg%3E";
                        }}
                      />
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => handleImageChange(dayIndex, null)}
                        className="absolute top-2 right-2"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                    {day.image instanceof File && (
                      <p className="text-xs text-green-600 mt-1">
                        ✅ New image ready: {day.image.name}
                      </p>
                    )}
                  </div>
                )}
                <Input
                  id={`day-image-${dayIndex}`}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleImageChange(dayIndex, file);
                    }
                  }}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Add an image representing this day's activities
                </p>
              </div>
            </div>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={handleAddDay}
          className="w-full border-dashed py-4 border-2"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Day {itinerary.length + 1}
        </Button>

        {itinerary.length === 0 && (
          <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 mb-3">No itinerary days yet</p>
            <p className="text-sm text-gray-500">
              Click the button above to add your first day
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// ===== CATEGORY MANAGER MODAL =====
const CategoryManager = ({ categories, onUpdate, onClose }) => {
  const [editingCategories, setEditingCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({
    id: "",
    name: "",
    emoji: "🏷️",
    description: "",
  });

  useEffect(() => {
    setEditingCategories([...categories]);
  }, [categories]);

  const handleAddCategory = () => {
    if (!newCategory.id || !newCategory.name || !newCategory.description) {
      alert("⚠️ Please fill in all fields (ID, Name, and Description)");
      return;
    }
    if (editingCategories.some((cat) => cat.id === newCategory.id)) {
      alert("⚠️ Category ID already exists");
      return;
    }

    const categoryToAdd = {
      id: newCategory.id.trim(),
      name: newCategory.name.trim(),
      emoji: newCategory.emoji.trim(),
      description: newCategory.description.trim(),
    };

    setEditingCategories([...editingCategories, categoryToAdd]);
    setNewCategory({ id: "", name: "", emoji: "🏷️", description: "" });
    alert(
      "✅ Category added! Don't forget to click 'Save All Categories' to apply changes."
    );
  };

  const handleRemoveCategory = (id) => {
    if (editingCategories.length <= 1) {
      alert("⚠️ You must have at least one category");
      return;
    }
    if (
      confirm(
        `⚠️ Are you sure you want to delete this category? This cannot be undone.`
      )
    ) {
      setEditingCategories(editingCategories.filter((cat) => cat.id !== id));
    }
  };

  const handleUpdateCategory = (id, field, value) => {
    setEditingCategories(
      editingCategories.map((cat) =>
        cat.id === id ? { ...cat, [field]: value } : cat
      )
    );
  };

  const handleSave = async () => {
    if (editingCategories.length === 0) {
      alert("⚠️ You must have at least one category");
      return;
    }

    const invalidCategories = editingCategories.filter(
      (cat) => !cat.id || !cat.name || !cat.description
    );
    if (invalidCategories.length > 0) {
      alert("⚠️ All categories must have an ID, name, and description");
      return;
    }

    const success = await onUpdate([...editingCategories]);
    if (success) {
      alert("✅ Categories saved successfully!");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 rounded-t-lg z-10 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FolderOpen className="w-6 h-6 text-indigo-600" />
                Manage Tour Categories
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Currently managing {editingCategories.length}{" "}
                {editingCategories.length === 1 ? "category" : "categories"}
              </p>
            </div>
            <Button onClick={onClose} variant="ghost" size="icon">
              <X className="w-6 h-6" />
            </Button>
          </div>
        </div>

        <div className="p-6">
          {/* Add New Category */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-6 mb-6 border-2 border-indigo-200">
            <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Category
            </h3>
            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-3">
                <div>
                  <Label required>Emoji Icon</Label>
                  <Input
                    value={newCategory.emoji}
                    onChange={(e) =>
                      setNewCategory({ ...newCategory, emoji: e.target.value })
                    }
                    placeholder="🏷️"
                    maxLength={3}
                    className="text-2xl text-center"
                  />
                </div>
                <div>
                  <Label required>Category ID</Label>
                  <Input
                    value={newCategory.id}
                    onChange={(e) =>
                      setNewCategory({
                        ...newCategory,
                        id: e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9-]/g, "-"),
                      })
                    }
                    placeholder="e.g., cultural"
                  />
                </div>
                <div>
                  <Label required>Display Name</Label>
                  <Input
                    value={newCategory.name}
                    onChange={(e) =>
                      setNewCategory({ ...newCategory, name: e.target.value })
                    }
                    placeholder="e.g., Cultural Tours"
                  />
                </div>
              </div>
              <div>
                <Label required>Description</Label>
                <Textarea
                  value={newCategory.description}
                  onChange={(e) =>
                    setNewCategory({
                      ...newCategory,
                      description: e.target.value,
                    })
                  }
                  placeholder="Write a compelling introduction..."
                  rows={5}
                />
              </div>
              <Button
                onClick={handleAddCategory}
                variant="success"
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </Button>
            </div>
          </div>

          {/* Existing Categories */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Categories List ({editingCategories.length})
            </h3>
            {editingCategories.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed">
                <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No categories yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {editingCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white rounded-lg p-5 border-2 border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{cat.emoji}</span>
                        <div>
                          <h4 className="text-lg font-bold">{cat.name}</h4>
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                            {cat.id}
                          </code>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleRemoveCategory(cat.id)}
                        variant="danger"
                        size="sm"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                    <div className="space-y-3">
                      <div className="grid md:grid-cols-3 gap-3">
                        <Input
                          value={cat.emoji}
                          onChange={(e) =>
                            handleUpdateCategory(
                              cat.id,
                              "emoji",
                              e.target.value
                            )
                          }
                          className="text-2xl text-center"
                        />
                        <Input
                          value={cat.id}
                          disabled
                          className="bg-gray-100"
                        />
                        <Input
                          value={cat.name}
                          onChange={(e) =>
                            handleUpdateCategory(cat.id, "name", e.target.value)
                          }
                        />
                      </div>
                      <Textarea
                        value={cat.description}
                        onChange={(e) =>
                          handleUpdateCategory(
                            cat.id,
                            "description",
                            e.target.value
                          )
                        }
                        rows={4}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t p-6">
          <div className="flex gap-3 justify-end">
            <Button onClick={onClose} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleSave} variant="success">
              <Tag className="w-4 h-4 mr-2" />
              Save All Categories
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ===== CATEGORY DESCRIPTION BANNER =====
const CategoryDescriptionBanner = ({ category }) => {
  if (!category) return null;

  return (
    <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-lg p-8 mb-6 text-white shadow-xl">
      <div className="flex items-start gap-4">
        <div className="text-6xl">{category.emoji}</div>
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-3">
            {category.name}
            <Info className="w-6 h-6 inline ml-2 opacity-75" />
          </h2>
          <div className="text-white/90 leading-relaxed whitespace-pre-line text-lg">
            {category.description}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper to resolve image URLs
const BACKEND_HOST = BackendUrl.replace(/\/api\/?$/, "");
function resolveImageUrl(img) {
  if (!img) return null;
  if (img instanceof File) {
    try {
      return URL.createObjectURL(img);
    } catch (e) {
      return null;
    }
  }
  if (typeof img === "string") {
    if (/^https?:\/\//i.test(img)) return img;
    const path = img.startsWith("/") ? img : `/${img}`;
    return `${BACKEND_HOST}${path}`;
  }
  if (img && typeof img === "object" && img.image) {
    return resolveImageUrl(img.image);
  }
  return null;
}

// ===== MAIN COMPONENT =====
export default function TourPackageManager() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [packages, setPackages] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewingPackage, setViewingPackage] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [showCategoryManager, setShowCategoryManager] = useState(false);

  const [formData, setFormData] = useState({
    category: "",
    duration: "",
    packageName: "",
    amount: "",
    mainImage: null,
    subImages: [],
    tourSummary: "",
    itinerary: [],
    optionalAddons: [""],
    tourInclusions: [""],
    whyTravelWithUs: [""],
    flexibleCustomizable: "",
  });

  const api = (path) => {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${BackendUrl}${cleanPath}`;
  };

  useEffect(() => {
    fetchCategories();
    fetchPackages();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(api("/categories/all/"));
      const categoryData = response.data.data || response.data;
      setCategories(Array.isArray(categoryData) ? categoryData : []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
    }
  };

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(api("/tour-packages/all/"));
      const packageData = response.data.data || response.data;
      setPackages(Array.isArray(packageData) ? packageData : []);
      setError("");
    } catch (error) {
      console.error("Error fetching packages:", error);
      setError("Failed to load packages");
      setPackages([]);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      category: "",
      duration: "",
      packageName: "",
      amount: "",
      mainImage: null,
      subImages: [],
      tourSummary: "",
      itinerary: [],
      optionalAddons: [""],
      tourInclusions: [""],
      whyTravelWithUs: [""],
      flexibleCustomizable: "",
    });
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      const file = files?.[0];
      if (file) {
        console.log(`📸 File selected for ${name}:`, file.name);
        if (file instanceof File) {
          setFormData((prev) => ({ ...prev, [name]: file }));
        }
      } else {
        setFormData((prev) => ({ ...prev, [name]: null }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };


  // ===== FIXED SUBMIT HANDLER =====
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("🚀 Starting form submission...");
      console.log("📋 Form data state:", formData);

      // Validation
      const validationErrors = [];
      if (!formData.packageName?.trim())
        validationErrors.push("• Package name is required");
      if (!formData.tourSummary?.trim())
        validationErrors.push("• Tour summary is required");
      if (!formData.category) validationErrors.push("• Category is required");
      if (!formData.duration) validationErrors.push("• Duration is required");
      if (!formData.amount) validationErrors.push("• Amount is required");
      if (!editingId && !formData.mainImage) {
        validationErrors.push("• Main image is required");
      }

      if (validationErrors.length > 0) {
        alert(
          `❌ Please fix the following errors:\n\n${validationErrors.join(
            "\n"
          )}`
        );
        setLoading(false);
        return;
      }

      const formDataObj = new FormData();

      // BASIC FIELDS - Always send these
      formDataObj.append("package_name", formData.packageName.trim());
      formDataObj.append("category", formData.category);
      formDataObj.append("duration", formData.duration);
      formDataObj.append("amount", formData.amount.toString());
      formDataObj.append("tour_summary", formData.tourSummary.trim());

      if (formData.flexibleCustomizable?.trim()) {
        formDataObj.append(
          "flexible_customizable",
          formData.flexibleCustomizable.trim()
        );
      }

      // MAIN IMAGE - Only append if it's a NEW file (not existing URL)
      if (formData.mainImage instanceof File) {
        console.log("📸 Appending main image:", formData.mainImage.name);
        formDataObj.append("main_image", formData.mainImage);
      }

      // SUB IMAGES - Only append NEW files
      const subImageFiles = formData.subImages.filter(
        (img) => img instanceof File
      );
      subImageFiles.forEach((image, index) => {
        console.log(`📸 Adding sub_image: ${image.name}`);
        formDataObj.append("sub_images", image);
      });

      // TOUR INCLUSIONS - Simple string array
      const validInclusions = formData.tourInclusions.filter((item) =>
        item?.trim()
      );
      validInclusions.forEach((item, index) => {
        formDataObj.append("tour_inclusions", item.trim());
      });

      // OPTIONAL ADDONS - Simple string array
      const validAddons = formData.optionalAddons.filter((item) =>
        item?.trim()
      );
      validAddons.forEach((item, index) => {
        formDataObj.append("optional_addons", item.trim());
      });

      // WHY TRAVEL WITH US - Simple string array
      const validReasons = formData.whyTravelWithUs.filter((item) =>
        item?.trim()
      );
      validReasons.forEach((item, index) => {
        formDataObj.append("why_travel_with_us", item.trim());
      });

      // ✅ ITINERARY - SIMPLIFIED FORMAT
      if (formData.itinerary?.length > 0) {
        formData.itinerary.forEach((day, dayIndex) => {
          const dayNumber = day.day || dayIndex + 1;

          // Only include days with content
          if (
            day.title?.trim() ||
            day.description?.trim() ||
            day.activities?.some((act) => act?.trim())
          ) {
            // Basic day info
            formDataObj.append(
              `itinerary_days[${dayIndex}][day]`,
              dayNumber.toString()
            );
            formDataObj.append(
              `itinerary_days[${dayIndex}][title]`,
              day.title?.trim() || ""
            );
            formDataObj.append(
              `itinerary_days[${dayIndex}][description]`,
              day.description?.trim() || ""
            );

            // Activities as simple array
            const validActivities = (day.activities || []).filter((act) =>
              act?.trim()
            );
            validActivities.forEach((activity, actIndex) => {
              formDataObj.append(
                `itinerary_days[${dayIndex}][activities][${actIndex}]`,
                activity.trim()
              );
            });

            // Day image - ONLY if it's a new file
            if (day.image instanceof File) {
              formDataObj.append(
                `itinerary_days[${dayIndex}][image]`,
                day.image
              );
              console.log(`📸 Day ${dayNumber} image: ${day.image.name}`);
            }

            console.log(
              `✅ Added day ${dayNumber}: "${day.title}", ${validActivities.length} activities`
            );
          }
        });
      }

      // Debug: Log FormData contents
      console.log("\n📋 FormData contents:");
      for (let [key, value] of formDataObj.entries()) {
        if (value instanceof File) {
          console.log(
            `  📁 ${key}: [File: ${value.name}, Size: ${value.size} bytes]`
          );
        } else {
          console.log(`  📝 ${key}: ${value}`);
        }
      }

      // Determine URL and method
      const url = editingId
        ? api(`/tour-packages/update/${editingId}/`)
        : api("/tour-packages/create/");

      const method = editingId ? "PUT" : "POST";
      console.log(`\n🌐 Sending ${method} to: ${url}`);

      // Send request with timeout
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 60000, // 60 second timeout for large files
      };

      const response = editingId
        ? await axios.put(url, formDataObj, config)
        : await axios.post(url, formDataObj, config);

      console.log("✅ Success response:", response.data);

      alert(
        editingId
          ? "✅ Package updated successfully!"
          : "✅ Package created successfully!"
      );

      resetForm();
      setShowForm(false);
      await fetchPackages();
    } catch (error) {
      console.error("❌ Full Error:", error);
      console.error("❌ Response Data:", error.response?.data);
      console.error("❌ Response Status:", error.response?.status);

      const errorData = error.response?.data;

      if (errorData) {
        if (errorData.errors) {
          // Django REST framework style errors
          const errorMessages = Object.entries(errorData.errors)
            .map(
              ([field, messages]) =>
                `• ${field}: ${
                  Array.isArray(messages) ? messages.join(", ") : messages
                }`
            )
            .join("\n");
          alert(`❌ Validation Errors:\n\n${errorMessages}`);
        } else if (errorData.error) {
          // Simple error message
          alert(`❌ Error: ${errorData.error}`);
        } else if (errorData.message) {
          // Message field
          alert(`❌ Error: ${errorData.message}`);
        } else {
          // Unknown format
          alert(`❌ Error: ${JSON.stringify(errorData, null, 2)}`);
        }
      } else {
        alert(
          `❌ Network Error: ${error.message || "Please check your connection"}`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("⚠️ Are you sure you want to delete this package?")) {
      try {
        await axios.delete(api(`/tour-packages/delete/${id}/`));
        alert("🗑️ Package deleted successfully!");
        fetchPackages();
      } catch (error) {
        console.error("Error:", error);
        alert(
          `❌ Error: ${error.response?.data?.error || "Something went wrong"}`
        );
      }
    }
  };

  // ===== FIXED EDIT HANDLER =====
  const handleEdit = (pkg) => {
    console.log("📝 Editing package:", pkg);
    debugItinerary("Edit - Raw Package Data", pkg);

    // Helper to extract image URL/path
    const normalizeImg = (img) => {
      if (!img) return null;
      if (typeof img === "string") return img;
      if (img && typeof img === "object") {
        if (img.image) return normalizeImg(img.image);
        if (img.url) return img.url;
        if (img.image_url) return img.image_url;
      }
      return null;
    };

    // Helper to extract text from objects
    const extractText = (item) => {
      if (!item) return null;
      if (typeof item === "string") return item;
      if (item.inclusion) return item.inclusion;
      if (item.addon) return item.addon;
      if (item.reason) return item.reason;
      if (item.activity) return item.activity;
      return null;
    };

    // Helper to create safe array
    const safeList = (arr, extractor = extractText) => {
      if (!arr || !Array.isArray(arr) || arr.length === 0) return [""];
      const mapped = arr.map(extractor).filter(Boolean);
      return mapped.length ? mapped : [""];
    };

    // Map itinerary with detailed logging
    const mappedItinerary = (pkg.itinerary_days || []).map((day, index) => {
      console.log(`Processing day ${index + 1}:`, day);

      const activities = safeList(day.activities || []);
      const image = normalizeImg(day.image);

      const mappedDay = {
        day: day.day || index + 1,
        title: day.title || "",
        description: day.description || "",
        activities: activities,
        image: image, // Keep as URL for existing images
      };

      console.log(`Mapped day ${index + 1}:`, mappedDay);
      return mappedDay;
    });

    const mappedFormData = {
      category: pkg.category || "",
      duration: pkg.duration || "",
      packageName: pkg.package_name || "",
      amount: pkg.amount || "",
      mainImage: normalizeImg(pkg.main_image) || null, // Keep as URL for existing image
      subImages: (pkg.sub_images || [])
        .map((s) => normalizeImg(s))
        .filter(Boolean), // Keep as URLs for existing images
      tourSummary: pkg.tour_summary || "",
      itinerary: mappedItinerary,
      optionalAddons: safeList(pkg.optional_addons || []),
      tourInclusions: safeList(pkg.tour_inclusions || []),
      whyTravelWithUs: safeList(pkg.why_travel_with_us || []),
      flexibleCustomizable: pkg.flexible_customizable || "",
    };

    console.log("✅ Mapped form data:", mappedFormData);
    debugItinerary("Edit - Mapped Form Data", mappedFormData);

    setFormData(mappedFormData);
    setEditingId(pkg.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleView = (pkg) => {
    debugItinerary("View - Package Data", pkg);
    setViewingPackage(pkg);
  };

const handleCategoriesUpdate = async (newCategories) => {
  try {
    console.log("🔄 Starting categories update process...");
    console.log("📋 New categories to save:", newCategories);

    const errors = [];
    const successMessages = [];
    const existingCategories = [];

    // Step 1: Fetch existing categories
    let currentCategories = [];
    try {
      const response = await axios.get(api("/categories/all/"));
      currentCategories = response.data.data || response.data || [];
    } catch (error) {
      console.error("❌ Error fetching existing categories:", error);
    }

    // Step 2: Identify categories to delete (ones not in newCategories)
    const categoriesToDelete = currentCategories.filter(
      (current) => !newCategories.some((newCat) => newCat.id === current.id)
    );

    // Delete old categories
    for (const category of categoriesToDelete) {
      try {
        const packagesResponse = await axios.get(api(`/tour-packages/all/`));
        const allPackages = packagesResponse.data.data || packagesResponse.data || [];
        const packagesUsingCategory = allPackages.filter((pkg) => pkg.category === category.id);

        if (packagesUsingCategory.length > 0) {
          errors.push({
            id: category.id,
            name: category.name,
            error: `Cannot delete - used by ${packagesUsingCategory.length} package(s)`,
            type: "warning",
          });
        } else {
          await axios.delete(api(`/categories/delete/${category.id}/`));
          console.log(`✅ Deleted: ${category.id}`);
        }
      } catch (deleteError) {
        console.error(`❌ Failed to delete ${category.id}:`, deleteError);
      }
    }

    // Step 3: Create or update categories
    for (const category of newCategories) {
      try {
        console.log(`🆕 Processing category: ${category.id} - "${category.name}"`);

        // Validate required fields
        if (!category.id?.trim() || !category.name?.trim() || !category.description?.trim()) {
          throw new Error("ID, Name, and Description are required");
        }

        // Check if category already exists
        const existingCategory = currentCategories.find((c) => c.id === category.id);

        // Only send creation request if it's NEW (doesn't exist)
        if (!existingCategory) {
          const categoryData = {
            id: category.id.trim(),
            name: category.name.trim(),
            emoji: category.emoji?.trim() || "🏷️",
            description: category.description.trim(),
          };

          console.log("📦 Creating new category:", categoryData);

          const response = await axios.post(api("/categories/create/"), categoryData, {
            headers: { "Content-Type": "application/json" }
          });

          console.log("✅ Creation response:", response.data);
          successMessages.push(`✅ ${category.name} - Created`);
        } else {
          // Category exists, just mark as processed
          existingCategories.push(category.name);
          console.log(`ℹ️ ${category.id} already exists - skipped`);
        }

      } catch (error) {
        console.error(`❌ Failed to process category ${category.id}:`, error);

        console.log("🔍 Error details:", {
          status: error.response?.status,
          data: error.response?.data,
        });

        let errorMessage = "Unknown error";

        if (error.response?.data) {
          if (error.response.data.error) {
            errorMessage = error.response.data.error;
          } else if (error.response.data.errors) {
            errorMessage = Object.entries(error.response.data.errors)
              .map(([field, messages]) =>
                `${field}: ${Array.isArray(messages) ? messages.join(", ") : messages}`
              )
              .join("; ");
          } else {
            errorMessage = JSON.stringify(error.response.data);
          }
        } else {
          errorMessage = error.message;
        }

        errors.push({
          id: category.id,
          name: category.name,
          error: errorMessage,
        });
      }
    }

    // Step 4: Build result message - ONLY show what's new or changed
    let resultMessage = "";

    if (successMessages.length > 0) {
      resultMessage += "✅ New Categories Created:\n" + successMessages.join("\n") + "\n\n";
    }

    if (existingCategories.length > 0) {
      resultMessage += `ℹ️ Already Existing (${existingCategories.length}): ${existingCategories.join(", ")}\n\n`;
    }

    if (errors.length > 0) {
      const errorList = errors
        .map((error) => `• ${error.name || error.id}: ${error.error}`)
        .join("\n");

      resultMessage += "❌ Failed:\n" + errorList;
    }

    // Only show alert if there are new items or errors
    if (successMessages.length > 0 || errors.length > 0) {
      alert(resultMessage || "✅ All categories updated successfully!");
    } else if (existingCategories.length > 0) {
      alert(`ℹ️ All categories already exist (${existingCategories.length} total)`);
    }

    // Refresh categories
    await fetchCategories();

    return errors.length === 0;

  } catch (mainError) {
    console.error("❌ Critical error:", mainError);
    alert(`❌ Failed to save categories: ${mainError.message}`);
    return false;
  }
};


  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch = searchTerm
      ? pkg.package_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pkg.tour_summary.toLowerCase().includes(searchTerm.toLowerCase())
      : true;

    const matchesCategory = filterCategory
      ? pkg.category === filterCategory
      : true;

    return matchesSearch && matchesCategory;
  });

  const getCategoryLabel = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name : categoryId;
  };

  const getCategoryEmoji = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.emoji : "🏷️";
  };

  const getCategory = (categoryId) => {
    return categories.find((c) => c.id === categoryId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-6 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                🌍 Tour Package Manager
              </h1>
              <p className="text-gray-600">
                Manage your tour packages and categories with ease
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                onClick={() => setShowCategoryManager(true)}
                variant="outline"
                size="lg"
              >
                <FolderOpen className="w-5 h-5 mr-2" />
                Manage Categories ({categories.length})
              </Button>
              <Button
                onClick={() => {
                  resetForm();
                  setShowForm(!showForm);
                }}
                variant={showForm ? "danger" : "success"}
                size="lg"
              >
                {showForm ? (
                  <>
                    <X className="w-5 h-5 mr-2" />
                    Cancel
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    Create New Package
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="bg-indigo-50 p-4 rounded-lg text-center border-2 border-indigo-200">
              <div className="text-2xl font-bold text-indigo-600">
                {packages.length}
              </div>
              <div className="text-sm text-gray-600">Total Packages</div>
            </div>
            {categories.slice(0, 5).map((cat) => (
              <div
                key={cat.id}
                className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg text-center border border-gray-200"
              >
                <div className="text-xl mb-1">{cat.emoji}</div>
                <div className="text-xl font-bold text-gray-700">
                  {packages.filter((p) => p.category === cat.id).length}
                </div>
                <div className="text-xs text-gray-600">
                  {cat.name.split(" ")[0]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Description Banner */}
        {!showForm && filterCategory && (
          <CategoryDescriptionBanner category={getCategory(filterCategory)} />
        )}

        {/* Form Section */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {editingId ? "✏️ Edit Package" : "➕ Create New Package"}
            </h2>

            <form onSubmit={handleSubmit}>
              <FormSection title="📋 Package Classification" icon={List}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category" required>
                      Tour Category
                    </Label>
                    <Select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.emoji} {cat.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="duration" required>
                      Duration
                    </Label>
                    <Select
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Duration</option>
                      <option value="5">5 Days / 4 Nights</option>
                      <option value="7">7 Days / 6 Nights</option>
                      <option value="8">8 Days / 7 Nights</option>
                      <option value="10">10 Days / 9 Nights</option>
                      <option value="14">14 Days / 13 Nights</option>
                      <option value="18">18 Days / 17 Nights</option>
                    </Select>
                  </div>
                </div>
              </FormSection>

              <FormSection title="📝 Basic Information" icon={Star}>
                <div>
                  <Label htmlFor="packageName" required>
                    Tour Package Name
                  </Label>
                  <Input
                    id="packageName"
                    name="packageName"
                    value={formData.packageName}
                    onChange={handleInputChange}
                    placeholder="e.g., Ancient Soul - Cultural Journey"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="amount" required>
                    Amount (USD)
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="amount"
                      name="amount"
                      type="number"
                      value={formData.amount}
                      onChange={handleInputChange}
                      placeholder="599"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="tourSummary" required>
                    Tour Summary
                  </Label>
                  <Textarea
                    id="tourSummary"
                    name="tourSummary"
                    value={formData.tourSummary}
                    onChange={handleInputChange}
                    placeholder="Provide overview..."
                    rows={4}
                    required
                  />
                </div>
              </FormSection>

              <FormSection title="🖼️ Images" icon={ImageIcon}>
                <div>
                  <Label htmlFor="mainImage" required={!editingId}>
                    Main Image
                  </Label>
                  {formData.mainImage && (
                    <div className="w-full h-48 border rounded-lg overflow-hidden mb-2">
                      <img
                        src={resolveImageUrl(formData.mainImage)}
                        alt="Main"
                        className="w-full h-full object-cover"
                      />
                      {formData.mainImage instanceof File && (
                        <div className="bg-green-100 text-green-800 text-xs p-2">
                          ✅ File ready: {formData.mainImage.name}
                        </div>
                      )}
                    </div>
                  )}
                  <Input
                    id="mainImage"
                    name="mainImage"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handleInputChange}
                    required={!editingId}
                  />
                </div>
                <ImageUploader
                  images={formData.subImages}
                  onChange={(images) =>
                    setFormData((prev) => ({ ...prev, subImages: images }))
                  }
                  label="Sub Images"
                  multiple
                />
              </FormSection>

              <FormSection title="📅 Itinerary" icon={Calendar}>
                <ItineraryManager
                  itinerary={formData.itinerary}
                  onChange={(itinerary) =>
                    setFormData((prev) => ({ ...prev, itinerary }))
                  }
                />
              </FormSection>

              <FormSection title="⭐ Details" icon={Heart}>
                <BulletPointManager
                  items={formData.tourInclusions}
                  onChange={(items) =>
                    setFormData((prev) => ({ ...prev, tourInclusions: items }))
                  }
                  placeholder="Inclusion"
                  label="Tour Inclusions"
                />
                <BulletPointManager
                  items={formData.optionalAddons}
                  onChange={(items) =>
                    setFormData((prev) => ({ ...prev, optionalAddons: items }))
                  }
                  placeholder="Add-on"
                  label="Optional Add-ons"
                />
                <div>
                  <Label htmlFor="flexibleCustomizable">
                    Flexible & Customizable
                  </Label>
                  <Textarea
                    id="flexibleCustomizable"
                    name="flexibleCustomizable"
                    value={formData.flexibleCustomizable}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        flexibleCustomizable: e.target.value,
                      }))
                    }
                    placeholder="Customization options..."
                    rows={3}
                  />
                </div>
                <BulletPointManager
                  items={formData.whyTravelWithUs}
                  onChange={(items) =>
                    setFormData((prev) => ({ ...prev, whyTravelWithUs: items }))
                  }
                  placeholder="Reason"
                  label="Why Travel With Us"
                />
              </FormSection>

              <div className="flex gap-4 justify-end pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="success"
                  size="lg"
                  disabled={loading}
                >
                  {loading
                    ? "Saving..."
                    : editingId
                    ? "💾 Update Package"
                    : "✨ Create Package"}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Filters & Search */}
        {!showForm && (
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search packages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.emoji} {cat.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Packages List */}
        {!showForm && (
          <div className="space-y-4">
            {loading ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <RefreshCw className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
                <p className="text-gray-600">Loading packages...</p>
              </div>
            ) : filteredPackages.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {searchTerm || filterCategory
                    ? "No Packages Found"
                    : "No Packages Yet"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchTerm || filterCategory
                    ? "Try adjusting your search"
                    : "Create your first tour package"}
                </p>
                {!searchTerm && !filterCategory && (
                  <Button
                    onClick={() => setShowForm(true)}
                    variant="success"
                    size="lg"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Create First Package
                  </Button>
                )}
              </div>
            ) : (
              filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3">
                      {pkg.main_image && (
                        <img
                          src={resolveImageUrl(pkg.main_image)}
                          alt={pkg.package_name}
                          className="w-full h-64 md:h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-semibold">
                              {getCategoryEmoji(pkg.category)}{" "}
                              {getCategoryLabel(pkg.category)}
                            </span>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                              {pkg.duration} Days
                            </span>
                          </div>
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">
                            {pkg.package_name}
                          </h3>
                          <p className="text-gray-600 line-clamp-2">
                            {pkg.tour_summary}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-indigo-600">
                            ${pkg.amount}
                          </div>
                          <div className="text-sm text-gray-500">
                            per person
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {pkg.itinerary_days?.length || 0} Day Itinerary
                        </span>
                        <span className="mx-2">•</span>
                        <ImageIcon className="w-4 h-4" />
                        <span>{pkg.sub_images?.length || 0} Photos</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleView(pkg)}
                          variant="default"
                          size="sm"
                        >
                          <Eye className="w-4 h-4 mr-1" /> View
                        </Button>
                        <Button
                          onClick={() => handleEdit(pkg)}
                          variant="warning"
                          size="sm"
                        >
                          <Edit className="w-4 h-4 mr-1" /> Edit
                        </Button>
                        <Button
                          onClick={() => handleDelete(pkg.id)}
                          variant="danger"
                          size="sm"
                        >
                          <Trash2 className="w-4 h-4 mr-1" /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Category Manager Modal */}
        {showCategoryManager && (
          <CategoryManager
            categories={categories}
            onUpdate={handleCategoriesUpdate}
            onClose={() => setShowCategoryManager(false)}
          />
        )}

        {/* View Modal */}
        {viewingPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4 overflow-y-auto">
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full my-8 max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b p-6 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-800">
                    📦 Package Details
                  </h2>
                  <Button
                    onClick={() => setViewingPackage(null)}
                    variant="ghost"
                    size="icon"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>
              </div>

              <div className="p-6">
                {/* Category Description */}
                {getCategory(viewingPackage.category) && (
                  <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg p-6 mb-6 text-white">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-4xl">
                        {getCategoryEmoji(viewingPackage.category)}
                      </span>
                      <h4 className="text-2xl font-bold">
                        {getCategory(viewingPackage.category)?.name}
                      </h4>
                    </div>
                    <p className="text-white/90 leading-relaxed text-sm whitespace-pre-line">
                      {getCategory(viewingPackage.category)?.description}
                    </p>
                  </div>
                )}

                {/* Main Image */}
                {viewingPackage.main_image && (
                  <img
                    src={resolveImageUrl(viewingPackage.main_image)}
                    alt={viewingPackage.package_name}
                    className="w-full h-96 object-cover rounded-lg mb-6"
                  />
                )}

                {/* Basic Info */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full font-semibold">
                      {getCategoryLabel(viewingPackage.category)}
                    </span>
                    <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full font-semibold">
                      {viewingPackage.duration} Days
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-2">
                    {viewingPackage.package_name}
                  </h3>
                  <div className="text-4xl font-bold text-indigo-600 mb-4">
                    ${viewingPackage.amount}{" "}
                    <span className="text-lg text-gray-500">per person</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {viewingPackage.tour_summary}
                  </p>
                </div>

                {/* Sub Images */}
                {viewingPackage.sub_images &&
                  viewingPackage.sub_images.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-3">
                        📸 Gallery
                      </h4>
                      <div className="grid grid-cols-3 gap-3">
                        {viewingPackage.sub_images.map((img, idx) => (
                          <img
                            key={idx}
                            src={resolveImageUrl(img.image || img)}
                            alt={`Gallery ${idx + 1}`}
                            className="w-full h-40 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                {/* Itinerary */}
                {viewingPackage.itinerary_days &&
                  viewingPackage.itinerary_days.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <Calendar className="w-5 h-5" />
                        📅 Day-by-Day Itinerary
                      </h4>
                      <div className="space-y-4">
                        {viewingPackage.itinerary_days.map((day, idx) => {
                          const dayNumber = day.day || idx + 1;
                          const dayTitle = day.title || `Day ${dayNumber}`;
                          const dayDescription = day.description || "";
                          const dayImage = resolveImageUrl(day.image);

                          const activities = (day.activities || [])
                            .map((act) => {
                              if (typeof act === "string") return act;
                              if (act && act.activity) return act.activity;
                              return null;
                            })
                            .filter(Boolean);

                          return (
                            <div
                              key={idx}
                              className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-5 border-l-4 border-indigo-600 shadow-sm"
                            >
                              <div className="flex items-start justify-between mb-3">
                                <h5 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                                  <Calendar className="w-5 h-5" />
                                  Day {dayNumber}: {dayTitle}
                                </h5>
                              </div>

                              {dayDescription && (
                                <p className="text-gray-700 mb-3 leading-relaxed">
                                  {dayDescription}
                                </p>
                              )}

                              {activities.length > 0 && (
                                <div className="mb-3">
                                  <h6 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                    <List className="w-4 h-4" />
                                    Activities:
                                  </h6>
                                  <ul className="space-y-2">
                                    {activities.map((activity, aIdx) => (
                                      <li
                                        key={aIdx}
                                        className="text-gray-700 flex items-start gap-2 pl-2"
                                      >
                                        <span className="text-indigo-600 font-bold text-lg">
                                          •
                                        </span>
                                        <span className="flex-1">
                                          {activity}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {dayImage && (
                                <div className="mt-3">
                                  <img
                                    src={dayImage}
                                    alt={`Day ${dayNumber} - ${dayTitle}`}
                                    className="w-full h-64 object-cover rounded-lg shadow-md"
                                    onError={(e) => {
                                      console.error(
                                        `Failed to load image for day ${dayNumber}`
                                      );
                                      e.target.style.display = "none";
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                {/* Tour Inclusions */}
                {viewingPackage.tour_inclusions &&
                  viewingPackage.tour_inclusions.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-3">
                        ✅ Tour Inclusions
                      </h4>
                      <ul className="space-y-2">
                        {viewingPackage.tour_inclusions.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-gray-700"
                          >
                            <span className="text-green-600 font-bold">✓</span>
                            {typeof item === "string" ? item : item.inclusion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Optional Add-ons */}
                {viewingPackage.optional_addons &&
                  viewingPackage.optional_addons.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-3">
                        ➕ Optional Add-ons
                      </h4>
                      <ul className="space-y-2">
                        {viewingPackage.optional_addons.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-gray-700"
                          >
                            <span className="text-indigo-600 font-bold">•</span>
                            {typeof item === "string" ? item : item.addon}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Flexible & Customizable */}
                {viewingPackage.flexible_customizable && (
                  <div className="mb-6">
                    <h4 className="text-xl font-bold text-gray-800 mb-3">
                      ⚙️ Flexible & Customizable
                    </h4>
                    <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                      {viewingPackage.flexible_customizable}
                    </p>
                  </div>
                )}

                {/* Why Travel With Us */}
                {viewingPackage.why_travel_with_us &&
                  viewingPackage.why_travel_with_us.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xl font-bold text-gray-800 mb-3">
                        ⭐ Why Travel With Us
                      </h4>
                      <ul className="space-y-2">
                        {viewingPackage.why_travel_with_us.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-gray-700"
                          >
                            <span className="text-yellow-500 font-bold">★</span>
                            {typeof item === "string" ? item : item.reason}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>

              <div className="sticky bottom-0 bg-white border-t p-6">
                <div className="flex gap-3 justify-end">
                  <Button
                    onClick={() => {
                      handleEdit(viewingPackage);
                      setViewingPackage(null);
                    }}
                    variant="warning"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Package
                  </Button>
                  <Button
                    onClick={() => setViewingPackage(null)}
                    variant="default"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
