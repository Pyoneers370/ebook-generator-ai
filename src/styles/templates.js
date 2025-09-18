/**
 * Template System for FlipBook Application
 * 
 * Defines CSS custom properties for different page templates
 * Each template provides consistent styling variables
 */

export const templates = {
  classic: {
    name: 'Classic',
    description: 'Traditional book layout with serif fonts',
    variables: {
      '--page-bg': '#ffffff',
      '--text-color': '#1a1a1a',
      '--font-family': '"Times New Roman", "Georgia", serif',
      '--padding': '2rem',
      '--page-shadow': '0 4px 12px rgba(0, 0, 0, 0.15)',
      '--border-color': '#d1d5db',
      '--accent-color': '#3b82f6',
      '--heading-color': '#1f2937',
      '--line-height': '1.6',
      '--font-size-base': '16px',
      '--font-size-heading': '24px'
    },
    preview: {
      backgroundColor: '#ffffff',
      color: '#1a1a1a',
      fontFamily: '"Times New Roman", "Georgia", serif',
      border: '1px solid #d1d5db'
    }
  },
  
  modern: {
    name: 'Modern',
    description: 'Clean, minimalist design with sans-serif fonts',
    variables: {
      '--page-bg': '#fafafa',
      '--text-color': '#2d3748',
      '--font-family': '"Inter", "Helvetica Neue", sans-serif',
      '--padding': '1.5rem',
      '--page-shadow': '0 2px 8px rgba(0, 0, 0, 0.1)',
      '--border-color': '#e2e8f0',
      '--accent-color': '#667eea',
      '--heading-color': '#1a202c',
      '--line-height': '1.5',
      '--font-size-base': '15px',
      '--font-size-heading': '22px'
    },
    preview: {
      backgroundColor: '#fafafa',
      color: '#2d3748',
      fontFamily: '"Inter", "Helvetica Neue", sans-serif',
      border: '1px solid #e2e8f0'
    }
  },
  
  creative: {
    name: 'Creative',
    description: 'Bold, artistic design with vibrant colors',
    variables: {
      '--page-bg': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      '--text-color': '#ffffff',
      '--font-family': '"Poppins", "Montserrat", sans-serif',
      '--padding': '2.5rem',
      '--page-shadow': '0 8px 25px rgba(102, 126, 234, 0.3)',
      '--border-color': 'rgba(255, 255, 255, 0.2)',
      '--accent-color': '#fbbf24',
      '--heading-color': '#ffffff',
      '--line-height': '1.7',
      '--font-size-base': '16px',
      '--font-size-heading': '28px'
    },
    preview: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      fontFamily: '"Poppins", "Montserrat", sans-serif',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    }
  }
}

/**
 * Apply template variables to a DOM element
 * @param {HTMLElement} element - Target element
 * @param {Object} template - Template object with variables
 */
export const applyTemplate = (element, template) => {
  if (!element || !template) return
  
  Object.entries(template.variables).forEach(([property, value]) => {
    element.style.setProperty(property, value)
  })
}

/**
 * Get template by name
 * @param {string} templateName - Name of the template
 * @returns {Object|null} Template object or null if not found
 */
export const getTemplate = (templateName) => {
  return templates[templateName] || null
}

/**
 * Get all available template names
 * @returns {Array<string>} Array of template names
 */
export const getTemplateNames = () => {
  return Object.keys(templates)
}

export default templates
