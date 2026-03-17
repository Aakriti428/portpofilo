import { FaCss3, FaFigma, FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { SiRedis } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { SiCanva } from "react-icons/si";
import { FaServer } from "react-icons/fa";
import { FaPenNib } from "react-icons/fa";
import { FaPalette } from "react-icons/fa";


const Experience = () => {
  return (
    <div id="Experience" className="p-10 md:p-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Experience</h1>
      <div className="flex flex-wrap items-center justify-around">
        <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaHtml5 color="#E34F26" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaCss3 color="#1572B6" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaReact color="#61DAFB" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaJs color="#F7DF1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaFigma color="#F24E1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiMongodb color="#47A248" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiRedis color="#FF4438" size={50} />
          </span>
           <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <SiCanva color="#00C4CC" size={50} />
          </span>
        </div>
        <div>
          <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-4 items-center">
             <FaServer color="#4B5563" size={50} />
            <span className="text-white">
              <h2 className="leading-tight">- Python Backend Developer, GreenPay Network Private Limited</h2>
              <p className="text-sm leading-tight font-thin">
                Aug 2025 - Dec 2025
              </p>
              <ul className="text-sm p-2">
                <li> • Built and optimized backend systems using Python.</li>
                <li> • Debugged issues and collaborated on new features.</li>
              </ul>
            </span>
          </div>
          <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg  p-4 items-center">
             <FaPenNib color="#EC4899" size={50} />
            <span className="text-white">
              <h2 className="leading-tight">- Graphic Designer,Glodias </h2>
              <p className="text-sm leading-tight font-thin">
                Dec 2025 - Present
              </p>
              <ul className="text-sm p-2">
               <li>• Designed posters and visuals for school and corporate clients.</li>
                <li>• Created clear and impactful campaign designs.</li>
              </ul>
            </span>
          </div>
          <div className="flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg  p-4 items-center">
            <FaPalette color="#F97316" size={50} />

            <span className="text-white">
              <h2 className="leading-tight">- Graphic Design freelancer</h2>
              <p className="text-sm leading-tight font-thin">
               Jan 2025 - Nov 2025
              </p>
              <ul className="text-sm p-2">
                <li>• Designed PPTs and study materials for the Padhle Akshay YouTube channel.</li>
                <li>• Applied UI/UX principles to improve clarity and learner engagement.</li>
              </ul>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
