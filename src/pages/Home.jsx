import React, { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import FormPanel from '../components/FormPanel'
import PreviewPanel from '../components/PreviewPanel'
import BookForm from '../components/BookForm'
import generateMockEBook from '../utils/mockGenerator'

const Home = () => {
  const [generatedBook, setGeneratedBook] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState('classic')

  // Handle form submission
  const handleGenerateEBook = async (formData) => {
    console.log('Generating eBook with data:', formData)
    
    setIsGenerating(true)
    setGeneratedBook(null)
    
    try {
      // Generate mock eBook
      const bookData = await generateMockEBook({
        title: formData.title,
        author: formData.author,
        idea: formData.idea,
        tone: formData.tone,
        wordCount: formData.wordCount,
        coverDataUrl: formData.coverDataURL,
        renderAsImages: false // Set to true to render HTML as images
      })
      
      console.log('Generated book data:', bookData)
      setGeneratedBook(bookData)
      setSelectedTemplate(formData.template)
      
    } catch (error) {
      console.error('Error generating eBook:', error)
      alert('Error generating eBook. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Main Content - Two Column Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Book Form */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Your eBook</h2>
              <BookForm 
                onGenerate={handleGenerateEBook} 
                isGenerating={isGenerating}
              />
            </div>
          </div>
          
          {/* Right Column - Preview Panel */}
          <div className="order-1 lg:order-2">
            <PreviewPanel 
              generatedBook={generatedBook}
              isGenerating={isGenerating}
              template={selectedTemplate}
            />
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 FlipBook Creator. Built with React, Vite, and Tailwind CSS.
          </p>
          <div className="mt-4 text-sm text-gray-500">
            <span className="mr-4">📖 react-pageflip</span>
            <span className="mr-4">🎬 framer-motion</span>
            <span className="mr-4">📁 react-dropzone</span>
            <span>🎭 react-lottie-player</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
