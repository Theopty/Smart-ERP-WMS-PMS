import Link from 'next/link';
import { ArrowRight, Package, TrendingUp, Users, BarChart } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            Smart ERP/WMS/PMS
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Modular ERP system with dynamic customization. Pay only for what you need.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/auth/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition border-2 border-blue-600"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Package className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Inventory & WMS</h3>
            <p className="text-gray-600">
              Complete warehouse management with barcode scanning and automation
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Finance & Accounting</h3>
            <p className="text-gray-600">
              Full accounting suite with GL, AP, AR, and financial reporting
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <Users className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">CRM & Sales</h3>
            <p className="text-gray-600">
              Manage customer relationships and drive sales growth
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <BarChart className="w-12 h-12 text-orange-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Business Intelligence</h3>
            <p className="text-gray-600">
              Real-time dashboards and predictive analytics
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="mt-16 bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-8">Simple, Modular Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border-2 border-gray-200 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Base Module</h3>
              <div className="text-4xl font-bold text-blue-600 mb-4">$5</div>
              <p className="text-gray-600 mb-4">per month</p>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>✓ Core features included</li>
                <li>✓ Multi-tenant support</li>
                <li>✓ Mobile access</li>
                <li>✓ Email support</li>
              </ul>
            </div>

            <div className="text-center p-6 border-2 border-blue-600 rounded-lg bg-blue-50">
              <h3 className="text-xl font-semibold mb-2">Add-on Features</h3>
              <div className="text-4xl font-bold text-blue-600 mb-4">+$1</div>
              <p className="text-gray-600 mb-4">per feature/month</p>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>✓ Advanced automation</li>
                <li>✓ Custom integrations</li>
                <li>✓ Advanced analytics</li>
                <li>✓ Premium support</li>
              </ul>
            </div>

            <div className="text-center p-6 border-2 border-gray-200 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
              <div className="text-4xl font-bold text-blue-600 mb-4">Custom</div>
              <p className="text-gray-600 mb-4">contact us</p>
              <ul className="text-left space-y-2 text-sm text-gray-600">
                <li>✓ Unlimited users</li>
                <li>✓ Dedicated support</li>
                <li>✓ SLA guarantee</li>
                <li>✓ Custom development</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to transform your business?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Start your 30-day free trial. No credit card required.
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-12 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition"
          >
            Start Free Trial <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </div>
  );
}
