import React, { useState, useEffect } from "react";
import { BackendUrl } from "../constants/Variables";


const Orders = () => {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [approvalStatus, setApprovalStatus] = useState(null);
  const [selectedPlaceDetails, setSelectedPlaceDetails] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchBookings();
  }, []);

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      const response = await fetch(`${BackendUrl}/bookings/all/`);
      const data = await response.json();
      
      if (data.success) {
        setBookings(data.data);
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  const handleApprove = async (bookingId) => {
    try {
      setApprovalStatus('sending');
      
      const response = await fetch(`${BackendUrl}/bookings/update/${bookingId}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'approved' })
      });

      const data = await response.json();
      
      if (data.success) {
        setBookings(prevBookings => 
          prevBookings.map(booking => 
            booking.id === bookingId 
              ? { ...booking, status: 'approved' }
              : booking
          )
        );
        setApprovalStatus('success');
      } else {
        throw new Error(data.error || 'Failed to approve');
      }
      
      setTimeout(() => {
        setApprovalStatus(null);
      }, 3000);
    } catch {
      setApprovalStatus('error');
    }
  };

  const handleDelete = async (bookingId) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        const response = await fetch(`${BackendUrl}/bookings/delete/${bookingId}/`, {
          method: 'DELETE'
        });

        if (response.ok) {
          setBookings(prevBookings => 
            prevBookings.filter(booking => booking.id !== bookingId)
          );
        }
      } catch {
        setApprovalStatus('error');
      }
    }
  };

  const handleView = async (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
    setSelectedPlaceDetails(booking.place || null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
    setSelectedPlaceDetails(null);
  };

  // Format date to be more readable
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const totalApprovedAmount = bookings
    .filter(booking => booking.status === 'approved')
    .reduce((sum, booking) => sum + Number(booking.price), 0);

  return (
    <div className="p-4">
      {/* Approval Status Message */}
      {approvalStatus && (
        <div className={`mb-4 p-4 rounded-lg ${
          approvalStatus === 'success' 
            ? 'bg-green-100 text-green-700' 
            : approvalStatus === 'error'
            ? 'bg-red-100 text-red-700'
            : 'bg-blue-100 text-blue-700'
        }`}>
          {approvalStatus === 'sending' && 'Processing approval...'}
          {approvalStatus === 'success' && 'Booking approved successfully!'}
          {approvalStatus === 'error' && 'Failed to approve booking. Please try again.'}
        </div>
      )}

      {/* Total Revenue Card */}
      {totalApprovedAmount > 0 && (
        <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">Total Revenue</h3>
              <p className="text-green-100 mt-1">From approved bookings</p>
            </div>
            <div className="text-4xl font-bold">${totalApprovedAmount.toLocaleString()}</div>
          </div>
        </div>
      )}

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-700">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100">
            <tr>
              <th scope="col" className="px-6 py-3">User Name</th>
              <th scope="col" className="px-6 py-3">Package Details</th>
              <th scope="col" className="px-6 py-3">Contact Info</th>
              <th scope="col" className="px-6 py-3">Arrival Date</th>
              <th scope="col" className="px-6 py-3">Price</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">
                  {booking.user_name}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {booking.place?.main_image && (
                      <img
                        src={booking.place.main_image}
                        alt={booking.place.package_name}
                        className="w-12 h-12 object-cover rounded"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">
                        {booking.place?.package_name || 'N/A'}
                      </span>
                      {booking.place?.category_name && (
                        <span className="text-sm text-blue-600">
                          {booking.place.category_emoji} {booking.place.category_name}
                        </span>
                      )}
                      <span className="text-xs text-gray-500">
                        {booking.place?.duration || 'N/A'}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-gray-900">{booking.email}</span>
                    <span className="text-sm text-gray-500">{booking.phone}</span>
                    {/* Show children ages if available and children > 0 */}
                    {booking.children > 0 && (
                      <span className="text-xs text-gray-500">
                        Children Ages: {
                          Array.isArray(booking.children_ages) && booking.children_ages.length > 0
                            ? booking.children_ages
                                .filter(age => age && age !== "Age needed" && age !== "" && age !== null && age !== undefined)
                                .join(", ")
                            : (typeof booking.children_ages === "string" && booking.children_ages.trim() !== "")
                              ? booking.children_ages
                              : "N/A"
                        }
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {formatDate(booking.arrival_date)}
                </td>
                <td className="px-6 py-4">
                  <span className="font-semibold">${booking.price}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'approved' 
                      ? 'bg-green-100 text-green-800' 
                      : booking.status === 'cancelled'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => handleView(booking)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    View
                  </button>
                  {booking.status === 'pending' && (
                    <button
                      onClick={() => handleApprove(booking.id)}
                      className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                    >
                      Approve
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(booking.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Enhanced Description Modal */}
      {isModalOpen && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-900">
                  Booking Details
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-500 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Package Details Section */}
              <div className="mt-6 bg-gray-100 rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  {selectedPlaceDetails?.main_image && (
                    <img
                      src={selectedPlaceDetails.main_image}
                      alt={selectedPlaceDetails.package_name || selectedPlaceDetails.title || 'Package'}
                      className="w-32 h-32 object-cover rounded-lg"
                      onError={(e) => {
                        console.error('Image failed to load:', selectedPlaceDetails.main_image);
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-gray-900">
                      {selectedPlaceDetails?.package_name || 'N/A'}
                    </h4>
                    {selectedPlaceDetails?.category_name && (
                      <p className="text-blue-600 mt-1 text-lg">
                        Category: {selectedPlaceDetails.category_name}
                      </p>
                    )}
                    <div className="mt-2 flex items-center space-x-4">
                      {selectedPlaceDetails?.category_emoji && (
                        <span className="text-2xl">{selectedPlaceDetails.category_emoji}</span>
                      )}
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {selectedPlaceDetails?.duration || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Guest Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Guest Information
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="text-gray-900 font-medium">{selectedBooking.user_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-900 font-medium">{selectedBooking.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-900 font-medium">{selectedBooking.phone}</p>
                    </div>
                    {/* Show children ages in modal if available and children > 0 */}
                    {selectedBooking.children > 0 && (
                      <div>
                        <p className="text-sm text-gray-500">Children Ages</p>
                        <p className="text-gray-900 font-medium">
                          {
                            Array.isArray(selectedBooking.children_ages) && selectedBooking.children_ages.length > 0
                              ? selectedBooking.children_ages
                                  .filter(age => age && age !== "Age needed" && age !== "" && age !== null && age !== undefined)
                                  .join(", ")
                              : (typeof selectedBooking.children_ages === "string" && selectedBooking.children_ages.trim() !== "")
                                ? selectedBooking.children_ages
                                : "N/A"
                          }
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Booking Details */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Booking Details
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Arrival Date</p>
                      <p className="text-gray-900 font-medium">
                        {formatDate(selectedBooking.arrival_date)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedBooking.status === 'approved' 
                          ? 'bg-green-100 text-green-800' 
                          : selectedBooking.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedBooking.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Price</p>
                      <p className="text-gray-900 font-medium">${selectedBooking.price}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Occupancy Details */}
              <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Occupancy Details
                </h4>
                <div className="flex space-x-4">
                  <div className="bg-blue-100 px-4 py-2 rounded-lg">
                    <p className="text-sm text-blue-800">Adults</p>
                    <p className="text-lg font-semibold text-blue-900">
                      {selectedBooking.adults}
                    </p>
                  </div>
                  <div className="bg-purple-100 px-4 py-2 rounded-lg">
                    <p className="text-sm text-purple-800">Children</p>
                    <p className="text-lg font-semibold text-purple-900">
                      {selectedBooking.children}
                    </p>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              {selectedBooking.description && (
                <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    Special Requests
                  </h4>
                  <p className="text-gray-700 whitespace-pre-line">
                    {selectedBooking.description}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                {selectedBooking.status === 'pending' && (
                  <button
                    onClick={() => {
                      handleApprove(selectedBooking.id);
                      closeModal();
                    }}
                    className={`px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors ${
                      approvalStatus === 'sending' ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    disabled={approvalStatus === 'sending'}
                  >
                    {approvalStatus === 'sending' ? 'Processing...' : 'Approve Booking'}
                  </button>
                )}
                <button
                  onClick={() => {
                    handleDelete(selectedBooking.id);
                    closeModal();
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;