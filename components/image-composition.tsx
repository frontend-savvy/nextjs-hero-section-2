import GlassCard from "@/components/glass-card";
import Image from "next/image";

export default function ImageComposition() {
  return (
    <div className="w-full">
      <div className="p-8 max-w-150 mx-auto relative">
        <Image
          className="w-full h-full object-cover"
          src="/hero-bg.png"
          alt=""
          height={1000}
          width={1000}
        />
        <GlassCard className="absolute top-1/2 left-0">
          <h3 className="text-xl font-semibold">36k+</h3>
          <p className="text-sm text-[#6b7385] font-semibold">
            Enrolled Students
          </p>

          <div className="mt-2">
            <Image
              src="/student_enroll_image.png"
              alt=""
              height={134}
              width={134}
              className="object-cover"
            />
          </div>
        </GlassCard>
        <GlassCard className="absolute top-[40%] right-0">
          <h3 className="text-xl font-semibold">Your</h3>
          <p className="text-sm text-[#6b7385] font-semibold">
            Admission Complete
          </p>
        </GlassCard>
        <GlassCard className="absolute top-[80%] right-[22%]">
          <h3 className="text-xl font-semibold">99%</h3>
          <p className="text-sm text-[#6b7385] font-semibold">Satisfied</p>
        </GlassCard>
      </div>
    </div>
  );
}
