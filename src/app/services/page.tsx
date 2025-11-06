import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      id: 'haircuts',
      title: 'Haircuts & Styling',
      description: 'Professional haircuts and styling services for all hair types',
      treatments: [
        { name: 'Haircut & Style', price: '$45+' },
        { name: 'Color & Highlights', price: '$85+' },
        { name: 'Hair Treatment', price: '$35+' },
        { name: 'Bridal Styling', price: '$120+' },
      ],
    },
    {
      id: 'makeup',
      title: 'Makeup Services',
      description: 'Professional makeup application for any occasion',
      treatments: [
        { name: 'Natural Makeup', price: '$50' },
        { name: 'Evening Makeup', price: '$65' },
        { name: 'Bridal Makeup', price: '$150' },
        { name: 'Makeup Lesson', price: '$80' },
      ],
    },
    {
      id: 'nails',
      title: 'Nail Care',
      description: 'Complete nail care services for hands and feet',
      treatments: [
        { name: 'Manicure', price: '$25' },
        { name: 'Pedicure', price: '$35' },
        { name: 'Gel Nails', price: '$45' },
        { name: 'Nail Art', price: '$15+' },
      ],
    },
    {
      id: 'facial',
      title: 'Facial Treatments',
      description: 'Rejuvenating facial treatments for all skin types',
      treatments: [
        { name: 'Basic Facial', price: '$60' },
        { name: 'Deep Cleansing', price: '$75' },
        { name: 'Anti-Aging', price: '$90' },
        { name: 'Hydrating', price: '$70' },
      ],
    },
    {
      id: 'massage',
      title: 'Massage Therapy',
      description: 'Relaxing massage treatments for stress relief',
      treatments: [
        { name: 'Swedish Massage', price: '$70' },
        { name: 'Deep Tissue', price: '$85' },
        { name: 'Hot Stone', price: '$95' },
        { name: 'Aromatherapy', price: '$80' },
      ],
    },
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
        
        <div className="space-y-16">
          {services.map((service) => (
            <section key={service.id} id={service.id} className="scroll-mt-20">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-8">
                  <h2 className="text-2xl font-bold mb-4">{service.title}</h2>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {service.treatments.map((treatment, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
                      >
                        <span className="font-medium">{treatment.name}</span>
                        <span className="text-pink-600 font-semibold">
                          {treatment.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/booking"
            className="bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-700 transition-colors inline-block"
          >
            Book an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}