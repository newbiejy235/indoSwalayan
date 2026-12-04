"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight, faPaperPlane } from "@fortawesome/free-solid-svg-icons"
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons"

/** Isi path gambar hero di sini, contoh: "/hero.png" */
const HERO_IMAGE = ""

const socials = [
  { label: "WhatsApp", href: "https://wa.me/", icon: faWhatsapp },
  { label: "Telegram", href: "https://t.me/", icon: faPaperPlane },
  {
    label: "Instagram",
    href: "https://www.instagram.com/adif_portofolio/",
    icon: faInstagram,
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#B8A85D] px-4 pt-24 pb-16 text-white sm:px-12 sm:pt-36 sm:pb-24 lg:px-20"
    >
      <div className="mx-auto grid max-w-[1300px] items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="aspect-[7/6] w-full overflow-hidden rounded-2xl bg-[#1C393F]/10 lg:order-2">
          {HERO_IMAGE ? (
            <img
              src={HERO_IMAGE}
              alt="IndoSwalayan"
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src="/images/Rectangle 6.png"
              alt="IndoSwalayan"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="lg:order-1">
          <h1 className="[font-family:var(--font-jakarta)] text-3xl leading-[1.3] font-semibold sm:text-4xl sm:leading-[1.35] md:text-5xl">
            Belanja Mudah
            <br />
            <span className="relative inline-block">
              Bisnis Lebih Terarah.
              <span className="animate-draw-line absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#EEBE20] shadow-2xl shadow-black" />
            </span>
          </h1>

          <p className="mt-6 [font-family:var(--font-poppins)] text-base leading-relaxed font-normal text-white/90 sm:text-lg">
            Apa pun kebutuhanmu?
            <br />
            kami siap menemani setiap langkah belanjamu.
          </p>

          <a
            href="#product"
            className="group relative mt-8 inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-[#1C393F] px-7 py-3.5 [font-family:var(--font-jakarta)] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:text-[#1C393F] active:translate-y-0 active:scale-[0.98] sm:text-base lg:mt-10"
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-[#EEBE20] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            <span className="relative">Lets explore!!</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              className="relative transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </a>

          <div className="mt-8 flex gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1C393F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EEBE20] hover:text-[#1C393F] active:scale-95"
              >
                <FontAwesomeIcon icon={s.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
