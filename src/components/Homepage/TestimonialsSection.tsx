import React from 'react';
import { Star, Quote } from 'lucide-react';
import UserAvatar from '../Common/UserAvatar';

interface Testimonial {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  userType: 'buyer' | 'seller';
  rating: number;
  quote: string;
  university: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    userId: 'user-1',
    userName: 'John Smith',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    userType: 'seller',
    rating: 5,
    quote: "Add2Cart has helped me so much! I've sold over 15 items and earned enough bits to buy textbooks for next semester.",
    university: 'Seoul National University'
  },
  {
    id: '2',
    userId: 'user-2',
    userName: 'Sarah Johnson',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    userType: 'buyer',
    rating: 5,
    quote: "Found amazing deals on textbooks and electronics! The seller verification system makes me feel safe buying from other students.",
    university: 'Yonsei University'
  },
  {
    id: '3',
    userId: 'user-3',
    userName: 'Mike Chen',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    userType: 'seller',
    rating: 5,
    quote: "The gamification system is brilliant! Earning bits for good reviews motivates me to provide excellent service to buyers.",
    university: 'Korea University'
  },
  {
    id: '4',
    userId: 'user-4',
    userName: 'Emma Wilson',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    userType: 'buyer',
    rating: 5,
    quote: "Love the community aspect! I can see seller ratings and reviews before buying. It's like having trusted friends recommend items.",
    university: 'Seoul National University'
  },
  {
    id: '5',
    userId: 'user-5',
    userName: 'David Park',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    userType: 'seller',
    rating: 5,
    quote: "Made over ₩500,000 selling items I no longer needed. The platform makes it so easy to connect with other students!",
    university: 'Hanyang University'
  },
  {
    id: '6',
    userId: 'user-6',
    userName: 'Lisa Kim',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    userType: 'buyer',
    rating: 5,
    quote: "The search filters are perfect! I can find exactly what I need from students at my university. Saved so much money on furniture!",
    university: 'Ewha University'
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Community Says
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of students who are buying, selling, and earning on Add2Cart
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-blue-500 mr-3" />
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < testimonial.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <UserAvatar
                    userId={testimonial.userId}
                    name={testimonial.userName}
                    avatar={testimonial.userAvatar}
                    size="md"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.userName}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.university}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    testimonial.userType === 'seller'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {testimonial.userType === 'seller' ? 'Seller' : 'Buyer'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 text-gray-600">
            <Star className="h-5 w-5 text-yellow-400 fill-current" />
            <span className="text-lg font-semibold">4.9/5</span>
            <span>average rating from 2,500+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
