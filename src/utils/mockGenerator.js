/**
 * Mock eBook Generator
 * 
 * Simulates eBook generation with realistic content including cover page,
 * table of contents, and sample chapters.
 * 
 * @param {Object} params - Generation parameters
 * @param {string} params.title - Book title
 * @param {string} params.author - Author name
 * @param {string} params.idea - Book idea/description
 * @param {string} params.tone - Writing tone
 * @param {string} params.wordCount - Target word count range
 * @param {string|null} params.coverDataUrl - Cover image data URL
 * @param {boolean} [params.renderAsImages=false] - Whether to render HTML as images
 * @returns {Promise<Object>} Generated book data
 */

const generateMockEBook = async ({ 
  title, 
  author, 
  idea, 
  tone, 
  wordCount, 
  coverDataUrl,
  renderAsImages = false 
}) => {
  // Simulate processing time (2-4 seconds)
  const processingTime = 2000 + Math.random() * 2000
  await new Promise(resolve => setTimeout(resolve, processingTime))

  // Generate realistic content based on parameters
  const chapters = generateChapters(idea, tone, wordCount)
  const pages = []

  // 1. Cover Page
  pages.push({
    type: 'html',
    content: generateCoverPage(title, author, coverDataUrl)
  })

  // 2. Table of Contents
  pages.push({
    type: 'html',
    content: generateTableOfContents(chapters)
  })

  // 3. Chapter Pages
  chapters.forEach((chapter, index) => {
    pages.push({
      type: 'html',
      content: generateChapterPage(chapter, index + 1)
    })
  })

  // Convert HTML to images if requested
  if (renderAsImages) {
    const imagePages = await Promise.all(
      pages.map(async (page) => {
        if (page.type === 'html') {
          return {
            type: 'image',
            content: await htmlToDataURL(page.content)
          }
        }
        return page
      })
    )
    return {
      pages: imagePages,
      meta: {
        wordCount: calculateWordCount(pages),
        chaptersCount: chapters.length,
        totalPages: pages.length
      }
    }
  }

  return {
    pages,
    meta: {
      wordCount: calculateWordCount(pages),
      chaptersCount: chapters.length,
      totalPages: pages.length
    }
  }
}

// Generate cover page HTML
const generateCoverPage = (title, author, coverDataUrl) => {
  const coverImage = coverDataUrl 
    ? `<img src="${coverDataUrl}" alt="Book Cover" class="w-full h-64 object-cover rounded-lg mb-6" />`
    : '<div class="w-full h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-6 flex items-center justify-center text-white text-2xl font-bold">📖</div>'

  return `
    <div class="min-h-screen bg-white p-8 flex flex-col items-center justify-center text-center">
      ${coverImage}
      <h1 class="text-4xl font-bold text-gray-900 mb-4">${title}</h1>
      <p class="text-xl text-gray-600 mb-8">by ${author || 'Anonymous Author'}</p>
      <div class="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
    </div>
  `
}

// Generate table of contents
const generateTableOfContents = (chapters) => {
  const tocItems = chapters.map((chapter, index) => 
    `<li class="py-2 border-b border-gray-200 last:border-b-0">
      <a href="#chapter-${index + 1}" class="text-blue-600 hover:text-blue-800">
        Chapter ${index + 1}: ${chapter.title}
      </a>
    </li>`
  ).join('')

  return `
    <div class="min-h-screen bg-white p-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8 text-center">Table of Contents</h1>
      <div class="max-w-2xl mx-auto">
        <ul class="space-y-2">
          ${tocItems}
        </ul>
        <div class="mt-8 pt-8 border-t border-gray-300">
          <p class="text-sm text-gray-500 text-center">
            Generated on ${new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  `
}

// Generate chapter content
const generateChapters = (idea, tone, wordCount) => {
  const chapterTitles = [
    "The Beginning",
    "Rising Action", 
    "The Turning Point",
    "Climax and Resolution",
    "Epilogue"
  ]

  return chapterTitles.map((title, index) => ({
    title,
    content: generateChapterContent(idea, tone, index)
  }))
}

// Generate chapter content based on tone and idea
const generateChapterContent = (idea, tone, chapterIndex) => {
  const toneStyles = {
    professional: "formal and structured",
    casual: "conversational and relaxed", 
    academic: "scholarly and analytical",
    humorous: "light-hearted and witty",
    inspirational: "motivational and uplifting",
    dramatic: "intense and emotional",
    conversational: "friendly and approachable"
  }

  const toneStyle = toneStyles[tone] || "clear and engaging"

  const sampleContent = {
    0: `This chapter introduces the main concept of ${idea}. We begin our journey with a ${toneStyle} approach, setting the foundation for what's to come.`,
    1: `As we delve deeper into ${idea}, the narrative develops with increasing complexity. The ${toneStyle} tone helps guide readers through the evolving storyline.`,
    2: `At this crucial juncture, ${idea} reaches a pivotal moment. The ${toneStyle} presentation ensures readers remain engaged with the unfolding events.`,
    3: `The climax of our exploration of ${idea} brings together all the elements we've discussed. The ${toneStyle} approach maintains reader interest through this critical section.`,
    4: `In conclusion, ${idea} has been thoroughly examined through a ${toneStyle} lens. This final chapter ties together all the themes and provides closure.`
  }

  return sampleContent[chapterIndex] || `Chapter content about ${idea} written in a ${toneStyle} style.`
}

// Generate chapter page HTML
const generateChapterPage = (chapter, chapterNumber) => {
  return `
    <div class="min-h-screen bg-white p-8">
      <div class="max-w-4xl mx-auto">
        <h1 id="chapter-${chapterNumber}" class="text-3xl font-bold text-gray-900 mb-6 text-center">
          Chapter ${chapterNumber}
        </h1>
        <h2 class="text-xl font-semibold text-gray-700 mb-4 text-center">
          ${chapter.title}
        </h2>
        <div class="prose prose-lg max-w-none">
          <p class="text-gray-800 leading-relaxed mb-4">
            ${chapter.content}
          </p>
          <p class="text-gray-800 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <p class="text-gray-800 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
        <div class="mt-8 pt-4 border-t border-gray-200 text-center">
          <span class="text-sm text-gray-500">Page ${chapterNumber + 1}</span>
        </div>
      </div>
    </div>
  `
}

// Calculate approximate word count
const calculateWordCount = (pages) => {
  return pages.reduce((total, page) => {
    if (page.type === 'html') {
      // Remove HTML tags and count words
      const textContent = page.content.replace(/<[^>]*>/g, ' ')
      const words = textContent.split(/\s+/).filter(word => word.length > 0)
      return total + words.length
    }
    return total
  }, 0)
}

// Convert HTML to data URL (simplified implementation)
const htmlToDataURL = async (htmlContent) => {
  // In a real implementation, you would use a library like html2canvas
  // For this mock, we'll create a simple placeholder
  return new Promise((resolve) => {
    setTimeout(() => {
      // Create a simple canvas-based image representation
      const canvas = document.createElement('canvas')
      canvas.width = 800
      canvas.height = 1000
      const ctx = canvas.getContext('2d')
      
      // Fill with a gradient background
      const gradient = ctx.createLinearGradient(0, 0, 800, 1000)
      gradient.addColorStop(0, '#f8fafc')
      gradient.addColorStop(1, '#e2e8f0')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 800, 1000)
      
      // Add some text
      ctx.fillStyle = '#1f2937'
      ctx.font = '24px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Generated Page', 400, 500)
      
      resolve(canvas.toDataURL('image/png'))
    }, 100)
  })
}

// Export the main function
export default generateMockEBook

// Export utility functions for testing
export {
  generateCoverPage,
  generateTableOfContents,
  generateChapters,
  generateChapterPage,
  calculateWordCount,
  htmlToDataURL
}
