
import { useEffect, useState } from "react";
import {
  Mail,
  Search,
  Trash2,
  Eye,
  RefreshCw,
  Phone,
  User,
  CalendarDays,
  MessageSquare,
  X,
} from "lucide-react";

import Sidebar from "../../Components/Sidebar";
import {
  getAllContactMessagesAPI,
  updateContactMessageStatusAPI,
  deleteContactMessageAPI,
} from "../../Services/AllApi";

export default function AdminContactMessages() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedContact, setSelectedContact] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch contact messages
  const fetchContacts = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await getAllContactMessagesAPI();

      setContacts(response.data.contacts || []);
    } catch (error) {
      console.error("Unable to fetch contact messages:", error);

      setErrorMessage(
        error.response?.data?.message ||
        "Unable to load contact messages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Update message status
  const handleStatusChange = async (id, status) => {
    try {
      const response = await updateContactMessageStatusAPI(id, status);

      const updatedContact = response.data.contact;

      setContacts((previous) =>
        previous.map((contact) =>
          contact._id === id ? updatedContact : contact
        )
      );

      if (selectedContact?._id === id) {
        setSelectedContact(updatedContact);
      }
    } catch (error) {
      console.error("Status update failed:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update message status."
      );
    }
  };

  // Delete message
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact message?"
    );

    if (!confirmDelete) return;

    try {
      await deleteContactMessageAPI(id);

      setContacts((previous) =>
        previous.filter((contact) => contact._id !== id)
      );

      if (selectedContact?._id === id) {
        setSelectedContact(null);
      }
    } catch (error) {
      console.error("Delete failed:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete contact message."
      );
    }
  };

  // Filter messages
  const filteredContacts = contacts.filter((contact) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      contact.fullName?.toLowerCase().includes(searchText) ||
      contact.email?.toLowerCase().includes(searchText) ||
      contact.subject?.toLowerCase().includes(searchText) ||
      contact.phone?.toLowerCase().includes(searchText);

    const matchesFilter =
      filter === "All" || contact.status === filter;

    return matchesSearch && matchesFilter;
  });

  const newCount = contacts.filter(
    (contact) => contact.status === "New"
  ).length;

  const readCount = contacts.filter(
    (contact) => contact.status === "Read"
  ).length;

  const repliedCount = contacts.filter(
    (contact) => contact.status === "Replied"
  ).length;

  const getStatusClass = (status) => {
    if (status === "New") {
      return "bg-amber-100 text-amber-800";
    }

    if (status === "Read") {
      return "bg-blue-100 text-blue-800";
    }

    return "bg-emerald-100 text-emerald-800";
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col lg:flex-row">

      {/* Sidebar */}
      <Sidebar portal="admin" />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div>
            <p className="text-sm font-semibold text-[#059669]">
              Administration
            </p>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Contact Messages
            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Manage messages submitted through the CareConnect website.
            </p>
          </div>

          <button
            onClick={fetchContacts}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-emerald-50 transition disabled:opacity-50"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>

        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {errorMessage}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Messages
              </p>

              <Mail className="w-5 h-5 text-[#059669]" />
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
              {contacts.length}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                New Messages
              </p>

              <MessageSquare className="w-5 h-5 text-amber-500" />
            </div>

            <h2 className="text-3xl font-extrabold text-amber-600 mt-3">
              {newCount}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Read Messages
              </p>

              <Eye className="w-5 h-5 text-blue-500" />
            </div>

            <h2 className="text-3xl font-extrabold text-blue-600 mt-3">
              {readCount}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Replied Messages
              </p>

              <Mail className="w-5 h-5 text-emerald-600" />
            </div>

            <h2 className="text-3xl font-extrabold text-emerald-600 mt-3">
              {repliedCount}
            </h2>
          </div>

        </div>

        {/* Messages Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          {/* Search and Filter */}
          <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Messages
              </h2>

              <p className="text-xs text-slate-500 mt-1">
                {filteredContacts.length} messages found
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />

                <input
                  type="text"
                  placeholder="Search messages..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full sm:w-64 pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#059669]"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#059669]"
              >
                <option value="All">All Messages</option>
                <option value="New">New</option>
                <option value="Read">Read</option>
                <option value="Replied">Replied</option>
              </select>

            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="py-16 text-center text-slate-500">
              <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-3" />
              Loading contact messages...
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="py-16 text-center">
              <Mail className="w-12 h-12 text-slate-300 mx-auto mb-3" />

              <h3 className="font-bold text-slate-700">
                No messages found
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Contact form submissions will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[850px]">

                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Sender</th>
                    <th className="px-5 py-4">Inquiry Type</th>
                    <th className="px-5 py-4">Subject</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredContacts.map((contact) => (
                    <tr
                      key={contact._id}
                      className="hover:bg-slate-50/70 transition"
                    >

                      <td className="px-5 py-4">
                        <p className="font-bold text-sm text-slate-900">
                          {contact.fullName}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          {contact.email}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm text-slate-700">
                          {contact.inquiryType}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-800 max-w-[200px] truncate">
                          {contact.subject}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-500">
                        {formatDate(contact.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusClass(
                            contact.status
                          )}`}
                        >
                          {contact.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">

                          <button
                            onClick={() => setSelectedContact(contact)}
                            title="View message"
                            className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => handleDelete(contact._id)}
                            title="Delete message"
                            className="p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Message Details Modal */}
        {selectedContact && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    Message Details
                  </h2>

                  <p className="text-xs text-slate-500 mt-1">
                    Contact form submission
                  </p>
                </div>

                <button
                  onClick={() => setSelectedContact(null)}
                  className="p-2 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="p-6 space-y-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="p-4 rounded-xl bg-slate-50">
                    <p className="text-xs text-slate-500 mb-2">
                      <User className="w-3.5 h-3.5 inline mr-1" />
                      Full Name
                    </p>

                    <p className="font-bold text-slate-900">
                      {selectedContact.fullName}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50">
                    <p className="text-xs text-slate-500 mb-2">
                      <Mail className="w-3.5 h-3.5 inline mr-1" />
                      Email
                    </p>

                    <p className="font-bold text-slate-900 break-all">
                      {selectedContact.email}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50">
                    <p className="text-xs text-slate-500 mb-2">
                      <Phone className="w-3.5 h-3.5 inline mr-1" />
                      Phone
                    </p>

                    <p className="font-bold text-slate-900">
                      {selectedContact.phone}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50">
                    <p className="text-xs text-slate-500 mb-2">
                      Inquiry Type
                    </p>

                    <p className="font-bold text-slate-900">
                      {selectedContact.inquiryType}
                    </p>
                  </div>

                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Subject
                  </p>

                  <p className="font-semibold text-slate-900">
                    {selectedContact.subject}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Message
                  </p>

                  <div className="p-4 rounded-xl bg-slate-50 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {selectedContact.message}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Submitted On
                  </p>

                  <p className="text-sm text-slate-700">
                    <CalendarDays className="w-4 h-4 inline mr-2" />
                    {formatDate(selectedContact.createdAt)}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Update Message Status
                  </label>

                  <select
                    value={selectedContact.status}
                    onChange={(e) =>
                      handleStatusChange(
                        selectedContact._id,
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#059669]"
                  >
                    <option value="New">New</option>
                    <option value="Read">Read</option>
                    <option value="Replied">Replied</option>
                  </select>
                </div>

              </div>

              <div className="p-6 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedContact(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#14532D] text-white text-sm font-bold hover:bg-[#059669]"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}
