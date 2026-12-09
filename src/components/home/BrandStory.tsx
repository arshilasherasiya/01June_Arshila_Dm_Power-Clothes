'use client';

import Image from 'next/image';
import { Star, Truck, RotateCcw, Shield, Headphones } from 'lucide-react';
import { testimonials } from '@/data';
import { motion } from 'framer-motion';

export function BrandStory() {
  return (
    <section className="section-spacing bg-white">
      <div className="container-custom section-padding">
        {/* Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <p className="text-rose text-xs tracking-[0.3em] uppercase mb-3 font-body">Our Story</p>
            <h2 className="font-heading text-3xl md:text-4xl text-charcoal mb-6">
              Fashion That{' '}
              <span className="italic text-rose">Empowers</span>
            </h2>
            <div className="space-y-4 text-primary-500 text-sm leading-relaxed">
              <p>
                POWER is more than a clothing brand — it is a celebration of confidence, individuality, and the modern woman.
              </p>
              <p>
                We believe that fashion should make you feel powerful, comfortable, and authentically you. Every piece in our collection is designed with care, crafted from quality fabrics, and styled to empower your unique self-expression.
              </p>
              <p>
                From elegant ethnic wear that honours tradition to contemporary western styles that push boundaries, POWER is your destination for fashion that tells your story.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
                alt="POWER CLOTHES women’s fashion boutique editorial style"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-rose text-white px-8 py-5 rounded-lg shadow-elevated hidden md:block">
              <p className="font-heading text-2xl font-bold">POWER</p>
              <p className="text-xs text-white/70 tracking-wider uppercase mt-1">Style Your Power</p>
            </div>
          </div>
        </div>

        {/* Why Choose POWER */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <p className="text-rose text-xs tracking-[0.3em] uppercase mb-3 font-body">Why Us</p>
            <h2 className="font-heading text-3xl md:text-4xl text-charcoal">Why Choose POWER</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹999' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '7-day hassle-free returns' },
              { icon: Shield, title: 'Quality Assured', desc: 'Premium fabrics & finish' },
              { icon: Headphones, title: 'Support', desc: 'Mon–Sat, 10 AM – 7 PM' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl bg-beige-50 hover:bg-beige-100 transition-colors"
              >
                <div className="w-12 h-12 bg-rose/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon size={22} className="text-rose" />
                </div>
                <h3 className="font-heading text-base text-charcoal mb-1">{item.title}</h3>
                <p className="text-xs text-primary-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-12">
            <p className="text-rose text-xs tracking-[0.3em] uppercase mb-3 font-body">Reviews</p>
            <h2 className="font-heading text-3xl md:text-4xl text-charcoal">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-beige-50 p-6 rounded-xl">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < t.rating ? 'fill-rose text-rose' : 'text-primary-200'}
                    />
                  ))}
                </div>
                <p className="text-sm text-primary-500 leading-relaxed mb-4">&ldquo;{t.comment}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-rose/10 flex items-center justify-center text-rose text-xs font-semibold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal">{t.name}</p>
                    <p className="text-xs text-primary-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
