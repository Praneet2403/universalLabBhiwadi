import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <div className="flex items-center space-x-2 text-blue-200">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* About Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Global Calibration began with a vision to provide reliable and accurate calibration services to industries across the globe. 
                  What started as a small team of dedicated professionals has now grown into a trusted name in the calibration industry.
                </p>
                <p>
                  Our journey has been marked by continuous improvement, technological advancement, and an unwavering commitment to quality. 
                  Today, we are proud to be a NABL accredited laboratory, serving clients from various sectors with precision and excellence.
                </p>
                <p>
                  Our team of certified professionals brings together years of experience and expertise, ensuring that every instrument we 
                  calibrate meets the highest standards of accuracy and reliability.
                </p>
              </div>
            </div>
            <div className="relative h-96">
              <Image
                src="/images/about-1.jpg"
                alt="Our Laboratory"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To provide accurate, reliable, and traceable calibration services that help our clients maintain the highest standards of quality and compliance in their operations.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the most trusted and preferred calibration service provider globally, recognized for our technical excellence, integrity, and customer-centric approach.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mt-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
              <div className="w-20 h-1 bg-yellow-500 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'NABL Accredited',
                  description: 'Our laboratory is accredited by NABL, ensuring the highest standards of calibration services.'
                },
                {
                  title: 'Experienced Team',
                  description: 'Our team of certified professionals brings years of experience and expertise to every calibration.'
                },
                {
                  title: 'Advanced Equipment',
                  description: 'We use state-of-the-art equipment and follow international standards for all our calibration services.'
                },
                {
                  title: 'Customer Focus',
                  description: 'We prioritize our customers needs and strive to provide exceptional service and support.'
                }
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
