"use client";
import React, { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { 
  Upload, 
  X, 
  MapPin, 
  ChevronDown, 
  Image, 
  Video, 
  Mic, 
  AlertTriangle,
  Plus,
  Minus
} from "lucide-react";

// Language content object
const content = {
  en: {
    pageTitle: "Report an Issue",
    languageLabel: "Language",
    titleLabel: "Issue Title",
    titlePlaceholder: "Brief description of the issue",
    descriptionLabel: "Description",
    descriptionPlaceholder: "Describe the issue in detail",
    locationLabel: "Location",
    latitudePlaceholder: "Latitude",
    longitudePlaceholder: "Longitude",
    wardLabel: "Select Ward",
    wardPlaceholder: "Choose your ward",
    issueTypeLabel: "Type of Issue",
    issueTypePlaceholder: "Select issue category",
    mediaLabel: "Upload Media",
    mediaText: "Drag & drop images/videos here, or click to select",
    extendedFormLabel: "Extended Form",
    severityLabel: "Rate Severity (1-5)",
    audioLabel: "Audio Description",
    stepsLabel: "Steps to Recreate",
    stepsPlaceholder: "Describe how this issue occurred",
    anonymousLabel: "Post Anonymously",
    submitButton: "Submit Report",
    getCurrentLocation: "Get Current Location"
  },
  hi: {
    pageTitle: "समस्या की रिपोर्ट करें",
    languageLabel: "भाषा",
    titleLabel: "समस्या का शीर्षक",
    titlePlaceholder: "समस्या का संक्षिप्त विवरण",
    descriptionLabel: "विवरण",
    descriptionPlaceholder: "समस्या का विस्तृत विवरण दें",
    locationLabel: "स्थान",
    latitudePlaceholder: "अक्षांश",
    longitudePlaceholder: "देशांतर",
    wardLabel: "वार्ड चुनें",
    wardPlaceholder: "अपना वार्ड चुनें",
    issueTypeLabel: "समस्या का प्रकार",
    issueTypePlaceholder: "समस्या की श्रेणी चुनें",
    mediaLabel: "मीडिया अपलोड करें",
    mediaText: "यहाँ फोटो/वीडियो खींचें और छोड़ें, या चुनने के लिए क्लिक करें",
    extendedFormLabel: "विस्तृत फॉर्म",
    severityLabel: "गंभीरता दर्जा (1-5)",
    audioLabel: "ऑडियो विवरण",
    stepsLabel: "पुनः बनाने के चरण",
    stepsPlaceholder: "बताएं कि यह समस्या कैसे हुई",
    anonymousLabel: "गुमनाम रूप से पोस्ट करें",
    submitButton: "रिपोर्ट सबमिट करें",
    getCurrentLocation: "वर्तमान स्थान प्राप्त करें"
  }
};

const issueTypes = [
  { id: "1", name: "Road Issues", nameHindi: "सड़क की समस्याएं", slug: "road-issues" },
  { id: "2", name: "Garbage Collection", nameHindi: "कचरा संग्रह", slug: "garbage-collection" },
  { id: "3", name: "Street Lights", nameHindi: "स्ट्रीट लाइट", slug: "street-lights" },
  { id: "4", name: "Water Supply", nameHindi: "पानी की आपूर्ति", slug: "water-supply" },
  { id: "5", name: "Drainage", nameHindi: "जल निकासी", slug: "drainage" },
  { id: "6", name: "Public Transport", nameHindi: "सार्वजनिक परिवहन", slug: "public-transport" },
  { id: "7", name: "Other", nameHindi: "अन्य", slug: "other" }
];

const wards = [
  { id: "1", name: "Ranchi Central", slug: "ranchi-central" },
  { id: "2", name: "Kadma", slug: "kadma" },
  { id: "3", name: "Bariatu", slug: "bariatu" },
  { id: "4", name: "Hindpiri", slug: "hindpiri" },
  { id: "5", name: "Doranda", slug: "doranda" },
  { id: "6", name: "Kanke", slug: "kanke" },
  { id: "7", name: "Harmu", slug: "harmu" }
];

const ApplicationForm = () => {
  const [language, setLanguage] = useState("en");
  const [showExtended, setShowExtended] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentContent, setCurrentContent] = useState(content.en);
  
  // Form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    latitude: "",
    longitude: "",
    wardId: "",
    issueTypeId: "",
    severity: 3,
    stepsToRecreate: "",
    isAnonymous: false
  });

  const [files, setFiles] = useState([]);
  const [audioFile, setAudioFile] = useState(null);

  // Update content when language changes
  useEffect(() => {
    setCurrentContent(content[language]);
  }, [language]);

  // Dropzone configuration
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
      'video/*': ['.mp4', '.webm', '.ogg']
    },
    maxFiles: 5,
    maxSize: 10485760, // 10MB
    onDrop: (acceptedFiles) => {
      setFiles(prev => [...prev, ...acceptedFiles.map(file => ({
        file,
        preview: URL.createObjectURL(file),
        type: file.type.startsWith('image/') ? 'image' : 'video'
      }))]);
    }
  });

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const getCurrentLocation = () => {
    setIsLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString()
          }));
          setIsLoading(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setIsLoading(false);
        }
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", { formData, files, audioFile });
    // Handle form submission here
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          {currentContent.pageTitle}
        </h1>
        <p className="text-slate-600">
          {language === "en" 
            ? "Help improve your community by reporting civic issues" 
            : "अपने समुदाय को बेहतर बनाने में मदद करें और नागरिक समस्याओं की रिपोर्ट करें"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Language Selection */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            {currentContent.languageLabel}
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                language === "en"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage("hi")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                language === "hi"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Basic Form */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {currentContent.titleLabel}
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder={currentContent.titlePlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {currentContent.descriptionLabel}
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder={currentContent.descriptionPlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {currentContent.locationLabel}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="number"
                step="any"
                value={formData.latitude}
                onChange={(e) => setFormData(prev => ({ ...prev, latitude: e.target.value }))}
                placeholder={currentContent.latitudePlaceholder}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                required
              />
              <input
                type="number"
                step="any"
                value={formData.longitude}
                onChange={(e) => setFormData(prev => ({ ...prev, longitude: e.target.value }))}
                placeholder={currentContent.longitudePlaceholder}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                required
              />
              <button
                type="button"
                onClick={getCurrentLocation}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                <MapPin size={18} />
                {isLoading ? "..." : currentContent.getCurrentLocation}
              </button>
            </div>
          </div>

          {/* Ward Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {currentContent.wardLabel}
            </label>
            <div className="relative">
              <select
                value={formData.wardId}
                onChange={(e) => setFormData(prev => ({ ...prev, wardId: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors appearance-none"
                required
              >
                <option value="">{currentContent.wardPlaceholder}</option>
                {wards.map(ward => (
                  <option key={ward.id} value={ward.id}>{ward.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>

          {/* Issue Type */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {currentContent.issueTypeLabel}
            </label>
            <div className="relative">
              <select
                value={formData.issueTypeId}
                onChange={(e) => setFormData(prev => ({ ...prev, issueTypeId: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors appearance-none"
                required
              >
                <option value="">{currentContent.issueTypePlaceholder}</option>
                {issueTypes.map(type => (
                  <option key={type.id} value={type.id}>
                    {language === "hi" ? type.nameHindi : type.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            </div>
          </div>

          {/* Media Upload */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {currentContent.mediaLabel}
            </label>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? "border-emerald-500 bg-emerald-50" : "border-gray-300 hover:border-emerald-400"
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="mx-auto mb-4 text-gray-400" size={48} />
              <p className="text-slate-600">{currentContent.mediaText}</p>
              <p className="text-sm text-slate-500 mt-2">Maximum 5 files, 10MB each</p>
            </div>

            {/* Preview uploaded files */}
            {files.length > 0 && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                {files.map((fileObj, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                      {fileObj.type === 'image' ? (
                        <img src={fileObj.preview} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Video className="text-gray-400" size={48} />
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Extended Form Toggle */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <button
            type="button"
            onClick={() => setShowExtended(!showExtended)}
            className="flex items-center gap-3 text-emerald-600 hover:text-emerald-700 font-medium"
          >
            {showExtended ? <Minus size={20} /> : <Plus size={20} />}
            {currentContent.extendedFormLabel}
          </button>
        </div>

        {/* Extended Form */}
        {showExtended && (
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm space-y-6">
            {/* Severity Rating */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {currentContent.severityLabel}
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={formData.severity}
                  onChange={(e) => setFormData(prev => ({ ...prev, severity: parseInt(e.target.value) }))}
                  className="flex-1"
                />
                <div className="flex items-center gap-2">
                  <AlertTriangle className="text-orange-500" size={20} />
                  <span className="font-medium text-slate-800">{formData.severity}</span>
                </div>
              </div>
            </div>

            {/* Audio Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {currentContent.audioLabel}
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                >
                  <Mic size={18} />
                  Record Audio
                </button>
                {audioFile && (
                  <span className="text-sm text-slate-600">Audio recorded</span>
                )}
              </div>
            </div>

            {/* Steps to Recreate */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {currentContent.stepsLabel}
              </label>
              <textarea
                rows={3}
                value={formData.stepsToRecreate}
                onChange={(e) => setFormData(prev => ({ ...prev, stepsToRecreate: e.target.value }))}
                placeholder={currentContent.stepsPlaceholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* Anonymous Checkbox */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.isAnonymous}
                onChange={(e) => setFormData(prev => ({ ...prev, isAnonymous: e.target.checked }))}
                className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
              />
              <label htmlFor="anonymous" className="text-sm font-medium text-slate-700">
                {currentContent.anonymousLabel}
              </label>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-4 px-6 rounded-lg font-medium hover:bg-emerald-700 transition-colors shadow-md hover:shadow-lg"
          >
            {currentContent.submitButton}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
