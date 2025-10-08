'use client'
import React, { useState } from 'react';
import { Heart, Users, Award, TrendingUp, CheckCircle, Sparkles, PawPrint } from 'lucide-react';
import Link from 'next/link';

export default function AboutUsSection() {
  const [activeTab, setActiveTab] = useState('mission');

  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Customers', color: '#A0C878' },
    { icon: Award, value: '500+', label: 'Premium Products', color: '#DDEB9D' },
    { icon: Heart, value: '100K+', label: 'Pets Served', color: '#A0C878' },
    { icon: TrendingUp, value: '98%', label: 'Satisfaction Rate', color: '#DDEB9D' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Pet First',
      description: 'Every decision we make prioritizes the health, happiness, and well-being of pets.'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'We source only the finest products that meet our rigorous quality standards.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Building a community of pet lovers who share knowledge and care.'
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Constantly evolving to bring the latest and best for your pets.'
    }
  ];

  const milestones = [
    { year: '2018', event: 'PawsHub Founded', description: 'Started with a dream to serve pet parents' },
    { year: '2019', event: '10K Customers', description: 'Reached our first major milestone' },
    { year: '2021', event: 'National Expansion', description: 'Expanded delivery across the country' },
    { year: '2024', event: '50K+ Happy Pets', description: 'Serving thousands of furry friends daily' },
    { year: '2025', event: '50K+ Happy Pets', description: 'Serving thousands of furry friends daily' },
    { year: '2026', event: '50K+ Happy Pets', description: 'Serving thousands of furry friends daily' },
  ];

  return (
    <div className="w-full overflow-hidden bg-light">
      {/* Hero Section with Background */}
      <div
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1546377791-2e01b4449bf0',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-green opacity-[0.6]"></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto text-center">
          <div
            className="inline-flex items-center bg-light text-green gap-2 px-6 py-3 rounded-full text-sm font-semibold mb-6"
          >
            <PawPrint size={20} />
            About PawsHub
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-light">
            Where Pets Come First,
            <span className="block mt-2">Always</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-light">
            We're more than just a pet store. We're a community of passionate pet lovers dedicated to enriching the lives of pets and their families.
          </p>
        </div>

        {/* Decorative Paw Prints */}
        <div className="absolute top-10 left-10 opacity-20 hidden lg:block">
          <PawPrint size={60} className='text-light' />
        </div>
        <div className="absolute bottom-10 right-10 opacity-20 hidden lg:block">
          <PawPrint size={80} className='text-light' />
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative -mt-16 px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-cream p-6 sm:p-8 text-center shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: stat.color }}
                  >
                    <IconComponent size={28} className='text-black' />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold mb-2 text-green">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-black">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div
                className="inline-flex bg-lightGreen text-green items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
              >
                <Sparkles size={16} />
                Our Story
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-black">
                Building a Better World for
                <span className='text-green'> Pets & Their Parents</span>
              </h2>
              <p className="text-lg leading-relaxed text-black" style={{ opacity: 0.8 }}>
                Founded in 2018, PawsHub began with a simple mission: to provide pet parents with the highest quality products and exceptional service. What started as a small local shop has grown into a trusted name serving thousands of happy pets across the nation.
              </p>
              <p className="text-lg leading-relaxed text-black" style={{ opacity: 0.8 }}>
                We believe that pets are family, and they deserve nothing but the best. That's why we carefully curate every product, partner with trusted brands, and maintain strict quality standards.
              </p>

              {/* Checkmarks */}
              <div className="space-y-3 pt-4">
                {['Veterinarian Approved Products', 'Sustainable & Eco-Friendly', '24/7 Customer Support', 'Fast & Reliable Delivery'].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle size={20} className='text-green' />
                    <span className="font-medium text-black">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image with Vector Overlays */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=700&h=700&fit=crop&q=80"
                  alt="Happy pets"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(160, 200, 120, 0.3), transparent)' }}></div>
              </div>

              {/* Floating Vector Elements */}
              <div
                className="absolute -top-6 -right-6 bg-lightGreen w-32 h-32 rounded-full flex items-center justify-center shadow-xl animate-bounce hidden lg:flex"
                style={{ animationDuration: '3s' }}
              >
                <Heart size={48} className='text-green' fill="#A0C878" />
              </div>

              <div
                className="absolute -bottom-6 -left-6 rounded-2xl p-6 shadow-xl hidden lg:block"
                style={{ backgroundColor: '#FAF6E9' }}
              >
                <Award size={40} className='text-green' />
                <div className="mt-2 font-bold text-black">Certified</div>
                <div className="text-sm text-black" style={{ opacity: 0.7 }}>Quality</div>
              </div>

              {/* Decorative circles */}
              <div
                className="absolute top-1/2 -right-8 bg-green w-24 h-24 rounded-full opacity-20 -z-10"
              ></div>
              <div
                className="absolute -bottom-8 bg-lightGreen left-1/3 w-32 h-32 rounded-full opacity-20 -z-10"
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Our Core <span className='text-green'>Values</span>
            </h2>
            <p className="text-lg max-w-2xl mx-auto text-black" style={{ opacity: 0.8 }}>
              These principles guide everything we do at PawsHub
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl p-6 bg-light text-center transform hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                >
                  <div
                    className="w-16 h-16 rounded-2xl bg-lightGreen flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  >
                    <IconComponent size={32} className='text-green' />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-black">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-black" style={{ opacity: 0.7 }}>
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Our <span className='text-green'>Journey</span>
            </h2>
            <p className="text-lg text-black" style={{ opacity: 0.8 }}>
              From humble beginnings to serving thousands
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div
              className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 hidden lg:block bg-lightGreen"
            ></div>

            {milestones.map((milestone, index) => (
              <div key={index} className="relative mb-12 lg:mb-16">
                <div className={`flex flex-col lg:flex-row items-center gap-6 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div
                      className="inline-block rounded-2xl p-6 shadow-lg bg-cream"
                    >
                      <div
                        className="text-2xl font-bold mb-2 text-green"
                      >
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-black">
                        {milestone.event}
                      </h3>
                      <p className='text-black' style={{ opacity: 0.7 }}>
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div
                    className="w-6 h-6 bg-green border-light rounded-full border-4 z-10 hidden lg:block"
                  ></div>

                  {/* Spacer */}
                  <div className="flex-1 hidden lg:block"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section with Background */}
      <div
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1600&h=400&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)' }}></div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-light">
            Join Our Growing Family of Pet Lovers
          </h2>
          <p className="text-lg mb-8 text-light" style={{ opacity: 0.9 }}>
            Experience the PawsHub difference and give your pets the care they deserve
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={'/products'}>
              <button
                className="px-8 py-4 rounded-full bg-green text-light font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Start Shopping
              </button>
            </Link>
            <Link href={'/contactus'}>
              <button
                className="px-8 py-4 border-light text-light bg-transparent rounded-full font-semibold border-2 transition-all duration-300 hover:scale-105"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFDF6';
                  e.currentTarget.style.color = '#A0C878';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#FFFDF6';
                }}
              >
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}