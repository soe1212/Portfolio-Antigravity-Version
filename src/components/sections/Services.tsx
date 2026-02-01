"use client";

import React from "react";
import { Cloud, Bot, Rocket, Server, GitBranch, Shield, Sparkles, Terminal, Globe } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

const services = [
  {
    id: "01",
    title: "DevOps Consulting & Platform Enablement",
    icon: Cloud,
    color: "primary",
    items: [
      { label: "Cloud & platform architecture design", icon: Server },
      { label: "CI/CD and deployment architecture", icon: GitBranch },
      { label: "Kubernetes platform structuring", icon: Cloud },
      { label: "Observability and reliability practices", icon: Terminal },
      { label: "DevSecOps integration", icon: Shield },
    ],
  },
  {
    id: "02",
    title: "AI-Assisted Engineering Enablement",
    icon: Bot,
    color: "accent",
    items: [
      { label: "AI workflows for engineering productivity", icon: Sparkles },
      { label: "Prompt & automation design", icon: Terminal },
      { label: "LLM-assisted system exploration", icon: Bot },
    ],
  },
  {
    id: "03",
    title: "Deployment-Ready Web Applications",
    icon: Rocket,
    color: "primary",
    items: [
      { label: "Deployment-focused application builds", icon: Rocket },
      { label: "Environment-aware configuration", icon: Server },
      { label: "Hosting & delivery strategy", icon: Globe },
      { label: "Release and lifecycle readiness", icon: GitBranch },
    ],
  },
];

export const Services = () => (
  <section id="services" className="relative">
    <SectionHeader title="SERVICES" subtitle="Engineering Capabilities" number="2" />
    
    <div className="grid lg:grid-cols-3 gap-8">
      {services.map((service) => {
        const IconComponent = service.icon;
        return (
          <div
            key={service.id}
            className="group relative bg-card border border-border p-8 hover:border-primary/50 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-blueprint opacity-[0.02] pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground tracking-widest">
              {service.id}
            </div>

            <div className={`inline-flex p-4 border border-border bg-muted/30 mb-6 text-${service.color}`}>
              <IconComponent className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold tracking-tight mb-6 pr-8 leading-tight">
              {service.title}
            </h3>

            <ul className="space-y-3">
              {service.items.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                    <ItemIcon className="w-4 h-4 mt-0.5 text-primary/60 flex-shrink-0" />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          </div>
        );
      })}
    </div>

    <div className="mt-12 p-6 border border-dashed border-border bg-muted/20 relative">
      <div className="absolute -top-3 left-6 px-3 bg-background font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        SYS_NOTE
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        These services reflect my current capabilities and focus areas. Each engagement is approached with a production-first mindset, 
        emphasizing automation, reliability, and clear documentation.
      </p>
    </div>
  </section>
);
