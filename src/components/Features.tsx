import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Share2, 
  Mail, 
  User, 
  Search, 
  Globe, 
  Palette, 
  BarChart3,
  Zap,
  CheckCircle
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Blog Post Generation',
    description: 'Create SEO-optimized blog posts with proper structure, headings, and meta descriptions.',
    benefits: ['SEO-optimized content', 'Proper formatting', 'Meta descriptions', 'Keyword integration']
  },
  {
    icon: Share2,
    title: 'Social Media Content',
    description: 'Generate engaging posts for all major platforms with platform-specific optimization.',
    benefits: ['Multi-platform content', 'Hashtag suggestions', 'Optimal post length', 'Engagement hooks']
  },
  {
    icon: Mail,
    title: 'Email Campaigns',
    description: 'Craft compelling email sequences that convert subscribers into customers.',
    benefits: ['Subject line optimization', 'Personalization', 'A/B test variations', 'Call-to-action copy']
  },
  {
    icon: User,
    title: 'Brand Voice Training',
    description: 'Train AI to match your unique brand voice and maintain consistency across all content.',
    benefits: ['Voice consistency', 'Tone matching', 'Style guidelines', 'Brand personality']
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Every piece of content is automatically optimized for search engines and rankings.',
    benefits: ['Keyword research', 'Meta optimization', 'Content structure', 'Ranking insights']
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    description: 'Create content in 25+ languages to reach global audiences effectively.',
    benefits: ['25+ languages', 'Cultural adaptation', 'Local SEO', 'Global reach']
  }
];

const contentTypes = [
  'Blog Posts & Articles',
  'Social Media Posts',
  'Email Newsletters',
  'Product Descriptions',
  'Ad Copy & Headlines',
  'Video Scripts',
  'Press Releases',
  'Landing Page Copy',
  'Case Studies',
  'White Papers',
  'Sales Letters',
  'Website Content'
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Every Content Need
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From blog posts to social media content, our AI-powered platform 
            has everything you need to create engaging content that converts.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <div key={benefitIndex} className="flex items-center space-x-3">
                    <CheckCircle className="text-green-500 flex-shrink-0" size={16} />
                    <span className="text-sm text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Content Types Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Create Any Type of Content
            </h3>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Our AI is trained to create professional content for every marketing need
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {contentTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-sm font-medium">{type}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h3>
            <p className="text-xl text-gray-600">
              Create amazing content in just 3 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Choose Content Type',
                description: 'Select from blog posts, social media, emails, and more',
                icon: Palette
              },
              {
                step: '02',
                title: 'Provide Context',
                description: 'Add your topic, keywords, and brand guidelines',
                icon: Zap
              },
              {
                step: '03',
                title: 'Generate & Publish',
                description: 'Get AI-generated content ready to publish in seconds',
                icon: BarChart3
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="text-white" size={32} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                
                <h4 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h4>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;