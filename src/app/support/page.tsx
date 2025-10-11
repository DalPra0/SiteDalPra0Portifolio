import Link from 'next/link'

export const metadata = {
  title: 'Support - Dice & Dragons',
  description: 'Get help with Dice & Dragons app',
}

export default function Support() {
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
          Support
        </h1>

        <p className="text-gray-400 mb-12">
          Need help with Dice & Dragons? We're here for you!
        </p>

        <div className="space-y-12">
          {/* FAQ Section */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-white">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 hover:border-primary/50 transition-all"
                >
                  <h3 className="text-xl font-bold mb-3 text-primary">
                    {faq.question}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-white">
              Contact Us
            </h2>

            <div className="bg-gray-800/50 border border-primary/30 rounded-lg p-8">
              <p className="text-gray-300 mb-6">
                Can't find what you're looking for? Reach out to us:
              </p>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 mb-1">Email:</p>
                  <a
                    href="mailto:support@dalpra0.tech"
                    className="text-primary hover:text-yellow-500 text-lg transition-colors"
                  >
                    support@dalpra0.tech
                  </a>
                </div>

                <div>
                  <p className="text-gray-400 mb-1">Response Time:</p>
                  <p className="text-white">Usually within 24-48 hours</p>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Requests */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-white">
              Feature Requests
            </h2>

            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8">
              <p className="text-gray-300 mb-4">
                Have an idea for a new feature? We'd love to hear it!
              </p>
              <p className="text-gray-300">
                Send your suggestions to{' '}
                <a
                  href="mailto:feedback@dalpra0.tech"
                  className="text-primary hover:text-yellow-500 transition-colors"
                >
                  feedback@dalpra0.tech
                </a>
              </p>
            </div>
          </section>

          {/* Known Issues */}
          <section>
            <h2 className="text-3xl font-bold mb-6 text-white">
              Known Issues
            </h2>

            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-8">
              <p className="text-gray-300 mb-4">
                Currently, there are no known major issues. If you discover a bug, please report it
                to us so we can fix it in the next update.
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

const faqs = [
  {
    question: 'How do I use Advantage/Disadvantage?',
    answer:
      'Tap "ROLL MODE" and select "BLESSED" for advantage or "CURSED" for disadvantage. The app will automatically roll two D20s and use the higher (advantage) or lower (disadvantage) result.',
  },
  {
    question: 'How do I shake to roll?',
    answer:
      'Simply shake your device like you would shake physical dice! The app will automatically detect the motion and roll the selected dice. Make sure you\'re not currently in the middle of a roll.',
  },
  {
    question: 'Can I create custom dice?',
    answer:
      'Yes! Tap the "+" button in the dice selector to create a custom die with 2-100 sides. You can also set a proficiency bonus that will be automatically added to all rolls.',
  },
  {
    question: 'How do I change themes?',
    answer:
      'Tap the menu icon (☰) in the top-left corner, then select "Themes". Choose from 7 pre-made themes or create your own custom theme with unlimited color and style combinations.',
  },
  {
    question: 'Does the app work offline?',
    answer:
      'Yes! Dice & Dragons works completely offline. No internet connection is required. All features are available without Wi-Fi or cellular data.',
  },
  {
    question: 'How do I roll multiple dice at once?',
    answer:
      'Tap the dice cluster icon in the dice selector, choose how many dice (1-20) and which type, then tap "ROLL". The app will show all individual results plus the total sum.',
  },
  {
    question: 'Are there any in-app purchases?',
    answer:
      'No! All features, all themes, and all dice types are included with your one-time purchase. No subscriptions, no ads, no hidden costs.',
  },
  {
    question: 'How do I save my custom themes?',
    answer:
      'When creating a custom theme, tap "SAVE THEME" at the top. Your theme will be saved automatically and appear in your Themes list. You can create unlimited custom themes.',
  },
]
