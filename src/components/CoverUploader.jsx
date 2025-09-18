import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'

/**
 * CoverUploader Component
 * 
 * A drag-and-drop file uploader component for book covers with preview and validation.
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onChange - Callback function called when cover changes
 * @param {Object} props.onChange.payload - Cover data object with the following shape:
 *   @param {File|null} payload.file - The uploaded file object
 *   @param {string|null} payload.dataURL - Base64 data URL for preview
 *   @param {string|null} payload.error - Error message if validation fails
 * @param {string} [props.className] - Additional CSS classes
 * @param {number} [props.maxSize] - Maximum file size in bytes (default: 5MB)
 * @param {Array} [props.acceptedTypes] - Accepted MIME types (default: image types)
 */
const CoverUploader = ({ 
  onChange, 
  className = '', 
  maxSize = 5 * 1024 * 1024, // 5MB default
  acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
}) => {
  const [coverFile, setCoverFile] = useState(null)
  const [coverDataURL, setCoverDataURL] = useState(null)
  const [error, setError] = useState(null)
  const [isDragActive, setIsDragActive] = useState(false)

  // Handle file validation and processing
  const processFile = useCallback((file) => {
    // Reset error state
    setError(null)

    // Validate file type
    if (!acceptedTypes.includes(file.type)) {
      const errorMsg = `Invalid file type. Please upload: ${acceptedTypes.map(type => type.split('/')[1]).join(', ')}`
      setError(errorMsg)
      onChange({ file: null, dataURL: null, error: errorMsg })
      return
    }

    // Validate file size
    if (file.size > maxSize) {
      const errorMsg = `File too large. Maximum size: ${Math.round(maxSize / (1024 * 1024))}MB`
      setError(errorMsg)
      onChange({ file: null, dataURL: null, error: errorMsg })
      return
    }

    // Process valid file
    setCoverFile(file)
    
    // Create preview using FileReader
    const reader = new FileReader()
    reader.onload = (e) => {
      const dataURL = e.target.result
      setCoverDataURL(dataURL)
      onChange({ file, dataURL, error: null })
    }
    reader.onerror = () => {
      const errorMsg = 'Failed to read file'
      setError(errorMsg)
      onChange({ file: null, dataURL: null, error: errorMsg })
    }
    reader.readAsDataURL(file)
  }, [acceptedTypes, maxSize, onChange])

  // Dropzone configuration
  const { getRootProps, getInputProps, isDragReject } = useDropzone({
    accept: {
      'image/*': acceptedTypes
    },
    maxSize: maxSize,
    multiple: false,
    onDrop: (acceptedFiles, rejectedFiles) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0]
        if (rejection.errors[0]?.code === 'file-too-large') {
          setError(`File too large. Maximum size: ${Math.round(maxSize / (1024 * 1024))}MB`)
        } else if (rejection.errors[0]?.code === 'file-invalid-type') {
          setError(`Invalid file type. Please upload: ${acceptedTypes.map(type => type.split('/')[1]).join(', ')}`)
        } else {
          setError('Invalid file. Please try again.')
        }
        onChange({ file: null, dataURL: null, error: error })
        return
      }

      if (acceptedFiles.length > 0) {
        processFile(acceptedFiles[0])
      }
    },
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => setIsDragActive(false)
  })

  // Remove cover
  const removeCover = () => {
    setCoverFile(null)
    setCoverDataURL(null)
    setError(null)
    onChange({ file: null, dataURL: null, error: null })
  }

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">
        Book Cover
      </label>
      
      {!coverDataURL ? (
        // Upload Area
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragActive && !isDragReject 
              ? 'border-blue-400 bg-blue-50' 
              : isDragReject 
                ? 'border-red-400 bg-red-50' 
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }
          `}
        >
          <input {...getInputProps()} />
          <div className="text-gray-500">
            <svg className="mx-auto h-12 w-12 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path 
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" 
                strokeWidth={2} 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
            <p className="text-lg mb-2">
              {isDragActive ? 'Drop your cover image here' : 'Drag & drop your cover image'}
            </p>
            <p className="text-sm mb-4">or click to browse</p>
            <div className="text-xs text-gray-400 space-y-1">
              <p>Accepted formats: {acceptedTypes.map(type => type.split('/')[1]).join(', ')}</p>
              <p>Maximum size: {Math.round(maxSize / (1024 * 1024))}MB</p>
            </div>
          </div>
        </div>
      ) : (
        // Preview Area
        <div className="space-y-4">
          <div className="relative group">
            <img
              src={coverDataURL}
              alt="Book cover preview"
              className="w-full h-64 object-cover rounded-lg border border-gray-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 rounded-lg flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-2">
                <button
                  onClick={() => document.querySelector('input[type="file"]')?.click()}
                  className="bg-white text-gray-800 px-3 py-1 rounded text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                  Replace
                </button>
                <button
                  onClick={removeCover}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
          
          {/* File Info */}
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span className="font-medium">{coverFile?.name}</span>
              <span>{formatFileSize(coverFile?.size)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}

      {/* Hidden input for replace functionality */}
      <input
        type="file"
        accept={acceptedTypes.join(',')}
        onChange={(e) => {
          if (e.target.files[0]) {
            processFile(e.target.files[0])
          }
        }}
        className="hidden"
      />
    </div>
  )
}

export default CoverUploader
