'use client'
import React, { useState, useEffect } from 'react';
import { Heart, Shield, Truck, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ContentSection() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Premium Quality',
      description: 'Only the finest ingredients and materials for your beloved pets'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Get your orders delivered quickly and safely to your doorstep'
    },
    {
      icon: Award,
      title: 'Certified Products',
      description: 'All products are veterinarian approved and certified'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every product is crafted with care and love for pets'
    }
  ];

  const benefits = [
    'Veterinarian recommended products',
    'No harmful chemicals or additives',
    '100% satisfaction guaranteed',
    'Eco-friendly and sustainable',
    'Support 24/7 customer service',
    'Trusted by 10,000+ pet parents'
  ];

  return (
    <div className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Main Content Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image Side */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1698249836924-4f691e13573b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Happy pets playing together"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              
              {/* Floating badge */}
              <div 
                className="absolute bg-cream top-6 right-6 rounded-2xl shadow-lg p-4 animate-bounce"
                style={{animationDuration: '3s' }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className='text-green' size={24} />
                  <div>
                    <div className="font-bold text-gray-800">Premium</div>
                    <div className="text-xs text-gray-600">Quality</div>
                  </div>
                </div>
              </div>

              {/* Bottom floating card */}
              <div 
                className="absolute bottom-6 left-6 rounded-2xl shadow-xl p-4 bg-lightGreen"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-green">
                    <Heart className="text-white" size={24} fill="white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">10k+</div>
                    <div className="text-sm text-gray-700">Happy Pets</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative circles */}
            <div 
              className="absolute -top-4 -left-4 w-24 h-24 bg-lightGreen rounded-full opacity-50 -z-10 animate-pulse"
              style={{ animationDuration: '4s' }}
            ></div>
            <div 
              className="absolute -bottom-4 -right-4 bg-green w-32 h-32 rounded-full opacity-30 -z-10 animate-pulse"
              style={{ animationDuration: '5s' }}
            ></div>
          </div>

          {/* Text Content Side */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-lightGreen text-green">
              <Sparkles size={16} />
              Why Choose Us
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              We Care About Your
              <span className="block text-green">Pet's Happiness</span>
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              At PawsHub, we believe every pet deserves the best. That's why we carefully curate premium products that combine quality, safety, and joy. From nutritious meals to engaging toys, we're here to make tails wag and purrs echo.
            </p>

            <div className="pt-4 space-y-3">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 group cursor-pointer transition-all duration-300 hover:translate-x-2"
                  style={{ 
                    animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
                  }}
                >
                  <CheckCircle2 
                    size={20} 
                    className="flex-shrink-0 text-green"
                  />
                  <span className="text-gray-700 group-hover:font-semibold transition-all">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <button onClick={()=>router.push('/about')} 
              className="mt-6 px-8 py-4 bg-green text-white font-semibold rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Learn More About Us
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 bg-cream rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
                style={{ 
                  animation: `fadeInUp 0.6s ease-out ${index * 0.15}s backwards`
                }}
              >
                <div 
                  className="w-14 h-14 bg-lightGreen rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                >
                  <IconComponent 
                    size={28} className='text-green'
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div 
          className="mt-16 rounded-3xl p-8 sm:p-12 relative overflow-hidden bg-green"
        >
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Make Your Pet Happy?
            </h3>
            <p className="text-lg text-white/90 mb-6">
              Join thousands of happy pet parents who trust us with their furry friends' needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="text-green px-8 py-4 bg-white font-semibold rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Start Shopping
              </button>
              <button 
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white transition-all duration-300 hover:scale-105"
                onMouseEnter={(e) => e.currentTarget.style.color = '#A0C878'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 bg-lightGreen"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 bg-cream"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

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
      `}</style>
    </div>
  );
}