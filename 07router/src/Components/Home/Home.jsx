import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <aside className="relative overflow-hidden rounded-lg text-black mx-2 sm:mx-16 py-16 bg-gradient-to-br from-orange-50 to-white shadow-md">
        <div className="relative z-10 max-w-screen-xl px-4 pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
          <div className="max-w-xl space-y-8 text-center sm:text-right sm:ml-auto">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-800">
              Download Now
              <span className="hidden sm:block text-4xl">Lorem Ipsum</span>
            </h2>

            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 text-white bg-orange-700 rounded-lg font-medium hover:bg-orange-800 transition"
            >
              <svg fill="white" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
              </svg>
              <span className="ml-2">Download now</span>
            </Link>
          </div>
        </div>

        <div className="absolute inset-0 flex justify-center sm:justify-end items-center sm:my-20 pt-12">
          <img className="w-64 sm:w-96" src="https://i.ibb.co/5BCcDYB/Remote2.png" alt="image1" />
        </div>
      </aside>

      <div className="grid place-items-center mt-16">
        <img className="w-48 sm:w-96" src="https://i.ibb.co/2M7rtLk/Remote1.png" alt="image2" />
      </div>

      <h1 className="text-center text-2xl sm:text-5xl py-10 font-semibold text-gray-800">Lorem Ipsum Yojo</h1>
    </div>
  )
}
