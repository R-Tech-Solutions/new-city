import { useState } from 'react';
import { X, Calendar, Users, Mail, Phone, User, MessageSquare } from 'lucide-react';
import { BackendUrl } from "../constants/Variables.ts";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageData: {
    id: number;
    title: string;
    price: string;
    days: number;
    category?: string;
    categoryEmoji?: string;
    categoryName?: string;
  };
}

export default function ReservationModal({ isOpen, onClose, packageData }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    user_name: '',
    email: '',
    phone: '',
    arrival_date: '',
    adults: 1,
    children: 0,
    children_ages: [] as string[],
    description: '',
    place: packageData.id
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Calculate price based on age
  const getChildPriceMultiplier = (age: number): number => {
    if (age >= 0 && age <= 5) return 0;      // Free
    if (age >= 6 && age <= 12) return 0.5;   // 50% of price
    if (age >= 13 && age <= 17) return 0.75; // 75% of price
    return 1; // Full price (shouldn't happen for children)
  };

  // Calculate total price based on adults and children ages
  const calculateTotalPrice = () => {
    const pricePerPerson = parseFloat(packageData.price.replace('$', ''));

    // Adults pay full price
    let totalPrice = formData.adults * pricePerPerson;

    // Calculate children prices based on age
    formData.children_ages.forEach(ageStr => {
      const age = parseInt(ageStr);
      if (!isNaN(age)) {
        const multiplier = getChildPriceMultiplier(age);
        totalPrice += pricePerPerson * multiplier;
      }
    });

    return totalPrice.toFixed(2);
  };

  // Get price breakdown for display
  const getPriceBreakdown = () => {
    const pricePerPerson = parseFloat(packageData.price.replace('$', ''));
    const breakdown = {
      adults: { count: formData.adults, price: formData.adults * pricePerPerson },
      free: { count: 0, price: 0 },        // 0-5 years
      half: { count: 0, price: 0 },        // 6-12 years
      discount75: { count: 0, price: 0 }   // 13-17 years
    };

    formData.children_ages.forEach(ageStr => {
      const age = parseInt(ageStr);
      if (!isNaN(age)) {
        if (age >= 0 && age <= 5) {
          breakdown.free.count++;
        } else if (age >= 6 && age <= 12) {
          breakdown.half.count++;
          breakdown.half.price += pricePerPerson * 0.5;
        } else if (age >= 13 && age <= 17) {
          breakdown.discount75.count++;
          breakdown.discount75.price += pricePerPerson * 0.75;
        }
      }
    });

    return breakdown;
  };

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'children') {
      const childrenCount = parseInt(value) || 0;
      const newChildrenAges = Array(childrenCount).fill('');
      setFormData(prev => ({
        ...prev,
        [name]: childrenCount,
        children_ages: newChildrenAges
      }));
    } else if (name === 'adults') {
      setFormData(prev => ({
        ...prev,
        [name]: parseInt(value) || 1
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Handle children age changes
  const handleChildAgeChange = (index: number, value: string) => {
    const newAges = [...formData.children_ages];
    newAges[index] = value;
    setFormData(prev => ({
      ...prev,
      children_ages: newAges
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate that all children ages are filled
    if (formData.children > 0) {
      const hasEmptyAges = formData.children_ages.some(age => !age || age.trim() === '');
      if (hasEmptyAges) {
        setError('Please enter ages for all children');
        return;
      }
    }

    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      // Prepare the data to send
      const bookingData = {
        user_name: formData.user_name,
        email: formData.email,
        phone: formData.phone,
        arrival_date: formData.arrival_date,
        adults: formData.adults,
        children: formData.children,
        children_ages: formData.children_ages.length > 0 ? formData.children_ages : [],
        description: formData.description || '',
        place_id: packageData.id,
        price: calculateTotalPrice()
      };

      console.log('Sending booking data:', bookingData);

      // Use the correct endpoint from your Django URLs
      const response = await fetch(`${BackendUrl}/bookings/create/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(bookingData)
      });

      // Get response text first to check what was returned
      const responseText = await response.text();
      console.log('Response status:', response.status);
      console.log('Response text:', responseText);

      // Try to parse as JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch {
        console.error('Failed to parse response as JSON:', responseText);

        // If response is HTML (error page), extract meaningful error
        if (responseText.includes('<!DOCTYPE') || responseText.includes('<html')) {
          if (response.status === 404) {
            throw new Error('Booking endpoint not found. Please check if the backend server is running.');
          } else if (response.status === 500) {
            throw new Error('Server error. Please try again later.');
          } else {
            throw new Error('Server returned an error. Please try again.');
          }
        }
        throw new Error('Invalid response from server');
      }

      if (!response.ok) {
        throw new Error(data.error || data.detail || `Failed to create booking (${response.status})`);
      }

      console.log('Booking created successfully:', data);
      setSuccess(true);

      // Reset form after 3 seconds and close modal
      setTimeout(() => {
        setFormData({
          user_name: '',
          email: '',
          phone: '',
          arrival_date: '',
          adults: 1,
          children: 0,
          children_ages: [],
          description: '',
          place: packageData.id
        });
        setSuccess(false);
        onClose();
      }, 3000);

    } catch (err) {
      console.error('Booking error:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to create booking. Please check your connection and try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];
  const priceBreakdown = getPriceBreakdown();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="inline-block w-full max-w-2xl px-4 pt-5 pb-4 overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:align-middle sm:p-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b">
            <div>
              <h3 className="text-2xl font-bold text-[#2D2D2D]">
                Reserve Your Trip
              </h3>
              <div className="mt-1 flex flex-col gap-2">
                <p className="text-sm text-[#555555]">
                  {packageData.title} - {packageData.days > 0 ? `${packageData.days} Days` : 'Tour Package'}
                </p>
                {packageData.categoryName && (
                  <div className="inline-flex items-center gap-2 w-fit px-3 py-1 bg-gradient-to-r from-[#00A6A6] to-[#06D6A0] text-white rounded-full text-xs font-semibold">
                    <span className="text-sm">{packageData.categoryEmoji}</span>
                    <span>Category: {packageData.categoryName}</span>
                  </div>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              <p className="font-semibold">Booking Successful!</p>
              <p className="text-sm mt-1">
                Your reservation has been received. We'll contact you shortly with confirmation details.
              </p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              <p className="font-semibold">Booking Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {/* Form */}
          {!success && (
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D]">
                    <User className="w-4 h-4 inline mr-1" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    value={formData.user_name}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D]">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D]">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                    placeholder="+1 234 567 8900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#2D2D2D]">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Arrival Date *
                  </label>
                  <input
                    type="date"
                    name="arrival_date"
                    value={formData.arrival_date}
                    onChange={handleInputChange}
                    min={today}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                  />
                </div>
              </div>

              {/* Travelers */}
              <div>
                <label className="block text-sm font-medium text-[#2D2D2D] mb-3">
                  <Users className="w-4 h-4 inline mr-1" />
                  Number of Travelers
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#555555] mb-1">Adults *</label>
                    <select
                      name="adults"
                      value={formData.adults}
                      onChange={handleInputChange}
                      required
                      className="block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Adult' : 'Adults'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#555555] mb-1">Children</label>
                    <select
                      name="children"
                      value={formData.children}
                      onChange={handleInputChange}
                      className="block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                    >
                      {[0, 1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Children Ages */}
                {formData.children > 0 && (
                  <div className="mt-4">
                    <label className="block text-xs text-[#555555] mb-2">
                      Children Ages (at time of travel) *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {Array.from({ length: formData.children }).map((_, index) => (
                        <div key={index}>
                          <input
                            type="number"
                            min="0"
                            max="17"
                            placeholder={`Child ${index + 1} age`}
                            value={formData.children_ages[index] || ''}
                            onChange={(e) => handleChildAgeChange(index, e.target.value)}
                            required
                            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6] text-sm"
                          />
                          {formData.children_ages[index] && (
                            <span className="text-xs text-[#7A7A7A] mt-1 block">
                              {parseInt(formData.children_ages[index]) <= 5 ? 'Free' :
                                parseInt(formData.children_ages[index]) <= 12 ? '50% off' :
                                  parseInt(formData.children_ages[index]) <= 17 ? '25% off' : 'Full price'}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 text-xs text-[#7A7A7A]">
                      <p>• Ages 0-5: Free</p>
                      <p>• Ages 6-12: 50% off</p>
                      <p>• Ages 13-17: 25% off</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-sm font-medium text-[#2D2D2D]">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Special Requests (Optional)
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="mt-1 block w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg shadow-sm focus:ring-[#00A6A6] focus:border-[#00A6A6]"
                  placeholder="Any special requirements, dietary restrictions, or preferences..."
                />
              </div>

              {/* Price Summary */}
              <div className="bg-gradient-to-r from-[#00A6A6]/10 to-[#06D6A0]/10 rounded-lg p-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-[#2D2D2D] mb-3">Price Breakdown</h4>

                  {/* Adults */}
                  {priceBreakdown.adults.count > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#555555]">
                        {priceBreakdown.adults.count} {priceBreakdown.adults.count === 1 ? 'Adult' : 'Adults'} × {packageData.price}
                      </span>
                      <span className="font-medium">${priceBreakdown.adults.price.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Children 6-12 (50% off) */}
                  {priceBreakdown.half.count > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#555555]">
                        {priceBreakdown.half.count} {priceBreakdown.half.count === 1 ? 'Child' : 'Children'} (6-12 yrs) × {packageData.price} × 50%
                      </span>
                      <span className="font-medium">${priceBreakdown.half.price.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Children 13-17 (75% price) */}
                  {priceBreakdown.discount75.count > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#555555]">
                        {priceBreakdown.discount75.count} {priceBreakdown.discount75.count === 1 ? 'Child' : 'Children'} (13-17 yrs) × {packageData.price} × 75%
                      </span>
                      <span className="font-medium">${priceBreakdown.discount75.price.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Children 0-5 (Free) */}
                  {priceBreakdown.free.count > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#555555]">
                        {priceBreakdown.free.count} {priceBreakdown.free.count === 1 ? 'Child' : 'Children'} (0-5 yrs)
                      </span>
                      <span className="font-medium text-green-600">FREE</span>
                    </div>
                  )}

                  <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-[#2D2D2D]">Total Price</span>
                      <span className="text-3xl font-bold text-[#00A6A6]">
                        ${calculateTotalPrice()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-gray-300 text-[#555555] rounded-full font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 px-6 py-3 bg-gradient-to-r from-[#FF6B35] to-[#FFD166] text-white rounded-full font-semibold transition-all ${loading
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:from-[#FFD166] hover:to-[#FF6B35] transform hover:scale-105'
                    }`}
                >
                  {loading ? 'Processing...' : 'Confirm Reservation'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}