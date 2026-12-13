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
  { icon: <FaEnvelope />, label: "email", description: "luzembajean-luc@outlook.com" },
  { icon: <FaMapMarkerAlt />, label: "address", description: null }, // localized address
];

import { motion } from "framer-motion";

const Contact = () => {
  const { t } = useI18n();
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
            <form className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl">
              <h3 className="text-4xl text-accent">{t.contact.title}</h3>
              <p className="text-white/60">{t.contact.intro}</p>
              {/* input */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input type="text" autoComplete="given-name" placeholder={t.contact.firstname} aria-label={t.contact.firstname} />
                <Input type="text" autoComplete="family-name" placeholder={t.contact.lastname} aria-label={t.contact.lastname} />
                <Input type="email" autoComplete="email" placeholder={t.contact.email} aria-label={t.contact.email} />
                <Input type="tel" autoComplete="tel" placeholder={t.contact.phone} aria-label={t.contact.phone} />
              </div>
              {/* select */}
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t.contact.selectService} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>{t.contact.selectService}</SelectLabel>
                    <SelectItem value="est">{t.contact.options.it}</SelectItem>
                    <SelectItem value="cst">{t.contact.options.data}</SelectItem>
                    <SelectItem value="mst">{t.contact.options.security}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {/* textarea */}
              <Textarea
                className="h-[200px]"
                placeholder={t.contact.message}
                aria-label={t.contact.message}
              />
              {/* btn */}
              <Button size="md" className="w-fit px-6">
                {t.contact.send}
              </Button>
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
