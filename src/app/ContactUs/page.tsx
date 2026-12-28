"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

export default function ContactUsPage() {
  return (
    <>
      <Header />
      <section className="pb-14 pt-24 lg:pt-40 lg:pb-24 bg-[var(--background2)]  relative top-shape overflow-hidden">
        <Image
          src="/building.png"
          alt="building"
          width={600}
          height={600}
          className="object-cover w-[150px] lg:w-[350px] opacity-40 absolute bottom-0 right-0 "
        />
        <div className="max-w-[1360px] mx-auto px-6 grid grid-cols-1  gap-8 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-[1360px] max-h-[calc(100vh-80px)]   h-full flex flex-col  text-left"
          >
            <h5 className="bg-[var(--siteColor)] w-fit px-3 py-[2px] mb-2 uppercase text-sm md:text-md text-white">
              Contact HOST ON PDL
            </h5>

            <h1 className="text-4xl md:text-[44px] xl:text-[76px] font-bold mb-2 head-font max-w-[750px]">
              Two worlds. <span className="text-site">One</span> standard of excellence.
            </h1>

            <div className=" max-w-[600px]">
              <p className="text-md md:text-xl my-3 font-light2  leading-tight text-justify">
                Host On PDL builds enterprise-grade software and digital infrastructure — and stewards investment access into Dubai&apos;s most trusted developments. Connect with our Kerala and UAE teams.
              </p>
            </div>
          </motion.div>
        </div>
      </section>


      <ContactUs />
      <section className="w-full h-[400px] overflow-hidden">

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3904.466028299119!2d75.36874957453098!3d11.872602838020189!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba43d3396df5c8d%3A0x1b182dd264f45d3e!2sHost%20On%20Pdl.Com!5e0!3m2!1sen!2sin!4v1775531501254!5m2!1sen!2sin" width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy" ></iframe>
      </section>
      <Footer />
    </>
  );
}
