import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCertificate, FaHeadset, FaAws, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';
import { SiCisco } from 'react-icons/si';
import {
  certifications,
  amazonConnectBadges,
  ciscoBadges,
  awsLabsAndEducate,
  verificationLinks
} from '../data/portfolioData';

const Certifications = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="certifications" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={cardVariants} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Certificaciones & <span className="text-gradient">Credenciales</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto text-sm md:text-base">
              Credenciales verificables en Cloud AWS, Amazon Connect, Redes y Linux (Cisco), Gestión Ágil (Google) y Desarrollo Full Stack.
            </p>
          </motion.div>

          {/* Certificaciones Oficiales y Programas */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-card-bg rounded-xl p-6 card-hover relative overflow-hidden group border border-gray-800/80"
              >
                <div className={`absolute top-0 right-0 w-20 h-20 -mr-10 -mt-10 rounded-full ${cert.color} opacity-10 group-hover:opacity-20 transition-opacity`} />

                <div className="flex items-start gap-4">
                  <div className={`${cert.color} text-3xl flex-shrink-0`}>
                    <cert.icon />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-text-primary leading-snug">{cert.name}</h3>
                    </div>
                    <p className="text-text-secondary text-sm">{cert.issuer}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <FaCertificate className="text-aws text-xs flex-shrink-0" />
                        <span className="text-xs text-aws font-medium">{cert.highlight || "Certificación Oficial"}</span>
                      </div>
                      {cert.date && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-dark-bg text-text-secondary border border-gray-800">
                          {cert.date}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Especialización Amazon Connect (5 Badges AWS Knowledge) */}
          <motion.div
            variants={cardVariants}
            className="bg-card-bg rounded-2xl p-6 md:p-8 border border-aws/30 mb-8 relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-aws/15 border border-aws/40 flex items-center justify-center text-aws text-xl">
                  <FaHeadset />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary">
                    Especialización Amazon Connect — 5 Badges AWS Knowledge
                  </h3>
                  <p className="text-text-secondary text-xs md:text-sm">
                    Ruta completa de arquitectura, IA conversacional, comunicaciones, desarrollo y analítica
                  </p>
                </div>
              </div>
              <span className="self-start md:self-center text-xs font-semibold px-3 py-1 rounded-full bg-aws/15 text-aws border border-aws/30">
                Nov–Dic 2026
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {amazonConnectBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="bg-dark-bg/70 border border-gray-800 rounded-xl p-4 hover:border-aws/50 transition-colors"
                >
                  <div className="flex items-start gap-2.5">
                    <FaCheckCircle className="text-aws text-sm mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-text-primary leading-snug">{badge.name}</p>
                      <p className="text-xs text-text-secondary mt-1">{badge.focus}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cisco Networking Academy & AWS Educate / Labs */}
          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            {/* Cisco Networking Academy */}
            <motion.div
              variants={cardVariants}
              className="bg-card-bg rounded-2xl p-6 border border-gray-800"
            >
              <div className="flex items-center gap-3 mb-4">
                <SiCisco className="text-teal-400 text-3xl" />
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Cisco Networking Academy (2026)</h3>
                  <p className="text-text-secondary text-xs">Linux, soporte de redes, seguridad e inglés técnico</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {ciscoBadges.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 bg-dark-bg/60 border border-gray-800/80 rounded-lg px-3.5 py-2.5"
                  >
                    <span className="text-sm text-text-primary font-medium">{item.name}</span>
                    <span className="text-xs text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded-full flex-shrink-0">
                      {item.year}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AWS Labs & AWS Educate */}
            <motion.div
              variants={cardVariants}
              className="bg-card-bg rounded-2xl p-6 border border-gray-800"
            >
              <div className="flex items-center gap-3 mb-4">
                <FaAws className="text-aws text-3xl" />
                <div>
                  <h3 className="text-lg font-bold text-text-primary">AWS Educate, Cloud Quest & SimuLearn</h3>
                  <p className="text-text-secondary text-xs">Laboratorios prácticos e insignias fundacionales AWS</p>
                </div>
              </div>

              <div className="space-y-2.5 mb-5">
                {awsLabsAndEducate.interactiveLabs.map((lab, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 bg-dark-bg/60 border border-gray-800/80 rounded-lg px-3.5 py-2.5"
                  >
                    <span className="text-sm text-text-primary font-medium">{lab.name}</span>
                    <span className="text-xs text-aws bg-aws/10 px-2 py-0.5 rounded-full flex-shrink-0">
                      Hands-on Lab
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2.5">
                  Badges AWS Educate (10 especialidades)
                </p>
                <div className="flex flex-wrap gap-2">
                  {awsLabsAndEducate.educateBadges.map((badgeName, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-dark-bg text-xs text-text-primary rounded-lg border border-gray-800 hover:border-aws/50 transition-colors"
                    >
                      AWS Educate: {badgeName}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Enlaces de Verificación Oficial */}
          <motion.div
            variants={cardVariants}
            className="bg-card-bg/80 rounded-2xl p-6 border border-gray-800"
          >
            <div className="text-center mb-4">
              <h3 className="text-base font-semibold text-text-primary">Verificación Oficial de Credenciales</h3>
              <p className="text-xs text-text-secondary mt-1">
                Consulta todas mis insignias y certificaciones directamente en las plataformas oficiales
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {verificationLinks.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 bg-dark-bg hover:bg-dark-bg/80 border border-gray-800 hover:border-aws/50 rounded-xl p-3.5 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <item.icon className="text-aws text-xl flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text-primary truncate">{item.label}</p>
                      <p className="text-[11px] text-text-secondary truncate">{item.description}</p>
                    </div>
                  </div>
                  <FaExternalLinkAlt className="text-xs text-text-secondary group-hover:text-aws flex-shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
