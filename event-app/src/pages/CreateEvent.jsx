import React, { useState, useRef } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Globe,
  Building2,
  User,
  Mail,
  Phone,
  FileText,
  Tag,
  Upload,
  X,
  ArrowLeft,
  Check,
  Image as ImageIcon
} from 'lucide-react';
import eventService from '../services/eventService';
import { useNavigate } from 'react-router';
import AddTicket from '../components/AddTicket';


const CreateEvent = ({ onBack, onEventCreated }) => {

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Workshop',
    date: '',
    registrationStart:'',
    registrationEnd:'',
    startTime: '',
    endTime: '',
    eventType: 'Offline', // 'Offline' | 'Online'
    venue: '',
    organizerName: '',
    seatsAvailable:0,
    seatsLeft:0,
    contactEmail: '',
    contactPhone: '',
    banner:'',
    status:'',
    ticketCategories:[]
  });

  const navigate=useNavigate()

  const[tickAdd, setTickAdd]=useState(false)


  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const fileInputRef = useRef(null);

  const [generalQty, setGeneralQty] = useState(0);
  const [vipQty, setVipQty] = useState(0);
  

  const categories = [
    "Workshop",
    "Conference",
    "Seminar",
    "Cultural",
    "Sports",
    "Networking",
    "Other"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      eventType: mode,
      venue: '',
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
       setFormData(prev => ({
              ...prev,
              banner: file
        }));
      setBannerFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setBannerFile(null);
    setBannerPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };


    const handleTicketSubmit = (e) => {
      e.preventDefault();

      const tickets = [];

      if (Number(generalQty) > 0) {
          tickets.push({
              name: "General",
              quantity: Number(generalQty)
          });
      }

      if (Number(vipQty) > 0) {
          tickets.push({
              name: "VIP",
              quantity: Number(vipQty)
          });
      }

      setFormData(prev => ({
          ...prev,
          ticketCategories: tickets
      }));

      setTickAdd(true)
    };

  


  const handleSubmit = async(e) => {
    e.preventDefault();

    console.log(formData)

    try{
      const event=await eventService.createEvent(formData)

      console.log(event)

      console.log(event.event._id)

      localStorage.setItem("slug" , event.event.slug)

      alert("Event Created Successfully! Continue to Landing Page Creation.");

      navigate(`/landing-page-editor/${event.event._id}`)


    }
    catch(err){
      console.log(err)
    }

  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* Page Header */}

        <div className="mb-8 flex items-center justify-between">
          <div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Create New Event
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Fill in the details below to publish and manage your organization event
            </p>
          </div>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1: Event Banner / Logo Upload */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Event Banner or Logo
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Upload a cover banner or logo to represent your event (PNG, JPG, or WEBP up to 5MB)
            </p>

            {bannerPreview ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-56 sm:h-64">
                <img
                  src={bannerPreview}
                  alt="Event Banner Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <label
                    htmlFor="event-banner-upload"
                    className="bg-slate-900/75 hover:bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                  >
                    Change Image
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="bg-slate-900/75 hover:bg-slate-900 text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                    title="Remove image"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <label
                htmlFor="event-banner-upload"
                className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100/70 transition-colors cursor-pointer px-4 text-center"
              >
                <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <ImageIcon className="h-6 w-6" />
                </div>
                <span className="text-sm font-semibold text-indigo-600">
                  Click to upload banner or logo
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  Recommended size: 1200 × 600 px (16:9 ratio)
                </span>
              </label>
            )}

            <input
              id="event-banner-upload"
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* Section 2: Basic Details */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Basic Details
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Core information attendees will see first
              </p>
            </div>

            {/* Event Name & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                  Event Name
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Annual Tech Innovation Summit 2026"
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-slate-700">
                  Category
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Tag className="h-5 w-5 text-slate-400" />
                  </div>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-700">
                Event Description
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute top-3 left-3.5 pointer-events-none">
                  <FileText className="h-5 w-5 text-slate-400" />
                </div>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe the agenda, speakers, target audience, and key takeaways..."
                  className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Date, Time & Location */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Schedule & Location
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Set when and where the event takes place
              </p>
            </div>

            {/* Date, Start Time, End Time */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-slate-700">
                  Event Date
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>

              {/* registration start and end */}
              <div>
                <label htmlFor="registrationStart" className="block text-sm font-medium text-slate-700">
                  Registraion Start 
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="registrationStart"
                    name="registrationStart"
                    type="date"
                    required
                    value={formData.registrationStart}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="registrationEnd" className="block text-sm font-medium text-slate-700">
                  Registration End
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="registrationEnd"
                    name="registrationEnd"
                    type="date"
                    required
                    value={formData.registrationEnd}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="seatsAvailable" className="block text-sm font-medium text-slate-700">
                  Seats Available
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="seatsAvailable"
                    name="seatsAvailable"
                    type="number"
                    required
                    value={formData.seatsAvailable}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>



              <div>
                <label htmlFor="startTime" className="block text-sm font-medium text-slate-700">
                  Start Time
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="startTime"
                    name="startTime"
                    type="time"
                    required
                    value={formData.startTime}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="endTime" className="block text-sm font-medium text-slate-700">
                  End Time
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="endTime"
                    name="endTime"
                    type="time"
                    required
                    value={formData.endTime}
                    onChange={handleInputChange}
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Event Mode Toggle (Offline vs Online) */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Event Mode
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleTypeChange('Offline')}
                  className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    formData.eventType === 'Offline'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <MapPin className="h-4 w-4" />
                  Offline (In-Person)
                </button>

                <button
                  type="button"
                  onClick={() => handleTypeChange('Online')}
                  className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    formData.eventType === 'Online'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Globe className="h-4 w-4" />
                  Online (Virtual)
                </button>
              </div>
            </div>

            {/* Venue / Meeting Link */}
            <div>
              <label htmlFor="venue" className="block text-sm font-medium text-slate-700">
                {formData.eventType === 'Offline' ? 'Venue Address / Location' : 'Meeting Link / Platform'}
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  {formData.eventType === 'Offline' ? (
                    <MapPin className="h-5 w-5 text-slate-400" />
                  ) : (
                    <Globe className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <input
                  id="venue"
                  name="venue"
                  type={formData.eventType === 'Online' ? 'url' : 'text'}
                  required
                  value={formData.venue}
                  onChange={handleInputChange}
                  placeholder={
                    formData.eventType === 'Offline'
                      ? 'Main Auditorium, Building B, Tech Park'
                      : 'https://meet.google.com/abc-defg-hij'
                  }
                  className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Organizer & Contact Information */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Organizer & Contact Information
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Who attendees can reach out to for event inquiries
              </p>
            </div>

            {/* Organizer Details */}
            <div>
              <label htmlFor="organizerName" className="block text-sm font-medium text-slate-700">
                Organizer / Host Name
              </label>
              <div className="mt-1.5 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Building2 className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="organizerName"
                  name="organizerName"
                  type="text"
                  required
                  value={formData.organizerName}
                  onChange={handleInputChange}
                  placeholder="Acme Developer Community"
                  className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                />
              </div>
            </div>

            {/* Contact Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contactEmail" className="block text-sm font-medium text-slate-700">
                  Contact Email
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="contactEmail"
                    name="contactEmail"
                    type="email"
                    required
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    placeholder="events@acme.com"
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contactPhone" className="block text-sm font-medium text-slate-700">
                  Contact Phone
                </label>
                <div className="mt-1.5 relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="contactPhone"
                    name="contactPhone"
                    type="tel"
                    required
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="block w-full pl-11 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-4 pt-2">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center px-6 py-2.5 rounded-lg border border-transparent bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors cursor-pointer"
            >
              <Check className="h-4 w-4 mr-2" />
              Publish Event
            </button>
          </div>

          
                
    </form>

    {/* tickets */}
          <form
              onSubmit={handleTicketSubmit}
              className="w-full m-4 p-6 bg-white rounded-lg shadow space-y-4"
          >
              <h2 className="text-lg font-bold text-gray-800">Add Tickets</h2>

              {/* General */}
              <div className="flex items-center justify-between">
                <label htmlFor="general" className="font-medium text-gray-700">
                  General
                </label>
                <input
                  id="general"
                  type="number"
                  min="0"
                  value={generalQty}
                  onChange={(e) => setGeneralQty(e.target.value)}
                  className="block  pl-4 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                />
              </div>

              {/* VIP */}
              <div className="flex items-center justify-between">
                <label htmlFor="vip" className="font-medium text-gray-700">
                  VIP
                </label>
                <input
                  id="vip"
                  type="number"
                  min="0"
                  value={vipQty}
                  onChange={(e) => setVipQty(e.target.value)}
                  className="block pl-4 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
              >
                {tickAdd ? "Added" : "Add"}
              </button>
          </form>

    </div>
        </div>
  );
};

export default CreateEvent;