"use client";

import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const contactInfo = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "José Batlle y Ordóñez, 80000\nSan José de Mayo, Uruguay",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+598 92 742 097",
    href: "https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0",
    color: "bg-whatsapp/10 text-whatsapp",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@ancap311",
    href: "https://instagram.com/ancap311",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Clock,
    label: "Horarios",
    value: "Lun a Vie: 9:00 - 20:00\nSáb: 9:00 - 14:00",
    color: "bg-secondary/10 text-secondary-dark",
  },
];

export default function Location() {
  return (
    <section id="contacto" className="section-padding bg-candy-cream relative">
      <div className="container-custom">
        <ScrollReveal className="text-center mb-12 md:mb-16">
          <h2 className="font-display text-3xl-fluid font-bold text-chocolate mb-4 text-balance">
            Encontranos 📍
          </h2>
          <p className="font-body text-chocolate-light max-w-xl mx-auto text-base-fluid">
            Visitanos en nuestro local o hacé tu pedido por WhatsApp.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Map */}
          <ScrollReveal direction="left">
            <div className="rounded-2xl overflow-hidden shadow-card border border-primary/10 aspect-[4/3]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13127.204!2d-56.714!3d-34.337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a1cd2d5a0b5555%3A0x2e2e2e2e2e2e2e2e!2sSan%20Jos%C3%A9%20de%20Mayo!5e0!3m2!1ses!2suy!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Rey Sweet en San José de Mayo"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>

          {/* Contact info */}
          <ScrollReveal direction="right">
            <div className="space-y-4">
              {contactInfo.map((info) => {
                const Content = (
                  <div className="flex gap-4 p-4 rounded-2xl bg-white border border-transparent hover:border-primary/15 transition-all shadow-card hover:shadow-card-hover">
                    <div className={`w-12 h-12 rounded-2xl ${info.color} flex items-center justify-center flex-shrink-0`}>
                      <info.icon size={20} />
                    </div>
                    <div>
                      <span className="font-body text-xs text-chocolate-light block uppercase tracking-wider">
                        {info.label}
                      </span>
                      <span className="font-body text-base text-chocolate font-medium whitespace-pre-line">
                        {info.value}
                      </span>
                    </div>
                  </div>
                );

                return info.href ? (
                  <a key={info.label} href={info.href} target="_blank" rel="noopener noreferrer" className="block">
                    {Content}
                  </a>
                ) : (
                  <div key={info.label}>{Content}</div>
                );
              })}

              {/* WhatsApp CTA */}
              <a
                href="https://api.whatsapp.com/send?phone=59892742097&text=%F0%9F%91%8B%20Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%B0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:bg-green-600 text-white font-display font-semibold text-lg py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-whatsapp/30 mt-2"
              >
                <Phone size={20} />
                Contactar por WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
