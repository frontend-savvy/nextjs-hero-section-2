import { Button } from "@/components/ui/button";
import { FaPlay } from "react-icons/fa";
import { IoStarHalf } from "react-icons/io5";

export default function TextContent() {
  return (
    <div className="w-full">
      <h2 className="flex items-center">
        <IoStarHalf className="text-[#2A9062] size-6 mr-2" />
        <span className="font-semibold">Trustpilot</span>
        {Array.from({ length: 5 }).map((_, i) => (
          <IoStarHalf
            key={i}
            className={`${i === 0 ? "ml-2" : ""} text-white bg-[#2A9062] mr-2 p-1 size-6`}
          />
        ))}
        <span className="font-normal text-[#6b7385]">
          Excellent 4.9 out of 5
        </span>
      </h2>
      <h1 className="text-4xl font-bold mt-4 leading-[1.1]">
        Learn Product Design in 16 weeks
      </h1>
      <p className="text-[#6b7385] leading-[1.6] mt-5">
        Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux,
        React Routing, Animations, Next.js and way more!
      </p>
      <div className="flex items-center gap-4 mt-7">
        <Button size="lg">Start Learning</Button>
        <Button size="lg" variant="outline" className="group">
          <FaPlay className="text-[#5c5dec] transition-all group-hover:text-white" />
          Watch Video
        </Button>
      </div>
    </div>
  );
}
