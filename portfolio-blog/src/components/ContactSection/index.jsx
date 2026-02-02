import ContactForm from "./ContactForm";
import ContactMarketing from "./ContactMarketing";

const ContactSection = () => {
  return (
    <section className="flex p-4 flex-col gap-8 justify-center items-center lg:flex-row lg:items-start rounded-md border border-neutral-700 cursor-pointer">
      <ContactMarketing />

      <div className="w-full md:max-w-3xl">
        <ContactForm />
      </div>
    </section>
  );
};

export default ContactSection;
