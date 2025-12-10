import React, { useState, useEffect } from 'react';
import { Mail, Phone, MessageSquare, Trash2, Check, X, Calendar, Search, Download, RefreshCw, AlertCircle } from 'lucide-react';
import { BackendUrl } from "../constants/Variables";

const AdminPanel = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [stats, setStats] = useState({ total: 0, unread: 0, read: 0 });
  const [exporting, setExporting] = useState(false);

  // API base URL - adjust this to your Django server URL
  const API_BASE_URL = BackendUrl;

  // Fetch all messages from API
  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/contact/all/`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setMessages(data);
      updateStats(data);
    } catch (err) {
      console.error('Error fetching messages:', err);
      setError('Failed to load messages. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Update message status
  const updateMessageStatus = async (id, newStatus) => {
    try {
      const messageToUpdate = messages.find(msg => msg.id === id);
      if (!messageToUpdate) return;

      const updatedMessage = {
        ...messageToUpdate,
        status: newStatus
      };

      const response = await fetch(`${API_BASE_URL}/contact/update/${id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedMessage),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Update local state
      const updatedMessages = messages.map(msg => 
        msg.id === id ? data : msg
      );
      setMessages(updatedMessages);
      updateStats(updatedMessages);
      
      if (selectedMessage?.id === id) {
        setSelectedMessage(data);
      }
      
      return data;
    } catch (err) {
      console.error('Error updating message:', err);
      setError('Failed to update message status.');
      throw err;
    }
  };

  // Delete message
  const deleteMessage = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contact/delete/${id}/`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Update local state
      const updatedMessages = messages.filter(msg => msg.id !== id);
      setMessages(updatedMessages);
      updateStats(updatedMessages);
      
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      console.error('Error deleting message:', err);
      setError('Failed to delete message.');
      throw err;
    }
  };

  // Initialize with API data
  useEffect(() => {
    fetchMessages();
  }, []);

  // Update stats based on current messages
  const updateStats = (messagesList) => {
    const total = messagesList.length;
    const unread = messagesList.filter(msg => msg.status === 'unread').length;
    const read = total - unread;
    setStats({ total, unread, read });
  };

  // Refetch when filters change (local filtering)
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      // For local filtering, we don't need to refetch from API
      setLoading(false);
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [filterStatus, searchTerm]);

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return;
    }

    setLoading(true);
    try {
      await deleteMessage(id);
    } catch {
      // Error is already handled in deleteMessage function
    } finally {
      setLoading(false);
    }
  };

  // Handle mark as read
  const handleMarkAsRead = async (id) => {
    try {
      await updateMessageStatus(id, 'read');
    } catch {
      // Error is already handled in updateMessageStatus function
    }
  };

  // Handle mark as unread
  const handleMarkAsUnread = async (id) => {
    try {
      await updateMessageStatus(id, 'unread');
    } catch {
      // Error is already handled in updateMessageStatus function
    }
  };

  // Handle export to CSV
  const handleExportCSV = () => {
    setExporting(true);
    // Simulate export delay
    setTimeout(() => {
      // Create CSV content
      const headers = ['Name', 'Email', 'Phone', 'Message', 'Status', 'Date', 'Time'];
      const csvContent = [
        headers.join(','),
        ...messages.map(msg => [
          `"${msg.name}"`,
          `"${msg.email}"`,
          `"${msg.phone || ''}"`,
          `"${msg.message.replace(/"/g, '""')}"`,
          `"${msg.status}"`,
          `"${msg.date || ''}"`,
          `"${msg.time || ''}"`
        ].join(','))
      ].join('\n');

      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `contact-messages-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      setExporting(false);
    }, 1000);
  };

  // Handle refresh
  const handleRefresh = () => {
    fetchMessages();
  };

  // Handle message selection
  const handleMessageSelect = async (msg) => {
    setSelectedMessage(msg);
    if (msg.status === 'unread') {
      await handleMarkAsRead(msg.id);
    }
  };

  // Filter messages locally based on status and search term
  const filteredMessages = messages.filter(msg => {
    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus;
    const matchesSearch = searchTerm === '' || 
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (msg.phone && msg.phone.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesStatus && matchesSearch;
  });

  // Loading state
  if (loading && messages.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#00A6A6]/10 via-white to-[#FF6B35]/10 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00A6A6] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-semibold">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#00A6A6]/10 via-white to-[#FF6B35]/10 p-6">
      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }

        .glass {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .message-card {
          transition: all 0.3s ease;
        }

        .message-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,166,166,0.15);
        }

        .unread-indicator {
          width: 8px;
          height: 8px;
          background: #FF6B35;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Error Message */}
        {error && (
          <div className="animate-slide-up mb-6">
            <div className="glass rounded-3xl p-4 border border-red-200 bg-red-50/50">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div className="flex-1">
                  <p className="text-red-800 font-semibold">{error}</p>
                  <p className="text-red-600 text-sm">Please check your connection and try again.</p>
                </div>
                <button
                  onClick={handleRefresh}
                  className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all"
                >
                  Retry
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="animate-slide-up mb-8">
          <div className="glass rounded-3xl p-8 border border-gray-100">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-4xl font-bold text-[#2D2D2D] mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600">Manage your contact form messages</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={handleRefresh}
                  className="p-3 glass rounded-xl border border-gray-200 hover:bg-white/50 transition-all"
                  title="Refresh"
                  disabled={loading}
                >
                  <RefreshCw className={`w-5 h-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <div className="glass px-6 py-3 rounded-2xl border border-[#00A6A6]/20">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#00A6A6]" />
                    <span className="font-semibold text-[#2D2D2D]">{stats.total}</span>
                    <span className="text-gray-600 text-sm">Total</span>
                  </div>
                </div>
                <div className="glass px-6 py-3 rounded-2xl border border-[#FF6B35]/20">
                  <div className="flex items-center gap-2">
                    <div className="unread-indicator" />
                    <span className="font-semibold text-[#2D2D2D]">{stats.unread}</span>
                    <span className="text-gray-600 text-sm">Unread</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="animate-slide-up mb-6" style={{ animationDelay: '0.1s' }}>
          <div className="glass rounded-3xl p-6 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                    filterStatus === 'all'
                      ? 'bg-[#00A6A6] text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterStatus('unread')}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                    filterStatus === 'unread'
                      ? 'bg-[#FF6B35] text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Unread
                </button>
                <button
                  onClick={() => setFilterStatus('read')}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                    filterStatus === 'read'
                      ? 'bg-[#00A6A6] text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Read
                </button>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search messages..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-[#00A6A6] focus:ring-2 focus:ring-[#00A6A6]/20 outline-none transition-all"
                  />
                </div>
                <button
                  onClick={handleExportCSV}
                  disabled={exporting || messages.length === 0}
                  className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-semibold transition-all flex items-center gap-2 border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {exporting ? (
                    <div className="w-4 h-4 border-2 border-gray-700 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Messages List */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {filteredMessages.length === 0 ? (
              <div className="glass rounded-3xl p-12 border border-gray-100 text-center">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No messages found</p>
                <p className="text-gray-400 text-sm mt-2">
                  {searchTerm || filterStatus !== 'all' 
                    ? 'Try adjusting your filters' 
                    : 'Messages will appear here when submitted'}
                </p>
              </div>
            ) : (
              filteredMessages.map((msg, index) => (
                <div
                  key={msg.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div
                    onClick={() => handleMessageSelect(msg)}
                    className={`message-card glass rounded-2xl p-6 border cursor-pointer ${
                      msg.status === 'unread'
                        ? 'border-[#FF6B35]/30 bg-[#FF6B35]/5'
                        : 'border-gray-100'
                    } ${
                      selectedMessage?.id === msg.id ? 'ring-2 ring-[#00A6A6]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00A6A6] to-[#FF6B35] flex items-center justify-center text-white font-bold">
                          {msg.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-bold text-[#2D2D2D] flex items-center gap-2">
                            {msg.name}
                            {msg.status === 'unread' && <div className="unread-indicator" />}
                          </h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {msg.date} • {msg.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {msg.status === 'unread' ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkAsRead(msg.id);
                            }}
                            className="p-2 hover:bg-white/50 rounded-lg transition-all"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4 text-[#00A6A6]" />
                          </button>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkAsUnread(msg.id);
                            }}
                            className="p-2 hover:bg-white/50 rounded-lg transition-all"
                            title="Mark as unread"
                          >
                            <X className="w-4 h-4 text-gray-400" />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(msg.id);
                          }}
                          className="p-2 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {msg.message}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {msg.email}
                      </div>
                      {msg.phone && (
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {msg.phone}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Message Detail View */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="glass rounded-3xl border border-gray-100 sticky top-6">
              {selectedMessage ? (
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00A6A6] to-[#FF6B35] flex items-center justify-center text-white font-bold text-2xl">
                        {selectedMessage.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-[#2D2D2D]">
                          {selectedMessage.name}
                        </h2>
                        <p className="text-gray-500 flex items-center gap-1 mt-1">
                          <Calendar className="w-4 h-4" />
                          {selectedMessage.date} • {selectedMessage.time}
                        </p>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      selectedMessage.status === 'unread'
                        ? 'bg-[#FF6B35]/20 text-[#FF6B35]'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {selectedMessage.status === 'unread' ? 'Unread' : 'Read'}
                    </span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="bg-white/50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Mail className="w-4 h-4" />
                        <span className="text-sm font-semibold">Email</span>
                      </div>
                      <p className="text-[#2D2D2D] font-medium">{selectedMessage.email}</p>
                    </div>
                    {selectedMessage.phone && (
                      <div className="bg-white/50 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <Phone className="w-4 h-4" />
                          <span className="text-sm font-semibold">Phone</span>
                        </div>
                        <p className="text-[#2D2D2D] font-medium">{selectedMessage.phone}</p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white/50 rounded-xl p-6 mb-6">
                    <div className="flex items-center gap-2 text-gray-600 mb-3">
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-sm font-semibold">Message</span>
                    </div>
                    <p className="text-[#2D2D2D] leading-relaxed whitespace-pre-wrap">
                      {selectedMessage.message}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=Re: Your inquiry&body=Hi ${selectedMessage.name},%0D%0A%0D%0A`}
                      className="flex-1 bg-[#00A6A6] hover:bg-[#008888] text-white px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 text-center"
                    >
                      Reply via Email
                    </a>
                    <button
                      onClick={() => handleDelete(selectedMessage.id)}
                      className="px-6 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <MessageSquare className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-400 mb-2">
                    No Message Selected
                  </h3>
                  <p className="text-gray-400">
                    Select a message from the list to view details
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;