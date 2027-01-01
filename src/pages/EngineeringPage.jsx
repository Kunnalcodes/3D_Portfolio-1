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
      <div className='bg-[#0A0D16] border-y border-white/5'>
        <EngineeringPrinciples />
      </div>
      <HowIThink />
      <div className='bg-[#0A0D16] border-y border-white/5'>
        <AiNativeWorkflow />
      </div>
      <CapabilityMap />
    </div>
  );
};

export default EngineeringPage;
