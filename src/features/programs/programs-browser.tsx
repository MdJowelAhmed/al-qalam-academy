"use client";

import * as React from "react";
import { ProgramCard } from "@/components/shared/program-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { layoutConfig } from "@/config/layout.config";
import type { Program } from "@/types/content";

interface ProgramsBrowserProps {
  programs: Program[];
}

export function ProgramsBrowser({ programs }: ProgramsBrowserProps) {
  const englishPrograms = React.useMemo(
    () => programs.filter((p) => p.academyId === "english-academy"),
    [programs]
  );
  const madrasaPrograms = React.useMemo(
    () => programs.filter((p) => p.academyId === "madrasatul-qalam"),
    [programs]
  );

  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList>
        <TabsTrigger value="all">All Programs ({programs.length})</TabsTrigger>
        <TabsTrigger value="english-academy">
          Al Qalam English Academy ({englishPrograms.length})
        </TabsTrigger>
        <TabsTrigger value="madrasatul-qalam">
          Madrasatul Qalam ({madrasaPrograms.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="all">
        <div className={layoutConfig.grid.twoCol}>
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="english-academy">
        <div className={layoutConfig.grid.twoCol}>
          {englishPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              showAcademyBadge={false}
            />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="madrasatul-qalam">
        <div className={layoutConfig.grid.twoCol}>
          {madrasaPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              showAcademyBadge={false}
            />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
