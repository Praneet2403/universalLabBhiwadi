import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-blue-900 text-white py-20">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-50">
        <Image
          src="/images/hero-bg.jpg"
          alt="Calibration Laboratory"
          layout="fill"
          objectFit="cover"
          priority
        />
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Leader in Testing & Calibration Services
          </h1>
          <p className="text-xl mb-8">
            NABL Accredited Laboratory providing precise and reliable calibration services 
            for all your instrumentation needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/services" 
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded transition duration-300 text-center"
            >
              Our Services
            </Link>
            <Link 
              href="/contact" 
              className="bg-transparent hover:bg-white/10 text-white font-bold py-3 px-8 border-2 border-white rounded transition duration-300 text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
