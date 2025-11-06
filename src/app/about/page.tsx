export default function AboutPage() {
  const team = [
    {
      name: 'Jane Doe',
      role: 'Senior Hair Stylist',
      description: 'With over 10 years of experience in hair styling and coloring.',
      image: '/team/stylist-1.jpg',
    },
    {
      name: 'Emily Smith',
      role: 'Makeup Artist',
      description: 'Professional makeup artist specializing in bridal and special events makeup.',
      image: '/team/makeup-1.jpg',
    },
    {
      name: 'Sarah Johnson',
      role: 'Nail Technician',
      description: 'Expert in nail art and care with 8 years of experience.',
      image: '/team/nail-1.jpg',
    },
    {
      name: 'Maria Garcia',
      role: 'Skincare Specialist',
      description: 'Certified esthetician with expertise in facial treatments.',
      image: '/team/facial-1.jpg',
    },
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        {/* About Section */}
        <section className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold mb-8">About Our Salon</h1>
          <p className="text-lg text-gray-600 mb-8">
            Welcome to Beauty Salon, where beauty meets expertise. With over a decade of experience,
            we've been helping our clients look and feel their best through our premium beauty services.
          </p>
          <p className="text-lg text-gray-600">
            Our team of skilled professionals is dedicated to providing you with the highest quality
            services in a welcoming and relaxing environment. We use only premium products and stay
            up-to-date with the latest trends and techniques in the beauty industry.
          </p>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⭐️</div>
              <h3 className="text-xl font-semibold mb-4">Expert Team</h3>
              <p className="text-gray-600">
                Our professionals are highly trained and experienced in their respective fields.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold mb-4">Premium Products</h3>
              <p className="text-gray-600">
                We use only high-quality, professional-grade products for all our services.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-semibold mb-4">Relaxing Environment</h3>
              <p className="text-gray-600">
                Enjoy our peaceful and comfortable salon atmosphere during your visit.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-gray-200">
                  {/* Replace with actual team member images */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    Photo
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-pink-600 mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center mt-16">
          <h2 className="text-2xl font-bold mb-4">Ready to Experience Our Services?</h2>
          <p className="text-gray-600 mb-8">Book an appointment today and let us pamper you</p>
          <a
            href="/booking"
            className="bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition-colors inline-block"
          >
            Book Now
          </a>
        </section>
      </div>
    </div>
  );
}