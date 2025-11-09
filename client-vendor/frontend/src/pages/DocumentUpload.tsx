import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import api from '../lib/api';

export default function DocumentUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [error, setError] = useState<string>('');
  const [formData, setFormData] = useState({
    onboardingId: '',
    vendorId: '',
    type: 'OTHER',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (selectedFile.size > maxSize) {
        setError('File size exceeds 10MB limit. Please choose a smaller file.');
        setFile(null);
        return;
      }
      
      setFile(selectedFile);
      setUploaded(false);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    // Validate onboarding ID is provided
    if (!formData.onboardingId || formData.onboardingId.trim() === '') {
      setError('Onboarding ID is required. Please enter a valid onboarding ID.');
      return;
    }

    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setError('File size exceeds 10MB limit. Please choose a smaller file.');
      return;
    }

    setUploading(true);
    setError('');
    setUploaded(false);

    const formDataToSend = new FormData();
    formDataToSend.append('file', file);
    formDataToSend.append('onboardingId', formData.onboardingId);
    formDataToSend.append('vendorId', formData.vendorId);
    formDataToSend.append('type', formData.type);

    try {
      const response = await api.post('/documents/upload', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setUploaded(true);
      setFile(null);
      setFormData({ onboardingId: '', vendorId: '', type: 'OTHER' });
      console.log('Upload successful:', response.data);
    } catch (err: any) {
      console.error('Upload failed:', err);
      if (err.response?.status === 401) {
        setError('Please log in to upload documents');
      } else if (err.code === 'ERR_NETWORK' || err.message === 'Network Error') {
        setError('Cannot connect to server. Please check your connection.');
      } else {
        setError(err.response?.data?.error || err.message || 'Upload failed. Please try again.');
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Upload Document</h1>
        <p className="text-gray-600 mt-1">Upload and verify vendor documents</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Onboarding ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.onboardingId}
              onChange={(e) => setFormData({ ...formData, onboardingId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="Enter onboarding ID (required)"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              You can find onboarding IDs on the Onboardings page
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vendor ID <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <input
              type="text"
              value={formData.vendorId}
              onChange={(e) => setFormData({ ...formData, vendorId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="Enter vendor ID (optional - leave empty if unsure)"
            />
            <p className="text-xs text-gray-500 mt-1">
              Leave empty if you don't have a vendor ID. The correct vendor ID for the test onboarding is: <code className="bg-gray-100 px-1 rounded">vendor-test-001</code>
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Document Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              <option value="IDENTIFICATION">Identification</option>
              <option value="BUSINESS_LICENSE">Business License</option>
              <option value="TAX_DOCUMENT">Tax Document</option>
              <option value="CONTRACT">Contract</option>
              <option value="INSURANCE">Insurance</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Document File
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-cyan-500 transition-colors">
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                {file ? (
                  <div className="space-y-2">
                    <FileText className="w-12 h-12 text-cyan-600 mx-auto" />
                    <p className="text-sm font-medium text-gray-800">{file.name}</p>
                    <p className="text-xs text-gray-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                    <p className="text-sm text-gray-600">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PDF, DOC, DOCX, JPG, PNG</p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {uploaded && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span>Document uploaded successfully!</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!file || uploading}
            className="w-full bg-cyan-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-cyan-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? 'Uploading...' : 'Upload Document'}
          </button>
        </form>

        <div className="mt-8 p-4 bg-cyan-50 rounded-lg">
          <p className="text-sm text-cyan-800">
            <strong>Note:</strong> OCR processing will be performed automatically after
            upload. You can preview the extracted text in the document details page.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

