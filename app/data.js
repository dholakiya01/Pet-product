const { Dog, CatIcon, Bird, Fish } = require("lucide-react");

  const categories = [
    {
      id: 'dog',
      name: 'Dog Products',
      icon: Dog,
      color: '#DDEB9D',
      products: [
        {
          id: 1,
          name: 'Premium Dog Food',
          price: 45.99,
          rating: 4.8,
          reviews: 234,
          image: 'https://images.unsplash.com/photo-1684882726821-2999db517441?w=500&h=500',
          tag: 'Best Seller'
        },
        {
          id: 2,
          name: 'Interactive Dog Toy',
          price: 24.99,
          rating: 4.9,
          reviews: 189,
          image: 'https://images.unsplash.com/photo-1659700097688-f26bf79735af?w=500&h=500',
          tag: 'New'
        },
        {
          id: 3,
          name: 'Dog Training Treats',
          price: 18.99,
          rating: 4.7,
          reviews: 456,
          image: 'https://images.unsplash.com/photo-1593464272455-1f8ed653f624?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 4,
          name: 'Comfortable Dog Bed',
          price: 69.99,
          rating: 4.9,
          reviews: 312,
          image: 'https://plus.unsplash.com/premium_photo-1708724049042-b63eb35f16dd?w=500&h=500&fit=crop&q=80',
          tag: 'Popular'
        },
        {
          id: 5,
          name: 'Dog Grooming Kit',
          price: 34.99,
          rating: 4.6,
          reviews: 145,
          image: 'https://images.unsplash.com/photo-1727510190155-51abda425a82?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 6,
          name: 'Dog Leash & Collar Set',
          price: 29.99,
          rating: 4.8,
          reviews: 278,
          image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500&h=500&fit=crop&q=80',
          tag: null
        }
      ]
    },
    {
      id: 'cat',
      name: 'Cat Products',
      icon: CatIcon,
      color: '#FFD4C4',
      products: [
        {
          id: 7,
          name: 'Premium Cat Food',
          price: 38.99,
          rating: 4.9,
          reviews: 567,
          image: 'https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=500&h=500&fit=crop&q=80',
          tag: 'Best Seller'
        },
        {
          id: 8,
          name: 'Cat Scratching Post',
          price: 44.99,
          rating: 4.7,
          reviews: 234,
          image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 9,
          name: 'Interactive Cat Toy',
          price: 19.99,
          rating: 4.8,
          reviews: 389,
          image: 'https://images.unsplash.com/photo-1591871937573-74dbba515c4c?w=500&h=500&fit=crop&q=80',
          tag: 'New'
        },
        {
          id: 10,
          name: 'Cat Litter Box',
          price: 54.99,
          rating: 4.6,
          reviews: 198,
          image: 'https://images.unsplash.com/photo-1727510152470-84074e7acd9b?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 11,
          name: 'Cat Treats Pack',
          price: 15.99,
          rating: 4.9,
          reviews: 445,
          image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=500&h=500&fit=crop&q=80',
          tag: 'Popular'
        },
        {
          id: 12,
          name: 'Cozy Cat Bed',
          price: 49.99,
          rating: 4.8,
          reviews: 301,
          image: 'https://images.unsplash.com/photo-1601758261049-55d060e1159a?w=500&h=500&fit=crop&q=80',
          tag: null
        }
      ]
    },
    {
      id: 'bird',
      name: 'Bird Products',
      icon: Bird,
      color: '#E5D4FF',
      products: [
        {
          id: 13,
          name: 'Premium Bird Seeds',
          price: 22.99,
          rating: 4.7,
          reviews: 156,
          image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=500&h=500&fit=crop&q=80',
          tag: 'Best Seller'
        },
        {
          id: 14,
          name: 'Bird Cage Deluxe',
          price: 129.99,
          rating: 4.9,
          reviews: 89,
          image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 15,
          name: 'Bird Toy Set',
          price: 16.99,
          rating: 4.6,
          reviews: 134,
          image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=500&h=500&fit=crop&q=80',
          tag: 'New'
        },
        {
          id: 16,
          name: 'Bird Perch Stand',
          price: 28.99,
          rating: 4.8,
          reviews: 67,
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 17,
          name: 'Bird Bath',
          price: 19.99,
          rating: 4.7,
          reviews: 98,
          image: 'https://images.unsplash.com/photo-1555169062-013468b47731?w=500&h=500&fit=crop&q=80',
          tag: null
        }
      ]
    },
    {
      id: 'fish',
      name: 'Fish Products',
      icon: Fish,
      color: '#B8E6F5',
      products: [
        {
          id: 18,
          name: 'Aquarium Tank Set',
          price: 149.99,
          rating: 4.8,
          reviews: 234,
          image: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=500&h=500&fit=crop&q=80',
          tag: 'Best Seller'
        },
        {
          id: 19,
          name: 'Fish Food Premium',
          price: 14.99,
          rating: 4.9,
          reviews: 456,
          image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        {
          id: 20,
          name: 'Aquarium Filter',
          price: 39.99,
          rating: 4.7,
          reviews: 189,
          image: 'https://images.unsplash.com/photo-1706114350113-3063f27619c7?w=500&h=500&fit=crop&q=80',
          tag: 'Popular'
        },
        {
          id: 21,
          name: 'Fish Tank Decorations',
          price: 24.99,
          rating: 4.6,
          reviews: 145,
          image: 'https://images.unsplash.com/photo-1646022103851-022a7544a3b5?w=500&h=500&fit=crop&q=80',
          tag: 'New'
        },
        {
          id: 22,
          name: 'LED Aquarium Light',
          price: 34.99,
          rating: 4.8,
          reviews: 178,
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=500&fit=crop&q=80',
          tag: null
        },
        
      ]
    }
  ];

  module.exports = {
    categories
  }