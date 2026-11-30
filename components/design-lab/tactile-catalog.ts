export const tactileCatalog = [
  [
    "Before and after",
    "Compare",
    "Projects / Workshop"
  ],
  [
    "Sliding selection",
    "Select",
    "Field Notes / Beyond Work"
  ],
  [
    "Scenario economics",
    "Decide",
    "GTM / Field Notes"
  ],
  [
    "Timeline scrubber",
    "Navigate",
    "Experience / Academy"
  ],
  [
    "Gallery and stack navigation",
    "Explore",
    "Beyond Work"
  ],
  [
    "Systems connections",
    "Explore",
    "Projects"
  ],
  [
    "Draggable gallery",
    "Explore",
    "Beyond Work"
  ],
  [
    "Range window",
    "Select",
    "Research filters"
  ],
  [
    "Resizable comparison",
    "Compare",
    "Evidence inspection"
  ],
  [
    "Detail lens",
    "Compare",
    "Technical diagrams"
  ],
  [
    "Reorder a sequence",
    "Manipulate",
    "Learning / workflow"
  ],
  [
    "Curiosity folders",
    "Navigate",
    "Beyond Work"
  ],
  [
    "Radial exploration",
    "Explore",
    "About / Academy"
  ],
  [
    "Reading progression",
    "Navigate",
    "Field Notes"
  ],
  [
    "Expandable story and chapter reveal",
    "Navigate",
    "Work / Field Notes"
  ],
  [
    "Multi-thumb range",
    "Select",
    "Research filters"
  ],
  [
    "Physical split divider",
    "Manipulate",
    "Evidence inspection"
  ],
  [
    "Drag sorting",
    "Manipulate",
    "GTM workflows"
  ],
  [
    "Kanban movement",
    "Manipulate",
    "GTM workflows"
  ],
  [
    "Swipeable stack",
    "Explore",
    "Beyond Work"
  ],
  [
    "Circular gallery",
    "Explore",
    "Beyond Work"
  ],
  [
    "Option wheel",
    "Select",
    "Academy"
  ],
  [
    "Pinch and zoom",
    "Manipulate",
    "Technical illustrations"
  ],
  [
    "Pan and zoom",
    "Manipulate",
    "Projects"
  ],
  [
    "Interactive hotspots",
    "Explore",
    "Workshop"
  ],
  [
    "Atlas exploration",
    "Explore",
    "Personal Atlas"
  ],
  [
    "Workflow trace",
    "Navigate",
    "Projects / Academy"
  ],
  [
    "Chapter storytelling",
    "Navigate",
    "Field Notes"
  ],
  [
    "Discovery command search",
    "Navigate",
    "Portfolio discovery"
  ],
  [
    "Decision tree",
    "Decide",
    "Academy / Field Notes"
  ],
  [
    "Motion configuration",
    "Motion",
    "Design Lab"
  ]
] as const;
export const tactileCategories = ["All", "Compare", "Select", "Decide", "Navigate", "Explore", "Manipulate", "Motion"] as const;
export type TactileCategory = typeof tactileCategories[number];
export function matchingTactileTitles(query: string, category: TactileCategory): Set<string> {
  const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return new Set(tactileCatalog.filter(([title,kind,destination])=>(category==="All"||kind===category)&&terms.every(term=>[title,kind,destination].join(" ").toLowerCase().includes(term))).map(([title])=>title));
}
