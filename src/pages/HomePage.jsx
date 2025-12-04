import React from 'react';
import HeroSection from '../components/HeroSection';
import TwoColumnSection from '../components/TwoColumnSection';
import CardsGrid from '../components/CardsGrid';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import AccordionSection from '../components/AccordionSection';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection
        alignment="left"
        backgroundStyle="image-overlay"
        backgroundImage="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        overlayOpacity={0.5}
        title="Welcome to Everybody Is Somebody Church"
        subtitle="A grace-filled, healing community for the broken, the hopeful, and everyone in between."
        body="We believe that no one is invisible to God. Whether you're local or joining us online, this is a safe place to breathe, heal, and grow."
        primaryCta={{
          label: "Start Your Journey",
          href: "#about"
        }}
        secondaryCta={{
          label: "Join Us Online This Sunday",
          href: "#contact"
        }}
      />

      <TwoColumnSection
        id="about"
        title="About Everybody Is Somebody Church"
        body={[
          "Everybody Is Somebody Church is a Christ-centered, people-focused ministry created for real life. We exist for the hurting, the hopeful, the searching, and the weary—those who need a place where they are seen, heard, and valued.",
          "We are a hybrid church: rooted in community, powered by faith, and extended through digital spaces so you can connect from wherever you are.",
          "Our heart is to help you grow spiritually, heal emotionally, and step into the future God has designed for you."
        ]}
        image={{
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          alt: "Diverse group worshiping and praying together"
        }}
        layout="image-left"
        buttons={[
          {
            label: "Learn More About Our Heart",
            href: "#ministries",
            variant: "primary"
          },
          {
            label: "Meet the Online Community",
            href: "#contact",
            variant: "ghost"
          }
        ]}
      />

      <CardsGrid
        id="ministries"
        title="Our Ministries and Programs"
        subtitle="Spaces designed to help every person feel seen, supported, and strengthened."
        columns={3}
        cards={[
          {
            id: "kids",
            title: "Children's Ministry",
            image: {
              src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
              alt: "Children smiling and learning together"
            },
            body: "Engaging, age-appropriate lessons that teach kids they are loved, chosen, and important to God. Includes weekly Bible time and special events throughout the year.",
            cta: {
              label: "Learn About Kids Ministry",
              href: "#contact"
            }
          },
          {
            id: "community-outreach",
            title: "Community & Care Outreach",
            image: {
              src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
              alt: "Volunteers serving and caring for others"
            },
            body: "From food support to prayer and encouragement, we serve those who are struggling—spiritually, emotionally, and practically. Online and local opportunities to get involved.",
            cta: {
              label: "Serve With Us",
              href: "#contact"
            }
          },
          {
            id: "youth",
            title: "Youth & Young Adults",
            image: {
              src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
              alt: "Youth worship and small group discussion"
            },
            body: "Real talk, real faith, and real community for teens and young adults navigating pressure, purpose, and identity in today's world.",
            cta: {
              label: "Connect to Youth",
              href: "#contact"
            }
          }
        ]}
      />

      <TestimonialsSection
        id="testimonials"
        title="Stories From Our Church Family"
        subtitle="Because everybody really is somebody here."
        testimonials={[
          {
            id: "parent",
            quote: "My children don't just attend— they feel loved, noticed, and safe. They've made friends and learned that God cares about every detail of their lives.",
            name: "Emily Johnson",
            role: "Parent",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
          },
          {
            id: "healing-journey",
            quote: "I came here tired and broken. Now I feel like I've found a healing family. Even when I join online, I know I'm not alone anymore.",
            name: "Marcus Lee",
            role: "Online Member",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
          },
          {
            id: "worship",
            quote: "The worship, the Word, and the community always speak to where I really am. This church reminds me that my story isn't over—God is still writing it.",
            name: "Jasmine Smith",
            role: "Church Family",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
          }
        ]}
      />

      <ContactSection
        id="contact"
        title="Contact & Connection"
        subtitle="You don't have to walk through life alone. Reach out—we're here for you."
        contactInfo={{
          emailLabel: "Email",
          email: "hello@everybodyissomebody.church",
          phoneLabel: "Phone",
          phone: "(334) 555-0123",
          locationLabel: "Based in",
          location: "Luverne, Alabama • Reaching people everywhere online"
        }}
        map={{
          enabled: true,
          embedUrl: "https://embed.apps.webstarts.com/maps/google.php?q=Luverne%2C+Alabama%2C+36049%2C+United+States&mode=driving&map=place&units=metric&maptype=roadmap&zoom=15",
          alt: "Map showing Luverne, Alabama"
        }}
        cta={{
          label: "Send Us a Message",
          href: "mailto:hello@everybodyissomebody.church" 
        }}
      />

      <AccordionSection
        id="faq"
        title="Frequently Asked Questions"
        items={[
          {
            id: "service-times",
            question: "What time are your services?",
            answer: "We gather live online every Sunday at 10:00 AM (Central), with on-demand messages and resources available throughout the week."
          },
          {
            id: "childcare",
            question: "Do you offer anything for children?",
            answer: "Yes. We offer children's Bible experiences, lessons, and resources designed to help kids know they matter to God—both in-person when available and through digital content parents can use at home."
          },
          {
            id: "get-involved",
            question: "How can I get involved if I'm not local?",
            answer: "You can join online groups, prayer times, outreach projects, and digital teams. Everybody Is Somebody Church is built to include those who connect entirely online."
          },
          {
            id: "membership",
            question: "Do I have to be a member to attend or join online?",
            answer: "No. You are welcome to attend, watch, and connect as you are. If you later feel led to partner more deeply, we'll walk you through what membership looks like."
          },
          {
            id: "prayer",
            question: "How can I request prayer?",
            answer: "You can submit a confidential prayer request through our online form, message us directly, or join one of our live prayer times. Our team is committed to covering you in prayer."
          }
        ]}
      />
    </div>
  );
};

export default HomePage;