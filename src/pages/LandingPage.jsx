import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Heart,
  Award,
  Sparkles,
  RefreshCw,
  HelpCircle,
  ChevronRight,
  Check,
  Droplet,
  Star,
  Smile,
} from "lucide-react";
import productsData from "../data/products.json";
import ProductCard from "../components/ProductCard";
import Accordion from "../components/Accordion";
import ReviewCard from "../components/ReviewCard";
import Newsletter from "../components/Newsletter";
import Button from "../components/Button";
import Modal from "../components/Modal";

export const LandingPage = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({ skinType: "", concern: "" });
  const [quizRecommendations, setQuizRecommendations] = useState([]);

  // Active Ingredient Showcase state
  const [activeIngredientTab, setActiveIngredientTab] = useState("Niacinamide");
  const [saleTimeLeft, setSaleTimeLeft] = useState({
    hours: "06",
    minutes: "00",
    seconds: "00",
  });
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  useEffect(() => {
    const endTime =
      Date.now() + 6 * 60 * 60 * 1000 + 14 * 60 * 1000 + 32 * 1000;
    const intervalId = setInterval(() => {
      const remaining = Math.max(0, endTime - Date.now());
      const hours = Math.floor(remaining / (1000 * 60 * 60));
      const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

      setSaleTimeLeft({
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const bestSellers = productsData.slice(0, 4);

  const stats = [
    { value: "98%", label: "Customer Satisfaction" },
    { value: "50K+", label: "Happy Customers" },
    { value: "100%", label: "Cruelty Free & Vegan" },
  ];

  const trustBadges = [
    {
      label: "Dermatologist Recommended",
      icon: <Award className="w-4 h-4 text-secondary" />,
    },
    {
      label: "Vegan Formula",
      icon: <Sparkles className="w-4 h-4 text-secondary" />,
    },
    {
      label: "Free Shipping Over $50",
      icon: <Droplet className="w-4 h-4 text-secondary" />,
    },
    {
      label: "Secure Checkout",
      icon: <ShieldCheck className="w-4 h-4 text-secondary" />,
    },
    {
      label: "Science Backed",
      icon: <RefreshCw className="w-4 h-4 text-secondary" />,
    },
  ];

  const whyChooseUs = [
    {
      title: "Clinical Ingredients",
      desc: "Formulated with clinically proven actives like Niacinamide, Retinol, and Ceramides at optimal percentages.",
      icon: <Award className="w-6 h-6 text-secondary" />,
    },
    {
      title: "No Harsh Chemicals",
      desc: "Completely free from parabens, synthetic fragrances, sulfates, and drying alcohols.",
      icon: <ShieldCheck className="w-6 h-6 text-secondary" />,
    },
    {
      title: "Visible Results",
      desc: "94% of testers reported improved barrier strength and skin brightness within 14 days.",
      icon: <Sparkles className="w-6 h-6 text-secondary" />,
    },
    {
      title: "Eco Packaging",
      desc: "Recyclable aluminum tubes, glass bottles, and FSC certified secondary containers.",
      icon: <RefreshCw className="w-6 h-6 text-secondary" />,
    },
  ];

  const ingredientsShowcase = {
    Niacinamide: {
      tagline: "The Multi-Tasking Refiner",
      desc: "Also known as Vitamin B3, Niacinamide works to strengthen the skin barrier, refine pores, regulate sebum, and fade hyperpigmentation.",
      benefits: [
        "Tightens enlarged pores",
        "Strengthens moisture barrier",
        "Brightens dark spots",
      ],
      productId: 1, // Glass Skin Peptide Glaze
    },
    "Vitamin C": {
      tagline: "The Radiance Accelerator",
      desc: "A pure antioxidant that neutralizes environmental stressors, boots collagen production, and corrects uneven discoloration.",
      benefits: [
        "Protects from UV stress",
        "Fades dullness",
        "Supports elasticity",
      ],
      productId: 4, // C-Serum
    },
    Ceramides: {
      tagline: "The Ultimate Barrier Builder",
      desc: "Skin-identical lipids that fill structural gaps between cells. They bind moisture tightly to protect against irritation.",
      benefits: [
        "Heals dry patches",
        "Blocks external pollutants",
        "Locks in continuous moisture",
      ],
      productId: 2, // Barrier Restore Cream
    },
    Peptides: {
      tagline: "The Structural Rejuvenator",
      desc: "Amino acid chains that act as signals to generate collagen, density, and firmness in the dermis layer.",
      benefits: [
        "Fades fine lines",
        "Restores bouncy contour",
        "Smooths rough texture",
      ],
      productId: 21, // Peptide Complex Wrinkle Cream
    },
    "Hyaluronic Acid": {
      tagline: "The Deep Moisture Plumper",
      desc: "A molecule capable of holding up to 1000 times its weight in water, drawing hydration deep into the skin layers.",
      benefits: [
        "Plumps fine lines",
        "Immediate cool hydration",
        "Improves skin suppleness",
      ],
      productId: 8, // Hyaluronic Acid Hydrating Plump
    },
  };

  const categories = [
    {
      name: "Serums",
      description:
        "Targeted glow boosters for hydration, brightening, and skin renewal.",
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Moisturizers",
      description:
        "Barrier-loving creams and lotions for lasting comfort and softness.",
      image:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Cleanser",
      description:
        "Gentle daily cleansers that refresh without stripping your skin.",
      image:
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Masks",
      description:
        "Weekly treatments for detoxing, calming, and radiant skin results.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const testimonials = [
    {
      author: "Sarah Jenkins",
      rating: 5,
      date: "June 2026",
      title: "Miracle for my dry skin!",
      text: "The Barrier Restore Cream has completely saved my skin barrier. After dry patches and redness for months, my skin looks glassy and hydrated all day long.",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      author: "Michael Chen",
      rating: 5,
      date: "May 2026",
      title: "Pores are visibly smaller",
      text: "Using the Glass Skin Peptide Glaze alongside the Centella Cleanser has transformed my oily combination skin. The texture is smooth and breakouts are rare now.",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      author: "Dr. Elena Rostova",
      rating: 5,
      date: "April 2026",
      title: "Exceptional clean formulations",
      text: "As a dermatologist, I value product biocompatibility. GlowLab formulations offer effective active ingredient percentages without adding sensitizers.",
      avatar:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      author: "Ava Thompson",
      rating: 5,
      date: "March 2026",
      title: "My skin looks brighter in days",
      text: "The Vitamin C serum gave my complexion a fresh, lit-from-within glow without any irritation or greasy finish.",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      author: "Nina Patel",
      rating: 5,
      date: "February 2026",
      title: "Gentle but powerful",
      text: "I love how the formulas feel luxurious yet calm my sensitive skin. The results are visible and the texture is beautiful.",
      avatar:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&h=120&q=80",
    },
    {
      author: "Jordan Rivera",
      rating: 5,
      date: "January 2026",
      title: "My new daily ritual",
      text: "This routine has become the most satisfying part of my morning. My skin feels balanced, hydrated, and so smooth.",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
    },
  ];

  const faqItems = [
    {
      title: "Are these products safe for sensitive skin?",
      content:
        "Yes, our formulations are specifically built with sensitive skin in mind. We exclude synthetic fragrances, denatured alcohols, sulfates, and parabens, and combine high-strength actives with soothing lipids (like Ceramides and Centella) to prevent irritation.",
    },
    {
      title: "How do I layer my serums and creams?",
      content:
        "Generally, layer products from thinnest to thickest consistency. Apply water-based serums (such as Hyaluronic Acid or Vitamin C) first on clean skin, follow with heavier treatments (like Peptide Glaze or oils), and lock everything in with your moisturizer.",
    },
    {
      title: "Is the packaging fully recyclable?",
      content:
        "Absolutely. We prioritize sustainable premium materials. Our primary bottles are recyclable amber glass, and our cream tubes are composed of infinitely recyclable aluminum. Secondary cartons are printed with soy ink on FSC-certified paper.",
    },
    {
      title: "Do you test on animals?",
      content:
        "Never. GlowLab is committed to being 100% cruelty-free and vegan. None of our raw materials or final products are ever tested on animals, and we are certified Leaping Bunny compliant.",
    },
  ];

  const instagramGrid = [
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=350&h=350&q=80",
    "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=350&h=350&q=80",
    "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=350&h=350&q=80",
    "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=350&h=350&q=80",
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=350&h=350&q=80",
  ];

  // Skin Quiz Handlers
  const handleQuizAnswer = (key, value) => {
    const updatedAnswers = { ...quizAnswers, [key]: value };
    setQuizAnswers(updatedAnswers);

    if (quizStep === 2) {
      // Final Step: generate recommendations based on selected filters
      const recommended = productsData
        .filter(
          (p) =>
            p.skinType.includes(updatedAnswers.skinType) ||
            p.benefits.some((b) =>
              b.toLowerCase().includes(updatedAnswers.concern.toLowerCase()),
            ),
        )
        .slice(0, 3);

      setQuizRecommendations(recommended);
      setQuizStep(3);
    } else {
      setQuizStep(quizStep + 1);
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({ skinType: "", concern: "" });
    setQuizStep(1);
    setQuizRecommendations([]);
  };

  return (
    <div className="pt-28 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-bg-light organic-gradient py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Side */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="inline-flex items-center space-x-2 bg-accent-light text-secondary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider font-body">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Clinical Skincare Science</span>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6.5xl font-heading text-text-dark leading-tight md:leading-[1.1] hero-text">
              Healthy Skin <br />
              <span className="italic text-primary font-normal playfair-display">
                Starts With Science
              </span>
            </h1>
            <p className="text-sm md:text-base text-muted-gray max-w-lg leading-relaxed font-body">
              Clean dermatologist-inspired skincare powered by clinically backed
              ingredients for healthier, brighter skin.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link to="/products">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto font-semibold"
                >
                  Shop Collection
                </Button>
              </Link>
              <button
                onClick={() => {
                  setIsQuizOpen(true);
                  resetQuiz();
                }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto font-semibold text-text-dark bg-card-white border border-borders shadow-soft"
                >
                  Take Skin Quiz
                </Button>
              </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-10 border-t border-border-light/60">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-lg md:text-3xl font-bold font-body text-secondary">
                    {stat.value}
                  </p>
                  <p className="text-[14px] uppercase font-semibold tracking-wider text-muted-gray">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Side */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Background blur shape */}
            <div className="absolute w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 -top-10 -left-10" />
            <div className="absolute w-72 h-72 bg-accent-light/30 rounded-full blur-3xl -z-10 bottom-0 right-0" />

            {/* Primary Hero Image */}
            <div className="relative aspect-[4/5] w-full max-w-md rounded-[24px] overflow-hidden shadow-luxury border-4 border-card-white">
              <img
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&h=875&q=80"
                alt="Luxury skincare bottle on stone with botanical leaves"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute top-4 left-6 md:-left-8 glassmorphism-card p-4 rounded-[16px] shadow-luxury flex items-center space-x-3 max-w-[240px] border border-card-white animate-bounce-slow">
              <div className="w-12 h-14 bg-bg-light rounded-[8px] overflow-hidden flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=100&q=80"
                  alt="Serum bottle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <span className="text-[12px] font-bold text-secondary uppercase tracking-widest block mb-0.5">
                  Derm Choice
                </span>
                <p className="text-md font-semibold text-text-dark line-clamp-1">
                  Peptide Glaze
                </p>
                <div className="flex items-center text-[12px] text-yellow-500 font-bold mt-0.5">
                  <Star className="w-3 h-3 fill-yellow-500 text-yellow-500 mr-0.5" />
                  4.9 (1.2k)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-card-white border-y border-border-light py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap justify-center lg:justify-between items-center gap-6 md:gap-10">
            {trustBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2.5 text-xs font-semibold tracking-wider uppercase text-text-dark/80 font-body"
              >
                {badge.icon}
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED BEST SELLERS COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-10">
          <div className="text-left space-y-2">
            <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
              Skin Essentials
            </span>
            <h2 className="text-3xl font-heading text-text-dark font-medium">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs text-secondary hover:text-primary transition-colors flex items-center space-x-1.5 font-bold uppercase tracking-wider mt-4 md:mt-0 font-body"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-bg-light py-10 md:py-16 organic-gradient-secondary">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-12">
          <div className="max-w-xl mx-auto space-y-3">
            <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
              The GlowLab Promise
            </span>
            <h2 className="text-3xl font-heading text-text-dark font-medium">
              Why Dermatologists Choose Us
            </h2>
            <p className="text-xs md:text-sm text-muted-gray leading-relaxed">
              We bridge the gap between dermatologist-level results and sensory
              luxury, creating clean products with certified clinical efficacy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {whyChooseUs.map((card, idx) => (
              <div
                key={idx}
                className="p-6 bg-card-white border border-border-light rounded-[16px] shadow-soft space-y-4 hover:shadow-medium transition-all duration-300"
              >
                <div className="w-12 h-12 bg-accent-light rounded-[12px] flex items-center justify-center">
                  {card.icon}
                </div>
                <h3 className="text-base font-semibold font-heading text-text-dark">
                  {card.title}
                </h3>
                <p className="text-xs text-muted-gray leading-relaxed font-body">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="flex flex-col md:flex-row items-baseline justify-between mb-8">
          <div className="text-left space-y-2">
            <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
              Shop By Category
            </span>
            <h2 className="text-3xl font-heading text-text-dark font-medium">
              Find Your Perfect Routine
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs text-secondary hover:text-primary transition-colors flex items-center space-x-1.5 font-bold uppercase tracking-wider mt-4 md:mt-0 font-body"
          >
            <span>Browse All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group overflow-hidden rounded-[20px] border border-border-light bg-card-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-medium"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-lg font-heading text-text-dark font-medium">
                  {category.name}
                </h3>
                <p className="text-xs leading-relaxed text-muted-gray font-body">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. FLASH SALE BANNER */}
      <section className="w-full px-0 py-0 md:py-0">
        <div className="relative overflow-hidden border-y border-border-light bg-card-white shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col p-6 sm:p-8 lg:p-10 justify-center">
              <div className="max-w-xl space-y-3">
                <span className="text-[14px] uppercase tracking-widest font-bold text-secondary font-body">
                  Limited Time Beauty Drop
                </span>
                <h2 className="text-3xl md:text-4xl font-heading text-text-dark font-semibold leading-tight">
                  GlowLab Flash Sale
                </h2>
                <p className="text-xs md:text-sm text-muted-gray leading-relaxed font-body">
                  Refresh your ritual with dermatologist-loved actives, luminous
                  textures, and limited-time savings on your favorite glow
                  essentials.
                </p>
                <p className="text-xs md:text-sm text-text-dark leading-relaxed font-body">
                  Enjoy free shipping, beauty expert picks, and up to 35% off
                  curated formulas designed to nourish, brighten, and protect
                  your skin.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Free shipping",
                  "Derm-approved actives",
                  "Glow guarantee",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border-light bg-bg-light px-3 py-1 text-[1px] font-semibold uppercase tracking-wider text-text-dark"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center max-w-md text-[14px]">
                {[
                  { label: "Hours", value: saleTimeLeft.hours },
                  { label: "Minutes", value: saleTimeLeft.minutes },
                  { label: "Seconds", value: saleTimeLeft.seconds },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[16px] border border-border-light bg-bg-light px-3 py-4"
                  >
                    <p className="text-2xl font-semibold text-text-dark tracking-tight">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[14px] uppercase tracking-widest text-muted-gray font-semibold font-body">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                to="/products"
                className="mt-6 inline-flex w-max items-center justify-center rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
              >
                Shop Flash Sale
              </Link>
            </div>

            <div className="relative min-h-[220px] overflow-hidden bg-[#f5f8f4] lg:min-h-[320px]">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&h=1200&q=80"
                alt="Beautiful woman using skincare beauty product"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-black/20" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="bg-bg-light py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-6">
          <div className="max-w-xl mx-auto space-y-2">
            <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
              Real Results
            </span>
            <h2 className="text-3xl font-heading text-text-dark font-medium">
              Loved By Skin Experts & Customers
            </h2>
          </div>

          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIndex}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
              >
                {testimonials
                  .slice(activeTestimonialIndex, activeTestimonialIndex + 3)
                  .concat(
                    testimonials.slice(
                      0,
                      Math.max(
                        0,
                        activeTestimonialIndex + 3 - testimonials.length,
                      ),
                    ),
                  )
                  .map((t, idx) => (
                    <ReviewCard key={`${t.author}-${idx}`} review={t} />
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonialIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeTestimonialIndex
                    ? "w-6 bg-secondary"
                    : "w-2.5 bg-border-light"
                }`}
                aria-label={`Show review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="max-w-3xl mx-auto px-4 md:px-8 py-8 md:py-10 text-left">
        <div className="text-center space-y-2 mb-6">
          <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
            Have Questions?
          </span>
          <h2 className="text-3xl font-heading text-text-dark font-medium">
            FAQ & Skincare Guides
          </h2>
        </div>

        <Accordion
          items={faqItems.map((item) => ({
            title: item.title,
            content: item.content,
          }))}
        />
      </section>

      {/* 8. INSTAGRAM GALLERY */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10 text-center">
        <div className="space-y-2 mb-6">
          <span className="text-[14px] text-secondary font-bold tracking-widest uppercase">
            Follow Our Glow
          </span>
          <h2 className="text-3xl font-heading text-text-dark font-medium">
            #GlowLabSkin
          </h2>
          <p className="text-xs text-muted-gray font-body">
            Share your clinical skincare ritual on Instagram for a chance to be
            featured.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {instagramGrid.map((img, idx) => (
            <div
              key={idx}
              className="aspect-square rounded-[12px] overflow-hidden border border-border-light relative group shadow-soft hover:shadow-medium transition-all"
            >
              <img
                src={img}
                alt={`Instagram lifestyle model ${idx}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-text-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-xs font-semibold text-white tracking-widest font-body uppercase">
                  Shop Post
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. NEWSLETTER SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-10 md:pb-16">
        <Newsletter />
      </section>

      {/* 10. CLOSING BANNER CTA */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-text-dark py-16 text-center">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&h=600&q=80"
            alt="Dermatology skincare setup background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto px-4 space-y-6">
          <h2
            className="text-3xl md:text-4xl font-heading text-white leading-tight font-medium"
            style={{ color: "#ffffff" }}
          >
            Start Your Clinical Skin Journey Today
          </h2>
          <p className="text-xs md:text-sm text-bg-light/80 leading-relaxed font-body">
            Receive custom skin routines, pure ingredients, and dermatological
            care shipped straight to your vanity.
          </p>
          <Link to="/products" className="inline-block pt-2">
            <Button
              variant="accent"
              size="lg"
              className="font-semibold text-text-dark"
            >
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      {/* QUIZ MODAL */}
      <Modal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        title="Clinical Skin Recommendation Quiz"
        size="lg"
      >
        <div className="p-8 text-center font-body min-h-[350px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {quizStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-semibold text-text-dark">
                  Step 1: What is your primary skin type?
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-md mx-auto">
                  {["Dry", "Oily", "Combination", "Sensitive"].map((type) => (
                    <button
                      key={type}
                      onClick={() => handleQuizAnswer("skinType", type)}
                      className="p-4 bg-bg-light hover:bg-accent-light/50 border border-borders hover:border-primary text-xs font-semibold rounded-[12px] cursor-pointer transition-all active:scale-95"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {quizStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-semibold text-text-dark">
                  Step 2: What skin benefit is most important to you?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
                  {[
                    { label: "Intense Hydration", val: "hydration" },
                    { label: "Clear Acne/Pores", val: "pore" },
                    { label: "Fading Wrinkles / Anti-aging", val: "wrinkle" },
                    { label: "Brightening / Dark Spots", val: "brighten" },
                  ].map((concern) => (
                    <button
                      key={concern.val}
                      onClick={() => handleQuizAnswer("concern", concern.val)}
                      className="p-4 bg-bg-light hover:bg-accent-light/50 border border-borders hover:border-primary text-xs font-semibold rounded-[12px] cursor-pointer transition-all active:scale-95"
                    >
                      {concern.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {quizStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                <div className="text-center mb-6">
                  <Smile className="w-10 h-10 text-secondary mx-auto mb-2" />
                  <h3 className="text-lg font-semibold text-text-dark">
                    Your Science-Backed Routine
                  </h3>
                  <p className="text-xs text-muted-gray mt-1">
                    Based on your {quizAnswers.skinType} skin with a focus on{" "}
                    {quizAnswers.concern} benefits.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {quizRecommendations.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-3 bg-bg-light border border-border-light rounded-[12px] flex flex-col justify-between text-xs shadow-soft"
                    >
                      <div>
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          className="w-full h-24 object-cover rounded-[8px] mb-2 border border-borders"
                        />
                        <h4 className="font-semibold text-text-dark line-clamp-1">
                          {prod.name}
                        </h4>
                        <span className="text-[14px] text-muted-gray uppercase block mt-0.5">
                          {prod.category}
                        </span>
                      </div>
                      <Link
                        to={`/product/${prod.id}`}
                        onClick={() => setIsQuizOpen(false)}
                        className="mt-3"
                      >
                        <Button
                          variant="secondary"
                          size="sm"
                          className="w-full py-1.5 text-[14px]"
                        >
                          View Details
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-4">
                  <button
                    onClick={resetQuiz}
                    className="text-xs font-semibold text-muted-gray hover:text-text-dark underline cursor-pointer"
                  >
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Modal>
    </div>
  );
};

export default LandingPage;
