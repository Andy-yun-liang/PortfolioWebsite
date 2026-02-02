type FormMarketingDetails = {
    heading: string;
    subHeading: string;
    description1?: string;
    description2?: string;
  };
  
  const MarketingInfo: FormMarketingDetails = {
    heading: "Here to help ",
    subHeading: "A second brain to help you shape software decisions",
    description1:
      "If you’re working on something and want a second brain before committing to a build, I’m happy to talk it through. I work directly with you to clarify the idea, pressure-test the approach, and make practical technical decisions that won’t box you in later.",
    description2:
      "I stay hands on and take responsibility for the outcome, because what we build reflects on both of us. Every project is handled directly with care, clear communication, and a focus on long term maintainability.",
  };
  
  export default MarketingInfo;
  