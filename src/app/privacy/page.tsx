import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy - Dice & Dragons',
  description: 'Privacy Policy for Dice & Dragons app',
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-yellow-500 mb-8 transition-colors"
        >
          ← Back to Home
        </Link>

        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-primary">
          Privacy Policy
        </h1>

        <p className="text-gray-400 mb-12">
          Last updated: October 10, 2025
        </p>

        <div className="prose prose-invert prose-primary max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Overview</h2>
            <p className="text-gray-300 leading-relaxed">
              Dice & Dragons ("the App") is committed to protecting your privacy. This Privacy Policy
              explains how we handle information when you use our dice rolling application.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Data Collection</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              <strong className="text-primary">We do not collect any personal data.</strong>
            </p>
            <p className="text-gray-300 leading-relaxed">
              The App operates entirely locally on your device. We do not:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4 ml-4">
              <li>Collect, store, or transmit any personal information</li>
              <li>Track your usage or behavior</li>
              <li>Require you to create an account</li>
              <li>Use cookies or similar tracking technologies</li>
              <li>Share any data with third parties</li>
              <li>Use analytics or crash reporting services</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Local Storage</h2>
            <p className="text-gray-300 leading-relaxed">
              All app settings and custom themes are stored locally on your device using iOS UserDefaults.
              This data never leaves your device and includes:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4 ml-4">
              <li>Current theme selection</li>
              <li>Custom theme configurations (colors, fonts, effects)</li>
              <li>App preferences and settings</li>
            </ul>
            <p className="text-gray-300 leading-relaxed mt-4">
              This local data is automatically deleted when you uninstall the app.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Internet Connectivity</h2>
            <p className="text-gray-300 leading-relaxed">
              The App does <strong className="text-primary">not require an internet connection</strong> to
              function. All features work completely offline. We do not make any network requests.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Third-Party Services</h2>
            <p className="text-gray-300 leading-relaxed">
              We do not use any third-party services, including:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4 ml-4">
              <li>Analytics platforms</li>
              <li>Advertising networks</li>
              <li>Social media integrations</li>
              <li>Crash reporting services</li>
              <li>Cloud storage providers</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Permissions</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The App uses the following iOS capabilities:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mt-4 ml-4">
              <li>
                <strong className="text-white">Motion Detection:</strong> Used for the "shake to roll"
                feature. This data is processed locally and never transmitted.
              </li>
              <li>
                <strong className="text-white">Audio Playback:</strong> Used for dice roll sound effects.
                No recording or transmission occurs.
              </li>
            </ul>
            <p className="text-gray-300 leading-relaxed mt-4">
              No other permissions are requested or required.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Children's Privacy</h2>
            <p className="text-gray-300 leading-relaxed">
              The App is suitable for all ages (rated 4+). Since we do not collect any personal data,
              there are no special privacy considerations for children.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Changes to This Policy</h2>
            <p className="text-gray-300 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be reflected on
              this page with an updated "Last updated" date. We encourage you to review this policy
              periodically.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Contact</h2>
            <p className="text-gray-300 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <p className="text-primary mt-4">
              <a href="mailto:privacy@dalpra0.tech" className="hover:text-yellow-500 transition-colors">
                privacy@dalpra0.tech
              </a>
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-white">Summary</h2>
            <div className="bg-gray-800/50 border border-primary/30 rounded-lg p-6">
              <p className="text-gray-300 leading-relaxed">
                <strong className="text-primary text-lg">In short:</strong> Dice & Dragons respects your
                privacy completely. We don't collect, store, or share any of your data. Everything stays
                on your device. No tracking, no analytics, no nonsense.
              </p>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800">
          <Link
            href="/"
            className="inline-flex items-center text-primary hover:text-yellow-500 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
