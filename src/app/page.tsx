import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-dark via-gray-900 to-dark">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.1),transparent_50%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-5xl sm:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-yellow-500 to-primary bg-clip-text text-transparent">
                Dice & Dragons
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-300 mb-4">
              The Ultimate 3D Dice Roller
            </p>
            
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              Roll stunning 3D dice for D&D and tabletop RPGs. Realistic physics, 
              7 epic themes, and complete customization. No ads. No subscriptions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://apps.apple.com/app/dice-dragons"
                className="inline-flex items-center px-8 py-4 bg-primary text-dark font-bold rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-lg shadow-primary/50"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5M13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
                </svg>
                Download on App Store
              </a>
              
              <Link
                href="/privacy"
                className="inline-flex items-center px-8 py-4 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-primary">
            Features
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-primary/50 transition-all"
              >
                <div className="text-primary text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-dark via-gray-900 to-dark">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Roll?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Download Dice & Dragons today and bring beautiful 3D dice to your next adventure.
          </p>
          <a
            href="https://apps.apple.com/app/dice-dragons"
            className="inline-flex items-center px-8 py-4 bg-primary text-dark font-bold rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-lg shadow-primary/50"
          >
            Get it on App Store
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400">
              © 2025 Dice & Dragons. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-gray-400 hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/support" className="text-gray-400 hover:text-primary transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

const features = [
  {
    icon: '🎲',
    title: 'Realistic 3D Dice',
    description: 'Beautiful 3D graphics with authentic physics simulation. D4, D6, D8, D10, D12, and D20.',
  },
  {
    icon: '⚔️',
    title: 'D&D 5E Ready',
    description: 'Advantage and Disadvantage rolls built-in. Proficiency bonus automatically calculated.',
  },
  {
    icon: '🎨',
    title: '7 Stunning Themes',
    description: 'Classic D&D, Medieval, Cyberpunk, Horror, Norse, Arcane, and Light Mode.',
  },
  {
    icon: '✨',
    title: 'Full Customization',
    description: 'Change colors, textures, fonts, and effects. Create unlimited custom themes.',
  },
  {
    icon: '📱',
    title: 'Portrait & Landscape',
    description: 'Full interface in portrait. Quick-roll mode in landscape. Auto-switching.',
  },
  {
    icon: '🚫',
    title: 'No Nonsense',
    description: 'No ads. No subscriptions. No tracking. Buy once, roll forever.',
  },
]
