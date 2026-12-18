import { createFileRoute } from "@tanstack/react-router";
import { Github, Mail, MapPin, ArrowUpRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { email, github, name, pageHead, phone, telegram, telegramSecondary, tiktok, whatsapp } from "@/lib/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", `Contact ${name} about Software Engineering projects, internships, and collaborations.`),
  component: Contact,
});

function Contact() {
  const links = [
    { label: "TELEGRAM", value: "@tgtgt_1616", href: telegram },
    { label: "TELEGRAM SECONDARY", value: "@tg_tg21", href: telegramSecondary },
    { label: "TIKTOK", value: "@tt_tg16", href: tiktok },
  ];
  return (
    <div className="page-container">
      <div className="page-heading">
        <span className="eyebrow"><span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES</span>
        <h1>Let’s connect<span className="text-primary">.</span></h1>
        <p>I’m interested in software development, practical learning, internships, and collaborations.</p>
      </div>
      <section className="contact-layout">
        <div>
          <h2>Contact details</h2>
          <a className="contact-item" href={github} target="_blank" rel="noreferrer"><span className="contact-icon contact-icon-github"><Github /></span><div><span>GITHUB</span><p>tasmamaw2123-eng</p></div><ArrowUpRight /></a>
          <a className="contact-item" href={`mailto:${email}`}><span className="contact-icon contact-icon-mail"><Mail /></span><div><span>EMAIL</span><p>{email}</p></div><ArrowUpRight /></a>
          <a className="contact-item" href={`tel:${phone}`}><span className="contact-icon contact-icon-map"><Phone /></span><div><span>PHONE</span><p>{phone}</p></div><ArrowUpRight /></a>
          {links.map((item) => <a className="contact-item" href={item.href} target="_blank" rel="noreferrer" key={item.label}><span className="contact-icon contact-icon-mail"><ArrowUpRight /></span><div><span>{item.label}</span><p>{item.value}</p></div><ArrowUpRight /></a>)}
          <a className="contact-item" href={whatsapp} target="_blank" rel="noreferrer"><span className="contact-icon contact-icon-map"><Phone /></span><div><span>WHATSAPP</span><p>Chat using my phone number</p></div><ArrowUpRight /></a>
          <div className="contact-item"><span className="contact-icon contact-icon-map"><MapPin /></span><div><span>LOCATION</span><p>Ethiopia · Open to opportunities in Addis Ababa</p></div></div>
        </div>
        <div className="contact-form"><h2>Send a message<span className="text-primary">.</span></h2><p>For internship opportunities, project discussions, or collaboration, contact me using any channel listed here.</p><Button asChild><a href={`mailto:${email}`}>Send me an email <ArrowUpRight /></a></Button></div>
      </section>
    </div>
  );
}
