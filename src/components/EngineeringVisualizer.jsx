import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layout, Server, Database, Bot, Cloud, ShieldCheck, ArrowDown, Cpu, Sparkles } from "lucide-react";

const nodes = [
  {
    id: "frontend",
    title: "Frontend Layer",
    tech: "React · Next.js · TypeScript · Tailwind",
    role: "State management, optimistic updates, responsive rendering",
    icon: Layout,
    color: "emerald",
  },
  {
    id: "api",
    title: "API & Gateway Layer",
    tech: "Node.js · Express · REST · WebSockets",
    role: "Request routing, OAuth validation, rate limiting, sanitization",
    icon: Server,
    color: "blue",
  },
  {
    id: "services",
    title: "Business Logic & Services",
    tech: "Domain Services · Modular Monolith · Orchestration",
    role: "Business rule enforcement, authorization middleware, transaction management",
    icon: Cpu,
    color: "violet",
  },
  {
    id: "database",
    title: "Persistent Datastores",
    tech: "PostgreSQL · MongoDB · Prisma · Redis Cache",
    role: "ACID transactions, document persistence, session caching",
    icon: Database,
    color: "emerald",
  },
  {
    id: "ai_workers",
    title: "AI & Background Workers",
    tech: "FastAPI · BullMQ · Gemini · Embeddings · Ollama",
    role: "Async queue processing, semantic evaluation, model context invocation",
    icon: Bot,
    color: "violet",
  },
  {
    id: "cloud_security",
    title: "Cloud & Security Perimeter",
    tech: "GCP · Google APIs · CSP · VAPT · TLS · Zero Trust",
    role: "Evidence-backed validation, secure egress, identity boundaries",
    icon: ShieldCheck,
    color: "emerald",
  },
];

const EngineeringVisualizer = () => {
  const [activeNode, setActiveNode] = useState(nodes[0]);
  const [hoveredNode, setHoveredNode] = useState(null);

  return (
    <div className='w-full max-w-lg mx-auto bg-[#0D0F18]/90 border border-white/10 rounded-2xl p-5 shadow-2xl backdrop-blur-md relative overflow-hidden'>
      {/* Top Header */}
      <div className='flex items-center justify-between pb-3 mb-4 border-b border-white/10'>
        <div className='flex items-center gap-2'>
          <span className='w-2 h-2 rounded-full bg-emerald-400 animate-pulse'></span>
          <span className='text-xs font-mono text-gray-300 font-semibold uppercase tracking-wider'>
            Live System Topology
          </span>
        </div>
        <span className='text-[10px] font-mono text-gray-500 bg-white/5 px-2 py-0.5 rounded'>
          Interactive Flow
        </span>
      </div>

      {/* Nodes Stack */}
      <div className='space-y-2 relative'>
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isSelected = activeNode.id === node.id;
          const isHovered = hoveredNode === node.id;

          return (
            <React.Fragment key={node.id}>
              <motion.div
                onMouseEnter={() => {
                  setHoveredNode(node.id);
                  setActiveNode(node);
                }}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setActiveNode(node)}
                whileHover={{ scale: 1.01 }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected || isHovered
                    ? "bg-[#161B2C] border-emerald-500/50 shadow-emerald-sm"
                    : "bg-[#101320]/60 border-white/5 hover:border-white/20"
                }`}
              >
                <div className='flex items-center gap-3'>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected || isHovered
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-white/5 text-gray-400"
                    }`}
                  >
                    <Icon className='w-4 h-4' />
                  </div>
                  <div>
                    <h4 className='text-xs sm:text-sm font-semibold text-white tracking-wide flex items-center gap-1.5'>
                      {node.title}
                    </h4>
                    <p className='text-[11px] font-mono text-gray-400 truncate max-w-[240px] sm:max-w-xs'>
                      {node.tech}
                    </p>
                  </div>
                </div>

                <div className='text-[10px] font-mono text-gray-500'>
                  0{index + 1}
                </div>
              </motion.div>

              {/* Connector Arrow (except last) */}
              {index < nodes.length - 1 && (
                <div className='flex justify-center -my-1 py-0.5'>
                  <ArrowDown
                    className={`w-3.5 h-3.5 transition-colors ${
                      isSelected || isHovered ? "text-emerald-400" : "text-gray-600"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Selected Node Details Box */}
      <motion.div
        key={activeNode.id}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className='mt-4 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs'
      >
        <div className='flex items-center justify-between mb-1'>
          <span className='font-mono font-semibold text-emerald-400 text-[11px] uppercase tracking-wider'>
            Layer Responsibility:
          </span>
          <span className='text-[10px] font-mono text-gray-500'>Active Inspection</span>
        </div>
        <p className='text-gray-300 text-[12px] leading-relaxed'>
          {activeNode.role}
        </p>
      </motion.div>
    </div>
  );
};

export default EngineeringVisualizer;
