import React, { useState } from 'react';
import { 
  Star, 
  Camera, 
  Zap, 
  Shield, 
  Heart, 
  Users, 
  Award, 
  CheckCircle, 
  ArrowRight,
  Phone,
  Mail,
  Calendar,
  Sparkles,
  GraduationCap,
  User
} from 'lucide-react';

export default function PricesServicesPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const whyUsReasons = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Professional Excellence",
      description: "Over 10 years of experience delivering top-quality services with certified professionals."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Quick turnaround times without compromising on quality. Most services completed within 24-48 hours."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer Focused",
      description: "Your satisfaction is our priority. We go above and beyond to exceed your expectations."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Award Winning",
      description: "Recognized industry leader with multiple awards for service excellence and innovation."
    }
  ];

  const services = [
    {
      id: 1,
      title: "Professional cleaning",
      description: "Clean your special clothes with our expert Laundry services",
      image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop",
      price: "$299",
      duration: "4-6 hours",
      features: ["Make like new", "Professional Cleaning",  "deliver to your home"],
      popular: false
    },
    {
      id: 2,
      title: "Wedding Package",
      description: "Complete wedding coverage from ceremony to reception",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
      price: "$1,299",
      duration: "Full day",
      features: ["Engagement session", "Full day coverage", "200+ edited photos", "Wedding album", "USB drive"],
      popular: true
    },
    {
      id: 3,
      title: "Corporate Events",
      description: "Professional coverage for your business events and conferences",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop",
      price: "$599",
      duration: "8 hours",
      features: ["Event documentation", "Team photos", "Branded gallery", "Same-day highlights"],
      popular: false
    },
    {
      id: 4,
      title: "Portrait Sessions",
      description: "Individual and family portrait sessions in studio or outdoor locations",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop",
      price: "$199",
      duration: "2 hours",
      features: ["Multiple outfits", "Location scouting", "Retouched images", "Print consultation"],
      popular: false
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Bride",
      content: "Absolutely incredible service! The team captured every precious moment of our wedding day. The photos are breathtaking and we couldn't be happier with the results.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Business Owner",
      content: "Professional, punctual, and produced outstanding results for our corporate event. The team understood our brand perfectly and delivered photos that exceeded our expectations.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emma Davis",
      role: "Family Portrait Client",
      content: "Working with this team was a dream! They made our family feel comfortable and natural. The photos captured our personalities perfectly. Highly recommended!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
    }
  ];

  const specialOffers = [
    {
      title: "Senior Citizen Discount",
      discount: "25% OFF",
      description: "Special pricing for our valued senior community members (65+)",
      icon: <User className="w-12 h-12" />,
      features: [
        "25% discount on all services",
        "Flexible scheduling",
        "Complimentary consultation",
        "Easy payment plans available"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Student Discount",
      discount: "20% OFF",
      description: "Supporting students with affordable professional services",
      icon: <GraduationCap className="w-12 h-12" />,
      features: [
        "20% discount with valid student ID",
        "Graduation photo packages",
        "Portfolio building sessions",
        "Semester payment plans"
      ],
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Prices & Services</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Discover our comprehensive range of professional services designed to capture your most important moments with exceptional quality and care.
          </p>
        </div>
      </div>

      {/* Why Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to delivering exceptional results that exceed your expectations every time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsReasons.map((reason, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-indigo-600 mb-4">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional photography and videography services tailored to your unique needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                {service.popular && (
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-center py-2 font-semibold">
                    <Sparkles className="w-4 h-4 inline mr-2" />
                    Most Popular
                  </div>
                )}
                
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-3xl font-bold">{service.price}</div>
                    <div className="text-sm opacity-90">{service.duration}</div>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-3">
                    <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105">
                      Book Now
                    </button>
                    <button className="w-full border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center">
                      <Camera className="w-5 h-5 mr-2" />
                      View Portfolio
                    </button>
                    <button className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center">
                      <Phone className="w-5 h-5 mr-2" />
                      Call for Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl opacity-90">
              Don't just take our word for it - hear from our satisfied customers.
            </p>
          </div>

          <div className="relative">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12">
              <div className="flex items-center mb-6">
                <img 
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-xl font-semibold">{testimonials[activeTestimonial].name}</h4>
                  <p className="opacity-80">{testimonials[activeTestimonial].role}</p>
                </div>
                <div className="ml-auto flex">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              
              <p className="text-lg leading-relaxed mb-8">
                "{testimonials[activeTestimonial].content}"
              </p>
              
              <div className="flex justify-between items-center">
                <button 
                  onClick={prevTestimonial}
                  className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
                >
                  <ArrowRight className="w-5 h-5 rotate-180" />
                </button>
                
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === activeTestimonial ? 'bg-white' : 'bg-white/40'
                      }`}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={nextTestimonial}
                  className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Introduction */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Subscription Plans</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Get more value with our flexible subscription plans designed for individuals, families, and businesses. 
              Enjoy priority booking, exclusive discounts, and premium services at unbeatable prices.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <Users className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Personal Plans</h3>
                <p className="text-gray-600">Perfect for individuals and small families</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <Award className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Business Plans</h3>
                <p className="text-gray-600">Comprehensive solutions for companies</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <Sparkles className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Plans</h3>
                <p className="text-gray-600">Unlimited access and premium benefits</p>
              </div>
            </div>

            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 text-lg">
              Explore Subscription Plans
              <ArrowRight className="w-5 h-5 ml-2 inline" />
            </button>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Special Service Offers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe everyone deserves access to professional services. Take advantage of our special discounts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {specialOffers.map((offer, index) => (
              <div key={index} className="relative bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-5`} />
                
                <div className="relative p-8">
                  <div className="flex items-center mb-6">
                    <div className={`bg-gradient-to-r ${offer.color} text-white rounded-2xl p-4 mr-6`}>
                      {offer.icon}
                    </div>
                    <div>
                      <div className={`bg-gradient-to-r ${offer.color} bg-clip-text text-transparent text-3xl font-bold mb-2`}>
                        {offer.discount}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{offer.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 text-lg">{offer.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {offer.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="space-y-3">
                    <button className={`w-full bg-gradient-to-r ${offer.color} hover:opacity-90 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105`}>
                      Claim Discount
                    </button>
                    <button className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center">
                      <Mail className="w-5 h-5 mr-2" />
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl opacity-90 mb-8">
            Contact us today to discuss your needs and find the perfect service package for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Consultation
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-indigo-600 font-semibold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}