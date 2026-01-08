import React from 'react'

export default function Contact() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-orange-50 to-white p-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-6 bg-white rounded-lg shadow p-8">
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Get in touch:</h1>
          <p className="text-lg text-gray-600">Fill in the form to start a conversation</p>

          <div className="flex items-center text-gray-600">
            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-8 h-8 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="ml-4 font-semibold">Acme Inc, Street, State, Postal Code</span>
          </div>

          <div className="flex items-center text-gray-600">
            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-8 h-8 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.684l1.5 4.493a1 1 0 01-.502 1.21l-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.502l4.49 1.5a1 1 0 01.69.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z" />
            </svg>
            <span className="ml-4 font-semibold">+44 1234567890</span>
          </div>

          <div className="flex items-center text-gray-600">
            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-8 h-8 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="ml-4 font-semibold">info@acme.org</span>
          </div>
        </div>

        <form className="space-y-4">
          <input type="text" name="name" placeholder="Full Name" className="w-full p-3 rounded border border-gray-300 focus:border-orange-500 outline-none" />
          <input type="email" name="email" placeholder="Email" className="w-full p-3 rounded border border-gray-300 focus:border-orange-500 outline-none" />
          <input type="tel" name="tel" placeholder="Telephone Number" className="w-full p-3 rounded border border-gray-300 focus:border-orange-500 outline-none" />
          <button type="submit" className="bg-orange-700 text-white font-semibold py-3 rounded hover:bg-orange-800 transition duration-300">Submit</button>
        </form>
      </div>
    </div>
  )
}
