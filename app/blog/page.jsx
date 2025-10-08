'use client'
import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Tag, 
  ArrowRight, 
  Search,
  Heart,
  MessageCircle,
  Share2,
  Play,
  TrendingUp,
  BookOpen,
  Filter
} from 'lucide-react';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedPosts, setLikedPosts] = useState({});

  const categories = [
    { id: 'all', name: 'All Posts', count: 12 },
    { id: 'health', name: 'Pet Health', count: 4 },
    { id: 'nutrition', name: 'Nutrition', count: 3 },
    { id: 'training', name: 'Training Tips', count: 3 },
    { id: 'lifestyle', name: 'Pet Lifestyle', count: 2 }
  ];

  const featuredVideos = [
    {
      id: 1,
      title: 'Complete Guide to Pet Nutrition',
      thumbnail: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=400&fit=crop&q=80',
      duration: '12:45',
      views: '25K',
      author: 'Dr. Sarah Mitchell'
    },
    {
      id: 2,
      title: 'Training Your New Puppy: First Steps',
      thumbnail: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80',
      duration: '8:30',
      views: '18K',
      author: 'John Trainer'
    },
    {
      id: 3,
      title: 'Understanding Cat Behavior',
      thumbnail: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop&q=80',
      duration: '15:20',
      views: '32K',
      author: 'Emily Cat Expert'
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Tips for First-Time Dog Owners',
      excerpt: 'Bringing home a new puppy is exciting! Learn the essential tips every first-time dog owner should know to ensure a happy, healthy relationship with your furry friend.',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop&q=80',
      category: 'training',
      author: 'Sarah Johnson',
      date: '2024-10-05',
      readTime: '5 min',
      likes: 234,
      comments: 45,
      featured: true
    },
    {
      id: 2,
      title: 'The Ultimate Guide to Cat Nutrition',
      excerpt: 'What should you feed your feline friend? Discover everything you need to know about proper cat nutrition, from kitten to senior years.',
      image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=600&h=400&fit=crop&q=80',
      category: 'nutrition',
      author: 'Dr. Michael Chen',
      date: '2024-10-03',
      readTime: '8 min',
      likes: 189,
      comments: 32,
      featured: false
    },
    {
      id: 3,
      title: 'How to Keep Your Pet Healthy During Winter',
      excerpt: 'Winter brings unique challenges for pet care. Learn how to keep your pets safe, warm, and healthy during the cold months.',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop&q=80',
      category: 'health',
      author: 'Emma Wilson',
      date: '2024-10-01',
      readTime: '6 min',
      likes: 312,
      comments: 56,
      featured: false
    },
    {
      id: 4,
      title: 'Understanding Your Dog\'s Body Language',
      excerpt: 'Dogs communicate with us constantly through their body language. Learn to read the signs and strengthen your bond with your canine companion.',
      image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=600&h=400&fit=crop&q=80',
      category: 'training',
      author: 'Alex Rodriguez',
      date: '2024-09-28',
      readTime: '7 min',
      likes: 267,
      comments: 41,
      featured: false
    },
    {
      id: 5,
      title: 'Best Indoor Activities for Cats',
      excerpt: 'Keep your indoor cat entertained and mentally stimulated with these creative activities and DIY toys that they\'ll absolutely love.',
      image: 'https://images.unsplash.com/photo-1747221957896-93ac4f5c722b?w=600&h=400&fit=crop&q=80',
      category: 'lifestyle',
      author: 'Lisa Anderson',
      date: '2024-09-25',
      readTime: '5 min',
      likes: 198,
      comments: 28,
      featured: false
    },
    {
      id: 6,
      title: 'Common Pet Health Issues and Prevention',
      excerpt: 'Prevention is better than cure. Learn about common health issues in pets and how to prevent them before they become serious problems.',
      image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=400&fit=crop&q=80',
      category: 'health',
      author: 'Dr. Jennifer Lee',
      date: '2024-09-22',
      readTime: '10 min',
      likes: 445,
      comments: 78,
      featured: false
    }
  ];

  const trendingTopics = [
    { name: 'Pet Nutrition', posts: 45 },
    { name: 'Training Tips', posts: 38 },
    { name: 'Health Care', posts: 52 },
    { name: 'Pet Grooming', posts: 29 },
    { name: 'Behavioral Issues', posts: 34 }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (postId) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <div className="relative bg-green py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-32 h-32 bg-cream rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-lightGreen rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-cream rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-cream text-green px-6 py-3 rounded-full text-sm font-semibold mb-6 animate-bounce" style={{ animationDuration: '2s' }}>
            <BookOpen size={20} />
            Pet Care Blog
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-light mb-6">
            Learn, Share & Grow
            <span className="block mt-2">With Our Pet Community</span>
          </h1>
          <p className="text-xl text-light max-w-2xl mx-auto opacity-90 mb-8">
            Expert advice, tips, and stories to help you give your pets the best life possible
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-green" />
              <input
                type="text"
                placeholder="Search articles, topics, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-light text-black rounded-full focus:outline-none focus:ring-4 focus:ring-lightGreen transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-0 z-40 bg-cream shadow-md py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2 text-green font-semibold whitespace-nowrap">
              <Filter size={20} />
              <span className="hidden sm:inline">Filter:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-green text-light shadow-lg'
                    : 'bg-light text-black hover:bg-lightGreen'
                }`}
              >
                {category.name}
                <span className="ml-2 opacity-70">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Featured Video Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-black">Featured Videos</h2>
                <button className="flex items-center gap-2 text-green font-semibold hover:gap-3 transition-all">
                  View All <ArrowRight size={18} />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredVideos.map((video, index) => (
                  <div
                    key={video.id}
                    className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                    style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.2}s backwards` }}
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all"></div>
                    
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-green rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play size={24} className="text-light ml-1" fill="currentColor" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-3 right-3 bg-black/80 text-light px-3 py-1 rounded-full text-sm font-semibold">
                      {video.duration}
                    </div>

                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                      <h3 className="text-light font-bold mb-1 line-clamp-2">{video.title}</h3>
                      <div className="flex items-center gap-3 text-light/80 text-sm">
                        <span>{video.views} views</span>
                        <span>•</span>
                        <span>{video.author}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">
                {selectedCategory === 'all' ? 'Latest Articles' : `${categories.find(c => c.id === selectedCategory)?.name || ''} Articles`}
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {filteredPosts.map((post, index) => (
                  <div
                    key={post.id}
                    className="group bg-cream rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                    style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards` }}
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden aspect-video">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {post.featured && (
                        <div className="absolute top-3 left-3 bg-green text-light px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                          <TrendingUp size={14} />
                          Featured
                        </div>
                      )}
                      <div className="absolute top-3 right-3 bg-lightGreen text-black px-3 py-1 rounded-full text-xs font-semibold capitalize">
                        {post.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-black mb-3 line-clamp-2 group-hover:text-green transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-black opacity-70 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-sm text-black opacity-60 mb-4">
                        <div className="flex items-center gap-1">
                          <User size={16} />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={16} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-black/10">
                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => toggleLike(post.id)}
                            className="flex items-center gap-1 text-black hover:text-green transition-colors group/like"
                          >
                            <Heart
                              size={18}
                              className={`transition-all ${likedPosts[post.id] ? 'fill-green text-green scale-110' : 'group-hover/like:scale-110'}`}
                            />
                            <span className="text-sm font-medium">
                              {likedPosts[post.id] ? post.likes + 1 : post.likes}
                            </span>
                          </button>
                          <div className="flex items-center gap-1 text-black">
                            <MessageCircle size={18} />
                            <span className="text-sm font-medium">{post.comments}</span>
                          </div>
                        </div>
                        <button className="flex items-center gap-2 text-green font-semibold hover:gap-3 transition-all">
                          Read More <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-black text-lg opacity-70">No articles found matching your search.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Newsletter */}
            {/* <div className="bg-green rounded-2xl p-6 text-light shadow-lg">
              <h3 className="text-2xl font-bold mb-3">Subscribe to Our Newsletter</h3>
              <p className="text-sm opacity-90 mb-4">
                Get the latest pet care tips and stories delivered to your inbox weekly!
              </p>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-xl text-black mb-3 focus:outline-none focus:ring-2 focus:ring-lightGreen"
              />
              <button className="w-full bg-light text-green py-3 rounded-xl font-semibold hover:shadow-lg transition-all">
                Subscribe Now
              </button>
            </div> */}

            {/* Trending Topics */}
            <div className="bg-cream rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
                <TrendingUp size={24} className="text-green" />
                Trending Topics
              </h3>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-light rounded-xl hover:bg-lightGreen transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2">
                      <Tag size={16} className="text-green" />
                      <span className="font-medium text-black group-hover:text-green transition-colors">
                        {topic.name}
                      </span>
                    </div>
                    <span className="text-sm text-black opacity-60">{topic.posts}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Authors */}
            <div className="bg-cream rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-black mb-4">Popular Authors</h3>
              <div className="space-y-4">
                {['Dr. Sarah Mitchell', 'John Trainer', 'Emma Wilson'].map((author, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-light rounded-xl hover:bg-lightGreen transition-all cursor-pointer">
                    <div className="w-12 h-12 bg-green rounded-full flex items-center justify-center text-light font-bold text-lg">
                      {author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-black">{author}</div>
                      <div className="text-sm text-black opacity-60">{Math.floor(Math.random() * 20) + 5} articles</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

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

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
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