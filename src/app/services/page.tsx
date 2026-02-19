import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

const services = [
  {
    id: 'mechanical',
    title: 'Mechanical Calibration',
    description: 'Precision calibration for all mechanical instruments and equipment.',
    image: '/images/services/mechanical.jpg',
    details: [
      'Calibration of Vernier Calipers, Micrometers, and Height Gauges',
      'Torque Wrench Calibration',
      'Pressure Gauge Calibration',
      'Mass and Weighing Instruments',
      'Dimensional Measuring Equipment'
    ]
  },
  {
    id: 'thermal',
    title: 'Thermal Calibration',
    description: 'Accurate thermal measurements and calibration services.',
    image: '/images/services/thermal.jpg',
    details: [
      'Temperature Controllers and Indicators',
      'Thermocouples and RTDs',
      'Temperature Chambers and Ovens',
      'Infrared Thermometers',
      'Thermal Imaging Cameras'
    ]
  },
  {
    id: 'electrical',
    title: 'Electrical Calibration',
    description: 'Comprehensive calibration services for electrical test equipment.',
    image: '/images/services/electrical.jpg',
    details: [
      'Multimeters and Clamp Meters',
      'Oscilloscopes and Function Generators',
      'Power Supplies and Load Banks',
      'Insulation Testers',
      'Electrical Safety Testers'
    ]
  },
  {
    id: 'pressure',
    title: 'Pressure Calibration',
    description: 'Precise calibration of pressure measuring instruments.',
    image: '/images/services/pressure.jpg',
    details: [
      'Digital Pressure Gauges',
      'Pressure Transmitters and Transducers',
      'Pressure Switches',
      'Dead Weight Testers',
      'Pressure Controllers'
    ]
  },
  {
    id: 'flow',
    title: 'Flow Calibration',
    description: 'Accurate flow measurement and calibration services.',
    image: '/images/services/flow.jpg',
    details: [
      'Flow Meters',
      'Flow Controllers',
      'Rotameters',
      'Turbine Meters',
      'Mass Flow Controllers'
    ]
  },
  {
    id: 'dimensional',
    title: 'Dimensional Calibration',
    description: 'Precision measurement and calibration of dimensional equipment.',
    image: '/images/services/dimensional.jpg',
    details: [
      'Micrometers and Calipers',
      'Height Gauges and Depth Gauges',
      'Dial Indicators',
      'Gauge Blocks',
      'Surface Plates'
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <div className="flex items-center space-x-2 text-blue-200">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Calibration Services</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer a comprehensive range of calibration services to meet all your instrumentation needs.
              Our NABL accredited laboratory ensures the highest standards of accuracy and reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link 
                    href={`/services/${service.id}`}
                    className="text-blue-600 font-medium inline-flex items-center hover:text-blue-800"
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
}
