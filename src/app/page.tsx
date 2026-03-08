"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterCard from '@/components/sections/footer/FooterCard';
import { AlertCircle, Award, CheckCircle, Facebook, Mail, MapPin, Phone, Twitter, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="medium"
      background="circleGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="flat"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Services", id: "services" },
            { name: "Before & After", id: "gallery" },
            { name: "Areas We Serve", id: "service-areas" },
            { name: "Get Quote", id: "quote-form" },
            { name: "Testimonials", id: "testimonials" }
          ]}
          brandName="Proline Tree Experts"
          bottomLeftText="Locally Owned • Licensed & Insured"
          bottomRightText="(904) 352-0815"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="PROLINE TREE EXPERTS"
          description="Safe, professional tree removal, trimming, and emergency services across Jacksonville, Florida"
          buttons={[
            { text: "CALL NOW (904) 352-0815", href: "tel:9043520815" },
            { text: "SCHEDULE FREE ESTIMATE TODAY", href: "#quote-form" }
          ]}
          slides={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/carpenter-working-sawmill-wood-manufacture_1303-22893.jpg?_wi=1",              imageAlt: "Professional tree removal with crane equipment"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-around-tree_23-2147986339.jpg?_wi=1",              imageAlt: "Before and after tree removal transformation"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-holding-plant_23-2148396757.jpg?_wi=1",              imageAlt: "Professional tree trimming and pruning results"
            }
          ]}
          autoplayDelay={5000}
          showDimOverlay={true}
        />
      </div>

      <div id="trust-bar" data-section="trust-bar">
        <FeatureCardTwentyThree
          title="Why Jacksonville Trusts Proline"
          description="We combine professionalism, speed, and expertise to deliver exceptional results"
          tag="Trust Indicators"
          features={[
            {
              id: "1",              title: "Locally Owned & Operated",              tags: ["Jacksonville Based", "20+ Years"],
              imageSrc: "http://img.b2bpic.net/free-photo/carpenter-working-sawmill-wood-manufacture_1303-22893.jpg?_wi=2",              imageAlt: "Local team expertise"
            },
            {
              id: "2",              title: "Licensed & Fully Insured",              tags: ["Certified", "Professional"],
              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-around-tree_23-2147986339.jpg?_wi=2",              imageAlt: "Professional certification"
            },
            {
              id: "3",              title: "Fast Response Times",              tags: ["Emergency Available", "Same-Day"],
              imageSrc: "http://img.b2bpic.net/free-photo/trees-forest-backgrounds_23-2148914418.jpg?_wi=1",              imageAlt: "Quick emergency response"
            },
            {
              id: "4",              title: "Free Estimates & Honest Pricing",              tags: ["No Hidden Fees", "Transparent"],
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-holding-plant_23-2148396757.jpg?_wi=2",              imageAlt: "Fair pricing guarantee"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <ProductCardOne
          title="Our Services"
          description="Complete tree care solutions for Jacksonville homeowners and businesses"
          tag="Professional Services"
          products={[
            {
              id: "1",              name: "Tree Removal",              price: "Professional & Safe",              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-around-tree_23-2147986339.jpg?_wi=3",              imageAlt: "Tree removal service"
            },
            {
              id: "2",              name: "Tree Trimming & Pruning",              price: "Health & Beauty",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-holding-plant_23-2148396757.jpg?_wi=3",              imageAlt: "Tree trimming service"
            },
            {
              id: "3",              name: "Stump Grinding",              price: "Complete Removal",              imageSrc: "http://img.b2bpic.net/free-photo/man-lumberjack-outside_1303-8999.jpg?_wi=1",              imageAlt: "Stump grinding service"
            },
            {
              id: "4",              name: "Emergency Tree Removal",              price: "24/7 Available",              imageSrc: "http://img.b2bpic.net/free-photo/trees-forest-backgrounds_23-2148914418.jpg?_wi=2",              imageAlt: "Emergency tree removal"
            },
            {
              id: "5",              name: "Storm Damage Cleanup",              price: "Rapid Response",              imageSrc: "http://img.b2bpic.net/free-photo/trees-forest-backgrounds_23-2148914418.jpg?_wi=3",              imageAlt: "Storm cleanup"
            },
            {
              id: "6",              name: "Lot Clearing",              price: "Land Development",              imageSrc: "http://img.b2bpic.net/free-photo/carpenter-working-sawmill-wood-manufacture_1303-22893.jpg?_wi=3",              imageAlt: "Lot clearing service"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <FeatureCardTwentyThree
          title="Before & After Transformations"
          description="See the dramatic impact of professional tree service on Jacksonville properties"
          tag="Gallery"
          features={[
            {
              id: "1",              title: "Complete Tree Removal",              tags: ["Removal", "Transformation"],
              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-around-tree_23-2147986339.jpg?_wi=4",              imageAlt: "Before and after tree removal"
            },
            {
              id: "2",              title: "Storm Damage Recovery",              tags: ["Emergency", "Cleanup"],
              imageSrc: "http://img.b2bpic.net/free-photo/trees-forest-backgrounds_23-2148914418.jpg?_wi=4",              imageAlt: "Storm damage cleanup"
            },
            {
              id: "3",              title: "Professional Trimming",              tags: ["Trimming", "Health Care"],
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-holding-plant_23-2148396757.jpg?_wi=4",              imageAlt: "Professional tree trimming results"
            },
            {
              id: "4",              title: "Stump Removal",              tags: ["Grinding", "Cleared"],
              imageSrc: "http://img.b2bpic.net/free-photo/man-lumberjack-outside_1303-8999.jpg?_wi=2",              imageAlt: "Stump grinding completion"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Jacksonville Customers Say"
          description="Real reviews from satisfied homeowners across Duval County"
          tag="Testimonials"
          testimonials={[
            {
              id: "1",              name: "Maria Rodriguez, Homeowner",              date: "Date: 15 January 2025",              title: "Professional and Honest",              quote: "Proline removed a massive oak tree from my backyard safely and efficiently. The crew was respectful, cleaned up thoroughly, and their pricing was exactly what they quoted. Highly recommend!",              tag: "Tree Removal",              avatarSrc: "http://img.b2bpic.net/free-photo/christmas-holidays-close-up-beared-man-asking-favour-holding-hands-pray-smiling-begging-with-cute-smile-white-background_1258-67598.jpg",              avatarAlt: "Maria Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-around-tree_23-2147986339.jpg?_wi=5",              imageAlt: "Tree removal project"
            },
            {
              id: "2",              name: "James Chen, Atlantic Beach",              date: "Date: 8 January 2025",              title: "Emergency Service Saved Us",              quote: "Storm knocked down a tree blocking our driveway. Called Proline and they arrived same day with equipment and had it cleared in hours. Amazing response time and true professionals.",              tag: "Emergency Service",              avatarSrc: "http://img.b2bpic.net/free-photo/pretty-woman-cute-clothes-reaching-plants-greenhouse_197531-12328.jpg",              avatarAlt: "James Chen",              imageSrc: "http://img.b2bpic.net/free-photo/trees-forest-backgrounds_23-2148914418.jpg?_wi=5",              imageAlt: "Emergency cleanup"
            },
            {
              id: "3",              name: "Patricia Williams, Jacksonville Beach",              date: "Date: 2 January 2025",              title: "Best Tree Trimming Around",              quote: "Our oak trees look amazing after Proline's trimming service. They explained everything, worked meticulously, and even hauled away all the debris. Fair price for quality work.",              tag: "Tree Trimming",              avatarSrc: "http://img.b2bpic.net/free-photo/that-s-way-all-better-cheerful-enthusiastic-beautiful-young-mixed-race-woman-with-curly-hair-showing-thumbs-up-gesture_273609-1257.jpg",              avatarAlt: "Patricia Williams",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-holding-plant_23-2148396757.jpg?_wi=5",              imageAlt: "Tree trimming results"
            },
            {
              id: "4",              name: "Robert Martinez, Orange Park",              date: "Date: 22 December 2024",              title: "Licensed & Trustworthy",              quote: "Licensed, insured, and truly professional. They inspected the tree hazards on my property, gave me honest recommendations, and the work was perfect. You can trust Proline.",              tag: "Professional Service",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-happy-adult-man-smiling_23-2148531043.jpg",              avatarAlt: "Robert Martinez",              imageSrc: "http://img.b2bpic.net/free-photo/carpenter-working-sawmill-wood-manufacture_1303-22893.jpg?_wi=4",              imageAlt: "Professional crew"
            },
            {
              id: "5",              name: "Linda Thompson, Ponte Vedra",              date: "Date: 18 December 2024",              title: "Stump Removal Perfectly Done",              quote: "Got the free estimate, grind-down was done in one afternoon, and the site is perfectly clear. No hassle, no surprises, just great service from an honest local company.",              tag: "Stump Grinding",              avatarSrc: "http://img.b2bpic.net/free-photo/happy-young-elegant-man-smiling_23-2148332976.jpg",              avatarAlt: "Linda Thompson",              imageSrc: "http://img.b2bpic.net/free-photo/man-lumberjack-outside_1303-8999.jpg?_wi=3",              imageAlt: "Stump grinding"
            },
            {
              id: "6",              name: "David Jackson, Middleburg",              date: "Date: 12 December 2024",              title: "Local Experts You Can Rely On",              quote: "Proline has handled multiple projects for us over the years. Always reliable, always professional, always deliver. This is a local company that actually cares about their customers.",              tag: "Repeat Customer",              avatarSrc: "http://img.b2bpic.net/free-photo/young-female-showing-ok-gesture-black-blouse-looking-optimistic_176474-46942.jpg",              avatarAlt: "David Jackson",              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-around-tree_23-2147986339.jpg?_wi=6",              imageAlt: "Customer relationship"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="service-areas" data-section="service-areas">
        <MetricCardOne
          title="Serving Jacksonville & Surrounding Areas"
          description="Professional tree service throughout Duval County and beyond"
          tag="Service Areas"
          metrics={[
            {
              id: "1",              value: "15+",              title: "Years",              description: "Local expertise serving Jacksonville families",              icon: Award
            },
            {
              id: "2",              value: "500+",              title: "Projects",              description: "Completed tree service projects in the area",              icon: CheckCircle
            },
            {
              id: "3",              value: "24/7",              title: "Emergency",              description: "Available for urgent tree removal needs",              icon: AlertCircle
            },
            {
              id: "4",              value: "8",              title: "Cities",              description: "Jacksonville, Beach, Orange Park, and more",              icon: MapPin
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="quote-form" data-section="quote-form">
        <ContactCenter
          tag="Get Started"
          title="Get Your Free Tree Service Estimate"
          description="Tell us about your tree needs and we'll provide a honest, no-obligation quote. Fast response guaranteed."
          tagIcon={Zap}
          background={{ variant: "rotated-rays-animated-grid" }}
          useInvertedBackground={true}
          inputPlaceholder="your.email@example.com"
          buttonText="Schedule Free Estimate"
          termsText="We respect your privacy. We'll only use your information to provide your free tree service estimate. Unsubscribe anytime."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="PROLINE"
          copyrightText="© 2025 Proline Tree Experts | Licensed & Insured | Jacksonville, FL"
          socialLinks={[
            {
              icon: Facebook,
              href: "https://facebook.com",              ariaLabel: "Visit our Facebook page"
            },
            {
              icon: Twitter,
              href: "https://twitter.com",              ariaLabel: "Follow us on Twitter"
            },
            {
              icon: Phone,
              href: "tel:9043520815",              ariaLabel: "Call us at (904) 352-0815"
            },
            {
              icon: Mail,
              href: "mailto:info@prologintree.com",              ariaLabel: "Email us"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}