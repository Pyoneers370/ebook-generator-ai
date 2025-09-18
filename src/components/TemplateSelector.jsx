import React from 'react'

/**
 * TemplateSelector Component
 * 
 * Allows users to select from available page templates
 * 
 * @param {Object} props - Component props
 * @param {string} props.selectedTemplate - Currently selected template name
 * @param {Function} props.onTemplateChange - Callback when template changes
 * @param {string} [props.className] - Additional CSS classes
 */
const TemplateSelector = ({ selectedTemplate, onTemplateChange, className = '' }) => {
  const templates = [
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional book layout with serif fonts',
      preview: {
        backgroundColor: '#ffffff',
        color: '#1a1a1a',
        fontFamily: '"Times New Roman", "Georgia", serif',
        border: '1px solid #d1d5db'
      }
    },
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean, minimalist design with sans-serif fonts',
      preview: {
        backgroundColor: '#fafafa',
        color: '#2d3748',
        fontFamily: '"Inter", "Helvetica Neue", sans-serif',
        border: '1px solid #e2e8f0'
      }
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Bold, artistic design with vibrant colors',
      preview: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#ffffff',
        fontFamily: '"Poppins", "Montserrat", sans-serif',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }
    }
  ]

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Page Template
        </label>
        <div className="grid grid-cols-1 gap-3">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`relative border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                selectedTemplate === template.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => onTemplateChange(template.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onTemplateChange(template.id)
                }
              }}
              aria-pressed={selectedTemplate === template.id}
            >
              {/* Selection indicator */}
              {selectedTemplate === template.id && (
                <div className="absolute top-2 right-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-4">
                {/* Template Preview */}
                <div className="flex-shrink-0">
                  <div
                    className="w-16 h-20 rounded border shadow-sm flex items-center justify-center text-xs font-medium"
                    style={template.preview}
                  >
                    Aa
                  </div>
                </div>

                {/* Template Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900">
                    {template.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {template.description}
                  </p>
                  
                  {/* Template Features */}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {template.id === 'classic' && (
                      <>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                          Serif Font
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                          Traditional
                        </span>
                      </>
                    )}
                    {template.id === 'modern' && (
                      <>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                          Sans-serif
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                          Minimalist
                        </span>
                      </>
                    )}
                    {template.id === 'creative' && (
                      <>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                          Gradient
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                          Bold
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Template Preview Info */}
      {selectedTemplate && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-blue-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-sm text-blue-800">
              <span className="font-medium">Selected:</span> {templates.find(t => t.id === selectedTemplate)?.name}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default TemplateSelector
