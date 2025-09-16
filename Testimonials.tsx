import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Ahmed',
      role: 'Physics Professor',
      university: 'American University in Cairo',
      quote: 'EduXR Labs has revolutionized how we teach quantum mechanics. Students can now visualize wave functions and interact with particles in ways that were impossible in traditional labs.',
      rating: 5,
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Ahmed Hassan',
      role: 'Engineering Student',
      university: 'Nile University',
      quote: 'Building virtual circuits helped me understand electrical engineering concepts so much better. I can experiment without fear of damaging expensive equipment!',
      rating: 5,
      image: 'https://images.pexels.com/photos/8199162/pexels-photo-8199162.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Chemistry Department Head',
      university: 'Cairo University',
      quote: 'The virtual chemistry lab allows us to demonstrate dangerous reactions safely. Our students are more engaged and learning outcomes have improved significantly.',
      rating: 5,
      image: 'https://images.pexels.com/photos/8199185/pexels-photo-8199185.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const partners = [
    { name: 'IEEE', logo: '🔬' },
    { name: 'AUC', logo: '🎓' },
    { name: 'Nile University', logo: '🏛️' },
    { name: 'ElSewedy Education', logo: '⚡' },
    { name: 'Cairo University', logo: '📚' },
    { name: 'GUC', logo: '🌍' }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary-50/30 to-white">
      <div className="container mx-auto px-6">
        {/* Partners Section */}
        <div className="text-center mb-20">
          <h3 className="font-heading font-semibold text-2xl text-primary-500 mb-8">
            Trusted by Leading Universities
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 opacity-70">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center space-x-3 px-6 py-3 bg-white/70 backdrop-blur-md rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <span className="text-2xl">{partner.logo}</span>
                <span className="font-semibold text-primary-500">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-primary-500 mb-6">
            What Educators Are Saying
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join thousands of educators and students who have transformed their learning experience with virtual labs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100/50">
              {/* Quote Icon */}
              <div className="w-10 h-10 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-lg flex items-center justify-center mb-6">
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                />
                <div>
                  <div className="font-semibold text-primary-500">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-xs text-secondary-500 font-medium">{testimonial.university}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 text-gray-600 mb-4">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="font-medium">4.9/5 Average Rating from 10,000+ Users</span>
          </div>
          <div>
            <button className="px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-semibold text-lg hover:from-accent-600 hover:to-accent-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              Join the Community
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;