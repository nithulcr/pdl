"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import {
  Anchor,
  AppWindow,
  Award,
  BarChart3,
  Bot,
  Building,
  Building2,
  CalendarCheck,
  Code2,
  Compass,
  Database,
  Globe,
  HardDrive,
  Home,
  KeyRound,
  Layers,
  LayoutGrid,
  MapPin,
  Megaphone,
  Palette,
  PenTool,
  Presentation,
  Search,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Video,
  Wrench,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import AnimatedButton from "../components/AnimatedButton";
import SignatureIcon from "../components/SignatureIcon";

const techServices = [
  {
    id: "01",
    title: "Professional Website Design & Development",
    category: "Web Design",
    icon: LayoutGrid,
  },
  {
    id: "02",
    title: "Corporate Website Development",
    category: "Enterprise",
    icon: Building2,
  },
  {
    id: "03",
    title: "Responsive and Mobile-Friendly Websites",
    category: "Multi-Device",
    icon: Smartphone,
  },
  {
    id: "04",
    title: "E-Commerce Website Development",
    category: "Online Retail",
    icon: ShoppingCart,
  },
  {
    id: "05",
    title: "Custom Web Application Development",
    category: "Web Apps",
    icon: AppWindow,
  },
  {
    id: "06",
    title: "Software Development",
    category: "Engineering",
    icon: Code2,
  },
  {
    id: "07",
    title: "Website Hosting & Domain Registration",
    category: "Infrastructure",
    icon: HardDrive,
  },
  {
    id: "08",
    title: "Search Engine Optimisation (SEO)",
    category: "Organic Growth",
    icon: Search,
  },
  {
    id: "09",
    title: "Digital Marketing & Social Media Advertising",
    category: "Performance",
    icon: Megaphone,
  },
  {
    id: "10",
    title: "Branding & Corporate Identity",
    category: "Brand Strategy",
    icon: Palette,
  },
  {
    id: "11",
    title: "Graphic Design & Creative Solutions",
    category: "Creative",
    icon: PenTool,
  },
  {
    id: "12",
    title: "CRM Integration",
    category: "Sales Systems",
    icon: Database,
  },
  {
    id: "13",
    title: "AI-Powered Business Automation",
    category: "AI Workflows",
    icon: Bot,
  },
  {
    id: "14",
    title: "Website Maintenance & Technical Support",
    category: "Care & Uptime",
    icon: Wrench,
  },
];

const globalMarkets = [
  {
    id: "01",
    name: "India",
    tag: "Heritage & Engineering Hub",
  },
  {
    id: "02",
    name: "United Arab Emirates",
    tag: "Middle East Growth",
  },
  {
    id: "03",
    name: "Germany",
    tag: "European Enterprise",
  },
  {
    id: "04",
    name: "United States of America",
    tag: "North America",
  },
  {
    id: "05",
    name: "Canada",
    tag: "North America",
  },
  {
    id: "06",
    name: "Other international markets",
    tag: "Cross-Border Delivery",
  },
];

const realEstateServices = [
  {
    id: "01",
    title: "Off-Plan Properties & New Project Launches",
    icon: Sparkles,
  },
  {
    id: "02",
    title: "Ready-to-Move Residential Properties",
    icon: KeyRound,
  },
  {
    id: "03",
    title: "Luxury Apartments, Villas & Townhouses",
    icon: Home,
  },
  {
    id: "04",
    title: "Waterfront & Beachfront Residences",
    icon: Anchor,
  },
  {
    id: "05",
    title: "Branded Residences",
    icon: Award,
  },
  {
    id: "06",
    title: "Master-Planned Communities",
    icon: Compass,
  },
  {
    id: "07",
    title: "Residential Property Investment Opportunities",
    icon: TrendingUp,
  },
  {
    id: "08",
    title: "Developer Payment Plan Comparisons",
    icon: BarChart3,
  },
  {
    id: "09",
    title: "NRI & International Buyer Assistance",
    icon: Globe,
  },
  {
    id: "10",
    title: "Property Shortlisting & Project Presentations",
    icon: Presentation,
  },
  {
    id: "11",
    title: "Site Visits & Virtual Meetings",
    icon: Video,
  },
  {
    id: "12",
    title: "Booking Assistance & Developer Coordination",
    icon: CalendarCheck,
  },
];

export default function ITDigitalServicesPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[var(--background2)] relative overflow-hidden">
        <Image
          src="/building.png"
          alt="HOST ON PDL architectural backdrop"
          width={600}
          height={600}
          className="object-cover w-[150px] lg:w-[320px] opacity-25 absolute bottom-0 right-0 pointer-events-none"
        />
        <div className="max-w-[1360px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 flex flex-col text-left"
            >
              <h5 className="bg-[var(--siteColor)] w-fit px-3 py-1 mb-4 uppercase text-xs md:text-sm tracking-wider text-white">
                IT &amp; Digital Services
              </h5>

              <h1 className="text-4xl md:text-[46px] xl:text-[64px] font-bold mb-6 leading-[1.04] head-font">
                From Digital Innovation to Intelligent Real Estate Solutions
              </h1>

              <div className="space-y-4 text-black/75 font-light text-base md:text-lg leading-relaxed max-w-[680px]">
                <p>
                  Over the past 15 years, HOST ON PDL has grown into an experienced website development and digital solutions company, serving businesses across multiple industries and international markets.
                </p>
                <p>
                  Today, HOST ON PDL operates across two complementary business divisions — Technology &amp; Digital Solutions and Real Estate &amp; Property Marketing — bringing innovation, market knowledge and personalized service together under one brand.
                </p>
                <p>
                  We combine creative design, technical expertise, search engine optimisation and customer-focused development to build digital platforms that support business growth.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <AnimatedButton
                  href="/ContactUs"
                  label="Start Your Project"
                  className="w-fit text-white"
                />
                <a
                  href="#business-divisions"
                  className="px-6 py-3 border border-black/20 hover:border-[var(--siteColor)] text-sm md:text-base font-medium transition-colors duration-300"
                >
                  Explore Our Divisions
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative overflow-hidden border border-black/10 bg-white p-3">
                <Image
                  src="/it.jpg"
                  alt="Technology & Digital Solutions by HOST ON PDL"
                  width={900}
                  height={900}
                  className="w-full aspect-[4/4.2] object-cover"
                />
                <div className="grid grid-cols-3 border-t border-black/10 mt-3 pt-4 pb-2 px-2 gap-2">
                  <div>
                    <div className="text-2xl lg:text-3xl font-bold text-[var(--siteColor)]">
                      15+
                    </div>
                    <div className="text-xs text-black/60 font-light">
                      Years Experience
                    </div>
                  </div>
                  <div className="border-l border-black/10 pl-3">
                    <div className="text-2xl lg:text-3xl font-bold text-[var(--siteColor)]">
                      500+
                    </div>
                    <div className="text-xs text-black/60 font-light">
                      Websites Built
                    </div>
                  </div>
                  <div className="border-l border-black/10 pl-3">
                    <div className="text-2xl lg:text-3xl font-bold text-[var(--siteColor)]">
                      6+
                    </div>
                    <div className="text-xs text-black/60 font-light">
                      Years in Realty
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Business Divisions Overview */}
      <section id="business-divisions" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <div className="flex items-center gap-2 text-site mb-3 uppercase text-sm tracking-wider">
                <SignatureIcon width={20} height={20} />
                Integrated Capabilities
              </div>
              <h2 className="text-3xl lg:text-[50px] font-medium leading-none">
                Our Business Divisions
              </h2>
            </div>
            <p className="text-black/65 font-light max-w-[460px] text-sm md:text-base leading-relaxed">
              Two synergistic pillars delivering end-to-end digital transformation and cross-border property advisory under one roof.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.a
              href="#technology-solutions"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="group bg-[var(--foreground)] text-white p-8 lg:p-10 border border-black/10 relative overflow-hidden flex flex-col justify-between transition-all duration-300 top-0 hover:-top-1"
            >
              <span className="absolute top-0 left-0 h-[3px] w-20 bg-[var(--siteColor3)] group-hover:w-full transition-all duration-500" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--siteColor3)]">
                    Division 01
                  </span>
                  <Code2 size={22} className="text-[var(--siteColor3)]" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                  01. Technology &amp; Digital Solutions
                </h3>
                <p className="text-white/70 font-light leading-relaxed">
                  Full-spectrum website engineering, custom software, SEO, AI-powered automation, CRM integration, and digital marketing tailored for international businesses.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-wider text-white/60 group-hover:text-[var(--siteColor3)] transition-colors">
                <span>14 Core Technology Services</span>
                <span>Explore Division &rarr;</span>
              </div>
            </motion.a>

            <motion.a
              href="#real-estate-services"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="group bg-[var(--background2)] text-[var(--siteColor)] p-8 lg:p-10 border border-black/10 hover:border-black/30 relative overflow-hidden flex flex-col justify-between transition-all duration-300 top-0 hover:-top-1"
            >
              <span className="absolute top-0 left-0 h-[3px] w-20 bg-[var(--siteColor3)] group-hover:w-full transition-all duration-500" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-black/55">
                    Division 02
                  </span>
                  <Building size={22} className="text-[var(--siteColor)]" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-semibold mb-3">
                  02. Real Estate &amp; Property Services
                </h3>
                <p className="text-black/70 font-light leading-relaxed">
                  Strategic residential property advisory, developer project access, NRI support, and technology-assisted discovery across the UAE, GCC, and India.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-black/10 flex items-center justify-between text-xs uppercase tracking-wider text-black/60 group-hover:text-[var(--siteColor)] transition-colors">
                <span>12 Property Advisory Services</span>
                <span>Explore Division &rarr;</span>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Division 01: Technology & Digital Solutions */}
      <section
        id="technology-solutions"
        className="py-16 lg:py-24 bg-[var(--foreground)] text-white relative overflow-hidden"
      >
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
                Division 01
              </div>
              <h2 className="text-3xl lg:text-[50px] font-medium leading-none">
                01. Technology &amp; <span className="gold-text">Digital Solutions</span>
              </h2>
            </div>
            <p className="text-white/65 font-light max-w-[440px] text-sm md:text-base leading-relaxed">
              Creative design, technical architecture, search visibility, and intelligent automation built to accelerate business performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {techServices.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                  className="group bg-[#101010] border border-white/10 hover:border-[var(--siteColor3)]/60 p-6 lg:p-7 transition-all duration-300 relative top-0 hover:-top-1 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs uppercase tracking-[0.18em] text-[var(--siteColor3)]">
                      {service.id} / {service.category}
                    </span>
                    <div className="w-10 h-10 border border-white/10 bg-white/5 flex items-center justify-center text-white/75 group-hover:text-[var(--siteColor3)] group-hover:border-[var(--siteColor3)]/40 transition-colors duration-300">
                      <IconComponent size={18} strokeWidth={1.6} />
                    </div>
                  </div>
                  <h3 className="text-lg lg:text-xl font-medium leading-snug">
                    {service.title}
                  </h3>
                </motion.div>
              );
            })}

            {/* 15th Grid Slot: Custom Consultation Anchor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="md:col-span-2 lg:col-span-1 bg-[#17140d] border border-[var(--siteColor3)]/50 p-6 lg:p-7 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-[var(--siteColor3)] block mb-4">
                  Tailored Scope
                </span>
                <h3 className="text-xl font-semibold mb-2">
                  Need a Custom Digital Platform?
                </h3>
                <p className="text-sm text-white/70 font-light leading-relaxed mb-6">
                  Combine web engineering, SEO, CRM, and AI automation into one cohesive system for your business.
                </p>
              </div>
              <AnimatedButton
                href="/ContactUs"
                label="Discuss Your Build"
                className="w-fit transparent-btn"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Global Website Development Portfolio */}
      <section className="py-16 lg:py-24 bg-[var(--background2)] relative">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-site mb-3 uppercase text-sm tracking-wider">
                <SignatureIcon width={20} height={20} />
                International Delivery
              </div>
              <h2 className="text-3xl lg:text-[46px] font-medium leading-tight mb-5">
                Our Global Website Development Portfolio
              </h2>
              <p className="text-black/75 font-light leading-relaxed mb-4">
                Over the years, we have successfully delivered more than 500 websites to clients across international markets, including:
              </p>
              <p className="text-black/70 font-light leading-relaxed mb-7">
                Our experience working with diverse businesses and customer expectations enables us to develop digital solutions tailored to specific markets, industries and business objectives.
              </p>

              <div className="bg-[var(--siteColor)] text-white p-6 flex items-center justify-between">
                <div>
                  <div className="text-3xl lg:text-4xl font-bold gold-text">500+</div>
                  <div className="text-xs uppercase tracking-wider text-white/70 mt-1">
                    Websites Successfully Delivered Worldwide
                  </div>
                </div>
                <Layers size={28} className="text-[var(--siteColor3)] shrink-0" />
              </div>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {globalMarkets.map((market, idx) => (
                <motion.div
                  key={market.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group bg-white border border-black/5 hover:border-black/20 p-6 lg:p-7 transition-all duration-300 relative top-0 hover:-top-1 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs uppercase tracking-[0.18em] text-black/50">
                      {market.id} — {market.tag}
                    </span>
                    <div className="w-9 h-9 bg-[var(--background2)] flex items-center justify-center text-[var(--siteColor)] group-hover:bg-[var(--siteColor)] group-hover:text-white transition-colors duration-300">
                      <MapPin size={16} strokeWidth={1.7} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--siteColor)]">
                    {market.name}
                  </h3>
                  <span className="block w-0 group-hover:w-full h-[3px] bg-[var(--siteColor3)] transition-all duration-500 mt-5" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Division 02: Real Estate & Property Services */}
      <section id="real-estate-services" className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden border border-black/10">
                <Image
                  src="/real-estate.jpg"
                  alt="Real Estate & Property Services by HOST ON PDL"
                  width={1000}
                  height={750}
                  className="w-full aspect-[16/11] object-cover"
                />
                <div className="bg-[var(--siteColor)] text-white px-5 py-3 inline-flex items-center gap-3 absolute bottom-4 left-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--siteColor3)]">
                    02
                  </span>
                  <span className="text-sm font-medium">
                    Real Estate &amp; Property Services
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-2 text-site mb-3 uppercase text-sm tracking-wider">
                <SignatureIcon width={20} height={20} />
                02. Real Estate &amp; Property Services
              </div>
              <h2 className="text-3xl lg:text-[46px] font-medium leading-tight mb-5">
                Connecting People with the Right Property Opportunities
              </h2>
              <div className="space-y-4 text-black/75 font-light leading-relaxed text-base">
                <p>
                  With over six years of experience in the real estate sector, HOST ON PDL helps homebuyers, investors and international clients explore property opportunities across Dubai, Abu Dhabi, Ras Al Khaimah, the wider GCC region and India.
                </p>
                <p>
                  We combine real estate experience with advanced digital technology to simplify property discovery, customer communication and investment evaluation.
                </p>
                <p>
                  Whether you are purchasing your first home, exploring an international property investment or expanding your real estate portfolio, our team works to understand your requirements and identify suitable opportunities.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Our Real Estate Services */}
          <div className="border-t border-black/10 pt-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-black/55 block mb-2">
                  Comprehensive Property Support
                </span>
                <h3 className="text-2xl lg:text-[38px] font-medium leading-none">
                  Our Real Estate Services
                </h3>
              </div>
              <AnimatedButton
                href="/Projects"
                label="Explore Projects"
                className="w-fit text-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {realEstateServices.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                    className="group bg-[var(--background2)] border border-black/5 hover:border-black/20 p-6 lg:p-7 transition-all duration-300 relative top-0 hover:-top-1 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs uppercase tracking-[0.2em] text-black/50 font-medium">
                        {item.id}
                      </span>
                      <div className="w-10 h-10 bg-white border border-black/10 flex items-center justify-center text-[var(--siteColor)] group-hover:bg-[var(--siteColor)] group-hover:text-white transition-colors duration-300">
                        <IconComponent size={18} strokeWidth={1.7} />
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold leading-snug text-[var(--siteColor)]">
                      {item.title}
                    </h4>
                    <span className="block w-0 group-hover:w-full h-[3px] bg-[var(--siteColor3)] transition-all duration-500 mt-5" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
