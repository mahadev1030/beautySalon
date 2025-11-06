import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const services = [
    {
      title: "Hair Styling",
      description: "Expert cuts, coloring, and styling for all hair types",
      icon: "✂️",
    },
    {
      title: "Makeup",
      description: "Professional makeup for any occasion",
      icon: "💄",
    },
    {
      title: "Nail Care",
      description: "Manicures, pedicures, and nail art",
      icon: "💅",
    },
    {
      title: "Facial Treatments",
      description: "Rejuvenating facials and skin care",
      icon: "✨",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Your True Beauty
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Experience luxury beauty treatments and professional care at our premium salon
          </p>
          <Link
            href="/booking"
            className="bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition-colors inline-block"
          >
            Book Appointment
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-pink-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform?</h2>
          <p className="text-xl mb-8">
            Join our community of satisfied clients and experience the best in beauty care
          </p>
          <Link
            href="/contact"
            className="bg-white text-pink-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
