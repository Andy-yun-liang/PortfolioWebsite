export type Project = {
    title: string;
    techs: string[];
    link: string;
    isComingSoon?: boolean;
  };
  
  const projects: Project[] = [
    {
      title: "Inforium",
      techs: ["Astro","TailwindCSS","FastAPI","Alembic","PostgreSQL"],
      link: "https://github.com/Andy-yun-liang",
    },
    {
      title: "LLM-Fueled Data Scientist",
      techs: ["Streamlit","LangChain","SQL"],
      link: "https://github.com/Andy-yun-liang",
      isComingSoon: true,
    },
  ];
  
  export default projects;