import { Catalog } from "@/components/catalog";
export const metadata = { title: "Selected work" };
export default function Work() {
  return (
    <main className="page-main shell section catalog-page">
      <h1 className="page-title">Selected work.</h1>
      <p className="page-subtitle">
        Projects and research across AI, enterprise systems, creative
        technology, and quantitative finance.
      </p>
      <Catalog kind="work" />
    </main>
  );
}
