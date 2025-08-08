import React, { useState, useEffect } from "react";
import {Link, useNavigate } from "react-router-dom";

const LandingPage = () => {
    const [status, setStatus] = useState(null);
    const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    fetch("/api/status") // Using relative URL thanks to Vite proxy
      .then((res) => res.json())
      .then((data) => console.log("API connected:", data))
      .catch((err) => console.error("API error:", err));

    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        // Set isScrolled to true if the user has scrolled more than 50px
        setIsScrolled(window.scrollY > 50);
      };

      // Add the event listener when the component mounts
      window.addEventListener("scroll", handleScroll);

      // Clean up the event listener when the component unmounts
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []); // The empty dependency array ensures this runs only once

    return (
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? // New classes for the scrolled state
              "bg-white shadow-xl"
            : // The initial transparent state
              "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
              LaundryPro
            </div>
            <div className="hidden md:flex space-x-8">
              <Link
                to="/services"
                className={`transition-all duration-300 font-medium relative group hover:scale-110
                  ${isScrolled ? "text-gray-800 hover:text-purple-600" : "text-white hover:text-purple-300"}`}
              >
                Services
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
              {[ "Plans", "Business", "Careers", "Reviews"].map(
                (item, i) => (
                  <a
                    key={i}
                    href={`#${item.toLowerCase()}`}
                    // Conditionally change text color based on scroll state
                    className={`transition-all duration-300 font-medium relative group hover:scale-110
               ${
                 isScrolled
                   ? "text-gray-800 hover:text-purple-600"
                   : "text-white hover:text-purple-300"
               }`}
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                )
              )}
            </div>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/25 font-semibold"
             onClick={() => navigate("/signup")}

            >
              Get Started
            </button>
          </div>
        </div>
      </nav>
    );
  };

  const Hero = () => (
    <section className="relative z-10 text-center px-6  pt-32 min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div
          className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=&#34;60&#34;%20height=&#34;60&#34;%20viewBox=&#34;0%200%2060%2060&#34;%20xmlns=&#34;http://www.w3.org/2000/svg&#34;%3E%3Cg%20fill=&#34;none&#34;%20fill-rule=&#34;evenodd&#34;%3E%3Cg%20fill=&#34;%239C92AC&#34;%20fill-opacity=&#34;0.1&#34;%3E%3Ccircle%20cx=&#34;30&#34;%20cy=&#34;30&#34;%20r=&#34;4&#34;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]
 animate-pulse"
        ></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-float opacity-70`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="absolute right-0 top-0 h-full w-1/2 max-w-md opacity-20 md:opacity-30 pointer-events-none z-0">
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80" // Use your own laundry/cleaning themed image
          alt="Laundry Illustration"
          className="hidden md:block absolute right-0 left-8 top-0 h-full w-1/8 object-cover opacity-100 pointer-events-none"
        />
      </div>

      <div className="relative z-10 text-center px-6 w-full">
        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight ">
          <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent animate-gradient">
            We Care About
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent animate-bounce">
            Your Laundry
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
          Experience premium laundry care with our revolutionary pickup &
          delivery service. Let us handle the dirty work while you live your
          best life.
        </p>

        <div className="relative mb-12">
          <div
            className="w-full max-w-3xl mx-auto p-8 lg:p-12 
    bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl 
    backdrop-blur-sm border border-white/20 
    shadow-2xl 
    transform hover:scale-105 transition-all duration-500"
          >
            {/* Heading for the Features */}
            <h3 className="text-center text-3xl font-bold text-white mb-8">
              Why Choose LaundryPro?
            </h3>

            {/* Grid for the features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
              {/* Feature 1: Easy Pickup */}
              <div className="flex flex-col items-center text-center">
                <span className="w-12 h-12 stroke-currentColor strokeLinecap-round text-4xl mb-2">
                  🧺
                </span>
                <span className="text-white font-medium">Easy Pickup</span>
              </div>

              {/* Feature 2: Eco-friendly */}
              <div className="flex flex-col items-center text-center">
                <span className="w-12 h-12 text-4xl mb-2">🌱</span>
                <span className="text-white font-medium">Eco-friendly</span>
              </div>

              {/* Feature 3: Fast Delivery */}
              <div className="flex flex-col items-center text-center">
                {/* <svg className="w-12 h-12 text-white mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> */}
                <span className=" w-12 h-12 text-4xl mb-2">🚚</span>
                <span className="text-white font-medium font-semibold ">
                  Fast Delivery
                </span>
              </div>

              {/* Feature 4: Top Rated */}
              <div className="flex flex-col items-center text-center">
                <span className="w-12 h-12 text-4xl mb-2">⭐</span>
                <span className="text-white font-medium">Top Rated</span>
              </div>
            </div>

            {/* Buttons Section */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              <button className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/50">
                Book Now - Free Pickup
              </button>
              <button className="w-full md:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold transform hover:bg-white hover:text-purple-600 transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );

  const Services = () => (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=&#34;40&#34;%20height=&#34;40&#34;%20viewBox=&#34;0%200%2040%2040&#34;%20xmlns=&#34;http://www.w3.org/2000/svg&#34;%3E%3Cg%20fill=&#34;%23f0f0f0&#34;%20fill-opacity=&#34;0.5&#34;%3E%3Cpath%20d=&#34;M20%2020c0%204.418%200%208%200%208s-8-3.582-8-8%203.582-8%208-8%208%203.582%208%208z&#34;/%3E%3C/g%3E%3C/svg%3E')]
 opacity-30"
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Our Premium Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of laundry with our innovative three-step
            process designed for modern lifestyles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              title: "Smart Booking",
              desc: "Schedule pickup with our intelligent app that learns your preferences and suggests optimal times.",
              icon: "📱",
              gradient: "from-purple-500 to-indigo-600",
            },
            {
              title: "Eco-Clean Process",
              desc: "Advanced eco-friendly cleaning with premium detergents and state-of-the-art equipment.",
              icon: "🌿",
              gradient: "from-green-500 to-teal-600",
            },
            {
              title: "Express Delivery",
              desc: "Lightning-fast delivery with real-time tracking and premium packaging for your clothes.",
              icon: "⚡",
              gradient: "from-orange-500 to-pink-600",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-gray-100 overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              ></div>

              <div className="relative z-10">
                <div className="text-4xl mb-4 animate-bounce">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {service.desc}
                </p>
              </div>

              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full transform group-hover:scale-150 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-full text-xl font-bold hover:from-purple-700 hover:to-blue-700 transform hover:scale-110 transition-all duration-300 shadow-xl hover:shadow-purple-500/30">
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  );

  const Subscriptions = () => (
    <section
      id="plans"
      className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=&#34;60&#34;%20height=&#34;60&#34;%20viewBox=&#34;0%200%2060%2060&#34;%20xmlns=&#34;http://www.w3.org/2000/svg&#34;%3E%3Cg%20fill=&#34;none&#34;%20fill-rule=&#34;evenodd&#34;%3E%3Cg%20fill=&#34;%23ffffff&#34;%20fill-opacity=&#34;0.03&#34;%3E%3Ccircle%20cx=&#34;30&#34;%20cy=&#34;30&#34;%20r=&#34;2&#34;/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]
 animate-pulse"
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 text-white">
            Choose Your
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {" "}
              Plan
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Flexible subscription plans designed to fit your lifestyle and
            budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              plan: "Solo",
              desc: "Perfect for individuals who value convenience and quality.",
              price: "$29",
              features: [
                "5 items/week",
                "Free pickup & delivery",
                "Eco-friendly cleaning",
                "24/7 support",
              ],
              gradient: "from-purple-500 to-indigo-600",
              popular: false,
            },
            {
              plan: "Duo",
              desc: "Ideal for couples sharing laundry responsibilities.",
              price: "$49",
              features: [
                "12 items/week",
                "Priority scheduling",
                "Premium detergents",
                "Same-day service",
                "Stain protection",
              ],
              gradient: "from-pink-500 to-purple-600",
              popular: true,
            },
            {
              plan: "Family",
              desc: "Comprehensive solution for busy families.",
              price: "$79",
              features: [
                "Unlimited items",
                "Dedicated pickup times",
                "Delicate item care",
                "Folding service",
                "Emergency cleaning",
              ],
              gradient: "from-blue-500 to-teal-600",
              popular: false,
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 transform hover:scale-105 transition-all duration-500 ${
                item.popular
                  ? "ring-4 ring-pink-400/50 shadow-2xl shadow-pink-500/20"
                  : ""
              }`}
            >
              {item.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold animate-pulse">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-4">
                  {item.plan}
                </h3>
                <p className="text-white/70 mb-6">{item.desc}</p>
                <div className="mb-6">
                  <span className="text-5xl font-black text-white">
                    {item.price}
                  </span>
                  <span className="text-white/60">/month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {item.features.map((feature, j) => (
                  <li key={j} className="flex items-center text-white/80">
                    <span className="text-green-400 mr-3">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full bg-gradient-to-r ${item.gradient} text-white py-4 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
              >
                Choose {item.plan}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Business = () => (
    <section
      id="business"
      className="py-20 bg-gradient-to-b from-white to-gray-100"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Enterprise Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scalable laundry solutions for businesses of all sizes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Hospitality",
              desc: "Premium linen and towel services for hotels, Airbnb, and vacation rentals with guaranteed freshness.",
              icon: "🏨",
            },
            {
              title: "Food Service",
              desc: "Professional uniform and linen cleaning for restaurants with quick turnaround and stain removal.",
              icon: "🍽️",
            },
            {
              title: "Partnerships",
              desc: "Join our growing network as a franchise partner or vendor with comprehensive support systems.",
              icon: "🤝",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100"
            >
              <div className="text-5xl mb-6 group-hover:animate-bounce">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Testimonials = () => (
    <section
      id="reviews"
      className="py-20 bg-gradient-to-br from-purple-50 to-blue-50"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Customer Love
          </h2>
          <p className="text-xl text-gray-600">
            See what our satisfied customers have to say
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote:
                "LaundryPro transformed my weekly routine! The app is intuitive and the service is consistently excellent.",
              name: "Anoosh K.",
              role: "Tech Professional",
              rating: 5,
              gradient: "from-purple-400 to-pink-500",
            },
            {
              quote:
                "As a busy parent, this service is a lifesaver. Clean clothes delivered perfectly folded - what more could I ask for?",
              name: "Katie M.",
              role: "Working Mom",
              rating: 5,
              gradient: "from-blue-400 to-teal-500",
            },
            {
              quote:
                "Outstanding quality at reasonable prices. The eco-friendly approach aligns perfectly with my values.",
              name: "Francesca R.",
              role: "Environmental Consultant",
              rating: 5,
              gradient: "from-green-400 to-blue-500",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100"
            >
              <div className="flex mb-4">
                {[...Array(item.rating)].map((_, j) => (
                  <span key={j} className="text-yellow-400 text-xl">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-gray-700 italic text-lg leading-relaxed mb-6">
                "{item.quote}"
              </p>
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${item.gradient} rounded-full flex items-center justify-center text-white font-bold text-lg mr-4`}
                >
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{item.name}</p>
                  <p className="text-gray-500 text-sm">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Footer = () => (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              LaundryPro
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Revolutionizing laundry care with premium service and eco-friendly
              practices.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-purple-300">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Pickup & Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Dry Cleaning
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Eco-Friendly Care
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-purple-300">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-purple-300">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  Track Order
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 LaundryPro. All rights reserved. Made with 💜 for clean
            living.
          </p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="font-sans">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 200% 200%;
        }
      `}</style>

      <Navbar />
      <Hero />
      <Services />
      <Subscriptions />
      <Business />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default LandingPage;