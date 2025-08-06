import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Target, Zap, TrendingUp, Users, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Save 90% of Your Time',
    description: 'Generate high-quality content in minutes instead of hours. Focus on strategy while AI handles the writing.',
    stat: '90% time saved',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Target,
    title: 'Consistent Brand Voice',
    description: 'Maintain your unique brand personality across all content with AI that learns your style and tone.',
    stat: '100% brand consistency',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: TrendingUp,
    title: '3x Better Engagement',
    description: 'AI-optimized content that resonates with your audience and drives higher engagement rates.',
    stat: '3x more engagement',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Zap,
    title: 'SEO-Optimized Content',
    description: 'Every piece of content is automatically optimized for search engines to improve your rankings.',
    stat: '85% ranking improvement',
    color: 'from-yellow-500 to-orange-500'
  }
];

const ValueProposition = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              ContentAI?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stop struggling with content creation. Our AI-powered platform solves the biggest 
            challenges facing modern marketers and content creators.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <benefit.icon className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {benefit.description}
                  </p>
                  <div className={`inline-flex items-center px-3 py-1 bg-gradient-to-r ${benefit.color} text-white rounded-full text-sm font-semibold`}>
                    {benefit.stat}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Problem/Solution Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                The Content Creation Problem
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>Spending hours writing a single blog post</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>Struggling with writer's block and creative burnout</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>Inconsistent brand voice across platforms</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>High costs for freelance writers and agencies</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Our AI Solution
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Generate content in minutes, not hours</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Never run out of ideas with AI inspiration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Maintain consistent brand voice automatically</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Reduce content costs by up to 80%</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { icon: Users, number: '50,000+', label: 'Happy Customers' },
            { icon: Zap, number: '2M+', label: 'Content Pieces Created' },
            { icon: Clock, number: '90%', label: 'Time Saved' },
            { icon: Shield, number: '99.9%', label: 'Uptime Guarantee' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-purple-600" size={32} />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProposition;