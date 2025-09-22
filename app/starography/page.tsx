"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowDown, ArrowLeft, ArrowRight, X } from "lucide-react"

// Custom Navbar specifically for Starography page (Original Dark Theme)
const StarographyNavbar = () => {
  return (
    // Reverted to original styles
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold font-cinzel text-red-700 flex items-center">
              <img
                src="https://i.ibb.co/tphm5gmW/Screenshot-2025-05-03-010020.png"
                alt="Kalakaar Logo"
                className="h-12 w-auto mr-2"
              />
              {/* Reverted: Added back the original empty span */}
              <span className="text-gray-300"></span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/"
              // Reverted to original styles
              className="font-cinzel text-gray-300 hover:text-red-700 transition-colors duration-300 px-3 py-2 text-sm"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

// CategoryImage Component (Light Theme - No changes from previous step)
const CategoryImage = ({ title, subtitle, imageSrc, onClick }) => {
  return (
    <div className="w-full cursor-pointer group mb-8" onClick={onClick}>
      <div
        className="mx-auto overflow-hidden rounded-lg shadow-lg"
        style={{ height: "350px", width: "100%", maxWidth: "800px" }}
      >
        <img
          src={imageSrc || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
        />
      </div>
      <div className="text-center px-6 py-4">
        <h2 className="text-2xl font-bold mb-2 text-black tracking-tighter">{title}</h2> {/* Light theme text */}
        <p className="text-sm text-gray-600 mb-2 max-w-lg mx-auto">{subtitle}</p> {/* Light theme text */}
        <ArrowDown className="text-black mx-auto" size={16} /> {/* Light theme icon */}
      </div>
    </div>
  )
}

// GalleryImage Component (Light Theme - No changes from previous step)
const GalleryImage = ({ image, onClick }) => {
  return (
    <div className="group cursor-pointer" onClick={() => onClick(image)}>
      <div className="relative overflow-hidden rounded-lg shadow-md border border-gray-100">
        <div className="absolute inset-0 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center"> {/* Light overlay bg */}
          <p className="text-black text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform"> {/* Light theme text */}
            {image.subtitle || "View larger"}
          </p>
        </div>
        <img
          src={image.src || "/placeholder.svg"}
          alt={image.title || "Gallery image"}
          className="w-full aspect-square object-cover transition-all duration-500 group-hover:scale-105"
        />
      </div>
      {image.title && <h3 className="text-sm font-medium mt-2 text-black">{image.title}</h3>} {/* Light theme text */}
    </div>
  )
}

// ImageModal Component (Light Theme - No changes from previous step)
const ImageModal = ({ image, isOpen, onClose, onPrev, onNext, hasNext, hasPrev }) => {
  if (!isOpen || !image) return null

  return (
    <div className="fixed inset-0 bg-white/95 z-50 flex items-center justify-center p-4"> {/* Light background */}
      <div className="relative w-full max-w-4xl">
        <button onClick={onClose} className="absolute -top-10 right-0 text-black" aria-label="Close"> {/* Light theme icon */}
          <X size={24} />
        </button>

        <div className="relative">
          <img
            src={image.src || "/placeholder.svg"}
            alt={image.title || "Full size image"}
            className="w-full h-auto max-h-[80vh] object-contain"
          />

          {hasPrev && (
            <button
              onClick={onPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-200/50 p-2 rounded-full text-black hover:bg-gray-300/80 transition-colors" // Light theme controls
              aria-label="Previous image"
            >
              <ArrowLeft size={24} />
            </button>
          )}

          {hasNext && (
            <button
              onClick={onNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-200/50 p-2 rounded-full text-black hover:bg-gray-300/80 transition-colors" // Light theme controls
              aria-label="Next image"
            >
              <ArrowRight size={24} />
            </button>
          )}
        </div>

        {(image.title || image.subtitle) && (
          <div className="text-black text-center mt-4"> {/* Light theme text */}
            {image.title && <h3 className="text-lg font-medium">{image.title}</h3>}
            {image.subtitle && <p className="text-sm text-gray-600">{image.subtitle}</p>} {/* Light theme text */}
          </div>
        )}
      </div>
    </div>
  )
}

// categoryData remains the same
const categoryData = [
    {
    title: "Tranquil Reflections",
    subtitle:
      "The Swan Pond Series: A serene visual journey through still waters, graceful swans, and quiet natural beauty captured at golden hours.",
    image: "https://i.ibb.co/pjRnhqwG/DSC3264.jpg",
    images: [
      { src: "https://i.ibb.co/Vcdpcwmv/DSC3274-1.jpg" },
      { src: "https://i.ibb.co/xSg5rY5c/DSC3253-2.jpg" },
      { src: "https://i.ibb.co/JWGX7YKq/DSC3272.jpg" },
      { src: "https://i.ibb.co/5xXXYL22/DSC3161.jpg" },
      { src: "https://i.ibb.co/5WCd81zY/DSC3254.jpg" },
      { src: "https://i.ibb.co/VYLrCbjn/DSC3262.jpg" },
      { src: "https://i.ibb.co/zhDFbBZX/DSC3266.jpg" },
      { src: "https://i.ibb.co/Lh1hGTx9/DSC3265.jpg" },
      { src: "https://i.ibb.co/8gTRhF16/DSC3182.jpg" },
      { src: "https://i.ibb.co/spQPkHGv/DSC3183.jpg" },
      { src: "https://i.ibb.co/nNxNLRKN/DSC3253.jpg" },
      { src: "https://i.ibb.co/whm64wds/DSC3191.jpg" },
      { src: "https://i.ibb.co/sv99drk1/DSC3190.jpg" },
      { src: "https://i.ibb.co/TBXVzSFS/DSC3160.jpg" },
      { src: "https://i.ibb.co/RkMsMdT4/DSC3359.jpg" },
      { src: "https://i.ibb.co/hFL9bnNj/DSC3281.jpg" },
    ],
  },
  {
    title: "Desert Echoes",
    subtitle:
      "Streets, Sand & Stories: A visual odyssey through Rajasthan's vibrant streets, golden dunes, and the soul of its heritage.",
    image: "https://i.ibb.co/Z1JN3xN1/DSC08985.jpg",
    images: [
      { src: "https://i.ibb.co/mFywshq3/DSC08987.jpg" },
      { src: "https://i.ibb.co/ZRH7x651/DSC08986.jpg" },
      { src: "https://i.ibb.co/Z1JN3xN1/DSC08985.jpg" },
      { src: "https://i.ibb.co/pv5M0XQd/DSC1596.jpg" },
      { src: "https://i.ibb.co/fYH8XZq8/IMG20241202133715.jpg" },
    ],
  },
  {
    title: "Live in the Haze",
    subtitle:
      "Concert Moments: This collection focuses on moody, dynamic shots from a concert with smokey lighting and intense atmosphere.",
    image: "https://i.ibb.co/NgMNty76/rockstart.jpg",
    images: [
      { src: "https://i.ibb.co/NgMNty76/rockstart.jpg" },
      { src: "https://i.ibb.co/s9sw4nMB/DSC7935c.jpg" },
      { src: "https://i.ibb.co/6J7814Pt/DSC7919x.jpg" },
    ],
  },
  {
    title: "Raw, Real, and Unrehearsed",
    subtitle:
      "Life as it happens: An intimate lens on spontaneity, where stories unfold in glances, gestures, and genuine connections.",
    image: "https://i.ibb.co/9mkjb0Vd/DSC0095.jpg",
    images: [
      { src: "https://i.ibb.co/nNBpVBtw/DSC0587-1.jpg" },
      { src: "https://i.ibb.co/9mkjb0Vd/DSC0095.jpg" },
      { src: "https://i.ibb.co/fYH8XZq8/IMG20241202133715.jpg" },
      { src: "https://i.ibb.co/C5vVfBDM/Snapchat-2130525617.jpg" },
      { src: "https://i.ibb.co/Gv8w48Sf/IMG20241122113626.jpg" },
      { src: "https://i.ibb.co/2YHtx0zv/IMG-8210-1.jpg" },
      { src: "https://i.ibb.co/d0kyJpkS/DSC08997-2.jpg" },
    ],
  },
]


export default function PhotographyPortfolio() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [selectedImage, setSelectedImage] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Modal functions remain the same
  const openModal = (image) => {
    const currentCategoryImages = categoryData[activeCategory]?.images || [];
    const index = currentCategoryImages.findIndex((img) => img.src === image.src);
    if (index !== -1) {
        setCurrentImageIndex(index);
        setSelectedImage(image);
        setModalOpen(true);
    }
  }

  const closeModal = () => {
    setModalOpen(false)
    setTimeout(() => setSelectedImage(null), 300);
  }

  const goToNextImage = () => {
    const currentCategoryImages = categoryData[activeCategory]?.images || [];
    if (currentCategoryImages.length === 0) return;
    const nextIndex = (currentImageIndex + 1) % currentCategoryImages.length
    setCurrentImageIndex(nextIndex)
    setSelectedImage(currentCategoryImages[nextIndex])
  }

  const goToPrevImage = () => {
    const currentCategoryImages = categoryData[activeCategory]?.images || [];
    if (currentCategoryImages.length === 0) return;
    const prevIndex = (currentImageIndex - 1 + currentCategoryImages.length) % currentCategoryImages.length
    setCurrentImageIndex(prevIndex)
    setSelectedImage(currentCategoryImages[prevIndex])
  }

  const currentCategory = categoryData[activeCategory] || categoryData[0];
  const currentImages = currentCategory.images || [];

  return (
    // Main background is white, text is black
    <div className="bg-white text-black min-h-screen">
      {/* Original Dark Navbar */}
      <StarographyNavbar />

      {/* Header with Logo (Light Theme) */}
      {/* Added pt-16 to header container to account for fixed navbar height */}
      <header className="pt-24 pb-8 text-center"> {/* pt-24 = pt-16 (navbar height) + pb-8 */}
        <img
          src="https://i.ibb.co/nSxvG5Y/IMG-20250501-170701-110-1.webp"
          alt="Starography Logo"
          className="h-16 mb-6 mx-auto opacity-90"
        />
        <h1 className="text-3xl font-bold mb-2 font-cinzel text-black">STAROGRAPHY</h1> {/* Light theme text */}
        <p className="text-gray-600 max-w-2xl mx-auto px-4"> {/* Light theme text */}
          A visual journey through moments captured in time, where light and shadow tell stories beyond words.
        </p>
      </header>

      {/* Category Navigation (Light Theme) */}
      <div className="flex justify-center gap-3 mb-12 px-4 flex-wrap">
        {categoryData.map((category, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(idx)}
            className={`px-4 py-2 text-sm rounded-md transition-colors ${
              activeCategory === idx
                ? "bg-red-700 text-white" // Active state
                : "bg-gray-200 text-gray-800 hover:bg-gray-300" // Inactive state (Light theme)
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Category Hero (Light Theme) */}
      <div className="container mx-auto px-4 max-w-6xl">
        <CategoryImage
          title={currentCategory.title}
          subtitle={currentCategory.subtitle}
          imageSrc={currentCategory.image}
          onClick={() => {}}
        />

        {/* Gallery (Light Theme) */}
        <div className="py-6 px-2 mb-16">
          <h3 className="text-2xl font-bold mb-8 text-black font-cinzel">{currentCategory.title}</h3> {/* Light theme text */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentImages.map((image, idx) => (
              <GalleryImage key={idx} image={image} onClick={openModal} />
            ))}
          </div>
        </div>
      </div>

      {/* About section (Light Theme) */}
      <div className="container mx-auto px-4 max-w-6xl py-16 mt-12 bg-gray-100 rounded-lg"> {/* Light theme background */}
        <div className="flex flex-col md:flex-row items-start gap-12">
          <div className="md:w-1/2">
            <h2 className="text-2xl font-bold mb-6 text-black font-cinzel">About the Photographer</h2> {/* Light theme text */}
            <p className="text-gray-700 leading-relaxed mb-4"> {/* Light theme text */}
              Hi, I’m Arjit Bhargava, a professional photographer with a deep passion for visual storytelling. My journey in photography began alongside my work in visual effects and filmmaking, allowing me to develop a sharp eye for detail, composition, and emotion. Holding a professional diploma in photography, I’ve had the opportunity to explore diverse styles and subjects, and my work has been recognized through several national-level photography awards.
            </p>
            <p className="text-gray-700 leading-relaxed"> {/* Light theme text */}
              What sets my photography apart is the way I blend narrative depth with aesthetic precision. Whether it’s capturing candid moments, staged portraits, or conceptual shoots, I strive to tell a story through every frame. My experience across visual mediums helps me bring a cinematic quality to still images, making each photograph not just a picture, but a powerful visual experience.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://i.ibb.co/qMJWwydT/IMG-20250331-004926.jpg"
              alt="Arjit Bhargava"
              className="w-full h-auto rounded-lg shadow-lg"
              style={{ maxWidth: "640px", maxHeight: "960px" }}
            />
          </div>
        </div>
      </div>

      {/* Spacer at the bottom */}
      <div className="h-16"></div>

      {/* Image Modal (Light Theme) */}
      <ImageModal
        image={selectedImage}
        isOpen={modalOpen}
        onClose={closeModal}
        onNext={goToNextImage}
        onPrev={goToPrevImage}
        hasNext={currentImages.length > 1}
        hasPrev={currentImages.length > 1}
      />
    </div>
  )
}
