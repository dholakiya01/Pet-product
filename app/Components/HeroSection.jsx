import { Heart, Star } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const HeroSection = () => {
  return (
    <div>
                    {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-center md:text-left space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 bg-lightGreen text-green">
                            <Heart size={16} fill="#A0C878" />
                            Free Shipping on Orders Over $50
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Everything Your
                            <span className="block text-green">
                                Pet Needs
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            Premium quality products for your furry, feathered, and finned friends.
                            From nutritious food to fun toys, we've got everything to keep your pets happy and healthy!
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                            <Link href={'/products'} className="px-8 py-4 text-white font-semibold rounded-full hover:shadow-lg hover:opacity-90 transition-all duration-300 bg-green">
                                Shop Now
                            </Link>
                            <button className="px-8 py-4 border-2 font-semibold rounded-full hover:opacity-80 transition-all duration-300 bg-light text-green border-green">
                                Learn More
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 justify-center md:justify-start pt-8 flex-wrap">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green">
                                    500+
                                </div>
                                <div className="text-gray-600 text-sm font-medium">Products</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green">
                                    10k+
                                </div>
                                <div className="text-gray-600 text-sm font-medium">Happy Pets</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold flex items-center justify-center gap-1 text-green">
                                    4.9 <Star size={24} fill="#A0C878" />
                                </div>
                                <div className="text-gray-600 text-sm font-medium">Rating</div>
                            </div>
                        </div>
                    </div>

                    {/* Image Content */}
                    <div className="relative">
                        {/* Main Hero Image */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800&h=800&fit=crop&q=80"
                                alt="Happy dog and cat together"
                                className="w-full h-full aspect-square"
                            />
                            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(160, 200, 120, 0.1)' }}></div>
                        </div>

                        {/* Floating Card 1 - Dog */}
                        <div className="absolute -top-4 -right-4 rounded-2xl shadow-xl p-4 hidden lg:block transform hover:scale-105 transition-transform bg-cream">
                            <div className="flex items-center gap-3">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=100&h=100&fit=crop&q=80"
                                        alt="Dog food"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-800">Dog Food</div>
                                    <div className="text-sm text-gray-600">Fresh & Healthy</div>
                                    <div className="flex gap-1 mt-1">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="#A0C878" className='text-green'/>)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Card 2 - Cat */}
                        <div className="absolute -bottom-4 -left-4 rounded-2xl shadow-xl p-4 hidden lg:block transform hover:scale-105 transition-transform bg-light">
                            <div className="flex items-center gap-3">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=100&h=100&fit=crop&q=80"
                                        alt="Cat toys"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-gray-800">Cat Toys</div>
                                    <div className="text-sm text-gray-600">Fun & Safe</div>
                                    <div className="flex gap-1 mt-1">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="#A0C878" className='text-green'/>)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Card 3 - Badge */}
                        <div className="absolute top-8 -left-6 rounded-full shadow-xl p-4 hidden xl:block transform hover:rotate-12 transition-transform bg-lightGreen">
                            <div className="text-center">
                                <div className="font-bold text-lg text-green">25%</div>
                                <div className="text-xs font-semibold text-green">OFF</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default HeroSection