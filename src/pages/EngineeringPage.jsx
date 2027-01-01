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
    <div className='relative z-0 bg-[#FFFDFD] min-h-screen pt-16 pb-20'>
      <ArchitectureLab />
      <div className='bg-[#FDF7FA]/70 border-y border-pink-100/70'>
        <EngineeringPrinciples />
      </div>
      <HowIThink />
      <div className='bg-[#F5FAF7]/70 border-y border-emerald-100/70'>
        <AiNativeWorkflow />
      </div>
      <CapabilityMap />
    </div>
  );
};

export default EngineeringPage;
