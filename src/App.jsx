import React from "react";
import logo from "./assets/logo.png";
import Device from "./assets/Devices.png";

import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

// Sample logos for trusted brands
const trustedBrands = [
  { name: "HP", src: "logo-hp.svg" },
  { name: "Slack", src: "logo-slack.svg" },
  { name: "Dropbox", src: "logo-dropbox.svg" },
];

const faqs = [
  {
    question: "What is SynergyFlow?",
    answer: "SynergyFlow is an AI-powered project management platform designed to streamline workflows and enhance team collaboration.",
  },
  {
    question: "How does the free trial work?",
    answer: "You can try SynergyFlow free for 14 days with access to all features. No credit card required.",
  },
  {
    question: "Can I change my plan later?",
    answer: "Yes, you can upgrade or downgrade your plan at any time from your account settings.",
  },
];

const features = [
  {
    title: "AI Task Automation",
    description: "Let AI handle repetitive tasks so your team can focus on what matters.",
  },
  {
    title: "Real-Time Collaboration",
    description: "Keep everyone in sync with live updates and seamless communication.",
  },
  {
    title: "Custom Workflows",
    description: "Tailor SynergyFlow to fit your team's unique processes and needs.",
  },
  {
    title: "Advanced Analytics",
    description: "Gain insights into your projects with powerful reporting tools.",
  },
]

const EcosystemLogos = [
  { name: "Google Drive", src: "https://upload.wikimedia.org/wikipedia/commons/d/da/Google_Drive_logo.png" },
  { name: "Microsoft Teams", src: "https://logo.svgcdn.com/l/microsoft-teams.png" },
  { name: "Asana", src: "https://logo.svgcdn.com/l/asana.png" },
  { name: "Trello", src: "https://logo.svgcdn.com/logos/trello.png" },
  { name: "Jira", src: "https://upload.wikimedia.org/wikipedia/commons/8/82/Jira_%28Software%29_logo.svg" }, // SVG only, no official PNG found
  { name: "Slack", src: "https://cdn-icons-png.flaticon.com/512/2111/2111615.png" },
  { name: "Dropbox", src: "https://cdn-icons-png.flaticon.com/512/888/888879.png" },
  { name: "Zoom", src: "https://cdn-icons-png.flaticon.com/512/726/726251.png" },
  { name: "Zendesk", src: "https://cdn.iconscout.com/icon/free/png-256/zendesk-283271.png" },
  { name: "HubSpot", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJRdgSO5OF4VnZ92-RB5wO_AXTZAziNJvvtWonxbWQ5IVOG1tMeH1yGn745m0_TPmT-us&usqp=CAU" },
  { name: "Notion", src: "https://cdn.iconscout.com/icon/free/png-256/notion-2296074-1912030.png" },
  { name: "ClickUp", src: "https://logo.svgcdn.com/simple-icons/clickup-dark.png" },
  { name: "Monday.com", src: "https://images.seeklogo.com/logo-png/39/2/monday-logo-png_seeklogo-394605.png" }
];



function App() {
  return (
    <div className="min-h-screen w-full">
      <div className="bg-[#E4EBF1] w-full h-full min-h-screen flex flex-col">
        {/* Top Navigation */}
        <header className="fixed flex items-center z-50 justify-between gap-2 px-8 bg-white w-full">
          <div className="font-bold text-md md:text-xl flex items-center gap-2">
            <img src={logo} alt="" className="object-cover h-20 w-52"/>
          </div>
          <div className="flex items-center justify-between gap-6">
            <nav className="hidden md:flex gap-8 text-gray-700">
              <a href="#" className="hover:text-teal-500">Features</a>
              <a href="#" className="hover:text-teal-500">Pricing</a>
              <a href="#" className="hover:text-teal-500">Integrations</a>
              <a href="#" className="hover:text-teal-500">About</a>
            </nav>
            <button className="bg-teal-500 text-white text-md md:text-2xl px-3 md:px-5 py-2 rounded-lg font-semibold hover:bg-teal-600 transition">
              Start Free Trial
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center justify-between min-h-screen px-8 md:px-32 pb-8 pt-4 gap-12 flex-1 w-full">
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 mt-20 md:mt-0">
              The AI-Powered Hub <br />
              for Project Success
            </h1>
            <p className="text-gray-600 mb-8">
              Automate your workflows, sync your teams, and deliver projects 3x faster
            </p>
            <button className="bg-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-600 transition mb-4">
              Try SynergyFlow Free
            </button>
            <p className="text-gray-400 mt-2">Trusted by 5000+ Teams</p>
            {/* <div className="flex gap-4 mt-3">
              {trustedBrands.map((brand) => (
                <img key={brand.name} src={brand.src} alt={brand.name} className="h-6 w-auto opacity-60" />
              ))}
            </div> */}
          </div>
          {/* Devices Image - placeholder */}
          <div className="flex-1 flex justify-center items-center w-full">
            <img
              src={Device}
              alt="SynergyFlow dashboard on devices"
              className="w-full max-w-lg md:max-w-2xl"
            />
          </div>
        </section>

        {/* Feature Section */}
        <section className="flex flex-col md:flex-row items-center min-h-screen justify-between px-8 md:px-32 pb-8 pt-4 gap-12 flex-1 w-full">
          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 mt-20 md:mt-0">
              Unleash Your Team's Full Potential
            </h2>
            <p className="text-gray-600 mb-8">
              Explore how SynergyFlow's intelligent treneline your workflows
            </p>

            <div className="grid grid-cols-4 gap-4">
              {features.map((feature, index) => (
                <div className="col-span-4 md:col-span-2 bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="flex flex-col md:flex-row items-center min-h-screen justify-between px-8 md:px-32 pb-8 pt-4 gap-12 flex-1 w-full">
          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 mt-20 md:mt-0">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-600 mb-8">
              Choose a plan that fits your team's needs. No hidden fees, no surprises.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="font-semibold mb-2 text-xl">Basic Starter</h3>
                <p className="text-gray-500 mb-4">$20/user/month</p>
                <ul className="text-gray-500 text-sm mb-6">
                  <li className="mb-2">Core Features</li>
                  <li className="mb-2">Email Support</li>
                  <li className="mb-2">Limited Integrations</li>
                </ul>
                <button className="w-full bg-teal-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-teal-600 transition">
                  Choose Basic
                </button>
              </div>
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition border-2 border-[#FBB93D]">
                <div className="relative">
                  <p className="absolute uppercase top-0 md:top-0 right-0 p-1.5 font-bold bg-[#FBB93D] rounded-bl-lg text-sm">best value</p>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold mb-2 text-xl">Pro</h3>
                  <p className="text-gray-500 mb-4">$50/user/month</p>
                  <ul className="text-gray-500 text-sm mb-6">
                    <li className="mb-2">All Basic Features</li>
                    <li className="mb-2">Priority Support</li>
                    <li className="mb-2">Unlimited Integrations</li>
                  </ul>
                  <button className="w-full bg-teal-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-teal-600 transition">
                    Choose Pro
                  </button>

                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="font-semibold mb-2 text-xl">Enterprise</h3>
                <p className="text-gray-500 mb-4">Contact Us</p>
                <ul className="text-gray-500 text-sm mb-6">
                  <li className="mb-2">All Pro Features</li>  
                  <li className="mb-2">Dedicated Support</li>
                  <li className="mb-2">Custom Solutions</li>
                </ul>
                <button className="w-full bg-teal-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-teal-600 transition">
                  Contact Sales
                </button>
              </div>
            </div>

            <div className="mt-10">
              <h1 className="font-semibold">Frequently Answered Questions</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
                {faqs.map((faq, index ) => (
                  <div className="bg-white px-5 py-3 rounded-lg shadow-lg cursor-pointer ">
                    <h3>{faq.question}</h3>
                    <p className="text-justify text-gray-500 text-sm">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ecosystem Section */}
        <section className="flex flex-col md:flex-row items-center min-h-screen justify-between px-8 md:px-32 pb-8 pt-4 gap-12 flex-1 w-full">
          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 mt-20 md:mt-0">
              Connect Your Entire Ecosystem
            </h2>
            <p className="text-gray-600 mb-8">
              SynergyFlow plays well with your favorite tools. Streamline workflows across platforms.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 gap-4">
              {EcosystemLogos.map((logo, index) => (
                <div key={index} className="flex items-center justify-center p-4 bg-white rounded-lg shadow hover:shadow-lg transition">
                  <img src={logo.src} alt={logo.name} className="h-auto md:h-10 w-auto" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SynergyFlow Section */}
        <section className="flex flex-col md:flex-row items-center min-h-screen justify-between px-8 md:px-32 pb-8 pt-4 gap-12 flex-1 w-full md:mb-52">
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-bold mb-6 mt-20 md:mt-0">
              Meet the Minds Behind SynergyFlow
            </h1>
            <p className="text-gray-600 mb-8">
              Synergy Flow was created by a team of passionate professionals dedicated to transforming project management through AI and innovation. Our mission is to empower teams to achieve more with less effort.
            </p>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div>
                <h2 className=" font-semibold">
                  Our Story
                </h2>
                <p className="text-gray-600 text-justify mb-8 w-72">
                  Founded in 2022, SynergyFlow emerged from the collective vision of industry experts who recognized the need for smarter project management solutions. With years of experience in technology and business, our founders set out to create a platform that not only simplifies workflows but also enhances team collaboration through cutting-edge AI capabilities.
                </p>
              </div>

              <div className="flex flex-col items-center">
                <img src="https://www.shutterstock.com/image-vector/avatar-gender-neutral-silhouette-vector-600nw-2470054311.jpg" alt="" className="border-2 rounded-full w-48 aspect-square" />
                <h1>John Doe</h1>
                <p className="text-gray-500 text-sm">CEO & Developer</p>
              </div>
            </div>

            <h2 className=" font-semibold mt-8 md:mt-0">
              Our Mission
            </h2>
            <p className="text-justify text-gray-600 mb-8">
              At SynergyFlow, our mission is to revolutionize the way teams work together. We believe that by harnessing the power of AI, we can eliminate mundane tasks, foster creativity, and drive productivity. Our goal is to provide a seamless experience that enables teams to focus on what truly matters – delivering exceptional results.
            </p>
          </div>
        </section>
        
        {/* Footer Section */}
        <section className="bottom-0 w-full bg-white flex flex-col md:flex-row items-center justify-between py-6 gap-6 border-t ">
          <div className="flex-1">
            <div className="flex flex-col justify-between md:flex-row md:items-center gap-12 px-8 md:px-32">
              <div className="">
                <img src={logo} alt="" className="h-20 w-32 object-cover "/>
                <p className="text-gray-400">Automate. Sync. Achieve.</p>
              </div>
              <div>
                <h1>Company</h1>
                <p className="text-gray-500 text-sm">About Us</p>
                <p className="text-gray-500 text-sm">Careers</p>
                <p className="text-gray-500 text-sm">Blog</p>
              </div>
              <div>
                <h1>Company</h1>
                <p className="text-gray-500 text-sm">Product</p>
                <p className="text-gray-500 text-sm">Features</p>
                <p className="text-gray-500 text-sm">Integrations</p>
              </div>
              <div>
                <h1>Company</h1>
                <p className="text-gray-500 text-sm">Resources</p>
                <p className="text-gray-500 text-sm">Support Center</p>
                <p className="text-gray-500 text-sm">Privacy Policy</p>
              </div>
              <div>
                <ul className="flex gap-3">
                  <li className=" text-gray-400 p-2 bg-gray-200 rounded-full">
                    < FaFacebookF />
                  </li>
                  <li className=" text-gray-400 p-2 bg-gray-200 rounded-full">
                    < FaTwitter />
                  </li>
                  <li className=" text-gray-400 p-2 bg-gray-200 rounded-full">
                    < FaInstagram />
                  </li>
                </ul>
                <div className="flex items-center flex-col mt-2 gap-1.5">
                  <input type="text" className="border pl-5 py-0.5 outline-none rounded-lg" placeholder="Subscribe"/>
                  <button className="w-32 h-8 bg-teal-500 rounded-full text-white uppercase text-sm font-semibold">subscribe</button>
                </div>
              </div>
              
            </div>
            {/* <h2 className="text-2xl md:text-4xl font-bold mb-6 mt-20 md:mt-0">
              Ready to Transform Your Project Management?
            </h2>
            <p className="text-gray-600 mb-8">
              Join thousands of teams already experiencing the SynergyFlow advantage. Start your free trial today and see how AI can elevate your project management.
            </p>
            <button className="bg-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-600 transition mb-4">
              Start Free Trial
            </button> */}

            <div className="flex flex-col justify-center items-center mt-2">
              <hr className=" w-full" />
              <p className="text-gray-400 text-sm mt-6">&copy; 2025 SynergyFlow. All rights reserved.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
