import githubIcon from "../assets/github.svg?url";
import tableauIcon from "../assets/tableau.svg?url";

type Contact = {
    label: String;
    link: String;
    icon: any
}

type MyDetails = {
    email: String;
    heading: String;
    description: String;
    description2: String;
    contacts: Contact[];
};

const andysInfo: MyDetails = {
    email: "yfeng.dev@gmail.com",
    heading: "Hey, I'm Andy.",
    description: `A <strong class ="font-semibold text-yellow-300">data professional</strong> living in Vancouver, BC, I graduated from Simon Fraser University with a bachelor's degree in Statistics. My career has taken me from data analytics to Kubernetes administration and into 
    <strong class="font-semibold text-yellow-300">data engineering</strong>, 
    where the focus is on 
    data warehouses and building
    <strong class="font-semibold text-yellow-300">Text to SQL</strong> Business Intelligence Agents. 
    Outside of work, I build 
    <strong class="font-semibold text-yellow-300">full-stack systems</strong> to continuously improve my ability to design, deploy, and scale systems end to end.
`,
    description2: `This portfolio is a collection of the niche problems, experiments, and architectural choices that shape the systems I build.
`,
    contacts: [
      {
        label: "Github",
        link: "https://github.com/Andy-yun-liang",
        icon: githubIcon
      },
      {
        label: "Tableau",
        link: "https://public.tableau.com/app/profile/andy.liang1614/vizzes",
        icon: tableauIcon
      }
    ]
  }
  

export default andysInfo;
