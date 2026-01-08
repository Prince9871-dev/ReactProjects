import React from 'react'

export default function About() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 to-white p-6">
      <div className="max-w-6xl grid md:grid-cols-2 gap-10 items-center bg-white shadow rounded-lg p-8">
        <div className="w-full">
          <img
            src="https://tailus.io/sources/blocks/left-image/preview/images/startup.png"
            alt="image"
            className="w-full rounded-lg shadow"
          />
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            React development is carried out by passionate developers
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum omnis voluptatem
            accusantium nemo perspiciatis delectus atque autem! Voluptatum tenetur beatae unde
            aperiam, repellat expedita consequatur! Officiis id consequatur atque doloremque!
          </p>
          <p className="text-gray-700 text-lg">
            Nobis minus voluptatibus pariatur dignissimos libero quaerat iure expedita at?
            Asperiores nemo possimus nesciunt dicta veniam aspernatur quam mollitia.
          </p>
        </div>
      </div>
    </div>
  )
}
