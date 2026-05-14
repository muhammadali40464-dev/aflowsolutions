export type Client = {
  name: string;
  /**
   * Logo style — drives the wordmark glyph rendered by <ClientLogo>.
   * Keep these short (6–12 chars) so the marquee row stays balanced.
   */
  variant: "wordmark" | "monogram" | "bracket" | "dot" | "slash" | "arrow";
};

export const clients: Client[] = [
  { name: "Pulse", variant: "dot" },
  { name: "Ledger", variant: "wordmark" },
  { name: "Wayfinder", variant: "arrow" },
  { name: "MediTrack", variant: "bracket" },
  { name: "BrightLab", variant: "wordmark" },
  { name: "Northwind", variant: "slash" },
  { name: "Atlas Mobility", variant: "wordmark" },
  { name: "Quanta", variant: "monogram" },
  { name: "Helio", variant: "dot" },
  { name: "Castle", variant: "wordmark" },
  { name: "Forge", variant: "bracket" },
  { name: "Tempo", variant: "wordmark" },
  { name: "Civic", variant: "slash" },
  { name: "Reefly", variant: "dot" },
  { name: "Nimbus", variant: "monogram" },
  { name: "Orbit", variant: "arrow" },
];
