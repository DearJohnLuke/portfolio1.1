"use client";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/components/I18nProvider";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const info = [
  { icon: <FaPhoneAlt />, label: "phone", description: "(+32) 467 613 480" },
  { icon: <FaEnvelope />, label: "email", description: "jeanlucluzemba@robust-code.com" },
  { icon: <FaMapMarkerAlt />, label: "address", description: null }, // localized address
];

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { services, validateContact, mailtoFallback } from "@/lib/contact";

const EMPTY = { firstname: "", lastname: "", email: "", phone: "", service: "", message: "", website: "" };

const Contact = () => {
  const { locale, t } = useI18n();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState([]); // fields to fix
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed | limited
  const startedAt = useRef(Date.now());

  const bad = (field) => errors.includes(field);
  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };
  const reset = () => {
    setForm(EMPTY);
    setErrors([]);
    setStatus("idle");
    startedAt.current = Date.now();
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const check = validateContact(form);
    setErrors(check.errors);
    if (check.errors.length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) return setStatus("sent");
      if (res.status === 400 && data.fields) {
        setErrors(data.fields);
        return setStatus("idle");
      }
      setStatus(res.status === 429 ? "limited" : "failed");
    } catch {
      setStatus("failed");
    }
  };
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          {/* form */}
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form
              noValidate
              onSubmit={submit}
              className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl"
            >
              <h3 className="text-4xl text-accent">{t.contact.title}</h3>
              <p className="text-white/60">{t.contact.intro}</p>

              {status === "sent" ? (
                <div role="status" className="flex flex-col gap-6">
                  <p className="text-xl text-white">{t.contact.sent}</p>
                  <Button type="button" variant="outline" size="md" className="w-fit px-6" onClick={reset}>
                    {t.contact.sendAnother}
                  </Button>
                </div>
              ) : (
                <>
                  {/* inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      name="firstname" type="text" autoComplete="given-name" maxLength={100}
                      value={form.firstname} onChange={change}
                      placeholder={t.contact.firstname} aria-label={t.contact.firstname}
                      aria-invalid={bad("name")} className={bad("name") ? "border-red-400" : ""}
                    />
                    <Input
                      name="lastname" type="text" autoComplete="family-name" maxLength={100}
                      value={form.lastname} onChange={change}
                      placeholder={t.contact.lastname} aria-label={t.contact.lastname}
                      aria-invalid={bad("name")} className={bad("name") ? "border-red-400" : ""}
                    />
                    <Input
                      name="email" type="email" autoComplete="email" maxLength={200} required
                      value={form.email} onChange={change}
                      placeholder={t.contact.email} aria-label={t.contact.email}
                      aria-invalid={bad("email")} className={bad("email") ? "border-red-400" : ""}
                    />
                    <Input
                      name="phone" type="tel" autoComplete="tel" maxLength={40}
                      value={form.phone} onChange={change}
                      placeholder={t.contact.phone} aria-label={t.contact.phone}
                      aria-invalid={bad("phone")} className={bad("phone") ? "border-red-400" : ""}
                    />
                  </div>
                  {/* select */}
                  <Select value={form.service} onValueChange={(service) => setForm((f) => ({ ...f, service }))}>
                    <SelectTrigger className={`w-full ${form.service ? "text-white" : ""}`} aria-label={t.contact.selectService}>
                      <SelectValue placeholder={t.contact.selectService} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>{t.contact.selectService}</SelectLabel>
                        {services.map((key) => (
                          <SelectItem key={key} value={key}>
                            {t.contact.options[key]}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {/* textarea */}
                  <Textarea
                    name="message" maxLength={5000} required
                    value={form.message} onChange={change}
                    className={`h-[200px] ${bad("message") ? "border-red-400" : ""}`}
                    placeholder={t.contact.message}
                    aria-label={t.contact.message}
                    aria-invalid={bad("message")}
                  />
                  {/* honeypot: hidden from people, bots fill it in */}
                  <input
                    type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                    value={form.website} onChange={change}
                    className="absolute left-[-9999px] w-px h-px opacity-0"
                  />

                  {/* feedback */}
                  <div aria-live="polite" className="flex flex-col gap-2 text-sm">
                    {errors.map((field) => (
                      <p key={field} className="text-red-400">{t.contact.errors[field]}</p>
                    ))}
                    {(status === "failed" || status === "limited") && (
                      <p className="text-white/80">
                        {status === "limited" ? t.contact.rateLimited : t.contact.unavailable}{" "}
                        <a
                          href={mailtoFallback(form, t.contact.options[form.service] || "", t.contact.mailSubject)}
                          className="text-accent underline underline-offset-4"
                        >
                          {t.contact.fallback}
                        </a>
                        . {t.contact.fallbackHint}
                      </p>
                    )}
                  </div>

                  {/* btn */}
                  <Button type="submit" size="md" className="w-fit px-6" disabled={status === "sending"}>
                    {status === "sending" ? t.contact.sending : t.contact.send}
                  </Button>
                </>
              )}
            </form>
          </div>
          {/* info */}
          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => {
                return (
                  <li key={index} className="flex items-center gap-6">
                    <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                      <div className="text-[28px]">{item.icon}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60">{t.contact.labels[item.label]}</p>
                      <h3 className="text-xl">{item.description ?? t.contact.address}</h3>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
