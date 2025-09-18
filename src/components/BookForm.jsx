import React, { useState } from 'react'
import CoverUploader from './CoverUploader'
import TemplateSelector from './TemplateSelector'
import InteractiveButton from './InteractiveButton'
import ErrorBanner from './ErrorBanner'
import generateMockEBook from '../utils/mockGenerator'

/**
 * BookForm Component
 * 
 * A controlled form component for creating eBook specifications with client-side validation.
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onGenerate - Callback function called on form submission
 * @param {Object} props.onGenerate.payload - Form data object with the following shape:
 *   @param {string} payload.title - Book title (required)
 *   @param {string} payload.subtitle - Book subtitle (optional)
 *   @param {string} payload.author - Author name (optional)
 *   @param {string} payload.audience - Target audience (optional)
 *   @param {string} payload.tone - Writing tone (required, from dropdown)
 *   @param {string} payload.wordCount - Target word count (required, from select)
 *   @param {string} payload.idea - Book idea/description (required)
 *   @param {File|null} payload.cover - Uploaded cover image file (optional)
 *   @param {string|null} payload.coverDataURL - Base64 data URL for cover preview (optional)
 * @param {string} [props.className] - Additional CSS classes
 */
const BookForm = ({ onGenerate, className = '' }) => {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    author: '',
    audience: '',
    tone: '',
    wordCount: '',
    idea: '',
    cover: null,
    template: 'classic'
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState(null)

  // Validation rules
  const validateField = (name, value) => {
    switch (name) {
      case 'title':
        return value.trim().length < 3 ? 'Title must be at least 3 characters' : ''
      case 'idea':
        return value.trim().length < 10 ? 'Book idea must be at least 10 characters' : ''
      case 'tone':
        return !value ? 'Please select a tone' : ''
      case 'wordCount':
        return !value ? 'Please select word count' : ''
      default:
        return ''
    }
  }

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // Handle cover upload
  const handleCoverChange = (coverData) => {
    setFormData(prev => ({ 
      ...prev, 
      cover: coverData.file,
      coverDataURL: coverData.dataURL,
      coverError: coverData.error
    }))
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate all fields
    const newErrors = {}
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key])
      if (error) newErrors[key] = error
    })

    // Check required fields
    if (!formData.title.trim()) newErrors.title = 'Title is required'
    if (!formData.idea.trim()) newErrors.idea = 'Book idea is required'
    if (!formData.tone) newErrors.tone = 'Please select a tone'
    if (!formData.wordCount) newErrors.wordCount = 'Please select word count'

    setErrors(newErrors)

    // If no errors, submit
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true)
      setFormError(null)
      try {
        await onGenerate(formData)
      } catch (error) {
        console.error('Form submission error:', error)
        setFormError('Failed to generate eBook. Please try again.')
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form 
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      className={`space-y-6 ${className}`}
      noValidate
    >
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Book Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter your book title"
          aria-describedby={errors.title ? 'title-error' : undefined}
          aria-invalid={errors.title ? 'true' : 'false'}
          required
        />
        {errors.title && (
          <p id="title-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.title}
          </p>
        )}
      </div>

      {/* Subtitle */}
      <div>
        <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700 mb-2">
          Subtitle
        </label>
        <input
          type="text"
          id="subtitle"
          name="subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Optional subtitle"
        />
      </div>

      {/* Author */}
      <div>
        <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
          Author Name
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Your name or pen name"
        />
      </div>

      {/* Audience */}
      <div>
        <label htmlFor="audience" className="block text-sm font-medium text-gray-700 mb-2">
          Target Audience
        </label>
        <input
          type="text"
          id="audience"
          name="audience"
          value={formData.audience}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g., Young adults, professionals, children"
        />
      </div>

      {/* Tone */}
      <div>
        <label htmlFor="tone" className="block text-sm font-medium text-gray-700 mb-2">
          Writing Tone <span className="text-red-500">*</span>
        </label>
        <select
          id="tone"
          name="tone"
          value={formData.tone}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.tone ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-describedby={errors.tone ? 'tone-error' : undefined}
          aria-invalid={errors.tone ? 'true' : 'false'}
          required
        >
          <option value="">Select a tone</option>
          <option value="professional">Professional</option>
          <option value="casual">Casual</option>
          <option value="academic">Academic</option>
          <option value="humorous">Humorous</option>
          <option value="inspirational">Inspirational</option>
          <option value="dramatic">Dramatic</option>
          <option value="conversational">Conversational</option>
        </select>
        {errors.tone && (
          <p id="tone-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.tone}
          </p>
        )}
      </div>

      {/* Word Count */}
      <div>
        <label htmlFor="wordCount" className="block text-sm font-medium text-gray-700 mb-2">
          Target Word Count <span className="text-red-500">*</span>
        </label>
        <select
          id="wordCount"
          name="wordCount"
          value={formData.wordCount}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.wordCount ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-describedby={errors.wordCount ? 'wordCount-error' : undefined}
          aria-invalid={errors.wordCount ? 'true' : 'false'}
          required
        >
          <option value="">Select word count</option>
          <option value="1000-5000">1,000 - 5,000 words (Short story)</option>
          <option value="5000-15000">5,000 - 15,000 words (Novelette)</option>
          <option value="15000-40000">15,000 - 40,000 words (Novella)</option>
          <option value="40000-80000">40,000 - 80,000 words (Novel)</option>
          <option value="80000+">80,000+ words (Epic novel)</option>
        </select>
        {errors.wordCount && (
          <p id="wordCount-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.wordCount}
          </p>
        )}
      </div>

      {/* Book Idea */}
      <div>
        <label htmlFor="idea" className="block text-sm font-medium text-gray-700 mb-2">
          Book Idea/Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="idea"
          name="idea"
          value={formData.idea}
          onChange={handleChange}
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical ${
            errors.idea ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Describe your book idea, plot, or main concepts..."
          aria-describedby={errors.idea ? 'idea-error' : undefined}
          aria-invalid={errors.idea ? 'true' : 'false'}
          required
        />
        {errors.idea && (
          <p id="idea-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.idea}
          </p>
        )}
        <p className="mt-1 text-sm text-gray-500">
          {formData.idea.length}/500 characters
        </p>
      </div>

      {/* Cover Upload */}
      <CoverUploader 
        onChange={handleCoverChange}
        className="mt-6"
      />

      {/* Template Selection */}
      <TemplateSelector
        selectedTemplate={formData.template}
        onTemplateChange={(template) => setFormData(prev => ({ ...prev, template }))}
        className="mt-6"
      />

      {/* Submit Button */}
      <div className="pt-4">
        <InteractiveButton
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          variant="success"
          className="w-full"
        >
          {isSubmitting ? 'Generating eBook...' : 'Generate eBook'}
        </InteractiveButton>
        
        {formError && (
          <div className="mt-3">
            <ErrorBanner
              message={formError}
              type="error"
              onDismiss={() => setFormError(null)}
            />
          </div>
        )}
        
        <p className="mt-2 text-sm text-gray-500 text-center">
          Press Enter to submit (except when typing in textarea)
        </p>
      </div>
    </form>
  )
}

export default BookForm
