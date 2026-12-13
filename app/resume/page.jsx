import Resume from "@/components/resume/Resume";

export const metadata = {
  title: "Resume",
  description:
    "View Teja Akella's resume - AI security and ML systems researcher. Member of Technical Staff at Lila Sciences, ECE student at Georgia Tech's Cyber Forensics Innovation Lab, published at ACM CCS 2026, and formerly at Capital One and NASA Ames.",
};


const page = () => {
    return <Resume />;
};

export default page;
