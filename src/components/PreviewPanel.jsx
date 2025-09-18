import React, { useState } from 'react'
import FlipbookPreview from './FlipbookPreview'
import LoadingSkeleton from './LoadingSkeleton'

const PreviewPanel = ({ generatedBook, isGenerating, template = 'classic' }) => {
  const [currentPage, setCurrentPage] = useState(0)
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Preview</h2>
      
      {/* FlipBook Preview Area */}
      <div className="bg-gray-100 rounded-lg p-4 mb-6 min-h-96">
        {isGenerating ? (
          <LoadingSkeleton type="flipbook" className="h-96" />
        ) : generatedBook ? (
          <FlipbookPreview
            pages={generatedBook.pages}
            onPageChange={(pageNumber) => setCurrentPage(pageNumber)}
            className="h-full"
            showControls={true}
            enableKeyboard={true}
            template={template}
          />
        ) : (
          <div className="flex items-center justify-center h-96">
            <div className="text-gray-500 text-center">
              <div className="mb-4">
                <svg className="mx-auto h-16 w-16" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-lg mb-2">FlipBook Preview</p>
              <p className="text-sm">Fill out the form and generate your eBook to see it here</p>
              <div className="mt-4 text-xs text-gray-400">
                📖 Interactive flipbook will appear here
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Book Metadata */}
      {generatedBook && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Book Statistics</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-blue-800">Total Pages:</span>
              <span className="ml-2 text-blue-700">{generatedBook.meta.totalPages}</span>
            </div>
            <div>
              <span className="font-medium text-blue-800">Chapters:</span>
              <span className="ml-2 text-blue-700">{generatedBook.meta.chaptersCount}</span>
            </div>
            <div>
              <span className="font-medium text-blue-800">Word Count:</span>
              <span className="ml-2 text-blue-700">{generatedBook.meta.wordCount.toLocaleString()}</span>
            </div>
            <div>
              <span className="font-medium text-blue-800">Status:</span>
              <span className="ml-2 text-green-700">✓ Generated</span>
            </div>
          </div>
        </div>
      )}

      {/* Export Options */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
            Export PDF
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
            Share Link
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
            Download HTML
          </button>
          <button className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm">
            Embed Code
          </button>
        </div>
      </div>

      {/* Animation Preview Placeholder */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          🎬 TODO: Add framer-motion page transition animations
        </p>
      </div>
    </div>
  )
}

export default PreviewPanel
