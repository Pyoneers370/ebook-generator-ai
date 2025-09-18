/**
 * PDF Generation Utility
 * 
 * Client-side PDF generation using browser APIs
 * Compiles flipbook pages into printable HTML format
 * 
 * @param {Array} pages - Array of page objects
 * @param {Object} options - Generation options
 * @returns {Promise<string>} HTML string ready for printing
 */

export const generatePDFHTML = async (pages, options = {}) => {
  const {
    title = 'Generated eBook',
    author = 'Unknown Author',
    template = 'classic',
    includePageNumbers = true,
    includeCover = true
  } = options

  // Get template styles
  const templateStyles = getTemplateStyles(template)

  // Generate HTML structure
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <style>
        ${templateStyles}
        
        @media print {
          body { margin: 0; }
          .page { 
            page-break-after: always;
            margin: 0;
            padding: 1in;
            min-height: 9in;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .page:last-child { page-break-after: avoid; }
          .page-number { 
            position: absolute;
            bottom: 0.5in;
            right: 1in;
            font-size: 12px;
            color: #666;
          }
          .cover-page { 
            text-align: center;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            height: 100vh;
          }
          .toc-page {
            padding: 1in;
          }
          .chapter-page {
            padding: 1in;
          }
        }
        
        @media screen {
          body { 
            font-family: Arial, sans-serif; 
            margin: 20px;
            background: #f5f5f5;
          }
          .page { 
            background: white;
            margin: 20px auto;
            padding: 40px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            max-width: 8.5in;
            min-height: 11in;
          }
        }
      </style>
    </head>
    <body>
      ${generatePagesHTML(pages, { title, author, includePageNumbers, includeCover })}
    </body>
    </html>
  `

  return html
}

/**
 * Generate template-specific CSS styles
 */
const getTemplateStyles = (template) => {
  const templates = {
    classic: `
      body { font-family: "Times New Roman", "Georgia", serif; }
      h1, h2, h3 { color: #1f2937; }
      .cover-page { background: white; color: #1a1a1a; }
    `,
    modern: `
      body { font-family: "Inter", "Helvetica Neue", sans-serif; }
      h1, h2, h3 { color: #1a202c; }
      .cover-page { background: #fafafa; color: #2d3748; }
    `,
    creative: `
      body { font-family: "Poppins", "Montserrat", sans-serif; }
      h1, h2, h3 { color: white; }
      .cover-page { 
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }
    `
  }
  
  return templates[template] || templates.classic
}

/**
 * Generate HTML for all pages
 */
const generatePagesHTML = (pages, options) => {
  const { title, author, includePageNumbers, includeCover } = options
  
  let html = ''
  let pageNumber = 1

  // Cover page
  if (includeCover) {
    html += `
      <div class="page cover-page">
        <h1 style="font-size: 2.5em; margin-bottom: 1em;">${title}</h1>
        <p style="font-size: 1.2em; margin-bottom: 2em;">by ${author}</p>
        <div style="width: 100px; height: 4px; background: #3b82f6; margin: 0 auto;"></div>
        ${includePageNumbers ? `<div class="page-number">${pageNumber}</div>` : ''}
      </div>
    `
    pageNumber++
  }

  // Content pages
  pages.forEach((page, index) => {
    const isTOC = index === 0 && page.content.includes('Table of Contents')
    const pageClass = isTOC ? 'toc-page' : 'chapter-page'
    
    html += `
      <div class="page ${pageClass}">
        ${page.content}
        ${includePageNumbers ? `<div class="page-number">${pageNumber}</div>` : ''}
      </div>
    `
    pageNumber++
  })

  return html
}

/**
 * Download PDF as HTML file
 */
export const downloadPDF = async (pages, options = {}) => {
  try {
    const html = await generatePDFHTML(pages, options)
    
    // Create blob and download
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `${options.title || 'ebook'}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    URL.revokeObjectURL(url)
    
    return true
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw new Error('Failed to generate PDF')
  }
}

/**
 * Open PDF in new window for printing
 */
export const printPDF = async (pages, options = {}) => {
  try {
    const html = await generatePDFHTML(pages, options)
    
    const printWindow = window.open('', '_blank')
    printWindow.document.write(html)
    printWindow.document.close()
    
    // Wait for content to load, then trigger print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print()
      }, 500)
    }
    
    return true
  } catch (error) {
    console.error('Error opening print dialog:', error)
    throw new Error('Failed to open print dialog')
  }
}

export default {
  generatePDFHTML,
  downloadPDF,
  printPDF
}
