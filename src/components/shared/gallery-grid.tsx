"use client";

import * as React from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { layoutConfig } from "@/config/layout.config";
import { getAcademyScopeLabel } from "@/lib/data-service";
import type { AcademyScope, GalleryItem } from "@/types/content";

interface GalleryGridProps {
  items: GalleryItem[];
  enableFilter?: boolean;
}

type FilterValue = "all" | AcademyScope;

export function GalleryGrid({ items, enableFilter = true }: GalleryGridProps) {
  const [filter, setFilter] = React.useState<FilterValue>("all");
  const [selectedItem, setSelectedItem] = React.useState<GalleryItem | null>(
    null
  );

  const filteredItems = React.useMemo(() => {
    if (filter === "all") return items;
    return items.filter(
      (item) => item.academyScope === filter || item.academyScope === "both"
    );
  }, [items, filter]);

  return (
    <div className="space-y-8">
      {enableFilter && (
        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as FilterValue)}
        >
          <TabsList>
            <TabsTrigger value="all">All Photos ({items.length})</TabsTrigger>
            <TabsTrigger value="english-academy">
              Al Qalam English Academy
            </TabsTrigger>
            <TabsTrigger value="madrasatul-qalam">Madrasatul Qalam</TabsTrigger>
          </TabsList>
        </Tabs>
      )}

      <div className={layoutConfig.grid.threeCol}>
        {filteredItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card text-left shadow-card transition-standard hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-secondary/0 transition-standard group-hover:bg-secondary/20" />
              <div className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/90 text-foreground opacity-0 shadow-sm transition-standard group-hover:opacity-100">
                <Expand className="size-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-3 left-3">
                <Badge variant="outline" className="bg-card/95 backdrop-blur-xs">
                  {item.category}
                </Badge>
              </div>
            </div>

            <div className="space-y-1.5 p-4">
              <div className="typography-caption font-medium text-primary">
                {getAcademyScopeLabel(item.academyScope)} • {item.dateLabel}
              </div>
              <h3 className="typography-h4 text-foreground group-hover:text-primary transition-standard">
                {item.title}
              </h3>
              <p className="typography-caption text-muted-foreground line-clamp-2">
                {item.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={Boolean(selectedItem)}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          {selectedItem && (
            <>
              <div className="relative aspect-[16/10] w-full bg-muted">
                <Image
                  src={selectedItem.image.src}
                  alt={selectedItem.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
              <DialogHeader className="p-6 pt-4">
                <div className="flex flex-wrap items-center gap-2 pb-1">
                  <Badge variant="primary">
                    {getAcademyScopeLabel(selectedItem.academyScope)}
                  </Badge>
                  <Badge variant="muted">{selectedItem.category}</Badge>
                </div>
                <DialogTitle>{selectedItem.title}</DialogTitle>
                <DialogDescription className="leading-relaxed">
                  {selectedItem.description}
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
