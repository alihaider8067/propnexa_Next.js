
"use client";

import Image from "next/image";
import CustomButton from "@/components/CustomButton";

export default function Hero() {
  return (
    <section className="relative flex min-h-[650px] w-full items-center overflow-hidden px-6 py-20 lg:px-16">

      {/* Full Hero Background Image */}
      <Image
        src="/hero.jpg"
        alt="Modern luxury property"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Find Your Perfect Property, Your Dream Home Starts Here!
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-100">
          Explore properties, discover your ideal home, and find the
          perfect place to live or invest with PropNexa.
        </p>

        <CustomButton
          title="Explore Properties"
          containerStyles="mt-10 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          handleClicked={() => {
            window.location.href = "/Properties";
          }}
        />
      </div>

    </section>
  );
}
