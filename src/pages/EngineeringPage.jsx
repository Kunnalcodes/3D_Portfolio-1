import React from "react";
import {
  ArchitectureLab,
  EngineeringPrinciples,
  HowIThink,
  AiNativeWorkflow,
  CapabilityMap,
} from "../components";

const EngineeringPage = () => {
  return (
    <div className='relative z-0 bg-[#08090E] min-h-screen pt-16 pb-20'>
      <ArchitectureLab />
      <EngineeringPrinciples />
      <HowIThink />
      <AiNativeWorkflow />
      <CapabilityMap />
    </div>
  );
};

export default EngineeringPage;
