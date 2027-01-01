
"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import { useStaggeredFadeUp } from "./useStaggeredFadeUp";
import SignatureIcon from "../components/SignatureIcon";
import AnimatedButton from "../components/AnimatedButton";

type Property = {
    category: string;
    developer: string;
    title: string;
    location: string;
    price: string;
    unit: string;
    area: string;
    paymentPlan: string;
    handover: string;
    image: string;
    slug: string;
};

const properties: Property[] = [
    {
        category: "Apartment",
        developer: "Binghatti",
        title: "Binghatti Hills",
        location: "Dubai Science Park",
        price: "AED 850,000",
        unit: "Studio",
        area: "420 sq ft",
        paymentPlan: "70/30",
        handover: "Q4 2027",
        image: "/binghatti-bg.webp",
        slug: "binghatti-hills",
    },
    {
        category: "Villa",
        developer: "Sobha Realty",
        title: "Sobha Elwood",
        location: "Dubailand",
        price: "AED 7,900,000",
        unit: "4 bedrooms",
        area: "4,950 sq ft",
        paymentPlan: "60/40",
        handover: "Q4 2028",
        image: "/townhouse.png",
        slug: "sobha-elwood",
    },
    {
        category: "Apartment",
        developer: "Danube Properties",
        title: "BAYZ 102",
        location: "Business Bay",
        price: "AED 1,300,000",
        unit: "Studio",
        area: "400 sq ft",
        paymentPlan: "1% monthly",
        handover: "Q4 2028",
        image: "/villa.png",
        slug: "bayz-102",
    },
];

// Reusable outline icons
const PropertyIcon = ({
    name,
}: {
    name: "location" | "bed" | "area" | "payment" | "calendar" | "gallery" | "video";
}) => {
    const common = {
        width: 21,
        height: 21,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        "aria-hidden": true as const,
    };

    const icons = {
        location: (
            <>
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),
        bed: (
            <>
                <path d="M3 18v-8h18v8" />
                <path d="M3 14h18" />
                <path d="M5 10V7h5a3 3 0 0 1 3 3" />
                <path d="M3 18v2M21 18v2" />
            </>
        ),
        area: (
            <>
                <path d="M4 4h6M4 4v6M20 4h-6M20 4v6M4 20h6M4 20v-6M20 20h-6M20 20v-6" />
            </>
        ),
        payment: (
            <>
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="m3 12 9 5 9-5" />
                <path d="m3 16 9 5 9-5" />
            </>
        ),
        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
            </>
        ),
        gallery: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M8 3v4M16 3v4M7 16l3-3 3 3 2-2 3 3" />
            </>
        ),
        video: (
            <>
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="m16 10 5-3v10l-5-3" />
            </>
        ),
    };

    return (
        <svg {...common}>
            {icons[name]}
        </svg>
    );
};

const PropertyDetail = ({
    icon,
    label,
    value,
}: {
    icon: "bed" | "area" | "payment" | "calendar";
    label: string;
    value: string;
}) => (
    <div className="flex items-center gap-3 min-w-0 py-2">
        <span className="text-[#003F36] shrink-0">
            <PropertyIcon name={icon} />
        </span>

        <div className="min-w-0">
            <p className="text-[12px] leading-tight text-gray-500">
                {label}
            </p>
            <p className="text-[14px] md:text-[15px] font-semibold text-[#171717] leading-tight mt-1">
                {value}
            </p>
        </div>
    </div>
);

const CaseStudy = () => {
    const fadeRef = useRef<HTMLHeadingElement>(null);

    useStaggeredFadeUp(
        fadeRef as unknown as React.RefObject<HTMLElement>
    );

    return (
        <section
            id="CaseStudy"
            className="section overflow-hidden py-12 lg:py-24"
        >
            <div className="max-w-[1360px] mx-auto px-6">

                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                    className="heading md:flex justify-between items-end mb-10"
                >
                    <div className="max-w-[500px]">

                        <div className="flex gap-2 text-site mb-3 uppercase text-sm items-center">
                            <SignatureIcon width={20} height={20} />
                            Featured
                        </div>

                        <h2
                            ref={fadeRef}
                            className="mt-3 fade-up-stagger text-3xl lg:text-[46px] font-medium mb-1 leading-tight text-site"
                        >
                            Featured Off-Plan Properties
                        </h2>
                    </div>
                    <div className=" hidden md:block">
                        <AnimatedButton
                            href="/Projects"
                            label="View More"
                            className="w-fit transparent-btn2 mt-4 md:mt-0"
                        />
                    </div>
                </motion.div>

                {/* Property Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                    {properties.map((item, idx) => (
                        <motion.article
                            key={item.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.5,
                                delay: idx * 0.12,
                            }}
                            className="group border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300"
                        >

                            {/* Property Image */}
                            <div className="relative w-full aspect-[14/9] overflow-hidden bg-gray-100">

                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Category Badge */}
                                <span className="absolute top-4 left-4 z-10 bg-white text-black text-xs font-semibold px-4 py-1.5 rounded-full capitalize">
                                    {item.category}
                                </span>

                            </div>

                            {/* Property Information */}
                            <div className="p-4 md:p-5 bg-[#000] mb-4">

                                {/* Developer */}
                                <p className="text-[12px] uppercase tracking-wider font-semibold text-gray-100 mb-2">
                                    {item.developer}
                                </p>

                                {/* Property Name */}
                                <h3 className="text-[25px] md:text-[28px] leading-tight font-semibold text-white">
                                    {item.title}
                                </h3>
                            </div>
                            <div className="px-4 md:px-5 pb-5">


                                {/* Location */}
                                <div className="flex items-center gap-2 text-sm text-gray-700 mb-4">
                                    <span className="text-[#003F36]">
                                        <PropertyIcon name="location" />
                                    </span>
                                    <span>{item.location}</span>
                                </div>

                                {/* Price */}
                                <div className="mb-5">
                                    <p className="text-[21px] md:text-[23px] font-bold text-[#111111]">
                                        From {item.price}
                                    </p>
                                </div>

                                {/* Property Details */}
                                <div className="grid grid-cols-2 border-y border-gray-200 mb-5">

                                    <div className="pr-3 border-r border-gray-200">
                                        <PropertyDetail
                                            icon="bed"
                                            label="Unit type"
                                            value={item.unit}
                                        />
                                    </div>

                                    <div className="pl-3">
                                        <PropertyDetail
                                            icon="area"
                                            label="Area"
                                            value={item.area}
                                        />
                                    </div>

                                    <div className="pr-3 border-r border-t border-gray-200">
                                        <PropertyDetail
                                            icon="payment"
                                            label="Payment plan"
                                            value={item.paymentPlan}
                                        />
                                    </div>

                                    <div className="pl-3 border-t border-gray-200">
                                        <PropertyDetail
                                            icon="calendar"
                                            label="Handover"
                                            value={item.handover}
                                        />
                                    </div>

                                </div>

                                {/* Book Now Button */}
                                <AnimatedButton
                                    href="/ContactUs"
                                    label="Book Now"
                                    className="  mt-4 md:mt-0"
                                />
                                {/* <AnimatedButton
                                    href={`/contact?property=${item.slug}`}
                                    label="Book Now"
                                    className="  mt-4 md:mt-0"
                                /> */}

                                {/* <div className="grid grid-cols-2 mt-4">

                                    <a
                                        href={`/contact?property=${item.slug}&type=gallery`}
                                        className="flex items-center justify-center gap-2 text-[12px] md:text-[13px] font-medium text-gray-800 hover:text-[#003F36] transition-colors border-r border-gray-300 pr-2"
                                    >
                                        <span className="text-[#003F36]">
                                            <PropertyIcon name="gallery" />
                                        </span>
                                        <span>Sales Gallery Visit</span>
                                    </a>

                                    <a
                                        href={`/contact?property=${item.slug}&type=meeting`}
                                        className="flex items-center justify-center gap-2 text-[12px] md:text-[13px] font-medium text-gray-800 hover:text-[#003F36] transition-colors pl-2"
                                    >
                                        <span className="text-[#003F36]">
                                            <PropertyIcon name="video" />
                                        </span>
                                        <span>Google Meet</span>
                                    </a>

                                </div> */}

                            </div>

                        </motion.article>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default CaseStudy;
