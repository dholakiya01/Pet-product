'use client'
import React from 'react';
import { Dog, Rabbit, Cat, Bird, ArrowRight, Fish } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ExploreByCategorySection() {
    const router = useRouter();
    
    const categories = [
        {
            id: 1,
            name: 'Dog',
            items: 3,
            icon: Dog,
            bgColor: '#DDEB9D',
            hoverColor: '#d4e38d'
        },
        {
            id: 3,
            name: 'Cat',
            items: 8,
            icon: Cat,
            bgColor: '#FFD4C4',
            hoverColor: '#ffc4b0'
        },
        {
            id: 2,
            name: 'Fish',
            items: 4,
            icon: Fish,
            bgColor: '#FFE4B5',
            hoverColor: '#ffd9a0'
        },
        {
            id: 4,
            name: 'Bird',
            items: 2,
            icon: Bird,
            bgColor: '#E5D4FF',
            hoverColor: '#d9c4ff'
        }
    ];

    return (
        <div className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-light">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Explore By Category
                    </h2>
                    <button
                        className="flex items-center gap-2 px-4 py-2 rounded-full border-2 font-medium transition-all duration-300 hover:shadow-md hover:scale-105"
                        style={{
                            borderColor: '#A0C878',
                            color: '#A0C878',
                            backgroundColor: '#FFFDF6'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#FAF6E9';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#FFFDF6';
                        }}
                    >
                        <Link href={'/products'} className="hidden sm:inline">View All Products</Link>
                        <span className="sm:hidden">View All</span>
                        <ArrowRight size={18} />
                    </button>
                </div>

                {/* Category Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                    {categories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                            <div id={category.name.toLocaleLowerCase()}
                                key={category.id}
                                className="group relative rounded-3xl p-6 sm:p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl"
                                style={{ backgroundColor: category.bgColor }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = category.hoverColor;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = category.bgColor;
                                }}
                                onClick={()=>router.push(`/products#${category.name.toLocaleLowerCase()}`)}
                            >
                                {/* Icon Container */}
                                <div className="mb-4 sm:mb-6">
                                    <div
                                        className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto bg-light group-hover:bg-light transition-all duration-300"
                                    >
                                        <IconComponent
                                            className="text-gray-800"
                                            //   size={window.innerWidth < 640 ? 28 : 36}
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                </div>

                                {/* Text Content */}
                                <div className="text-center">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                                        {category.name}
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-600 font-medium">
                                        {category.items} Items
                                    </p>
                                </div>

                                {/* Hover Effect Indicator */}
                                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/50 transition-all duration-300"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}