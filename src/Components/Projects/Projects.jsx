import React from "react";
import ProjectCard from "./ProjectCard";
import bankImg from "../../assets/bank.webp";
import foodimg from "../../assets/food.avif";
import urban from "../../assets/urban.jpg";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white ">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
         img={bankImg}
         demo="https://bank-final-eight.vercel.app/"
          title="SecureBank"
          main="Modern banking made simple with SecureBank’s secure and tailored financial solutions."
        />
        <ProjectCard
          img={urban}
          demo="https://nagar-seva-3o8n.vercel.app/"
          title="UrbanEcho AI"
          main="Empowering citizens with simplified access to municipal services, faster complaint resolution, and AI-powered assistance."
        />
      <ProjectCard
        img={foodimg}
        demo="https://tyfgfb.vercel.app/"
        title="RAVES"
        main="Serious about food, passionate about delivering great taste to your doorstep."
      />
      </div>
    </div>
  );
};

export default Projects;
