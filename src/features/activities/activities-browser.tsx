"use client";

import * as React from "react";
import { ActivityCard } from "@/components/shared/activity-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { layoutConfig } from "@/config/layout.config";
import type { AcademyScope, Activity } from "@/types/content";

interface ActivitiesBrowserProps {
  activities: Activity[];
}

type ScopeFilter = "all" | AcademyScope;

export function ActivitiesBrowser({ activities }: ActivitiesBrowserProps) {
  const [scope, setScope] = React.useState<ScopeFilter>("all");

  const filtered = React.useMemo(() => {
    if (scope === "all") return activities;
    return activities.filter(
      (item) => item.academyScope === scope || item.academyScope === "both"
    );
  }, [activities, scope]);

  return (
    <div className="space-y-8">
      <Tabs value={scope} onValueChange={(v) => setScope(v as ScopeFilter)}>
        <TabsList>
          <TabsTrigger value="all">All Activities ({activities.length})</TabsTrigger>
          <TabsTrigger value="english-academy">
            Al Qalam English Academy
          </TabsTrigger>
          <TabsTrigger value="madrasatul-qalam">Madrasatul Qalam</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className={layoutConfig.grid.threeCol}>
        {filtered.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
}
