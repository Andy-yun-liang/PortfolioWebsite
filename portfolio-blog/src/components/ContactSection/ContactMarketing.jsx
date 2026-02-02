import MarketingInfo from "../../aboutMe/contactMarketing";

const ContactMarketing = () => {
  return (
    <>
      <section className="pt-10 lg:py-5 lg:px-2 ">
        <div className="max-w md:max-w-3xl lg:max-w-lg">
          <div className="space-y-4">
            <h1 className="text-balance text-2xl tracking-tighter text-neutral-100 sm:text-3xl">
              {MarketingInfo.heading}
              <strong className="text-yellow-300 semi-bold">build</strong>
            </h1>

            <h2 className="text-pretty text-sm text-neutral-200 italic font-medium sm:text-base">
              {MarketingInfo.subHeading}
            </h2>

            <p className="text-pretty leading-relaxed text-neutral-300">
              {MarketingInfo.description1}
            </p>
            <p className="text-pretty leading-relaxed text-neutral-300">
              {MarketingInfo.description2}
            </p>
            <div class = "flex justify-end">
            <p className="text-pretty leading-relaxed italic text-neutral-300 pr-4">
             — Andy
            </p>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactMarketing;
