import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, TrendingUp, Users, Award } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Marketing Director',
    company: 'TechStart Inc.',
    avatar: '👩‍💼',
    rating: 5,
    text: 'ContentAI has revolutionized our content strategy. We\'re now publishing 5x more content with the same team size. The quality is consistently excellent and our engagement rates have tripled.',
    results: 'Increased content output by 500%'
  },
  {
    name: 'Michael Chen',
    role: 'Small Business Owner',
    company: 'Local Fitness Studio',
    avatar: '👨‍💻',
    rating: 5,
    text: 'As a small business owner, I don\'t have time to write blog posts and social media content. ContentAI does it all for me in minutes. My online presence has never been stronger.',
    results: 'Saved 20 hours per week'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Content Creator',
    company: 'Freelance',
    avatar: '👩‍🎨',
    rating: 5,
    text: 'I was skeptical about AI writing, but ContentAI produces content that sounds exactly like my voice. It\'s like having a writing assistant that never gets tired or runs out of ideas.',
    results: 'Doubled client capacity'
  },
  {
    name: 'David Thompson',
    role: 'E-commerce Manager',
    company: 'Fashion Retailer',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Writing product descriptions used to take forever. Now I can generate hundreds of unique, SEO-optimized descriptions in an hour. Our organic traffic has increased by 150%.',
    results: '150% increase in organic traffic'
  },
  {
    name: 'Lisa Park',
    role: 'Digital Agency Owner',
    company: 'Creative Solutions',
    avatar: '👩‍💻',
    rating: 5,
    text: 'ContentAI has become an essential tool for our agency. We can take on more clients and deliver faster results. The ROI for our clients has improved dramatically.',
    results: 'Improved client ROI by 200%'
  }
];

const caseStudies = [
  {
    company: 'SaaS Startup',
    industry: 'Technology',
    challenge: 'Needed to create 50+ blog posts for product launch',
    solution: 'Used ContentAI to generate SEO-optimized blog content',
    results: [
      '300% increase in organic traffic',
      '50 blog posts created in 2 weeks',
      '85% reduction in content costs'
    ],
    icon: '🚀'
  },
  {
    company: 'E-commerce Brand',
    industry: 'Retail',
    challenge: 'Required product descriptions for 1000+ items',
    solution: 'Automated product description generation',
    results: [
      '1000+ descriptions in 3 days',
      '40% increase in conversion rate',
      '90% time savings'
    ],
    icon: '🛍️'
  },
  {
    company: 'Marketing Agency',
    industry: 'Services',
    challenge: 'Scaling content production for multiple clients',
    solution: 'Implemented ContentAI across all client accounts',
    results: [
      '5x increase in content output',
      '60% reduction in production time',
      '25 new clients onboarded'
    ],
    icon: '📈'
  }
];

const SocialProof = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              50,000+ Creators
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See how businesses and creators are transforming their content strategy 
            with ContentAI and achieving remarkable results.
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-8 mb-16 opacity-60"
        >
          {['TechCrunch', 'Forbes', 'Entrepreneur', 'Inc.', 'Fast Company'].map((logo, index) => (
            <div key={index} className="text-2xl font-bold text-gray-400">
              {logo}
            </div>
          ))}
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative mb-20">
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -1920] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex space-x-6"
            >
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="flex-shrink-0 w-96 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-8"
                >
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <Quote className="text-purple-200 mb-4" size={32} />

                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-3 mb-6">
                    <div className="text-sm font-semibold text-purple-700">
                      Result: {testimonial.results}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600 text-sm">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Case Studies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h3>
            <p className="text-xl text-gray-600">
              Real results from real businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100 rounded-2xl p-8"
              >
                <div className="text-4xl mb-4">{study.icon}</div>
                
                <h4 className="text-2xl font-bold text-gray-900 mb-2">
                  {study.company}
                </h4>
                
                <div className="text-purple-600 font-semibold mb-4">
                  {study.industry}
                </div>
                
                <div className="mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">Challenge:</div>
                  <div className="text-gray-600 text-sm">{study.challenge}</div>
                </div>
                
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-700 mb-2">Solution:</div>
                  <div className="text-gray-600 text-sm">{study.solution}</div>
                </div>
                
                <div>
                  <div className="text-sm font-semibold text-gray-700 mb-3">Results:</div>
                  <div className="space-y-2">
                    {study.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center space-x-2">
                        <TrendingUp className="text-green-500" size={16} />
                        <span className="text-sm text-gray-700">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              The Numbers Don't Lie
            </h3>
            <p className="text-xl opacity-90">
              See the impact ContentAI is making worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, number: '50,000+', label: 'Active Users' },
              { icon: TrendingUp, number: '2M+', label: 'Content Pieces Created' },
              { icon: Award, number: '4.9/5', label: 'Average Rating' },
              { icon: Star, number: '99%', label: 'Customer Satisfaction' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={32} />
                </div>
                <div className="text-3xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="opacity-90">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProof;