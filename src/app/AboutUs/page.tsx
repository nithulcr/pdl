"use client";
import Image from "next/image";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Bot,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Globe,
  Handshake,
  HeartHandshake,
  Layers,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Waves,
} from "lucide-react";
import { useStaggeredFadeUp } from "../components/useStaggeredFadeUp";
import AnimatedButton from "../components/AnimatedButton";
import SignatureIcon from "../components/SignatureIcon";


import Header from "../components/Header";
import CEO from "../components/CEO";
import Team from "../components/Team";


import Footer from "../components/Footer";



interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

const featuresEn: Feature[] = [
  {
    id: "01",
    icon: "/emaar.png",
    title: "Emaar Properties",
    description:
      " Downtown Dubai, Dubai Hills Estate, Dubai Creek Harbour.",
  },
  {
    id: "02",
    icon: "/binghatti.png",
    title: "Binghatti",
    description:
      " Business Bay, Al Jaddaf, Dubai Science Park.",
  },
  {
    id: "03",
    icon: "/danube.png",
    title: "Danube Properties",
    description:
      " JVC (Jumeirah Village Circle), Arjan, Liwan, Al Furjan.",
  },
  {
    id: "04",
    icon: "/sobha.png",
    title: "Sobha Realty",
    description:
      " Sobha Hartland, Mohammed Bin Rashid City.",
  },
  {
    id: "05",
    icon: "/nakheel.png",
    title: "Nakheel",
    description:
      " Palm Jumeirah, Dubai Islands, District One.",
  },
  {
    id: "06",
    icon: "/damac.png",
    title: "Damac Properties",
    description:
      " DAMAC Hills, Akoya, Business Bay.",
  },
  {
    id: "07",
    icon: "/meraas.png",
    title: "Meraas",
    description:
      " City Walk, Bluewaters Island, Port de La Mer.",
  },
  {
    id: "08",
    icon: "/ellington.png",
    title: "Ellington Properties",
    description:
      " Dubai Hills Estate, JVC (Jumeirah Village Circle), Downtown Dubai.",
  },
];

const realEstateMarkets = [
  {
    id: "01",
    region: "Emirate Flagship",
    title: "Dubai, UAE",
    description:
      "Discover off-plan properties, luxury apartments, premium villas, branded residences and investment opportunities across Dubai's residential communities.",
    icon: Building2,
    spanClass: "lg:col-span-2",
  },
  {
    id: "02",
    region: "UAE Capital",
    title: "Abu Dhabi, UAE",
    description:
      "Explore waterfront developments, family-friendly communities, luxury apartments and residential villas across the UAE capital.",
    icon: Compass,
    spanClass: "lg:col-span-2",
  },
  {
    id: "03",
    region: "Coastal Growth",
    title: "Ras Al Khaimah, UAE",
    description:
      "Discover beachfront properties, island developments, waterfront residences and emerging investment destinations, including Al Marjan Island.",
    icon: Waves,
    spanClass: "lg:col-span-2",
  },
  {
    id: "04",
    region: "Gulf Network",
    title: "GCC Region",
    description:
      "We connect prospective investors and homebuyers across the Gulf region with relevant real estate projects and developer opportunities.",
    icon: Globe,
    spanClass: "lg:col-span-3",
  },
  {
    id: "05",
    region: "Heritage & NRI Advisory",
    title: "India — Pan India",
    description:
      "Our Indian heritage and market experience enable us to support domestic homebuyers, Non-Resident Indians (NRIs) and international investors exploring residential properties across India.",
    icon: MapPin,
    spanClass: "lg:col-span-3",
  },
];

const whyChooseItems = [
  {
    id: "01",
    metric: "15+ Years",
    title: "15+ Years of Technology Expertise",
    description:
      "An established background in website development, software solutions, digital marketing and business technology.",
    icon: Cpu,
  },
  {
    id: "02",
    metric: "500+ Delivered",
    title: "500+ Websites Successfully Delivered",
    description:
      "An international portfolio reflecting our experience across diverse industries and geographical markets.",
    icon: Layers,
  },
  {
    id: "03",
    metric: "6+ Years",
    title: "6+ Years of Real Estate Experience",
    description:
      "Practical experience in property marketing, lead generation, customer engagement and real estate services.",
    icon: Building2,
  },
  {
    id: "04",
    metric: "AI & CRM",
    title: "Artificial Intelligence & Automation",
    description:
      "Integration of AI-assisted marketing, CRM systems and automated customer engagement workflows.",
    icon: Bot,
  },
  {
    id: "05",
    metric: "Global Reach",
    title: "International Market Experience",
    description:
      "Experience serving clients across India, the Middle East, Europe and North America.",
    icon: Globe,
  },
  {
    id: "06",
    metric: "Structured Flow",
    title: "Technology-Driven Customer Experience",
    description:
      "Efficient enquiry management, relevant property recommendations and structured communication.",
    icon: Sparkles,
  },
  {
    id: "07",
    metric: "Trusted Ethos",
    title: "Transparency & Professional Integrity",
    description:
      "Clear communication, responsible business practices and a commitment to lasting customer relationships.",
    icon: ShieldCheck,
    fullWidth: true,
  },
];

const coreValues = [
  {
    id: "01",
    title: "Integrity",
    description:
      "Building trust through ethical and transparent business practices.",
    icon: ShieldCheck,
  },
  {
    id: "02",
    title: "Innovation",
    description:
      "Embracing emerging technologies and artificial intelligence.",
    icon: Lightbulb,
  },
  {
    id: "03",
    title: "Excellence",
    description:
      "Maintaining high standards across every service we deliver.",
    icon: Award,
  },
  {
    id: "04",
    title: "Customer Commitment",
    description:
      "Understanding and prioritising individual customer requirements.",
    icon: HeartHandshake,
  },
  {
    id: "05",
    title: "Accountability",
    description: "Taking responsibility for our work and commitments.",
    icon: CheckCircle2,
  },
  {
    id: "06",
    title: "Long-Term Relationships",
    description:
      "Creating lasting value for customers and business partners.",
    icon: Handshake,
  },
];

export default function AboutUs() {
  const fadeRef = useRef<HTMLHeadingElement>(null);
  useStaggeredFadeUp(fadeRef as React.RefObject<HTMLElement>);
  return (
    <>
      <Header />
      <section className="py-14 lg:py-24  relative top-shape overflow-hidden min-h-[90vh] flex items-center justify-start bg-[var(--background2)]">
        <Image
          src="/building.png"
          alt="building"
          width={600}
          height={600}
          className="object-cover w-[150px] lg:w-[350px] opacity-40 absolute bottom-0 right-0 "
        />
        <div className="max-w-[1360px] w-full mx-auto px-6 grid grid-cols-1  gap-8 lg:gap-10 items-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10   h-full flex flex-col  text-left"
          >
            <h5 className="bg-[var(--siteColor)] w-fit px-3 py-[2px] mb-2 uppercase text-sm md:text-md text-white">
              About HOST ON PDL

            </h5>


            <h1 className="text-4xl md:text-[44px] xl:text-[76px] font-bold mb-2 head-font max-w-[650px]">

              Where Technology Meets Real Estate


            </h1>


            <div className=" max-w-[600px]">
              <p className="text-md md:text-xl my-3 font-light2  leading-tight text-justify">
                15+ Years of Digital Innovation. 6+ Years of Real Estate Experience. One Vision.

                Integrating physical asset acquisition with digital infrastructure. We build the foundations of your wealth and the interfaces of your business.
              </p>

            </div>


          </motion.div>

        </div>
      </section>

      <section className="py-14 lg:py-24  relative top-shape overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-18 items-center">
            <div className="relative flex justify-center  lg:flex h-full">

              <Image
                src="/real-estate.jpg"
                alt="Business for Success"
                width={1000}
                height={700}
                className="object-cover f-full w-full "
              />


            </div>
            <div className="flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }} className="heading flex flex-col gap-2 lg:py-8">

                <div className="flex items-center gap-2 text-site mb-2 uppercase text-md ">

                  Get to Know Us
                </div>
                <h2 ref={fadeRef} className="fade-up-stagger text-3xl lg:text-[54px] max-w-[650px] font-medium mb-4 leading-none">
                  Dubai&quot;s Most Trusted Real Estate Partner
                </h2>

                <p className="text-md  leading-snug  font-light text-justify">
                  At HOST ON PDL, we bring together technology, creativity, artificial intelligence and real estate expertise to create meaningful opportunities for businesses, property developers, homebuyers and investors.


                  <br /> <br />
                  With over 15 years of experience in website development, software solutions and digital marketing, we have successfully designed, developed and delivered more than 500 websites for clients across India, the UAE, Germany, the United States, Canada and other international markets.

                  <br /> <br />

                  Building on this strong technological foundation, we expanded into the real estate industry more than six years ago, combining our digital expertise with property marketing, intelligent lead generation, customer engagement and real estate services.


                </p>


              </motion.div>






            </div>


          </div>
        </div>
      </section>

      {/* Section 1: Our Mission, Our Vision & Our Core Values */}
      <section className="py-16 lg:py-24 bg-[var(--foreground)] text-white relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16 border-b border-white/10 pb-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-3 uppercase text-sm tracking-wider text-white/80 white-icon">
                <SignatureIcon width={20} height={20} />
                Purpose &amp; Principles
              </div>
              <h2 className="text-3xl lg:text-[50px] font-medium leading-none">
                Mission, Vision &amp; <span className="gold-text">Core Values</span>
              </h2>
            </div>
            <p className="text-white/65 font-light max-w-[440px] text-sm md:text-base leading-relaxed">
              The principles guiding how we connect intelligent technology with trusted real estate advisory across global markets.
            </p>
          </motion.div>

          {/* Mission & Vision Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12 lg:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="group relative bg-[#101010] border border-white/10 hover:border-[var(--siteColor3)]/60 p-7 lg:p-10 transition-all duration-500 flex flex-col justify-between"
            >
              <span className="absolute top-0 left-0 h-[3px] w-16 bg-[var(--siteColor3)] group-hover:w-full transition-all duration-500" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--siteColor3)]">
                    01 / Purpose
                  </span>
                  <div className="w-11 h-11 flex items-center justify-center border border-white/15 bg-white/5 text-[var(--siteColor3)]">
                    <Target size={20} strokeWidth={1.6} />
                  </div>
                </div>
                <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
                  Our Mission
                </h3>
                <p className="text-white/80 font-light leading-relaxed mb-4">
                  To empower businesses, property developers, homebuyers and investors through innovative technology, intelligent marketing and personalised real estate services.
                </p>
                <p className="text-white/65 font-light leading-relaxed">
                  We aim to simplify complex processes, create meaningful connections and deliver measurable value through continuous innovation and responsible business practices.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="group relative bg-[#101010] border border-white/10 hover:border-[var(--siteColor3)]/60 p-7 lg:p-10 transition-all duration-500 flex flex-col justify-between"
            >
              <span className="absolute top-0 left-0 h-[3px] w-16 bg-[var(--siteColor3)] group-hover:w-full transition-all duration-500" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--siteColor3)]">
                    02 / Horizon
                  </span>
                  <div className="w-11 h-11 flex items-center justify-center border border-white/15 bg-white/5 text-[var(--siteColor3)]">
                    <Eye size={20} strokeWidth={1.6} />
                  </div>
                </div>
                <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
                  Our Vision
                </h3>
                <p className="text-white/80 font-light leading-relaxed text-base lg:text-lg">
                  To become a globally recognised technology and real estate services brand, bringing together artificial intelligence, digital transformation and property expertise to create opportunities across international markets.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3 text-xs uppercase tracking-wider text-white/60">
                <span className="px-3 py-1 border border-white/15">Artificial Intelligence</span>
                <span className="px-3 py-1 border border-white/15">Digital Transformation</span>
                <span className="px-3 py-1 border border-white/15">Property Expertise</span>
              </div>
            </motion.div>
          </div>

          {/* Core Values */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl lg:text-2xl font-medium">Our Core Values</h3>
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                6 Guiding Pillars
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {coreValues.map((value, idx) => {
                const IconComponent = value.icon;
                return (
                  <motion.div
                    key={value.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group bg-[#101010] border border-white/10 hover:border-[var(--siteColor3)]/60 p-6 lg:p-7 transition-all duration-300 relative top-0 hover:-top-1"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-medium tracking-[0.2em] text-[var(--siteColor3)]">
                        {value.id}
                      </span>
                      <IconComponent
                        size={20}
                        strokeWidth={1.6}
                        className="text-white/60 group-hover:text-[var(--siteColor3)] transition-colors duration-300"
                      />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 uppercase tracking-wide">
                      {value.title}
                    </h4>
                    <p className="text-sm text-white/65 font-light leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CEO />

      {/* Section 2: Our Real Estate Markets */}
      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-[1360px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14"
          >
            <div>
              <div className="flex items-center gap-2 text-site mb-3 uppercase text-sm tracking-wider">
                <SignatureIcon width={20} height={20} />
                Global Footprint
              </div>
              <h2 className="text-3xl lg:text-[50px] font-medium leading-none">
                Our Real Estate Markets
              </h2>
            </div>
            <p className="text-black/65 font-light max-w-[440px] text-sm md:text-base leading-relaxed">
              Strategic residential coverage across the UAE, the broader Gulf region, and Pan-India for local and international buyers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {realEstateMarkets.map((market, idx) => {
              const IconComponent = market.icon;
              return (
                <motion.div
                  key={market.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`group bg-[var(--background2)] border border-black/5 hover:border-black/20 p-6 lg:p-8 relative transition-all duration-400 top-0 hover:-top-1 flex flex-col justify-between ${market.spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-xs uppercase tracking-[0.18em] text-black/55 font-medium">
                        {market.id} — {market.region}
                      </span>
                      <div className="w-10 h-10 bg-white border border-black/10 flex items-center justify-center text-[var(--siteColor)] group-hover:bg-[var(--siteColor)] group-hover:text-white transition-colors duration-300">
                        <IconComponent size={18} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3 className="text-xl lg:text-2xl font-semibold mb-3">
                      {market.title}
                    </h3>
                    <p className="text-black/70 font-light leading-relaxed text-sm md:text-base">
                      {market.description}
                    </p>
                  </div>

                  <span className="block w-0 group-hover:w-full h-[3px] bg-[var(--siteColor3)] transition-all duration-500 mt-7" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose HOST ON PDL? */}
      <section className="py-16 lg:py-24 bg-[var(--background2)] relative">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4 lg:sticky lg:top-28"
            >
              <div className="flex items-center gap-2 text-site mb-3 uppercase text-sm tracking-wider">
                <SignatureIcon width={20} height={20} />
                The PDL Advantage
              </div>
              <h2 className="text-3xl lg:text-[46px] font-medium leading-tight mb-5">
                Why Choose HOST ON PDL?
              </h2>
              <p className="text-black/70 font-light leading-relaxed mb-7">
                A rare combination of deep software engineering heritage, AI-powered marketing systems, and direct real estate advisory across international borders.
              </p>

              <div className="grid grid-cols-3 gap-3 mb-8 pt-6 border-t border-black/10">
                <div>
                  <div className="text-2xl font-bold text-[var(--siteColor)]">15+</div>
                  <div className="text-xs text-black/60 font-light">Years Tech</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--siteColor)]">500+</div>
                  <div className="text-xs text-black/60 font-light">Websites</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--siteColor)]">6+</div>
                  <div className="text-xs text-black/60 font-light">Years Realty</div>
                </div>
              </div>

              <AnimatedButton
                href="/ContactUs"
                label="Partner With Us"
                className="w-fit text-white"
              />
            </motion.div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {whyChooseItems.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`group p-6 lg:p-7 border transition-all duration-300 relative top-0 hover:-top-1 ${item.fullWidth
                      ? "md:col-span-2 bg-[var(--siteColor)] text-white border-[var(--siteColor)]"
                      : "bg-white border-black/5 hover:border-black/20"
                      }`}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`text-xs uppercase tracking-[0.18em] px-2.5 py-1 ${item.fullWidth
                          ? "bg-white/10 text-[var(--siteColor3)]"
                          : "bg-[var(--background2)] text-black/65"
                          }`}
                      >
                        {item.id} · {item.metric}
                      </span>
                      <div
                        className={`w-10 h-10 flex items-center justify-center transition-colors duration-300 ${item.fullWidth
                          ? "bg-white/10 text-[var(--siteColor3)]"
                          : "bg-[var(--background2)] text-[var(--siteColor)] group-hover:bg-[var(--siteColor)] group-hover:text-white"
                          }`}
                      >
                        <IconComponent size={18} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3
                      className={`text-lg lg:text-xl font-semibold mb-2 ${item.fullWidth ? "text-white" : "text-[var(--siteColor)]"
                        }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm md:text-[15px] font-light leading-relaxed ${item.fullWidth ? "text-white/75 max-w-[680px]" : "text-black/70"
                        }`}
                    >
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-14 pt-24 lg:pt-40 lg:pb-24  relative">
        <div className="max-w-[1360px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }} className="heading text-center flex flex-col gap-2 items-center max-w-[700px] mx-auto mb-14">
            <div className="flex items-center gap-2 text-site mb-2 uppercase text-md">

              Trusted Developers
            </div>
            <h2 ref={fadeRef} className="text-center fade-up-stagger text-3xl lg:text-[54px] font-medium mb-1 leading-none">
              Explore Dubai’s Leading Developers

            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className=" flex ml-[-22] md:ml-0 pl-4 mr-[-22] md:mr-0 pr-4  md:grid overflow-auto grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-5  relative  ">
            {featuresEn.map((feature: Feature) => (
              <div

                key={feature.id}

                className="group min-w-[300px] md:min-w-auto  p-5 lg:p-7  bg-[var(--background2)]  relative transition-all duration-500 relative top-0 hover:top-[-5px]"
              >

                <span className="block">
                  <img
                    src={feature.icon}
                    alt="location"
                    className=" h-9 max-w-[130px] object-contain"
                  />
                </span>


                <div className="flex gap-4 items-center pt-14">

                  <h3 className="text-[19px] font-semibold uppercase">{feature.title}</h3>
                </div>
                <p className=" leading-snug  pt-3 font-light lg:min-h-[70px]">
                  {feature.description}
                </p>


              </div>
            ))}
          </motion.div>
        </div>
      </section >

      <Team />

      <Footer />

    </>
  );
}
