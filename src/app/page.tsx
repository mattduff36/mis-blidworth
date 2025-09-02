import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-12">
            <Image
              src="/images/temp-logo.png"
              alt="Men in Sheds Blidworth Logo"
              width={300}
              height={200}
              className="mx-auto"
              priority
            />
          </div>

          {/* Coming Soon Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-blue-900 mb-4">
              Website Coming Soon
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              We&apos;re building something special for the Men in Sheds community
            </p>
          </div>

          {/* Page Divider */}
          <div className="w-32 h-1 bg-blue-900 mx-auto mb-12 rounded-full"></div>

          {/* Main Content */}
          <div className="bg-white rounded-lg shadow-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Men in Sheds - Blidworth
            </h2>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              A ground-breaking project open to anyone, but mainly focused on those who are retired. 
              Activities include woodworking, skills sharing and socialising in a welcoming workshop environment.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold text-blue-700 mb-4">What We Offer:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Opportunities to socialise and make new friends
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Experience the camaraderie of working with other men
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Put practical skills to good use and share them
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    Try something new and learn new skills
                  </li>
                </ul>
              </div>

              <div className="text-left">
                <h3 className="text-xl font-semibold text-blue-700 mb-4">Schedule & Details:</h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Days:</strong> Tuesday, Wednesday & Thursday</p>
                  <p><strong>Time:</strong> 9am - 1pm</p>
                  <p><strong>Cost:</strong> £4 per session</p>
                  <p><strong>Who:</strong> Open to anyone (mainly retired people)</p>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>
    </main>
  )
}
