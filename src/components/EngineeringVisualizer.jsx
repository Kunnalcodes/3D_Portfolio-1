import React, { useState } from "react";
import { motion } from "framer-motion";
import { Layout, Server, Database, Bot, ShieldCheck, ArrowDown, Cpu } from "lucide-react";

const nodes = [
  {
    id: "frontend",
    title: "Frontend Layer",
    tech: "React · Next.js · TypeScript · Tailwind",
    role: "State management, optimistic updates, responsive rendering",
    icon: Layout,
  },
  {
    id: "api",
    title: "API & Gateway Layer",
    tech: "Node.js · Express · REST · WebSockets",
    role: "Request routing, OAuth validation, rate limiting, sanitization",
    icon: Server,
  },
  {
    id: "services",
    title: "Business Logic & Services",
    tech: "Domain Services · Modular Monolith · Orchestration",
    role: "Business rule enforcement, authorization middleware, transaction management",
    icon: Cpu,
  },
  {
    id: "database",
    title: "Persistent Datastores",
    tech: "PostgreSQL · MongoDB · Prisma · Redis Cache",
    role: "ACID transactions, document persistence, session caching",
    icon: Database,
  },
  {
    id: "ai_workers",
    title: "AI & Background Workers",
    tech: "FastAPI · BullMQ · Gemini · Embeddings · Ollama",
    role: "Async queue processing, semantic evaluation, model context invocation",
    icon: Bot,
  },
  {
    id: "cloud_security",
    title: "Cloud & Security Perimeter",
    tech: "GCP · Google APIs · CSP · VAPT · TLS · Zero Trust",
    role: "Evidence-backed validation, secure egress, identity boundaries",
    icon: ShieldCheck,
  },
];

const EngineeringVisualizer = () => {
  const [activeNode, setActiveNode] = useState(nodes[0]);
  const [hoveredNode, setHoveredNode] = useState(null);

  return (
    <div className='w-full max-w-lg mx-auto bg-[#0B0D16]/95 border border-white/10 rounded-2xl p-5 shadow-2xl backdrop-blur-md relative overflow-hidden'>
      {/* Top Header */}
      <div className='flex items-center justify-between pb-3 mb-4 border-b border-white/10'>
        <span className='text-xs font-mono text-slate-200 font-semibold uppercase tracking-wider'>
          System Topology
        </span>
        <span className='text-[10px] font-mono text-emerald-400 font-semibold uppercase tracking-wider'>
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
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                onMouseEnter={() => {
                  setHoveredNode(node.id);
                  setActiveNode(node);
                }}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => setActiveNode(node)}
                whileHover={{ scale: 1.015, x: 2 }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected || isHovered
                    ? "bg-[#151A2D] border-emerald-400/60 shadow-emerald-sm"
                    : "bg-[#101320]/70 border-white/10 hover:border-white/25"
                }`}
              >
                <div className='flex items-center gap-3'>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isSelected || isHovered
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-white/5 text-slate-400"
                    }`}
                  >
                    <Icon className='w-4 h-4' />
                  </div>
                  <div>
                    <h4 className='text-xs sm:text-sm font-semibold text-white tracking-wide'>
                      {node.title}
                    </h4>
                    <p className='text-[11px] font-mono text-slate-400 truncate max-w-[240px] sm:max-w-xs'>
                      {node.tech}
                    </p>
                  </div>
                </div>

                <div className='text-[10px] font-mono text-slate-500'>
                  0{index + 1}
                </div>
              </motion.div>

              {index < nodes.length - 1 && (
                <div className='flex justify-center -my-1 py-0.5'>
                  <ArrowDown
                    className={`w-3.5 h-3.5 transition-colors ${
                      isSelected || isHovered ? "text-emerald-400" : "text-slate-600"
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
        className='mt-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs'
      >
        <div className='flex items-center justify-between mb-1'>
          <span className='font-mono font-semibold text-emerald-400 text-[11px] uppercase tracking-wider'>
            Layer Responsibility
          </span>
          <span className='text-[10px] font-mono text-slate-400'>Selected</span>
        </div>
        <p className='text-slate-200 text-[12px] leading-relaxed'>
          {activeNode.role}
        </p>
      </motion.div>
    </div>
  );
};

export default EngineeringVisualizer;
