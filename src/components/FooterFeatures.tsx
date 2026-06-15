import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Cpu, Award } from 'lucide-react';

export default function FooterFeatures() {
  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8 text-[#c5a880] stroke-1.25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v12M14.5 9H11a2 2 0 100 4h3a2 2 0 110 4H9.5" />
          <path d="M10 15h4" />
        </svg>
      ),
      title: 'ABSOLUTE SCARCITY',
      desc: 'Capped at exactly 21 million. No inflation, no dilution, no compromise.',
    },
    {
      icon: (
        <svg
          className="w-8 h-8 text-[#c5a880] stroke-1.25"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path d="M12 2L2 12V22H22V12L12 2Z" strokeLinejoin="round" />
          <path d="M12 2V22M2 12H22" strokeDasharray="2 2" />
          <path d="M12 6l-5 5M12 6l5 5M12 12l-6 6M12 12l6 6" />
        </svg>
      ),
      title: 'SWISS SECURED',
      desc: 'Hosted in hyper-fortified bunkers, buried deep beneath 1000m of solid granite.',
    },
    {
      icon: <Cpu className="w-8 h-8 text-[#c5a880] stroke-[1.25]" />,
      title: 'PROOF-OF-WORK',
      desc: 'Immutable security backed exclusively by raw computational energy and thermal physics.',
    },
    {
      icon: <Shield className="w-8 h-8 text-[#c5a880] stroke-[1.25]" />,
      title: 'CYPHERPUNK TRUTH',
      desc: 'A decentralized sovereign protocol, validating independent consensus since Block 0.',
    },
  ];

  return (
    <div className="w-full border-t border-[#c5a880]/15 bg-[#0e0b08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-[#c5a880]/10">
          {features.map((feat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center sm:items-start lg:items-center xl:items-start text-center sm:text-left lg:text-center xl:text-left px-2 sm:px-4 lg:px-2 xl:px-4 space-y-3 sm:space-y-0 lg:space-y-3 xl:space-y-0 sm:space-x-4 lg:space-x-0 xl:space-x-4 pt-6 sm:pt-0 ${
                index === 0 ? 'pt-0' : ''
              }`}
            >
              <div className="flex-shrink-0 p-2 border border-[#c5a880]/10 rounded-full bg-[#120e0a] hover:border-[#c5a880]/30 transition-colors">
                {feat.icon}
              </div>
              <div className="space-y-1 sm:space-y-0.5 lg:space-y-1">
                <h4 className="font-serif text-xs md:text-sm tracking-[0.15em] text-[#c5a880] font-medium uppercase">
                  {feat.title}
                </h4>
                <p className="text-[11px] md:text-xs text-[#f7ede2]/60 font-sans leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
