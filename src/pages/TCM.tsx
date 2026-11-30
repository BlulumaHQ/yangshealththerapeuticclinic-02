import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import acupunctureImg from '@/assets/yangs-health-acupuncture-01.webp';
import cuppingImg from '@/assets/yangs-health-cupping-01.webp';
import moxibustionImg from '@/assets/yangs-health-moxibustion-01.webp';
import guashaImg from '@/assets/yangs-health-guasha-01.webp';
import reflexologyImg from '@/assets/yangs-health-reflexology-01.webp';
import sealsImg from '@/assets/rmt-cmt-seals.png';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const TCM = () => {
  const { t } = useLanguage();

  const services = [
    {
      img: acupunctureImg,
      title: { en: 'Acupuncture', zh: '针灸' },
      desc: {
        en: 'Treatment based on zang-fu organ theory and energetic meridians. Involves the insertion of fine needles to "obtain the qi," regulating flow to achieve yin-yang balance.',
        zh: '以脏腑、经络理论为基础，将细针刺入特定穴位以求“得气”，调节气血流通以达到阴阳平衡。',
      },
    },
    {
      img: cuppingImg,
      title: { en: 'Cupping Therapy', zh: '拔罐' },
      desc: {
        en: 'Application of suction to the skin using glass or bamboo cups to improve circulation, relieve muscle tension, and promote healing.',
        zh: '用玻璃罐或竹罐在皮肤上形成负压，改善血液循环、缓解肌肉紧张并促进愈合。',
      },
    },
    {
      img: guashaImg,
      title: { en: 'Guasha (Scraping)', zh: '刮痧' },
      desc: {
        en: 'Skin is scraped with a smooth tool (ceramic or horn) to improve local circulation, dispel fever, and boost immunity.',
        zh: '用刮痧板（瓷片或牛角）刮拭皮肤，促进局部循环、清热解表、增强抵抗力。',
      },
    },
    {
      img: moxibustionImg,
      title: { en: 'Moxibustion', zh: '艾灸' },
      desc: {
        en: 'Application of heat from burning moxa (mugwort) to acupoints. Includes direct and indirect methods using ginger or garlic slices for enhanced therapeutic effect.',
        zh: '利用艾绒燃烧的温热刺激穴位，分为直接灸，以及隔姜灸、隔蒜灸等间接灸法。',
      },
    },
    {
      img: reflexologyImg,
      title: { en: 'Foot Reflexology', zh: '足底按摩' },
      desc: {
        en: 'Application of electrical energy and pressure to specific points on the feet to relieve pain, restore energy, and synchronize body and mind.',
        zh: '按压足底反射区，缓解疼痛、消除疲劳，让身心放松。',
      },
    },
  ];

  return (
    <div>
      <PageHero
        title={{ en: 'Chinese Medicine', zh: '中医治疗' }}
        subtitle={{ en: 'Traditional Healing', zh: '传统疗法' }}
        bgImage={acupunctureImg}
      />

      {/* Intro */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-gold text-sm tracking-[0.3em] uppercase font-body mb-3">
              {t('Acupressure & More', '推拿与更多疗法')}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              {t('Traditional Chinese Medicine Services', '传统中医服务')}
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              {t(
                'Acupressure involves manual manipulation of specific body locations and channels to prevent disease and recover function in tendons and joints. Our practitioners combine multiple TCM modalities for comprehensive treatment.',
                '推拿通过手法作用于穴位和经络，防病保健，恢复筋骨关节功能。我们会结合多种中医疗法综合调理。'
              )}
            </p>
            <img src={sealsImg} alt="RMT and CMT Certification Seals" className="h-14 object-contain mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <SectionHeading
            subtitle={{ en: 'Our Treatments', zh: '我们的治疗' }}
            title={{ en: 'TCM Services', zh: '中医服务项目' }}
          />
          <div className="space-y-16">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`grid lg:grid-cols-2 gap-8 items-center ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}
              >
                <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                  <img src={service.img} alt={t(service.title.en, service.title.zh)} className="w-full h-80 object-cover" />
                </div>
                <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                  <h3 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                    {t(service.title.en, service.title.zh)}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    {t(service.desc.en, service.desc.zh)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-dark py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <SectionHeading
            subtitle={{ en: 'TCM Rates', zh: '中医收费' }}
            title={{ en: 'Pricing', zh: '价目表' }}
            light
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-lg mx-auto border border-dark-section-foreground/20 p-8"
          >
            <p className="text-dark-section-foreground/60 text-xs font-body mb-6 tracking-wider uppercase text-center">
              {t('GST Included', '含GST')}
            </p>
            <div className="flex justify-between items-center border-b border-dark-section-foreground/10 pb-4 mb-4">
              <span className="text-dark-section-foreground/80 font-body">
                {t('Standard Rate (per hour)', '标准收费（每小时）')}
              </span>
              <span className="text-gold font-display text-2xl">$65.00</span>
            </div>
            <p className="text-dark-section-foreground/60 font-body text-sm leading-relaxed mb-6">
              {t(
                'Combine 2–3 treatments in one session (e.g., Acupuncture + Cupping + Guasha).',
                '每次可搭配 2–3 种疗法（如针灸 + 拔罐 + 刮痧）。'
              )}
            </p>
            <div className="bg-navy/50 p-4">
              <h4 className="text-gold font-display text-lg mb-2">{t('ICBC Rehabilitation', 'ICBC康复')}</h4>
              <p className="text-dark-section-foreground/70 font-body text-sm leading-relaxed">
                {t(
                  '24 sessions of Acupuncture & RMT within 12 weeks post-accident. $0 user fee, no doctor referral required.',
                  '车祸后 12 周内可享 24 次针灸 / RMT 治疗，个人零付费，无需医生转介。'
                )}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TCM;
