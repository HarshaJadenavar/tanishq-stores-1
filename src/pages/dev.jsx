import { useEffect, useRef, useState } from "react";
import Heading from "../component/heading";
import { useGSAP } from '@gsap/react';
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import axios from "axios";
import { apiClient } from "../api/client";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Clock, ClockIcon, MapPin, NavigationIcon, Phone, PhoneIcon, StoreIcon } from "lucide-react";
import { Link } from "react-router-dom";

import sachin from "../assets/images/exchange-sachin-off.jpg"
import coupon from "../assets/images/rivaahcollection/waiting-new-web.png";
import couponMweb from "../assets/images/rivaahcollection/waiting-new-mweb.png";
import mobileBanner from '../assets/images/rivaahcollection/mainBannerMweb.jpg'
import storeicon from '../assets/images/rivaahcollection/storeicon.svg'
import callicon from '../assets/images/rivaahcollection/callicon.svg'
import timeicon from '../assets/images/rivaahcollection/timeicon.svg'
import storelocicon from '../assets/images/rivaahcollection/storelocicon.svg'
import locationicon from '../assets/images/rivaahcollection/locationicon.svg'
import Banner from '../assets/images/rivaahcollection/mainBannerweb.jpg'
import desktopbanner from "../assets/images/rivaahcollection/DesktopBAnner.mp4";
import divider from "../assets/images/rivaahcollection/divider.png";
import dreamlist from "../assets/images/rivaahcollection/dreamList.png";
import rivaah1 from "../assets/images/rivaahcollection/rivaah1.png";
import rivaah2 from "../assets/images/rivaahcollection/rivaah2.png";
import rivaah3 from "../assets/images/rivaahcollection/rivaah3.png";
import styling from "../assets/images/rivaahcollection/styling.jpg";
import viewingroom from "../assets/images/rivaahcollection/viewingroom.jpg";
import customisation from "../assets/images/rivaahcollection/customisation.jpg";
import dedicated from "../assets/images/rivaahcollection/dedicatedStylists.jpg";
import bridalstylist from "../assets/images/rivaahcollection/bridalStylist.jpg";
import weddingHighlight from "../assets/images/rivaahcollection/weddingHighlight.png";
import MweddingHighlight from "../assets/images/rivaahcollection/MweddingHighlight.png";
import mobPolkiCollection from "../assets/images/rivaahcollection/crafted/polki.png";
import mobHeritageHuesCOllection from "../assets/images/rivaahcollection/crafted/heritage_hues.png";
import mobEternalSparkle from "../assets/images/rivaahcollection/crafted/etrnal.png";
import mobTheSouthernSplendour from "../assets/images/rivaahcollection/crafted/southern.png";
import DPolkiCollection from "../assets/images/rivaahcollection/crafted/polkiD.png";
import DHeritageHuesCOllection from "../assets/images/rivaahcollection/crafted/heritage_huesD.png";
import DEternalSparkle from "../assets/images/rivaahcollection/crafted/etrnalD.png";
import DTheSouthernSplendour from "../assets/images/rivaahcollection/crafted/southernD.png";
import exchange from '../assets/images/rivaahcollection/tanishqExchange.png'
import MeetTheStylist from "../assets/images/rivaahcollection/Meet_the_stylist.jpg"
import MeetTheStylistMWeb from "../assets/images/rivaahcollection/Meet_the_stylist_mweb.jpg"

import InfoSection from "../component/Rivaahcollection/infosection";
import MeetStylistform from "../component/Rivaahcollection/meetStylist";
import PrivateVisitForm from "../component/Rivaahcollection/PrivateVisit"
// import BookAnAppointment from "../component/bookAnAppointment";
import Quality from "../component/Rivaahcollection/Quality";
import MakeAStylist from "../component/makeAStylist";
import { useWaitlistSubmit } from "../hooks/useStores";

import { gtmEventHandler } from "../utils/gtmDataLayer";
gsap.registerPlugin(ScrollToPlugin);


export default function Dev() {
    const [openFaq, setOpenFaq] = useState(null);
    const [openSeoSection, setOpenSeoSection] = useState(null);
    const formStarted = useRef({});

    const videoRef = useRef(null)
    const meetStylistPanel = useRef(null)
    const meetTheStylistMobileRef = useRef(null)
    const meetTheStylistDesktopRef = useRef(null)
    const masterclassSection = useRef(null)
    const privateVisitPnael = useRef(null)
    const [stylistPopup, setStylistPopup] = useState(false)
    const [privatePopup, setPrivatePopup] = useState(false)
    const [step, setStep] = useState(1);

    const [isPlaying, setIsPlaying] = useState(false)
    const [showWaitlistForm, setShowWaitlistForm] = useState(false)
    const [showCoupon, setShowCoupon] = useState(false)
    const [isMobileCoupon, setIsMobileCoupon] = useState(false)
    const mobileCouponRef = useRef(null)
    const desktopCouponRef = useRef(null)

    // Waiting list form state
    const [waitlistName, setWaitlistName] = useState("")
    const [waitlistContact, setWaitlistContact] = useState("")
    const [waitlistEmail, setWaitlistEmail] = useState("")
    const [waitlistLoading, setWaitlistLoading] = useState(false)
    const [waitlistError, setWaitlistError] = useState("")
    const { mutateAsync: submitWaitlist } = useWaitlistSubmit();

        const faqData = [
         {
         question: "What is the Rivaah Wedding Lounge?",
        answer:
            "The Rivaah Wedding Lounge is India's first curated bridal jewellery destination by Tanishq, located in South Extension, New Delhi. Spread across 10,200 sq. ft., it brings together jewellery traditions from over 10 Indian bridal communities, in-house stylists, bespoke design services and private bridal lounges all in one space."
                 },
        {
        question: "Where is the Rivaah Wedding Lounge located?",
        answer:
            "The Rivaah Wedding Lounge is located at South Extension Part I, New Delhi, 110049. It is easily accessible from all parts of Delhi."
        },
        {
        question: "How do I book a bridal consultation at the Rivaah Wedding Lounge?",
        answer:
            'You can book a bridal consultation directly through the page by clicking "Book a Private Visit" or by calling the store. Walk-ins are also welcome, though appointments are recommended for a more personalised experience.'
        },
        {
        question: "What bridal communities and jewellery traditions are available?",
        answer:
            "The Lounge showcases jewellery from over 10 Indian bridal communities, including North Indian Polki and Kundan, Bengali and Odia Filigree, South Indian Temple Jewellery, Rajasthani and Gujarati Jaali and enamel work, Maharashtrian, Marwari, Punjabi, Tamil and Telugu bridal traditions, along with contemporary diamond bridal jewellery."
        },
        {
        question: "Can I get custom jewellery designed at the Rivaah Wedding Lounge?",
        answer:
            "Yes. The Lounge has in-house designers who create bespoke bridal jewellery tailored to your preferences, outfit and wedding theme. You can also bring family heirlooms for redesign or revamp."
        },
        {
        question: "What is the private bridal lounge experience?",
        answer:
            "The Rivaah Wedding Lounge offers dedicated private spaces where brides and their families can explore collections, consult with stylists and plan their wedding jewellery in an intimate, unhurried setting with personalised assistance."
        },
        {
        question: "Does the Rivaah Wedding Lounge offer trousseau planning for all wedding functions?",
        answer:
            "Yes. The Lounge provides end-to-end wedding trousseau curation, covering every function: engagement, mehendi, sangeet, wedding and reception, ensuring each occasion has jewellery that is distinct, coordinated and true to your personal style."
        }
        ];

        const seoAccordionData = [
    {
        title: "Craftsmanship from Across India",
        content: "Ten bridal traditions. One address. From the regal Polki and Kundan of the North to the intricate filigree of the East, the grandeur of South Indian temple jewellery to the delicate Jaali and enamel work of the West, alongside timeless diamond creations. Every piece carries the weight of heritage and the lightness of a bride who knows exactly who she is."
    },
    {
        title: "Your Complete Wedding Trousseau, Curated",
        content: "Engagement. Mehendi. Sangeet. Wedding. Reception. Every function deserves jewellery that speaks its own language. At the Rivaah Wedding Lounge, your entire trousseau is planned across occasions, moods and silhouettes so nothing is an afterthought, and every look tells a story."
    },
    {
        title: "In-House Bridal Stylists",
        content: "Our in-house bridal stylists work alongside you to build looks across every wedding moment. They understand fabric, silhouette, tradition and personal taste, so your jewellery doesn't just match your outfit. It completes the picture you had in mind."
    },
    {
        title: "Bespoke Design & Heirloom Services",
        content: "Work with our in-house designers to create something entirely yours or breathe new life into a family heirloom. From bespoke bridal sets crafted to your brief, to treasured pieces reimagined for the modern bride, every creation is shaped by your story."
    },
    {
        title: "Private Bridal Lounges",
        content: "Choosing bridal jewellery is a moment best shared with the people who matter most. Our private bridal lounges give you and your family the space to explore, discuss and decide together with personalised attention, without the rush."
    }
    ];
    // SEO - Page Title, Meta Description & Canonical URL
    useEffect(() => {
    // Page Title
    document.title = "Rivaah Wedding Lounge | A Bridal Destination by Tanishq";

    // Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');

    if (!metaDescription) {
        metaDescription = document.createElement("meta");
        metaDescription.setAttribute("name", "description");
        document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute(
        "content",
        "India's first curated bridal jewellery destination. Explore 10+ bridal traditions, in-house stylists, bespoke creations & private lounges at Rivaah Wedding Lounge by Tanishq."
    );

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
    }

    canonical.setAttribute(
        "href",
        "https://stores.tanishq.co.in/wedding-store"
    );

    // Open Graph Metadata
    const setOgMeta = (property, content) => {
    let tag = document.querySelector(
    'meta[property="' + property + '"]'
    );

    if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
    };

    setOgMeta(
    "og:title",
    "Rivaah Wedding Lounge | A Bridal Destination by Tanishq"
    );

    setOgMeta(
    "og:description",
    "Where every bride's story finds its jewellery. Explore India's first curated wedding lounge - craftsmanship from 10+ bridal traditions, private lounges & expert stylists."
    );

    setOgMeta(
    "og:type",
    "website"
    );

    // Replace this with the validated Lounge hero image URL before deployment
    setOgMeta(
    "og:image",
    "INSERT_HERO_IMAGE_URL"
    );

    // Robots
    let robotsMeta = document.querySelector('meta[name="robots"]');

    if (!robotsMeta) {
    robotsMeta = document.createElement("meta");
    robotsMeta.setAttribute("name", "robots");
    document.head.appendChild(robotsMeta);
    }

    robotsMeta.setAttribute("content", "index, follow");


    // JewelryStore Structured Data
    const jewelryStoreSchema = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "name": "Rivaah Wedding Lounge — Tanishq",
    "description": "India's first curated bridal jewellery destination by Tanishq. Jewellery from 10+ Indian bridal traditions, in-house stylists, bespoke design and private bridal lounges.",
    "url": "https://stores.tanishq.co.in/wedding-store",
    "telephone": "011 4034 9241",

    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Shop No F/44, Gate No 1, South Extension Part I",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "postalCode": "110049",
        "addressCountry": "IN"
    },

    "geo": {
        "@type": "GeoCoordinates",
        "latitude": "28.5690838",
        "longitude": "77.2185016"
    },

    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "10:30",
            "closes": "20:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Saturday",
                "Sunday"
            ],
            "opens": "10:30",
            "closes": "20:30"
        }
    ],

    "image": "INSERT_HERO_IMAGE_URL",

    "priceRange": "$$$$",

    "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "1352"
    },

    "parentOrganization": {
        "@type": "Organization",
        "name": "Tanishq",
        "url": "https://www.tanishq.co.in"
    }
    };

    let jewelrySchemaScript = document.querySelector(
    'script[data-schema="rivaah-jewelry-store"]'
    );

    if (!jewelrySchemaScript) {
    jewelrySchemaScript = document.createElement("script");
    jewelrySchemaScript.type = "application/ld+json";
    jewelrySchemaScript.setAttribute(
        "data-schema",
        "rivaah-jewelry-store"
    );
    document.head.appendChild(jewelrySchemaScript);
    }

    jewelrySchemaScript.textContent = JSON.stringify(jewelryStoreSchema);

    // FAQPage Structured Data
    const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
        }
    }))
    };

    let faqSchemaScript = document.querySelector(
    'script[data-schema="rivaah-faq"]'
    );

    if (!faqSchemaScript) {
    faqSchemaScript = document.createElement("script");
    faqSchemaScript.type = "application/ld+json";
    faqSchemaScript.setAttribute(
        "data-schema",
        "rivaah-faq"
    );
    document.head.appendChild(faqSchemaScript);
    }

    faqSchemaScript.textContent = JSON.stringify(faqSchema);
    }, []);



     // form filling tracking
     const handleFormStart = (formName) => {
    if (!formStarted.current[formName]) {
      formStarted.current[formName] = true;

      gtmEventHandler({
        'event': 'form_start',
        'form_name': formName
      })
    }
  };

    // Submit waiting list form
   
    const handleWaitlistSubmit = async () => {
        

        if (!waitlistName || !waitlistContact || !waitlistEmail) {
            setWaitlistError("Please fill in all fields")
            return
        }

        setWaitlistLoading(true)
        setWaitlistError("")

        try {
            const payload = { name: waitlistName, contact: waitlistContact, email: waitlistEmail, pageName: 'wedding store' };
            const response = await submitWaitlist(payload);
 
            gtmEventHandler({
        'event': 'form_submit',
        'form_name':'Waitlist'
      })
            // Treat no-error response as success. Adjust according to your backend shape.
            setWaitlistName("");
            setWaitlistContact("");
            setWaitlistEmail("");
            handleBookNowClick(
                typeof window !== "undefined" && window.innerWidth < 768
            );
        } catch (error) {
            console.error('Failed to submit waiting list:', error)
            const backendMsg =
            (error && error.response && error.response.data && error.response.data.message) ||
            (error && error.response && error.response.data && error.response.data.error) ||
            (error && error.message);
            setWaitlistError(backendMsg || "Something went wrong. Please try again.")
        } finally {
            setWaitlistLoading(false)
        }
    }

    useGSAP(function () {
        if (showCoupon) {
            const couponRef = isMobileCoupon ? mobileCouponRef : desktopCouponRef
            if (couponRef.current) {
                gsap.fromTo(couponRef.current,
                    {
                        rotationY: 0
                    },
                    {
                        rotationY: 360,
                        transformOrigin: "center center",
                        duration: 0.8,
                        ease: "power2.inOut"
                    }
                )
            }
        }
    }, [showCoupon, isMobileCoupon])

    const handleBookNowClick = (isMobile = false) => {
        setShowWaitlistForm(false)
        setIsMobileCoupon(isMobile)
        setShowCoupon(true)
    }


    const sampleStoreData = {
        activeStore: 0,
        openingTime: "10:30:00",
        cities: [
            {
                storeCode: "CPD",
                storeName: "Delhi - Connaught Place",
                storeAddress: "Tanishq, Odean Cinema Building, D Block, Connaught Place",
                storeCity: "Delhi",
                storeState: "Delhi",
                storeCountry: "India",
                storeZipCode: "110001",
                storePhoneNoOne: "011-43588368",
                storePhoneNoTwo: "",
                storeEmailId: "BTQCPD@TITAN.CO.IN",
                storeLatitude: "28.63427236",
                storeLongitude: "77.22107267",
                storeDateOfOpening: "9811095702",
                storeType: "Stand-alone store",
                storeOpeningTime: "10:30:00",
                storeClosingTime: "8.00.00 PM",
                storeLocationLink: "https://bit.ly/44iPj1m",
                languages: [],
                parking: [""],
                payment: ["Debit Card", "Cash", "Credit Card", "Cheque", "Net Banking", "UPI", "Airpay"],
                kakatiyaStore: "",
                celesteStore: "Y",
                rating: "4.6",
                numberOfRatings: "3378",
                isCollection: "TRUE"
            },
            {
                storeCode: "DDW",
                storeName: "Dwarka Vegas mall",
                storeAddress: "Ground Floor Shop No 73,74,79 & 80, Block - B, Vegas Mall, Dwarka Sec-14",
                storeCity: "Delhi",
                storeState: "Delhi",
                storeCountry: "India",
                storeZipCode: "110078",
                storePhoneNoOne: "9773855771",
                storePhoneNoTwo: "011-61340350",
                storeEmailId: "btqddw@titan.co.in",
                storeLatitude: "28.6011158",
                storeLongitude: "77.0300708",
                storeDateOfOpening: "5-7-2020",
                storeType: "Mall store",
                storeOpeningTime: "10.30.00 AM",
                storeClosingTime: "8.00.00 PM",
                storeLocationLink: "https://www.google.com/maps/place/Tanishq+Jewellery+-+Dwarka/@28.6008379,77.027807,17z/data=!3m1!4b1!4m5!3m4!1s0x0:0x371984c051238142!8m2!3d28.6008634!4d77.0299563?authuser=1",
                languages: [],
                parking: [""],
                payment: ["Debit Card", "Cash", "Credit Card", "Cheque", "Net Banking", "UPI", "Airpay"],
                kakatiyaStore: "",
                celesteStore: "Y",
                rating: "4.8",
                numberOfRatings: "2000",
                isCollection: "TRUE"
            },
            {
                storeCode: "DET",
                storeName: "Delhi - Nirman Vihar Vikas Marg",
                storeAddress: "E-374 Nirman Vihar Vikas Marg",
                storeCity: "Delhi",
                storeState: "DELHI",
                storeCountry: "India",
                storeZipCode: "110092",
                storePhoneNoOne: "011 43545934",
                storePhoneNoTwo: "011 4354 5900",
                storeEmailId: "BTQDET@TITAN.CO.IN",
                storeLatitude: "28.63685",
                storeLongitude: "77.28729",
                storeDateOfOpening: "12-09-2008",
                storeType: "Stand-alone store",
                storeOpeningTime: "10.30.00 AM",
                storeClosingTime: "8.30.00 PM",
                storeLocationLink: "https://www.google.com/maps/place/Tanishq+Jewellery+-+Delhi+-+Preet+Vihar/@28.6339782,77.2789765,16z/data=!3m1!5s0x390cfb454d0704b5:0x5c6f81f2197c4016!4m10!1m2!2m1!1stanishq+nirman+vihar+vikas+marg!3m6!1s0x390cfb454d6964f9:0x26033475e5776afe!8m2!3d28.6371238!4d77.2886637!15sCh90YW5pc2hxIG5pcm1hbiB2aWhhciB2aWthcyBtYXJnIgOIAQGSAQ1qZXdlbHJ5X3N0b3Jl4AEA!16s%2Fg%2F124sw0cc6",
                languages: ["English", "Hindi"],
                parking: ["Street Parking"],
                payment: ["Debit Card", "Cash", "Credit Card", "Cheque", "Net Banking", "UPI", "Airpay"],
                kakatiyaStore: "",
                celesteStore: "",
                rating: "4.6",
                numberOfRatings: "3544",
                isCollection: "FALSE"
            },

        ],
        closingTime: "8:00.00 PM",
        isOpen: {
            visible: true,
            mode: "popup"
        },
        storeCode: "CPD",
        storeName: "Delhi - Connaught Place",
        page: "city"
    }


    const handlePlay = () => {
        if (isPlaying) {
            videoRef.current.pause()
            setIsPlaying(false)
            return
        }
        if (videoRef.current) {
            videoRef.current.play()
            setIsPlaying(true)
        }
    }

    const handleEnded = () => {
        setIsPlaying(false)
        videoRef.current.currentTime = 0 // optional: reset video to start
    }

    const handleBannerClick = () => {
        const isMobile = typeof window !== "undefined" && window.innerWidth < 768
        const targetRef = isMobile ? meetTheStylistMobileRef : meetTheStylistDesktopRef
        
        if (targetRef.current) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: targetRef.current,
                    offsetY: 100
                },
                ease: "power2.inOut",
                onComplete: () => {
                    setShowWaitlistForm(true)
                }
            })
        }
    }

    const cardData = [
    {
        frontImg: customisation,
        backText: "At Rivaah, we craft jewellery that is uniquely yours— infused with your names, motifs, and cherished memories.",
        title: "Jewellery Customization",
        altText: "Bespoke bridal jewellery design at Rivaah Wedding Lounge"
    },
    {
        frontImg: styling,
        backText: " With our in-house designer, every heritage piece is reimagined, crafted to tell your story of love and legacy.",
        title: "In House Designer",
        altText: "In-house bridal jewellery designer at Rivaah Wedding Lounge"
    },
    {
        frontImg: viewingroom,
        backText: "At Rivaah, enjoy private viewing rooms crafted for personalized jewellery trials and sharing moments with your loved ones.",
        title: "Private Viewing Room",
        altText: "Private bridal lounge for families at Rivaah Wedding Lounge"
    },
    {
        frontImg: dedicated,
        backText: "With our in-house wedding stylist, you get one-on-one consultations to find bridal jewellry that reflects your roots, rituals and dreams.",
        title: "Dedicated Stylist",
        altText: "In-house bridal stylist consultation at Rivaah Wedding Lounge Delhi"
    }
    ];

    const collection = [
        {
            frontImg: DEternalSparkle,
            mobileImg: mobEternalSparkle,
            title: " Eternal Sparkle",
            altText: "Diamond bridal jewellery collection at Rivaah Wedding Lounge"
        },
        {
            frontImg: DHeritageHuesCOllection,
            mobileImg: mobHeritageHuesCOllection,
            title: " Heritage Hues",
            altText: "Heritage bridal jewellery collection at Rivaah Wedding Lounge"

        },
        {
        frontImg: DPolkiCollection,
        mobileImg: mobPolkiCollection,
        title: "The Polki Poetry",
        altText: "Polki and Kundan bridal jewellery at Rivaah Wedding Lounge"
        },


        {
            frontImg: DTheSouthernSplendour,
            mobileImg: mobTheSouthernSplendour,
            title: " The Southern Splendour",
            altText: "South Indian bridal jewellery collection at Rivaah Wedding Lounge"
        },

    ]

    useGSAP(function () {
        if (stylistPopup && typeof window !== "undefined" && window.innerWidth > 768) {
            document.body.style.overflow = 'hidden'
            gsap.to(meetStylistPanel.current, {
                opacity: 1,
                display: "flex",
                position: "fixed",
                zIndex: 1000,
            })
        } else {
            document.body.style.overflow = ''
            gsap.to(meetStylistPanel.current, {
                opacity: 0,
                display: "none",
            })
        }
    }, [stylistPopup])

    useGSAP(function () {
        if (privatePopup && typeof window !== "undefined" && window.innerWidth > 768) {
            document.body.style.overflow = 'hidden'
            gsap.to(privateVisitPnael.current, {
                opacity: 1,
                display: "flex",
                position: "fixed",
                zIndex: 1000,
            })
        } else {
            document.body.style.overflow = ''
            gsap.to(privateVisitPnael.current, {
                opacity: 0,
                display: "none",
            })
        }
    }, [privatePopup])
    return (
        
        <div className="relative">
            <div className="flex  fixed  bottom-0 z-50 w-full bg-[#ffffffc0] py-4 items-center justify-center gap-x-10 ">
                <button 
                onClick={() => {
                    setStylistPopup(true)
                    gtmEventHandler({
                       'event': 'popUpDisplayed',
                       'popUpName': 'Book a Private visit'    
                     })
                 }}
                
                    className="btn !mb-0 border-0  gap-1 rounded-pill flex justify-center items-center px-6 py-8"

                >
                    <span className="pr-1 text-[9px] md:text-lg font-[500]">Book A Private Visit</span>
                    <i className="bi bi-chevron-right ic-btn p-2 rounded-circle"></i>
                </button>
                <button onClick={() => {
                    setPrivatePopup(true)
                     gtmEventHandler({
                       'event': 'popUpDisplayed',
                       'popUpName': 'Meet a stylist'    
                     })
                }}
                    className="btn !mb-0 border-0 gap-1 rounded-pill flex justify-center items-center px-6 py-8"

                >
                    <span className="pr-1 text-[9px] md:text-lg font-[500]">Meet A Stylist</span>
                    <i className="bi bi-chevron-right ic-btn p-2 rounded-circle"></i>
                </button>
            </div>
            <div>
                <div className="block max-md:hidden relative w-full cursor-pointer" onClick={handleBannerClick}>
                    <img
                        src={Banner}
                    alt="Rivaah Wedding Lounge by Tanishq - bridal jewellery destination in South Extension, New Delhi"
                    />
                    {/* <video
                        ref={videoRef}
                        className="w-full rounded-lg"
                        src={desktopbanner}

                        playsInline
                        onEnded={handleEnded}
                    />
                    <button
                        onClick={handlePlay}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        {!isPlaying && (
                            <>
                                <svg
                                    width="166"
                                    height="166"
                                    viewBox="0 0 166 166"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <foreignObject x="-18" y="-18" width="202" height="202">
                                        <div
                                            xmlns="http://www.w3.org/1999/xhtml"
                                            style={{
                                                backdropFilter: "blur(9px)",
                                                clipPath: "url(#bgblur_0_198_1776_clip_path)",
                                                height: "100%",
                                                width: "100%",
                                            }}
                                        />
                                    </foreignObject>
                                    <g data-figma-bg-blur-radius="18">
                                        <circle cx="83" cy="83" r="82" fill="white" fillOpacity="0.1" />
                                        <circle cx="83" cy="83" r="82.5" stroke="white" strokeOpacity="0.2" />
                                    </g>
                                    <path
                                        d="M111.65 83L68.6745 107.812L68.6745 58.1878L111.65 83Z"
                                        fill="white"
                                    />
                                    <defs>
                                        <clipPath
                                            id="bgblur_0_198_1776_clip_path"
                                            transform="translate(18 18)"
                                        >
                                            <circle cx="83" cy="83" r="82" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </>

                        )}
                    </button> */}
                </div>
                <div className="hidden max-md:block relative w-full cursor-pointer" onClick={handleBannerClick}>
                <img src={mobileBanner} alt="Rivaah Wedding Lounge by Tanishq - bridal jewellery destination in South Extension, New Delhi" />
                </div>
                {/* <div className="hidden max-md:block relative w-full">
                    <img src={banner} alt="" />
                </div> */}

            </div>

            {/* <div className="md:hidden">
                <PetalSwiper />
            </div> */}

            {/* SEO H1 + Intro Content */}
            <section className="max-w-[1200px] mx-auto px-4 py-8 md:py-12 text-center">
            <h1 className="fraunces text-[32px] md:text-[40px] lg:text-[48px] font-normal text-[#300708] mb-5">
            Rivaah Wedding Lounge
            </h1>

            <p className="max-w-[1150px] mx-auto text-[16px] md:text-[18px] leading-[1.7] text-[#300708]">
            Some journeys deserve more than a store. The Rivaah Wedding Lounge is where your bridal vision comes to life- a destination in South Extension, New Delhi, designed around the way today's brides dream, discover and decide. Here, craftsmanship from across India meets personal guidance, private spaces and bespoke artistry, all under one roof.
            </p>
            </section>
            
            <div className="max-w-[1200px] mx-auto px-4">

                <div className="box rounded-3xl pb-6">
                    <div className="mx-auto py-5 mb-10">
                        <div className="block relative w-full mb-6 md:mb-[40px]">

                            {/* Mobile Version */}
                            <div ref={meetTheStylistMobileRef} className="md:hidden relative w-full">
                                {!showCoupon && (
                                    <img
                                    src={MeetTheStylistMWeb}
                                    alt="In-house bridal stylist consultation at Rivaah Wedding Lounge Delhi"
                                    className="w-full object-cover rounded-lg"
                                />
                                )}

                                {showCoupon && (
                                    <div
                                        style={{
                                            perspective: '1000px',
                                            width: '100%',
                                            height: 'auto'
                                        }}
                                    >
                                        <div
                                            ref={mobileCouponRef}
                                            className="flex items-center justify-center rounded-lg overflow-hidden w-full"
                                            style={{
                                                transformStyle: 'preserve-3d',
                                                backfaceVisibility: 'hidden'
                                            }}
                                        >
                                            <img
                                                src={couponMweb}
                                                alt="Coupon"
                                                className="w-full h-auto rounded-lg"
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Mobile Text Content */}
                                <div className="absolute bottom-6 left-4 right-4">
                                    <div className="bg-white bg-opacity-90 rounded-2xl p-4 shadow-lg" style={{
                                        width: '201px',
                                        background: 'transparent',
                                        marginLeft: '152px',
                                        lineHeight: '50px', marginBottom: '20px', boxShadow: 'none'
                                    }}>
                                        {!showWaitlistForm && !showCoupon && (
                                            <>
                                                <p className="fraunces text-[14px] leading-[24px] font-[400] text-[#767469] mb-1" style={{ fontSize: '20px' }}>
                                                    Bridal Stylist Masterclass
                                                </p>
                                                <p className="fraunces text-[14px] leading-[24px] font-[400] text-[#070202] mb-2" style={{ fontSize: '20px' }}>
                                                    with Celebrity Stylist Tanya Ghavri
                                                </p>
                                                <div className="flex items-center gap-2 text-[12px] mb-3" style={{ fontSize: '12px' }}>
                                                    <span className="text-[#924E4E] font-[300]">20th February</span>
                                                    <span className="h-3 w-px bg-[#C8A89A]" />
                                                    <span className="text-[#56544E] font-[300]">3 PM Onwards</span>
                                                </div>
                                            </>
                                        )}

                                        {!showWaitlistForm && !showCoupon ? (
                                            <button
                                                onClick={() => setShowWaitlistForm(true)}
                                                className="w-full btn border-0 rounded-full bg-gradient-to-r from-[rgba(131,39,41,0.9)] to-[rgba(99,21,23,0.9)] text-white flex items-center justify-center gap-2 py-2"
                                            >
                                                <span className="text-[12px] font-[400]">Join The Waiting List</span>
                                                <i className="bi bi-chevron-right bg-[#A76767] rounded-full w-5 h-5 flex items-center justify-center text-[10px]"></i>
                                            </button>
                                        ) : !showCoupon ? (
                                            <div className="space-y-3">
                                                {waitlistError && <p className="text-red-500 text-[12px] text-center">{waitlistError}</p>}
                                                <div className="space-y-1">
                                                    <label className="text-[12px] text-[#644117] font-[500] block" style={{ marginBottom: '-12px', marginLeft: '5px' }}>My name is</label>
                                                    <input
                                                        type="text"
                                                        onFocus={() => handleFormStart('Waitlist')} 
                                                        placeholder="Type Your Name" style={{ padding: '0 16px', height: '40px' }}
                                                        className="w-full bg-white text-[#644117] text-[13px] font-normal border border-[#D4BAAA] rounded-full py-2.5 px-4 placeholder-[#C8A89A] focus:outline-none focus:border-[#A76767]"
                                                        value={waitlistName}
                                                        onChange={(e) => setWaitlistName(e.target.value)}
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[12px] text-[#644117] font-[500] block" style={{ marginBottom: '-12px', marginLeft: '5px' }}>Contact Number</label>
                                                    <input
                                                        onFocus={() => handleFormStart('Waitlist')} 
                                                        type="tel"
                                                        placeholder="Share Your Phone Number" style={{ border: '1px solid rgba(204, 173, 135, 0.7)', padding: '0 8px', height: '40px' }}
                                                        className="w-full bg-white text-[#644117] text-[12px] font-normal border border-[#D4BAAA] rounded-full py-2.5 px-4 placeholder-[#C8A89A] focus:outline-none focus:border-[#A76767]"
                                                        value={waitlistContact}
                                                        onChange={(e) => setWaitlistContact(e.target.value)}
                                                    />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[12px] text-[#644117] font-[500] block" style={{ marginBottom: '-12px', marginLeft: '5px' }}>E-mail</label>
                                                    <input
                                                        onFocus={() => handleFormStart('Waitlist')} 
                                                        type="email"
                                                        placeholder="Share e-mail" style={{ padding: '0 16px', height: '40px' }}
                                                        className="w-full bg-white text-[#644117] text-[12px] font-normal border border-[#D4BAAA] rounded-full py-1 px-4 placeholder-[#C8A89A] focus:outline-none focus:border-[#A76767]"
                                                        value={waitlistEmail}
                                                        onChange={(e) => setWaitlistEmail(e.target.value)}
                                                    />
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleWaitlistSubmit}
                                                    disabled={waitlistLoading}
                                                    className="w-full btn border-0 rounded-full bg-gradient-to-r from-[#A85C63] to-[#8B4A50] text-white flex items-center justify-center gap-2 py-2.5 font-[500] text-[13px] mt-2" style={{ marginBottom: '-40px' }}
                                                >
                                                    <span>{waitlistLoading ? 'Submitting...' : 'Book Now'}</span>
                                                    <i className="bi bi-chevron-right"></i>
                                                </button>
                                            </div>
                                        ) : null}
                                    </div>
                                </div>
                            </div>

                            {/* Desktop Version */}
                            <div ref={meetTheStylistDesktopRef} className="hidden md:block relative w-full md:w-[140%] md:-ml-[240px]">
                                <img
                                src={MeetTheStylist}
                                alt="In-house bridal stylist consultation at Rivaah Wedding Lounge Delhi"
                                className="w-full"
                                />

                                <div className="absolute inset-y-0 right-12 items-center">
                                    {showWaitlistForm ? (
                                        <div className="bg-[#FFF9F1] bg-opacity-90 rounded-[24px] px-10 py-8 shadow-[0_12px_24px_rgba(0,0,0,0.1)]" style={{ padding: '85px', marginBottom: '25px', marginRight: '205px', background: 'transparent', boxShadow: 'none' }}>
                                            <div className="space-y-4">
                                                {waitlistError && <p className="text-red-500 text-[14px] text-center">{waitlistError}</p>}
                                                <div className="flex items-center gap-4">
                                                    <span className="text-[18px] text-[#644117] ibm-plex" style={{ fontFamily: 'IBM Plex Sans', fontSize: '24px', fontWeight: '400', lineHeight: '300%', letterSpacing: '-2%' }}>My name is</span>
                                                    <div className="relative w-[270px]">
                                                        <input
                                                            type="text"
                                                             onFocus={() => handleFormStart('Waitlist')} 
                                                            placeholder="Type Your Name" style={{ fontSize: '19px' }}
                                                            className="appearance-none w-full bg-white text-[#969288] fraunces text-[17px] font-normal border border-[rgba(204,173,135,0.7)] rounded-full py-2 px-4 focus:outline-none"
                                                            value={waitlistName}
                                                            onChange={(e) => setWaitlistName(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <span className="text-[18px] text-[#644117] ibm-plex" style={{ fontFamily: 'IBM Plex Sans', fontSize: '24px', fontWeight: '400', lineHeight: '300%', letterSpacing: '-2%' }}>Conatct Number</span>
                                                    <div className="relative w-[260px]">
                                                        <input
                                                            type="tel"
                                                             onFocus={() => handleFormStart('Waitlist')} 
                                                            placeholder="Share Your Phone Number" style={{ fontSize: '19px', padding: '12px', border: '1px solid rgba(204, 173, 135, 0.7)' }}
                                                            className="appearance-none w-full bg-white text-[#969288] fraunces text-[17px] font-normal rounded-full py-2 px-4 focus:outline-none"
                                                            value={waitlistContact}
                                                            onChange={(e) => setWaitlistContact(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <span className="text-[18px] text-[#644117] ibm-plex" style={{ fontFamily: 'IBM Plex Sans', fontSize: '24px', fontWeight: '400', lineHeight: '300%', letterSpacing: '-2%' }}>E-mail</span>
                                                    <div className="relative w-[220px]">
                                                        <input
                                                            type="email"
                                                             onFocus={() => handleFormStart('Waitlist')} 
                                                            placeholder="Share e-mail" style={{ fontSize: '19px' }}
                                                            className="appearance-none w-full bg-white text-[#969288] fraunces text-[17px] font-normal border border-[rgba(204,173,135,0.7)] rounded-full py-2 px-4 focus:outline-none"
                                                            value={waitlistEmail}
                                                            onChange={(e) => setWaitlistEmail(e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleWaitlistSubmit}
                                                    disabled={waitlistLoading}
                                                    style={{ filter: "drop-shadow(4px 4px 8.9px rgba(60, 0, 0, 0.25))" }}
                                                    className="text-[12px] mt-[10px] !mb-0 text-[rgb(255_255_255/52%)] rounded-full btn !h-[53px] border-0 gap-1 md:flex rounded-pill justify-center items-center pl-7 pr-3"
                                                >
                                                    <span className="pr-1 text-[16px] text-white font-fraunces max-md:text-[11px] font-[200]" style={{ fontSize: '17px' }}>{waitlistLoading ? 'Submitting...' : 'Book Now'}</span>
                                                    <i
                                                        className="bi bi-chevron-right p-1 rounded-circle bg-[#A76767] rounded-full w-10 h-10 flex items-center justify-center"
                                                        style={{ boxShadow: "inset -1px -1px 4px #A76767, inset 16px 16px 15.9px 4px rgba(99, 21, 23, 0.31)" }}
                                                    ></i>
                                                </button>
                                            </div>
                                        </div>
                                    ) : !showCoupon ? (
                                        <div ref={masterclassSection} className="text-right" style={{ marginRight: '23pc', marginTop: '143px' }}>
                                            <p className="fraunces" style={{ fontFamily: 'fraunces', fontSize: '40px', fontWeight: '400', lineHeight: '108%', letterSpacing: '-2%', color: '#767469' }}>
                                                Bridal Stylist Masterclass
                                            </p>
                                            <p className="fraunces" style={{ fontFamily: 'fraunces', fontSize: '40px', fontWeight: '400', lineHeight: '160%', letterSpacing: '-2%', color: '#070202', marginRight: '-170px' }}>
                                                with Celebrity Stylist Tanya Ghavri
                                            </p>
                                            <div className="mt-4 flex items-center justify-end gap-4 fraunces" style={{ marginRight: '-14px' }}>
                                                <span style={{ fontFamily: 'fraunces', fontSize: '34px', fontWeight: '300', lineHeight: '128%', letterSpacing: '-2%', color: '#924E4E' }}>20th February</span>
                                                <span className="h-4 w-px bg-[#C8A89A]" />
                                                <span style={{ fontFamily: 'fraunces', fontSize: '34px', fontWeight: '300', lineHeight: '128%', letterSpacing: '-2%', color: '#56544E' }}>3 PM Onwards</span>
                                            </div>
                                        </div>
                                    ) : null}

                                    {showCoupon && (
                                        <div
                                            style={{
                                                perspective: '1000px',
                                                width: '580px',
                                                height: 'auto',
                                                position: 'absolute',
                                                right: '220px',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                width: '540px',
                                                marginLeft: '-340px'
                                            }}
                                        >
                                            <div
                                                ref={desktopCouponRef}
                                                className="flex items-center justify-center overflow-hidden w-full h-full rounded-lg"
                                                style={{
                                                    transformStyle: 'preserve-3d',
                                                    backfaceVisibility: 'hidden'
                                                }}
                                            >
                                                <img
                                                    src={coupon}
                                                    alt="Coupon"
                                                    className="w-full h-full object-contain rounded-lg"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {!showWaitlistForm && !showCoupon && (
                                    <button
                                        onClick={() => setShowWaitlistForm(true)}
                                        className="hidden md:flex absolute left-1/2 -translate-x-1/2 btn border-0 gap-1 rounded-pill justify-center items-center !text-white md:bottom-[80px] md:ml-[90px] md:px-6 md:py-9"
                                        style={{
                                            background: 'linear-gradient(90.18deg, rgba(131, 39, 41, 0.8) 0.17%, rgba(99, 21, 23, 0.8) 99.86%)'
                                        }}
                                    >
                                        <span className="pr-1 text-[17px] font-[200]">
                                            Join The Waiting List
                                        </span>
                                        <i className="bi bi-chevron-right ic-btn p-2 rounded-circle"></i>
                                    </button>
                                )}
                            </div>
                        </div>
                        <p className="text-[#56544E] mt-0 md:mt-5 text-center text-2xl md:text-[36px] mb-2  font-medium fraunces ">Shop from Rivaah South Ex Store</p>
                        <p className="text-[#56544E] text-center text-base flex justify-center items-center font-base  ">
                            <svg width="14" height="13" className="mr-2" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.6787 0.533895C6.82444 0.291713 7.17556 0.291713 7.3213 0.533895L9.2222 3.69253C9.27456 3.77954 9.35997 3.84159 9.45889 3.8645L13.0503 4.69629C13.3257 4.76006 13.4342 5.09399 13.2489 5.30744L10.8323 8.09137C10.7657 8.16806 10.7331 8.26846 10.7419 8.36962L11.0606 12.0423C11.0851 12.3239 10.801 12.5303 10.5407 12.42L7.14628 10.982C7.05278 10.9424 6.94722 10.9424 6.85372 10.982L3.45926 12.42C3.199 12.5303 2.91494 12.3239 2.93938 12.0423L3.25812 8.36962C3.2669 8.26846 3.23428 8.16806 3.16771 8.09137L0.751081 5.30744C0.56579 5.09399 0.674289 4.76006 0.949657 4.69629L4.54111 3.8645C4.64004 3.84159 4.72544 3.77954 4.7778 3.69253L6.6787 0.533895Z" fill="#85591C" />
                            </svg>
                            <b>5.0</b> (574 Reviews)</p>
                        
                        <div className="flex justify-center mt-6">
                            <a
                                href="https://stores.tanishq.co.in/store-locator/jewellery-stores/delhi/delhi/south-extension-SEB"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn !mb-0 border-0 gap-1 rounded-pill flex justify-center items-center px-6 py-8 bg-gradient-to-r from-[rgba(131,39,41,0.9)] to-[rgba(99,21,23,0.9)] text-white"
                            >
                                <span className="pr-1 text-[9px] md:text-lg font-[500]">
                                    Visit Store
                                </span>
                                <i className="bi bi-chevron-right ic-btn p-2 rounded-circle"></i>
                            </a>
                        </div>
                    </div>



                    <div className="store-details hidden md:grid grid-cols-3 gap-x-20">
                        <div className="box  shadow-lg h-full  border-2 border-[#FFF2E0] rounded-3xl py-6 px-6">
                            <div className="flex  gap-x-2">
                                <span className="text-xl font-semibold text-[#954648] fraunces"> <MapPin /></span>
                                <div>
                                    <div className="flex justify-between">
                                        <p className="text-[#954648] text-xl font-semibold fraunces "> Address</p>
                                        {/* <p className="text-[#954648] underline font-bold">View Details</p> */}
                                    </div>
                                    <p className="text-[#56544E] mt-5 text-lg font-normal ibm-plex">F-44 ,South Ex Part -1, Near Metro station Gate no -1, New Delhi 110049</p>
                                </div>
                            </div>

                        </div>
                        <div className="box  shadow-lg  border-2 border-[#FFF2E0] rounded-3xl py-6 px-6">
                            <div className="flex  gap-x-2">
                                <span className="text-xl font-semibold text-[#954648] fraunces"> <Clock /></span>
                                <div>
                                    <div className="flex justify-start relative  gap-x-5">
                                        <p className="text-[#954648] font-bold text-xl fraunces "> Timings</p>
                                        {/* <p className="rounded-full bg-green-200 absolute left-[50%] whitespace-nowrap translate-y-[-10%] text-green-800 font-bold px-4 py-2">Open now</p> */}

                                    </div>
                                    <p className="text-[#56544E] mt-5 text-lg font-bold ibm-plex">10:30 AM - 08:00 PM</p>
                                </div>
                            </div>

                        </div>
                        <div className="box  shadow-lg border-2 border-[#FFF2E0] rounded-3xl py-6 px-6">
                            <div className="flex  gap-x-2">
                                <span className="text-xl font-semibold text-[#954648] fraunces"> <Phone /></span>
                                <div>
                                    <div className="flex justify-between">
                                        <p className="text-[#954648] text-xl font-semibold fraunces ">Contact Details</p>

                                    </div>
                                    <p className="text-[#56544E] mt-5 text-lg font-bold ibm-plex"> 011 4034 9241</p>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="md:hidden">
                        <div className="flex w-full items-center px-5 gold-ribbon rounded-[12px] ">
                            <span className="text-xl font-semibold text-[#56544E] fraunces"> <img src={storeicon} className="w-[20px]" alt="Store Icon" /></span>
                            <div className="flex w-full py-3 ml-4 items-center justify-between">
                                <p className="text-[#56544E] text-2xl font-semibold fraunces "> Store Details</p>

                                <img src={storelocicon} alt="" />

                            </div>
                        </div>

                        <div className="px-5">

                            <p className="text-[#56544E] mt-5 text-lg font-normal gap-4 ibm-plex flex items-start">
                                <img src={locationicon} className="min-w-[18px] pt-1 inline-block " alt="Location Icon" />
                                F-44 ,South Ex Part -1, Near Metro station Gate no -1, New Delhi 110049</p>
                            <p className="text-[#56544E] mt-3 text-lg flex gap-4 font-normal ibm-plex">
                                <img src={callicon} className="min-w-[18px] inline-block " alt="Call Icon" />
                                011 4034 9241</p>
                            <p className="text-[#56544E] mt-3 text-lg flex gap-[12px] font-normal ibm-plex items-center">
                                <img src={timeicon} className="min-w-[20px] inline-block " alt="time icon" />
                                10:30 AM - 08:00 PM
                                {/* <p className="rounded-full bg-green-200  whitespace-nowrap text-[14px]  text-green-800 font-bold px-[11px] py-[2px]">Open now</p> */}
                            </p>
                        </div>
                    </div>

                </div>
                {/* <div className="md:hidden mt-[60px]">
                    <div className="max-md:flex hidden flex-col items-center justify-center ">
                        <img src={divider} className="rotate-[180deg] w-[135px] mb-[-15px]" alt="" />
                        <Heading heading={<p className="text-[38px] max-md:text-[27px] fraunces text-[#56544E] font-semibold">Bridal Journey Timeline</p>} />
                        <img src={divider} className="w-[135px] mt-[-15px]" alt="" />

                    </div>
                    <BridalSlider />
                </div> */}
                <div className="md:hidden block mt-5">

                    <div className="max-md:flex hidden flex-col items-center justify-center ">
                        <img src={divider} className="rotate-[180deg] w-[135px] mb-[-10px]" alt="" />
                        <Heading heading={<p className="text-[38px] max-md:text-[25px] max-md:max-w-[250px] max-md:leading-[32px] fraunces text-[#56544E] font-normal">What Makes Rivaah Unique For  You</p>} />
                        <img src={divider} className="w-[135px] mt-[-5px]" alt="" />

                    </div>
                    <div className="grid grid-cols-2 gap-8 max-sm:gap-4 max-sm:gap-4 mt-20 max-md:mt-7 px-[60px] max-md:px-0">
                        {
                            cardData.map((ele, i) => {
                                return <>
                                    <div className="relative overflow-hidden rounded-[24px] max-sm:rounded-[15px] flex flex-col items-center">
                                        <img
                                        className="w-full max-md:object-cover max-md:h-[180px]"
                                        src={ele.frontImg}
                                        alt={ele.altText || ele.title}
                                        />
                                        <div className="bottom-0 absolute inset-0 bg-[linear-gradient(179.73deg,_rgba(51,_36,_34,_0)_63.28%,_#832729_99.32%,_#291A18_100.77%)]"></div>
                                        <div className="absolute bottom-6 max-md:bottom-2"><Heading heading={<p className="text-4xl max-md:max-w-[125px] max-md:text-[16px] max-md:leading-6 font-normal fraunces text-white max-md:text-3xl">{ele.title}</p>} /></div>
                                        {/* <img className="h-6" src={arrow} alt="" /> */}
                                        <div className="max-md:hidden absolute top-3 right-4 "><a href="#" className="flex items-center"><p className="text-[20px] mr-2 font-normal fraunces text-black block underline underline-offset-3">Explore now</p></a></div>
                                    </div>
                                </>
                            })
                        }

                    </div>
                </div>




                <div className="mt-[60px] max-md:hidden">
                    <Heading heading={<p className="text-[38px] max-md:text-[30px] max-md:leading-[32px] fraunces text-black font-normal">What makes wedding store unique?</p>} subHeading={<p className="font-fraunces max-md:leading-[18px] max-md:mt-4"> We at Tanishq believe a bride deserves her own space to decide</p>} />

                    <div className="mt-10 flip grid grid-cols-4 max-md:grid-cols-2 justify-center gap-9 p-6 max-md:p-0 max-md:gap-4">
                        {cardData.map((card, index) => (
                            <div
                                key={index}
                                className="w-[100%] h-[300px] relative cursor-pointer"
                                style={{ perspective: "1000px" }}
                            >
                                <div className="relative w-full h-full transition-transform duration-500 transform-style-preserve-3d hover:rotate-y-180">
                                    {/* Front */}
                                    <div className="absolute w-full h-full backface-hidden rounded-xl overflow-hidden shadow-lg">
                                        {card.frontImg ? (
                                            <img
                                                src={card.frontImg}
                                                alt={card.altText || card.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="bg-beige text-brown flex items-center justify-center text-center h-full p-4">
                                                {card.frontText}
                                            </div>
                                        )}
                                    </div>

                                    {/* Back */}
                                    <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-[#E8C69B] text-brown rounded-xl flex items-center justify-center p-5 shadow-lg">
                                        <p className="text-center fraunces text-xl font-normal text-[#644117]">{card.backText}</p>
                                    </div>
                                </div>
                                <style jsx>{`
             .flip > div:hover > div{
              transform: rotateY(180deg);
            }
          `}</style>
                                <p className="font-light text-[21px] fraunces text-[#A76F25] text-center mt-2">{card.title}</p>
                            </div>
                        ))}
                    </div>


                </div>

                <div className=" mt-[60px]">
                    {/* <div className="max-md:hidden">
                        <Heading heading={<p className="text-[38px] max-md:text-[30px] fraunces text-black font-normal"> Crafted Curations</p>} subHeading={<p className="font-fraunces "> From polkis of Punjab, filigree of Bengal, temple jewellery from south or eternal diamonds, there is a Rivaah for you</p>} />

                    </div> */}
                    <div className="flex  flex-col items-center justify-center ">
                        <img src={divider} className="rotate-[180deg] w-[135px] mb-[-15px]" alt="" />
                        <Heading heading={<p className="text-[38px] max-md:text-[30px] fraunces text-black font-normal"> Store Collections</p>} subHeading={<p className="font-fraunces "> Polkis of Punjab, Bengal’s filigree, South’s temple jewellery, and eternal diamonds, all await you at the Rivaah store</p>} />

                        <img src={divider} className="w-[135px] mt-[-15px]" alt="" />

                    </div>
                    <div className="grid grid-cols-2 gap-8 max-sm:gap-4 max-sm:gap-4 mt-20 max-md:mt-7 px-[60px] max-md:px-0">
                        {
                            collection.map((ele, i) => {
                                return <>
                                    <div className="relative overflow-hidden rounded-[24px] max-sm:rounded-[15px] flex flex-col items-center">
                                        <img
                                        className="w-full md:hidden max-md:object-cover max-md:h-[250px]"
                                        src={ele.mobileImg}
                                        alt={ele.altText || ele.title}
                                        />

                                        <img
                                        className="w-full md:block hidden max-md:object-cover max-md:h-[250px]"
                                        src={ele.frontImg}
                                        alt={ele.altText || ele.title}
                                        />

                                        <div className="md:hidden bottom-0 absolute inset-0 bg-[linear-gradient(to_bottom,rgba(51,36,34,0)_60%,rgba(51,36,34,0.65)_104%,#291a18_150%)]"></div>
                                        <div className="md:hidden absolute bottom-6 max-md:bottom-2"><Heading heading={<p className="text-4xl max-md:max-w-[125px] max-md:text-[16px] max-md:leading-6 font-normal fraunces text-white max-md:text-3xl">{ele.title}</p>} /></div>
                                        {/* <img className="h-6" src={arrow} alt="" /> */}
                                        {/* <div className="max-md:hidden absolute top-3 right-4 "><a href="#" className="flex items-center"><p className="text-[20px] mr-2 font-normal fraunces text-black block underline underline-offset-3">Explore now</p></a></div> */}
                                    </div>
                                </>
                            })
                        }

                    </div>
                </div>


                {/* <div className="mt-[60px]">
                    <InfoSection />
                </div> */}
                <div className="max-md:block mt-[60px] relative hidden">

                    <div className="max-md:flex hidden flex-col items-center justify-center ">
                        <div className="absolute top-0">
                            <Heading heading={<p className="text-[25px]  fraunces text-[#631517] font-semibold"> Crafted Curations</p>} subHeading={<p className="font-fraunces px-5"> Explore Rivaah catalog featuring timeless jewelry designs for every occasion and personal style.</p>} />
                        </div>

                        <img src={MweddingHighlight} alt="" />
                        <Link to="https://www.tanishq.co.in/thejoyofdressing?lang=en_IN#"
                            className="btn border-0 absolute bottom-3 mt-10 gap-1 rounded-pill flex justify-center items-center px-6 py-8"

                        >  <span className="pr-1 text-[14px] md:text-lg font-[500] fraunces">Browse Collection</span><i className="bi bi-chevron-right ic-btn p-2 rounded-circle"></i></Link>
                    </div>
                    <div className="container mx-auto px-0"></div>

                </div>
                {/* <div className="max-md:block hidden mt-[50px]">
                    <div className="flex flex-col items-center justify-center ">
                        <img src={divider} className="rotate-[180deg] w-[135px] mb-[-5px]" alt="" />
                        <Heading heading={<p className="text-[38px] max-md:text-[27px] fraunces text-[#56544E] font-semibold leading-[35px]">Rivaah Spotlights</p>} />

                        <img src={divider} className="w-[135px] mt-[-15px] mt-[-3px]" alt="" />

                    </div>

                    <div className="mt-7">
                        <Swiper
                            spaceBetween={13}
                            slidesPerView={2.2}
                        >
                            <SwiperSlide><img className="rounded-[14px]" src={rivaah3} alt="" /></SwiperSlide>
                            <SwiperSlide><img className="rounded-[14px]" src={rivaah2} alt="" /></SwiperSlide>
                            <SwiperSlide><img className="rounded-[14px]" src={rivaah1} alt="" /></SwiperSlide>
                        </Swiper>
                    </div>
                </div> */}

                {/* <div className="max-md:block hidden mt-[50px]">
                    <div className="flex flex-col items-center justify-center ">
                        <img src={divider} className="rotate-[180deg] w-[135px] mb-[-5px]" alt="" />
                        <Heading heading={<p className="text-[38px] max-md:text-[27px] fraunces text-[#56544E] font-semibold leading-[35px]">Collection Catalogs</p>} />

                        <img src={divider} className="w-[135px] mt-[-15px] mt-[-3px]" alt="" />

                    </div>

                    <div className="mt-7">
                        <Swiper
                            spaceBetween={13}
                            slidesPerView={1.8}

                        >
                            {collection.map((item, index) => (
                                <SwiperSlide>
                                    <div className="flex items-center relative justify-center">
                                        <img src={dharoharmweb} alt={item.title} className="w-full h-auto rounded-[12px]" />
                                        <div className="absolute bottom-0 left-0 w-full h-full py-2 px-2 flex flex-col items-center justify-between">
                                            <div className=" left-10">
                                                <h3 className="text-[14px] fraunces font-normal text-[#F0DBBC]">{item.title}</h3>

                                            </div>
                                            <div className="flex justify-between right-10 items-center w-full">
                                                <div className="bg-white p-[5px] rounded-full flex justify-center items-center">
                                                    <svg width={"8.5px"} height={"7.5px"} fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path
                                                            d="M4 3.04004V6.04004M4 3.04004C4 2.33997 4 1.98994 3.85467 1.72255C3.72683 1.48735 3.52287 1.29612 3.27199 1.17628C2.98677 1.04004 2.6134 1.04004 1.86667 1.04004H1.53333C1.34665 1.04004 1.25331 1.04004 1.182 1.0741C1.11928 1.10406 1.06829 1.15187 1.03633 1.21067C1 1.27751 1 1.36502 1 1.54004V4.91504C1 5.09007 1 5.17757 1.03633 5.24441C1.06829 5.30323 1.11928 5.35101 1.182 5.38098C1.25331 5.41504 1.34665 5.41504 1.53333 5.41504H2.51556C2.69562 5.41504 2.78565 5.41504 2.87271 5.4296C2.94998 5.44251 3.02537 5.46388 3.0973 5.49335C3.17835 5.52651 3.25326 5.57332 3.40307 5.66698L4 6.04004M4 3.04004C4 2.33997 4 1.98994 4.14533 1.72255C4.27317 1.48735 4.47713 1.29612 4.728 1.17628C5.01323 1.04004 5.3866 1.04004 6.13333 1.04004H6.46667C6.65337 1.04004 6.7467 1.04004 6.818 1.0741C6.88073 1.10406 6.9317 1.15187 6.96367 1.21067C7 1.27751 7 1.36502 7 1.54004V4.91504C7 5.09007 7 5.17757 6.96367 5.24441C6.9317 5.30323 6.88073 5.35101 6.818 5.38098C6.7467 5.41504 6.65337 5.41504 6.46667 5.41504H5.48443C5.30437 5.41504 5.21433 5.41504 5.1273 5.4296C5.05 5.44251 4.97463 5.46388 4.9027 5.49335C4.82167 5.52651 4.74673 5.57332 4.59693 5.66698L4 6.04004"
                                                            stroke="#832729"
                                                            strokeWidth="0.3"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                                <button
                                                    className="btn !mb-0 border-0  rounded-pill flex justify-center items-center px-2 !h-[19px]"

                                                >
                                                    <span className="text-[7.5px] pr-[6px] font-[500] fraunces">Download Now</span>

                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                </SwiperSlide>
                            )
                            )}

                        </Swiper>
                    </div>
                </div> */}
                {/*
                <div className="mt-[50px] block max-md:hidden">
                    <Heading heading={<p className="text-[38px] max-md:text-[30px] fraunces text-black font-normal">A jewellery to fit your timeline</p>} subHeading={<p className="font-fraunces ">Tanishq at every stage!</p>} />


                    <div className="flex max-lg:flex-col gap-8 mt-[50px] justify-center">
                        <div className="relative flex justify-center">
                            <img className="drop-shadow-[18px_8px_29px_rgba(0,0,0,0.05)]" src={wedding} alt="Complete bridal trousseau curation at Rivaah Wedding Lounge" />
                            <div className="absolute flex gap-3 justify-center items-center flex-col bottom-8 max-w-[400px]">
                                <h3 className="text-[20px] font-semibold text-[#1F242D] fraunces">Wedding</h3>
                                <p className="text-center font-normal text-[14px] text-[#1F242D] ibm-plex">Shine on your special day with jewelry that tells your love story. Our Bridal Collection is crafted to make you feel radiant, symbolizing the eternal bond you share.</p>
                                <button className="mt-4 text-[20px] font-normal text-[#070202] fraunces border border-[#832729] py-2 px-8 rounded-full">Shop Now</button>
                            </div>

                        </div>
                        <div className="flex flex-col justify-between">
                            <div className="relative flex justify-center">
                                <img className="drop-shadow-[18px_8px_29px_rgba(0,0,0,0.05)]" src={haldi} alt="" />
                                <div className="absolute flex gap-3 justify-center items-center flex-col bottom-8 max-w-[400px]">
                                    <h3 className="text-[20px] font-semibold text-[#1F242D] fraunces">Haldi</h3>
                                    <p className="text-center font-normal text-[14px] text-[#1F242D] ibm-plex">Shine on your special day with jewelry that tells your love story. Our Bridal Collection is crafted to make you feel radiant, symbolizing the eternal bond you share.</p>
                                    <button className="mt-4 text-[20px] font-normal text-[#070202] fraunces border border-[#832729] py-2 px-8 rounded-full">Shop Now</button>
                                </div>

                            </div>
                            <div className="relative flex justify-center">
                                <img className="drop-shadow-[18px_8px_29px_rgba(0,0,0,0.05)]" src={mahandi} alt="" />
                                <div className="absolute flex gap-3 justify-center items-center flex-col bottom-8 max-w-[400px]">
                                    <h3 className="text-[20px] font-semibold text-[#1F242D] fraunces">Mehndi</h3>
                                    <p className="text-center font-normal text-[14px] text-[#1F242D] ibm-plex">Shine on your special day with jewelry that tells your love story. Our Bridal Collection is crafted to make you feel radiant, symbolizing the eternal bond you share.</p>
                                    <button className="mt-4 text-[20px] font-normal text-[#070202] fraunces border border-[#832729] py-2 px-8 rounded-full">Shop Now</button>
                                </div>

                            </div>
                        </div>
                    </div>
                </div> */}

                <div ref={privateVisitPnael} className="opacity-0  hidden absolute h-screen w-screen top-0 left-0  md:flex items-center justify-center z-10 after:content-[''] after:absolute after:inset-0 after:z-0 backdrop-blur-md after:bg-white/70 ">
                    <div className="z-10 max-w-[1000px] w-full relative top-0 left-0  bg-[#FFFCF7] border border-[#E8C69B] p-2 rounded-[8px] shadow">
                        <button className="absolute top-4 right-4 " onClick={() => {
                            setPrivatePopup(false)
                             gtmEventHandler({
                                'event': 'popUpClosed',
                                'popUpName': 'Meet a stylist',
                            })
                            }}
                            > <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="12" fill="#F6F6F6" />
                            <path
                                d="M15.3636 9L9 15.3636M9 9L15.3636 15.3636"
                                stroke="#300708"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        </button>
                        <div className="flex">
                            <div className="w-[54%] p-8 ">


                                {step === 3 ?
                                    <div className=" relative flex flex-col justify-center h-full">
                                        <img className="absolute p-7 " src={coupon} alt="thank you" />
                                        <div className="z-10 flex justify-end pr-[55px]">
                                            {/* <div className="max-w-[230px]">
                                                <p className="text-[20px] text-[#2B2A26] font-semibold fraunces text-center leading-7">Your have successfully Booked Your stylist </p>
                                                <p className="text-[#767469]  text-[16px] ibm-plex text-center mt-6 leading-6">Store Team will let you to confirm your visit & will guide you with the store address .</p>
                                            </div> */}
                                        </div>
                                    </div>
                                    :
                                    <MeetStylistform step={step} setStep={setStep} gtmEventHandler={gtmEventHandler} handleStart={handleFormStart}/>}
                            </div>
                            <div className="w-[46%] ">
                                <img src={bridalstylist} alt="bridal stylist" className="w-[476px] rounded-[4px]" />
                            </div>
                        </div>
                    </div>
                </div>

                <div ref={meetStylistPanel} className="opacity-0  hidden absolute h-screen w-screen top-0 left-0  md:flex items-center justify-center z-10 after:content-[''] after:absolute after:inset-0 after:z-0 backdrop-blur-md after:bg-white/70 ">
                    <div className="z-10 max-w-[1000px] w-full relative top-0 left-0  bg-[#FFFCF7] border border-[#E8C69B] p-2 rounded-[8px] shadow">
                        <button className="absolute top-4 right-4 " onClick={() => {
                            setStylistPopup(false)
                            gtmEventHandler({
                                'event': 'popUpClosed',
                                'popUpName': 'Book a Private visit',
                            })
                        }}
                        > <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="12" fill="#F6F6F6" />
                            <path
                                d="M15.3636 9L9 15.3636M9 9L15.3636 15.3636"
                                stroke="#300708"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        </button>
                        <div className="flex">
                            <div className="w-[54%] p-8 ">


                                {step === 3 ?
                                    <div className=" relative flex flex-col justify-center h-full">
                                        <img className="absolute p-7 " src={coupon} alt="thank you" />
                                        <div className="z-10 flex justify-end pr-[55px]">
                                            {/* <div className="max-w-[230px]">
                                                <p className="text-[20px] text-[#2B2A26] font-semibold fraunces text-center leading-7">Your have successfully Booked Your stylist </p>
                                                <p className="text-[#767469]  text-[16px] ibm-plex text-center mt-6 leading-6">Store Team will let you to confirm your visit & will guide you with the store address .</p>
                                            </div> */}
                                        </div>
                                    </div>
                                    :
                                    <PrivateVisitForm step={step} setStep={setStep} handleStart={handleFormStart} gtmEventHandler={gtmEventHandler}/>}
                            </div>
                            <div className="w-[46%] ">
                                <img src={bridalstylist} alt="bridal stylist" className="w-[476px] rounded-[4px]" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div ref={meetStylistPanel} className="opacity-0  hidden absolute h-screen w-screen top-0 left-0  md:flex items-center justify-center z-10 after:content-[''] after:absolute after:inset-0 after:z-0 backdrop-blur-md after:bg-white/70 ">
                    <div className="z-10 max-w-[590px] h-[440px] w-full relative top-0 left-0  bg-[#FFFCF7] border border-[#E8C69B] p-2 rounded-[8px] shadow">
                        <button className="absolute top-4 right-4 " onClick={() => setStylistPopup(false)}> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="12" fill="#F6F6F6" />
                            <path
                                d="M15.3636 9L9 15.3636M9 9L15.3636 15.3636"
                                stroke="#300708"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        </button>

                        <div className=" p-8 h-full">


                            {stepForm2 === 3 ?
                                <div className=" relative flex flex-col justify-center h-full">
                                    <img className="absolute p-7 " src={coupon} alt="thank you" />
                                    <div className="z-10 flex justify-end pr-[70px]">
                                        <div className="max-w-[240px]">
                                            <p className="text-[24px] text-[#832729] font-semibold fraunces text-center leading-9">🌸 We’re Ready to<br />Welcome You!</p>
                                            <p className="text-[#767469] text-[16px] ibm-plex text-center mt-5 leading-6">Your private visit to Tanishq is confirmed. We look forward to welcoming you at your scheduled time for a personalized experience.</p>
                                        </div>
                                    </div>
                                </div>
                                :
                                <PrivateVisitForm stepForm2={stepForm2} setStepForm2={setStepForm2} />}


                        </div>
                    </div>
                </div> */}
            </div>
            <div className="my-[65px] md:block hidden  relative">
                <img src={weddingHighlight} className="w-full h-auto" alt="" />
                <div className="absolute top-0 left-0 w-full h-full flex  items-center justify-around px-10">
                    <div className="">
                        <p className="text-[38px] max-md:text-[30px] fraunces text-[#631517] font-normal">Collection Catalog</p>

                        <p className="fraunces text-2xl text-[#00000070]">Explore Rivaah catalog featuring timeless jewelry <br /> designs for every occasion and personal style.</p>

                    </div>

                    <Link to="/rivaah-catalog"
                        className="btn border-0 mt-10 gap-1 rounded-pill flex justify-center items-center px-6 py-8"

                    >
                        <span className="pr-1 text-[9px] md:text-lg font-[500]">Make Yours Now</span>
                        <i className="bi bi-chevron-right ic-btn p-2 rounded-circle"></i>
                    </Link>
                </div>

            </div>



            {/* <div className="relative md:block hidden ">
                <img src={fullBg} className="w-full absolute top-0 z-0 rounded-md  object-cover h-[400px]" alt="" />
                <div className="max-w-[1200px]  mx-auto px-4 ">
                    <div className="relative pt-[80px]">
                        <div className="fraunces top-[10%] w-full h-full mb-10">
                            <h1 className="text-[40px] font-normal text-white fraunces ">Collection Catalogs</h1>
                            <p className="text-[20px] font-normal max-w-[520px] fraunces text-white max-w-[500px]">Explore Tanishq’s elegant catalog featuring timeless jewelry designs for every occasion and personal style.</p>
                        </div>

                        <div className="grid  grid-cols-2  gap-4">
                            {collection.map((item, index) => (
                                <div className="flex items-center relative justify-center">
                                    <img src={item.frontImg} alt={item.title} className="w-full h-auto rounded-lg" />
                                    <div className="absolute bottom-14 left-0 w-full px-12 flex items-center justify-between">
                                        <div className=" left-10">
                                            <h3 className="text-3xl fraunces font-normal text-white">{item.title}</h3>

                                        </div>
                                        <div className=" right-10">
                                            <button
                                                className="btn !mb-0 border-0  gap-1 rounded-pill flex justify-center items-center px-6 py-4"

                                            >
                                                <span className="pr-1 text-[9px] md:text-[12px] font-[500] fraunces">Download Now</span>

                                            </button>
                                        </div>

                                    </div>
                                </div>)
                            )}

                        </div>
                    </div>

                </div>
            </div> */}


            <div className="relative max-w-[1400px] mt-10 w-full mx-auto">


                <div className="mx-5">
                    {/* <Heading heading={<p className="text-[38px] max-md:text-[30px] max-md:leading-[32px] fraunces text-black font-normal">Ways to Shop from Tanishq</p>} /> */}
                    <section className="mx-2 flex jtustify-center items-center md:mx-10 relative my-5">
                        {/* Background Images */}
                        <img
                            src="https://staticimg.tanishq.co.in/microsite/dailywear/assets-new/images/bg/uniqueBorder.png"
                            className="rounded-lg lg:block min-h-[400px] hidden w-full"
                            alt="Background"
                        />
                        <img
                            src="https://staticimg.tanishq.co.in/microsite/dailywear/assets-new/images/bg/uniqueBorderMobile.png"
                            className="rounded-lg block lg:hidden max-h-[700px] w-full"
                            alt="Mobile Background"
                        />

                        {/* Left Content */}
                        <div className="absolute max-lg:items-center max-lg:flex-col flex-row flex justify-between w-full h-full max-lg:py-[40px] px-20 max-lg:px-5">
                            <div className="flex flex-col justify-center ">
                                <div className="pb-4 lg:block flex justify-center flex-col items-center">
                                    <img
                                        src={exchange}
                                        className="rounded-lg mb-3 lg:w-[120px] lg:mx-0 mx-auto w-[100px]"
                                        alt="Tanishq Promise"
                                    />

                                    <h2 className="fraunces text-[28px] lg:text-[60px] font-[400] text-[#300708]">
                                        Tanishq Exchange
                                    </h2>
                                    <p className="ibm-plex lg:w-[500px] lg:mx-0 mx-10 lg:text-[20px] max-lg:text-center text-[12px] font-[400] text-[#56544E] lg:text-[#300708]"> Make your jewellery shine again - exchange your precious gold for new treasures at Tanishq that you'll love wearing every day!</p>
                                </div>

                                {/* Learn More button - Desktop */}
                                <div
                                    className="button-tw rounded-full hover:!bg-[#832729] mt-10 w-fit cursor-pointer hover:shadow-xl hover:translate-y-[-2%] duration-150 hidden lg:flex items-center justify-between pl-8 pr-3 py-[0.8rem] !text-white"
                                    style={{
                                        background: 'linear-gradient(90.18deg, rgba(131, 39, 41, 0.6) 0.17%, rgba(99, 21, 23, 0.6) 99.86%)',
                                    }}
                                >
                                    <a href="https://www.tanishq.co.in/exchange?lang=en_IN">
                                        <p className="fraunces font-[300]">Learn More</p>
                                    </a>
                                    <div
                                        className="rounded-full ml-4 font-[600] min-w-[30px] max-w-[30px] bg-[#A76767] flex justify-center text-[15px] items-center min-h-[30px] max-h-[30px] text-white"
                                        style={{
                                            boxShadow: '16px 16px 15.9px 4px #6315174F inset',
                                        }}
                                    >
                                        <img
                                            src="https://staticimg.tanishq.co.in/microsite/dailywear/assets-new/images/arrow/Arrow right.png"
                                            className="max-w-[20px] min-w-[20px]"
                                            alt="Arrow"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right Side GIFs */}
                            <div className="flex flex-col justify-center">
                                <div className="flex justify-center items-center relative w-full">
                                    <img
                                        src={sachin}
                                        className="block lg:w-[400px] w-[200px] h-[200px] max-md:rounded-lg rounded-2xl lg:h-[400px] object-cover"
                                        alt="Exchange Desktop"
                                    />
                                   
                                </div>
                            </div>

                            {/* Learn More button - Mobile */}
                            <div
                                className=" rounded-full lg:hidden hover:!bg-[#832729] mt-10 w-fit cursor-pointer hover:shadow-xl hover:translate-y-[-2%] duration-150 flex items-center justify-between pl-8 pr-3 py-[0.8rem] !text-white"
                                style={{
                                    background: 'linear-gradient(90.18deg, rgba(131, 39, 41, 0.6) 0.17%, rgba(99, 21, 23, 0.6) 99.86%)',
                                }}
                            >
                                <a href="https://www.tanishq.co.in/exchange?lang=en_IN">
                                    <p className="fraunces font-[300]">Learn More</p>
                                </a>
                                <div
                                    className="rounded-full ml-4 font-[600] min-w-[30px] max-w-[30px] bg-[#A76767] flex justify-center text-[15px] items-center min-h-[30px] max-h-[30px] text-white"
                                    style={{
                                        boxShadow: '16px 16px 15.9px 4px #6315174F inset',
                                    }}
                                >
                                    <img
                                        src="https://staticimg.tanishq.co.in/microsite/dailywear/assets-new/images/arrow/Arrow right.png"
                                        className="max-w-[20px] min-w-[20px]"
                                        alt="Arrow"
                                    />
                                </div>
                            </div>
                        </div>


                    </section>
                </div>
                {/* <Heading heading={<p className="text-[38px] max-md:text-[30px] fraunces  font-normal"> The Tanishq Assurance</p>} /> */}
                <div className="max-lg:pb-20">
                    <Quality />
                </div>
            </div>

            {/* SEO FAQ Section */}
    <section className="max-w-[1200px] mx-auto px-4 py-12 md:py-16">

    <h2 className="fraunces text-[30px] md:text-[40px] text-center text-[#300708] mb-10">
    Frequently Asked Questions
    </h2>

    <div className="max-w-[950px] mx-auto">
    {faqData.map((faq, index) => (
      <div
        key={index}
        className="border-b border-[#D8C5B5]">
        <button
          type="button"
          className="w-full flex justify-between items-center text-left py-5"
          onClick={() =>
            setOpenFaq(openFaq === index ? null : index)
          }
          aria-expanded={openFaq === index}
        >
                    <h3 className="fraunces text-[18px] md:text-[21px] text-[#300708] pr-5">
            {faq.question}
                    </h3>

          <span className="text-[24px] text-[#832729]">
            {openFaq === index ? "−" : "+"}
          </span>
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ${
            openFaq === index
              ? "max-h-[500px] pb-5"
              : "max-h-0"
          }`}
        >
          <p className="text-[15px] md:text-[16px] leading-7 text-[#56544E]">
            {faq.answer}
          </p>
        </div>
      </div>
    ))}
  </div>

</section>

            <section className="max-w-[1200px] mx-auto px-4 py-10">
                <h2 className="fraunces text-[30px] md:text-[40px] text-center text-[#300708] mb-10">
                    Discover the Rivaah Wedding Lounge Experience
                </h2>
                <div className="max-w-[950px] mx-auto">
                    {seoAccordionData.map((item, index) => (
                        <div
                            key={index}
                            className="border-b border-[#D8C5B5]"
                        >
                            <button
                                type="button"
                                className="w-full flex justify-between items-center text-left py-5"
                                onClick={() =>
                                    setOpenSeoSection(
                                        openSeoSection === index ? null : index
                                    )
                                }
                                aria-expanded={openSeoSection === index}
                            >
                                <h3 className="fraunces text-[18px] md:text-[21px] text-[#300708] pr-5">
                                    {item.title}
                                </h3>

                                <span className="text-[24px] text-[#832729]">
                                    {openSeoSection === index ? "−" : "+"}
                                </span>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    openSeoSection === index
                                        ? "max-h-[500px] pb-5"
                                        : "max-h-0"
                                }`}
                            >
                                <p className="text-[15px] md:text-[16px] leading-7 text-[#56544E]">
                                    {item.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* <div className="max-md:hidden max-w-[1200px] my-[70px] mx-auto px-4">
                <div className="flex gap-10 rounded-[12px] py-10 px-7 border border-[rgba(18,25,46,0.12)]">
                    <div className="w-[50%]">
                        <img className="rounded-[12px]" src={store} alt="Rivaah Wedding Lounge store, South Extension Part I, New Delhi" />
                    </div>
                    <div className="w-[50%] flex flex-col justify-center items-start">
                        <p className="fraunces text-[30px] text-black leading-[35px] mb-3">Your Rivaah Wedding Lounge</p>
                        <button style={{ filter: "drop-shadow(4px 4px 8.9px rgba(60, 0, 0, 0.25))" }} className={` btn text-[12px] mt-[10px] !mb-0 text-[rgb(255_255_255/52%)] rounded-full  border-0 gap-1 md:flex rounded-pill hidden justify-center items-center !h-[53px] pl-7 pr-3`}>
                            <span className="pr-1 text-[16px] text-white font-fraunces max-md:text-[11px] font-[500]">Visit Now</span>
                            <i className="bi bi-chevron-right  p-1 rounded-circle bg-[#A76767] rounded-full w-10 h-10 flex items-center justify-center"
                                style={{ boxShadow: ' inset -1px -1px 4px #A76767, inset 16px 16px 15.9px 4px rgba(99, 21, 23, 0.31)', }}></i>
                        </button>
                    </div>
                </div>

            </div> */}
        </div>
    );
}
