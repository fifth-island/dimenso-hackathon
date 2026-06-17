import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import TheData from "@/components/sections/TheData";
import Tasks from "@/components/sections/Tasks";
import Dataset from "@/components/sections/Dataset";
import Challenge from "@/components/sections/Challenge";
import Pipeline from "@/components/sections/Pipeline";
import TargetRobot from "@/components/sections/TargetRobot";
import Evaluation from "@/components/sections/Evaluation";
import Deliverables from "@/components/sections/Deliverables";
import Rules from "@/components/sections/Rules";
import Timeline from "@/components/sections/Timeline";
import Submission from "@/components/sections/Submission";
import Footer from "@/components/sections/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Nav />
    <main>
      <Hero />
      <Mission />
      <TheData />
      <Tasks />
      <Dataset />
      <Challenge />
      <Pipeline />
      <TargetRobot />
      <Evaluation />
      <Deliverables />
      <Rules />
      <Timeline />
      <Submission />
    </main>
    <Footer />
  </div>
);

export default Index;
