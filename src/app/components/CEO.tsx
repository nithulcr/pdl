"use client";

import Image from "next/image";
import AnimatedButton from "./AnimatedButton";


export default function CEO() {

  return (

    <section className="bg-[var(--background2)] py-14 lg:py-24">
      <div className="max-w-[1250px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
        <div className="relative flex justify-center  lg:flex h-full">

          <Image
            src="/ceo-pdl.png"
            alt="CEO"
            width={700}
            height={700}
            className="object-cover   mx-auto max-w-[500px] max-h-[calc(100vh-120px)] w-full"
          />

        </div>
        <div className="flex flex-col gap-4 lg:gap-6 relative pt-7 md:pt-0">
          <Image
            src="/quate.png"
            alt="quate"
            width={1000}
            height={1000}
            className="object-cover w-[50px] md:w-[100px] opacity-20 absolute top-[-20px] left-[-10px] lg:top-[-70px] lg:left-[-50px] scale-x-[-1]"
          />
          <Image
            src="/quate.png"
            alt="quate"
            width={1000}
            height={1000}
            className="object-cover w-[50px] md:w-[100px] opacity-20 absolute bottom-[-20px] right-0"
          />
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-site mb-2 uppercase text-md">
              CEO Message
            </div>
            <h2

              className="text-3xl lg:text-[54px] max-w-[550px] font-bold mb-2 leading-none"
            >
              Raju Padinhattayil
            </h2>
            <span>Founder And CEO, HOST ON PDL</span>
          </div>

          <p className="leading-relaxed text-justify font-light">
            Raju Padinhattayil is the Founder and CEO of HOST ON PDL, with more than 15 years of experience in website development, digital technology, business development and online marketing.<br></br>
            Under his leadership, HOST ON PDL has evolved from a website development company in Kerala, India, into an international technology and real estate services business.
            Recognising the growing influence of digital technology in the property industry, he expanded the company's operations into real estate more than six years ago.
            His vision is to combine artificial intelligence, performance marketing, automation and real estate expertise to create a more efficient and customer-focused property-buying experience.
            Today, his focus remains on technological innovation, developer partnerships, international market expansion and sustainable business growth.

          </p>


          <AnimatedButton href="https://wa.me/+919846272623" label="Message on Whatsapp" className="w-fit text-white lg:mt-2 whatsapp-btn" />


        </div>

      </div>
    </section>

  );
}
