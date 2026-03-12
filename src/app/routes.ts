import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { GlobalDisruptions } from "./pages/GlobalDisruptions";
import { SupplyChain } from "./pages/SupplyChain";
import { SectorImpactPage } from "./pages/SectorImpactPage";
import { EconomicIndicatorsPage } from "./pages/EconomicIndicatorsPage";
import { ExportOpportunities } from "./pages/ExportOpportunities";
import { DataSources } from "./pages/DataSources";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "disruptions", Component: GlobalDisruptions },
      { path: "supply-chain", Component: SupplyChain },
      { path: "sector-impact", Component: SectorImpactPage },
      { path: "economic-indicators", Component: EconomicIndicatorsPage },
      { path: "export-opportunities", Component: ExportOpportunities },
      { path: "data-sources", Component: DataSources },
      { path: "*", Component: NotFound },
    ],
  },
]);
