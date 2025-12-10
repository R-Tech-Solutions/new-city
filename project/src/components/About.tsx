import { Shield, Heart, Award, TrendingUp } from 'lucide-react';

export default function About() {
  const aboutData = {
    mainContent: {
      title: 'About Us',
      paragraph1:
        'We are a passionate team of travel experts dedicated to showcasing the incredible beauty and rich culture of Sri Lanka. With years of experience and deep local knowledge, we craft personalized journeys that go beyond typical tourism.',
      paragraph2:
        'Our mission is to create unforgettable experiences while promoting sustainable tourism and supporting local communities. Every tour is designed with care, ensuring you discover the hidden gems and authentic spirit of this magical island.',
      visionTitle: 'Our Vision',
      visionText:
        "To be Sri Lanka's most trusted travel partner, inspiring connections between travelers and the island's natural beauty, cultural heritage, and warm hospitality.",
    },
    features: [
      {
        id: 1,
        icon: Shield,
        title: 'Trusted & Reliable',
        description:
          'Over 10 years of excellence in Sri Lankan tourism with 5000+ happy travelers',
      },
      {
        id: 2,
        icon: Heart,
        title: 'Local Experience',
        description:
          'Authentic insider knowledge and genuine connections with local communities',
      },
      {
        id: 3,
        icon: Award,
        title: 'Award Winning',
        description:
          'Recognized for outstanding service and sustainable tourism practices',
      },
      {
        id: 4,
        icon: TrendingUp,
        title: 'Best Value',
        description:
          'Competitive pricing with no hidden costs and 24/7 customer support',
      },
    ],
  };

  return (
    <section id="about" className="py-20 px-4 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side Content */}
          <div className="animate-slide-up">
            <h2 className="text-5xl font-heading font-bold text-white mb-6">
              {aboutData.mainContent.title}
            </h2>

            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              {aboutData.mainContent.paragraph1}
            </p>

            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              {aboutData.mainContent.paragraph2}
            </p>

            <div className="bg-gradient-to-br from-accent to-accent-dark p-8 rounded-3xl text-primary shadow-xl border border-accent/20">
              <h3 className="text-2xl font-bold mb-4 font-heading">
                {aboutData.mainContent.visionTitle}
              </h3>
              <p className="leading-relaxed font-medium">{aboutData.mainContent.visionText}</p>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aboutData.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.id}
                  className="glass-card rounded-2xl p-6 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)] transition-all duration-500 transform hover:-translate-y-2 cursor-pointer animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-gradient-to-br from-accent to-accent-dark w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
