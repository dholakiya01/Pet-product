'use client';
import React, { useState } from 'react';
import { 
  Images, 
  Heart, 
  Eye, 
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter,
  Share2,
  Grid3x3,
  LayoutGrid,
  Camera,
  Users,
  Award,
  Sparkles
} from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [viewMode, setViewMode] = useState('masonry'); // 'masonry' or 'grid'
  const [likedImages, setLikedImages] = useState({});

  const categories = [
    { id: 'all', name: 'All Photos', icon: LayoutGrid },
    { id: 'happy-customers', name: 'Happy Customers', icon: Users },
    { id: 'our-work', name: 'Our Work', icon: Award },
    { id: 'events', name: 'Events & Workshops', icon: Camera },
    { id: 'behind-scenes', name: 'Behind The Scenes', icon: Sparkles }
  ];

  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=600&fit=crop&q=80',
      title: 'Happy Dog & Cat Together',
      category: 'happy-customers',
      likes: 234,
      views: 1200,
      description: 'Our furry friends enjoying quality time together',
      size: 'large'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=800&fit=crop&q=80',
      title: 'Grooming Session',
      category: 'our-work',
      likes: 189,
      views: 890,
      description: 'Professional grooming services for your beloved pets',
      size: 'tall'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=600&h=600&fit=crop&q=80',
      title: 'Customer Pet Portrait',
      category: 'happy-customers',
      likes: 312,
      views: 1450,
      description: 'Beautiful portrait of a happy customer',
      size: 'medium'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=500&fit=crop&q=80',
      title: 'Training Workshop',
      category: 'events',
      likes: 267,
      views: 1100,
      description: 'Monthly pet training workshop for new owners',
      size: 'wide'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop&q=80',
      title: 'Playful Puppy',
      category: 'happy-customers',
      likes: 445,
      views: 2100,
      description: 'Energetic puppy having fun at our store',
      size: 'medium'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=800&fit=crop&q=80',
      title: 'Cat Care Services',
      category: 'our-work',
      likes: 198,
      views: 950,
      description: 'Premium cat care and wellness checkup',
      size: 'tall'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=600&fit=crop&q=80',
      title: 'New Arrival',
      category: 'happy-customers',
      likes: 356,
      views: 1680,
      description: 'Customer with their new furry family member',
      size: 'medium'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=800&h=500&fit=crop&q=80',
      title: 'Store Interior',
      category: 'behind-scenes',
      likes: 123,
      views: 780,
      description: 'A glimpse of our modern pet store',
      size: 'wide'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=600&h=600&fit=crop&q=80',
      title: 'Pet Birthday Party',
      category: 'events',
      likes: 389,
      views: 1890,
      description: 'Celebrating special moments with our pet community',
      size: 'medium'
    },
    {
      id: 10,
      url: 'https://images.unsplash.com/photo-1683911808974-71148d22cafe?w=600&h=800&fit=crop&q=80',
      title: 'Cat Adoption Day',
      category: 'events',
      likes: 278,
      views: 1340,
      description: 'Community cat adoption event at our store',
      size: 'tall'
    },
    {
      id: 11,
      url: 'https://images.unsplash.com/photo-1591871937573-74dbba515c4c?w=600&h=600&fit=crop&q=80',
      title: 'Product Display',
      category: 'behind-scenes',
      likes: 156,
      views: 890,
      description: 'Our carefully curated product collection',
      size: 'medium'
    },
    {
      id: 12,
      url: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=500&fit=crop&q=80',
      title: 'Team with Pets',
      category: 'behind-scenes',
      likes: 412,
      views: 2050,
      description: 'Our dedicated team loves what they do',
      size: 'wide'
    }
  ];

  const stats = [
    { icon: Images, value: '500+', label: 'Photos Shared' },
    { icon: Heart, value: '10K+', label: 'Likes Received' },
    { icon: Users, value: '2K+', label: 'Happy Customers' },
    { icon: Award, value: '50+', label: 'Events Hosted' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const toggleLike = (imageId) => {
    setLikedImages(prev => ({
      ...prev,
      [imageId]: !prev[imageId]
    }));
  };

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredImages.length 
      : (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <div className="relative bg-green py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-cream rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-lightGreen rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-cream rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-cream text-green px-6 py-3 rounded-full text-sm font-semibold mb-6">
            <Camera size={20} />
            Our Gallery
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-light mb-6">
            Capturing Precious
            <span className="block mt-2">Pet Moments</span>
          </h1>
          <p className="text-xl text-light max-w-2xl mx-auto opacity-90">
            Explore our collection of happy pets, amazing services, and memorable events from our PawsHub community
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-cream rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                  style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards` }}
                >
                  <div className="w-14 h-14 bg-lightGreen rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <IconComponent size={28} className="text-green" />
                  </div>
                  <div className="text-3xl font-bold text-green mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-black opacity-70">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter & View Toggle */}
      <div className="sticky top-0 z-40 bg-cream shadow-md py-4 px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Category Filter */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide w-full sm:w-auto">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-green text-light shadow-lg scale-105'
                        : 'bg-light text-black hover:bg-lightGreen'
                    }`}
                  >
                    <IconComponent size={18} />
                    <span className="hidden sm:inline">{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-light rounded-full p-1">
              <button
                onClick={() => setViewMode('masonry')}
                className={`p-2 rounded-full transition-all ${
                  viewMode === 'masonry' ? 'bg-green text-light' : 'text-black hover:bg-lightGreen'
                }`}
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-all ${
                  viewMode === 'grid' ? 'bg-green text-light' : 'text-black hover:bg-lightGreen'
                }`}
              >
                <Grid3x3 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className={`${
          viewMode === 'masonry' 
            ? 'columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6' 
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
        }`}>
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                viewMode === 'masonry' ? 'break-inside-avoid' : ''
              }`}
              onClick={() => openLightbox(image)}
              style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.05}s backwards` }}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <h3 className="text-light font-bold text-lg mb-2">{image.title}</h3>
                  <p className="text-light/90 text-sm mb-3">{image.description}</p>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(image.id);
                        }}
                        className="flex items-center gap-1 text-light hover:scale-110 transition-transform"
                      >
                        <Heart
                          size={18}
                          className={likedImages[image.id] ? 'fill-red-500 text-red-500' : ''}
                        />
                        <span className="text-sm">{likedImages[image.id] ? image.likes + 1 : image.likes}</span>
                      </button>
                      <div className="flex items-center gap-1 text-light">
                        <Eye size={18} />
                        <span className="text-sm">{image.views}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 bg-light/20 backdrop-blur-sm rounded-full hover:bg-light/30 transition-all"
                    >
                      <Share2 size={16} className="text-light" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <Images size={64} className="text-green mx-auto mb-4 opacity-50" />
            <p className="text-black text-lg opacity-70">No images found in this category.</p>
          </div>
        )}
      </div>

      {/* Social Media CTA */}
      <div className="bg-green py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-light mb-4">
            Share Your Pet Moments With Us!
          </h2>
          <p className="text-light/90 text-lg mb-8">
            Tag us on social media and get featured in our gallery
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="flex items-center gap-2 bg-light text-green px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105">
              <Instagram size={20} />
              @pawshub
            </button>
            <button className="flex items-center gap-2 bg-light text-green px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105">
              <Facebook size={20} />
              PawsHub
            </button>
            <button className="flex items-center gap-2 bg-light text-green px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105">
              <Twitter size={20} />
              @pawshub
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-3 bg-cream rounded-full hover:bg-lightGreen transition-all z-10"
          >
            <X size={24} className="text-black" />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={() => navigateImage('prev')}
            className="absolute left-4 p-3 bg-cream rounded-full hover:bg-lightGreen transition-all z-10"
          >
            <ChevronLeft size={24} className="text-black" />
          </button>
          <button
            onClick={() => navigateImage('next')}
            className="absolute right-4 p-3 bg-cream rounded-full hover:bg-lightGreen transition-all z-10"
          >
            <ChevronRight size={24} className="text-black" />
          </button>

          {/* Image Container */}
          <div className="max-w-5xl max-h-[80vh] relative">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-2xl"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 rounded-b-2xl">
              <h3 className="text-light font-bold text-2xl mb-2">{selectedImage.title}</h3>
              <p className="text-light/90 mb-4">{selectedImage.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-light">
                  <div className="flex items-center gap-2">
                    <Heart size={20} className={likedImages[selectedImage.id] ? 'fill-red-500 text-red-500' : ''} />
                    <span>{likedImages[selectedImage.id] ? selectedImage.likes + 1 : selectedImage.likes}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye size={20} />
                    <span>{selectedImage.views}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}