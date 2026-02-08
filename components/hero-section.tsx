import ImageComposition from "@/components/image-composition";
import Wrapper from "@/components/layout/wrapper";
import TextContent from "@/components/text-content";

export default function HeroSection() {
  return (
    <div className="py-10 w-full">
      <Wrapper className="flex flex-col md:flex-row items-center gap-12">
        <ImageComposition />
        <TextContent />
      </Wrapper>
    </div>
  );
}
