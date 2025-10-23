import ContactSection from "./ContactSection";
import ContactInfo from "./ContactInfo";
import ContactForm from "./index";

export default function ContactFormSection() {
  return (
    <ContactSection>
      <div className="flex justify-between h-full">
        <div className="w-[448px]">
          <ContactInfo />
        </div>
        <div className="w-[460px]">
          <ContactForm />
        </div>
      </div>
    </ContactSection>
  );
}
