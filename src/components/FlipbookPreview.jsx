import React, { useState, useEffect, useRef } from 'react'
import HTMLFlipBook from 'react-pageflip'
import { getTemplate } from '../styles/templates'
import { downloadPDF, printPDF } from '../utils/pdfGenerator'
import InteractiveButton from './InteractiveButton'
import ErrorBanner from './ErrorBanner'
import { useEffect, useState } from "react";

/**
 * FlipbookPreview Component
 * 
 * A flipbook component using react-pageflip for interactive page turning.
 * 
 * @param {Object} props - Component props
 * @param {Array} props.pages - Array of page objects with type and content
 * @param {string} props.pages[].type - Page type: 'html' or 'image'
 * @param {string} props.pages[].content - Page content (HTML string or image URL)
 * @param {Function} [props.onPageChange] - Callback when page changes
 * @param {number} [props.onPageChange.pageNumber] - Current page number (0-based)
 * @param {string} [props.className] - Additional CSS classes
 * @param {boolean} [props.showControls=true] - Whether to show navigation controls
 * @param {boolean} [props.enableKeyboard=true] - Whether to enable keyboard navigation
 * @param {string} [props.template='classic'] - Template name for styling
 */
const FlipbookPreview = ({ 
  pages = [], 
  onPageChange, 
  className = '',
  showControls = true,
  enableKeyboard = true,
  template = 'classic'
}) => {
  const [currentPage, setCurrentPage] = useState(0)
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const [pdfError, setPdfError] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const flipBookRef = useRef(null)

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
    if (onPageChange) {
      onPageChange(pageNumber)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    if (!enableKeyboard) return

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' && currentPage > 0) {
        e.preventDefault()
        flipBookRef.current?.pageFlip().flipPrev()
      } else if (e.key === 'ArrowRight' && currentPage < pages.length - 1) {
        e.preventDefault()
        flipBookRef.current?.pageFlip().flipNext()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [currentPage, pages.length, enableKeyboard])

  // Get template styles
  const templateData = getTemplate(template) || getTemplate('classic')

  // Handle PDF generation
  const handleDownloadPDF = async () => {
    setIsGeneratingPDF(true)
    setPdfError(null)
    
    try {
      await downloadPDF(pages, {
        title: 'Generated eBook',
        author: 'Unknown Author',
        template: template
      })
    } catch (error) {
      setPdfError('Failed to generate PDF. Please try again.')
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  const handlePrintPDF = async () => {
    setIsGeneratingPDF(true)
    setPdfError(null)
    
    try {
      await printPDF(pages, {
        title: 'Generated eBook',
        author: 'Unknown Author',
        template: template
      })
    } catch (error) {
      setPdfError('Failed to open print dialog. Please try again.')
    } finally {
      setIsGeneratingPDF(false)
    }
  }
  
  // Render individual page
  const renderPage = (page, index) => {
    const pageStyle = {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: templateData.variables['--page-bg'],
      color: templateData.variables['--text-color'],
      fontFamily: templateData.variables['--font-family'],
      border: `1px solid ${templateData.variables['--border-color']}`,
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: templateData.variables['--page-shadow'],
      padding: templateData.variables['--padding'],
      fontSize: templateData.variables['--font-size-base'],
      lineHeight: templateData.variables['--line-height']
    }

    if (page.type === 'image') {
      return (
        <div key={index} style={pageStyle}>
          <img 
            src={page.content} 
            alt={`Page ${index + 1}`}
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain'
            }}
          />
        </div>
      )
    } else {
      return (
        <div 
          key={index} 
          style={pageStyle}
          className="template-page"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      )
    }
  }

  // Navigation controls
  const Controls = () => {
    if (!showControls) return null

    return (
      <div className="flex items-center justify-between mt-4 px-4">
        <button
          onClick={() => flipBookRef.current?.pageFlip().flipPrev()}
          disabled={currentPage === 0}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            Page {currentPage + 1} of {pages.length}
          </span>
          <div className="flex space-x-1">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => flipBookRef.current?.pageFlip().flip(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentPage ? 'bg-blue-600' : 'bg-gray-300'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => flipBookRef.current?.pageFlip().flipNext()}
          disabled={currentPage === pages.length - 1}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          Next
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    )
  }

  // Empty state
  if (!pages || pages.length === 0) {
    return (
      <div className={`bg-gray-100 rounded-lg p-8 text-center ${className}`}>
        <div className="text-gray-500">
          <svg className="mx-auto h-16 w-16 mb-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-lg mb-2">No pages to display</p>
          <p className="text-sm">Generate an eBook to see the flipbook preview</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`flipbook-container ${className}`}>
      {/* Flipbook */}
      <div 
        className="flipbook-wrapper"
        role="application"
        aria-label="Interactive flipbook"
        aria-live="polite"
        aria-atomic="true"
      >
        <HTMLFlipBook
          ref={flipBookRef}
          width={400}
          height={500}
          size="stretch"
          minWidth={300}
          maxWidth={500}
          minHeight={400}
          maxHeight={600}
          maxShadowOpacity={0.5}
          showCover={true}
          mobileScrollSupport={true}
          onFlip={(e) => handlePageChange(e.data)}
          className="flipbook"
          style={{
            margin: '0 auto'
          }}
        >
          {pages.map((page, index) => (
            <div key={index} className="page">
              {renderPage(page, index)}
            </div>
          ))}
        </HTMLFlipBook>
      </div>

      {/* Controls */}
      <Controls />

      {/* Keyboard instructions */}
      {enableKeyboard && (
        <div className="mt-2 text-center">
          <p className="text-xs text-gray-500">
            Use ← → arrow keys to navigate pages
          </p>
        </div>
      )}

      {/* PDF Download Section */}
      {pages.length > 0 && (
        <div className="mt-6 border-t pt-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <InteractiveButton
              onClick={handleDownloadPDF}
              loading={isGeneratingPDF}
              variant="success"
              size="small"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </InteractiveButton>
            
            <InteractiveButton
              onClick={handlePrintPDF}
              loading={isGeneratingPDF}
              variant="secondary"
              size="small"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </InteractiveButton>
          </div>
          
          {pdfError && (
            <div className="mt-3">
              <ErrorBanner
                message={pdfError}
                type="error"
                onDismiss={() => setPdfError(null)}
              />
            </div>
          )}
          
          <p className="text-xs text-gray-500 text-center mt-2">
            Downloads as printable HTML file
          </p>
        </div>
      )}
    </div>
  )
}

export default FlipbookPreview
