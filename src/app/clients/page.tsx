import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

const clients = [
  { name: 'Client 1', logo: '/images/clients/logo1.png' },
  { name: 'Client 2', logo: '/images/clients/logo2.png' },
  { name: 'Client 3', logo: '/images/clients/logo3.png' },
  { name: 'Client 4', logo: '/images/clients/logo4.png' },
  { name: 'Client 5', logo: '/images/clients/logo5.png' },
  { name: 'Client 6', logo: '/images/clients/logo6.png' },
  { name: 'Client 7', logo: '/images/clients/logo7.png' },
  { name: 'Client 8', logo: '/images/clients/logo8.png' },
  { name: 'Client 9', logo: '/images/clients/logo9.png' },
  { name: 'Client 10', logo: '/images/clients/logo10.png' },
  { name: 'Client 11', logo: '/images/clients/logo11.png' },
  { name: 'Client 12', logo: '/images/clients/logo12.png' },
];

export default function ClientsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Valued Clients</h1>
          <div className="flex items-center space-x-2 text-blue-200">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span>Clients</span>
          </div>
        </div>
      </div>

      {/* Clients Grid */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Industry Leaders</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are proud to have worked with a diverse range of clients who trust us for their calibration needs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {clients.map((client) => (
              <div key={client.name} className="flex items-center justify-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-16 w-32">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
