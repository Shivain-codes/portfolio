import { Catalog } from "@/components/catalog";
export const metadata = { title: "Thoughts on building and learning" };
export default function Blog() {
  return (
    <main className="page-main shell section catalog-page">
      <h1 className="page-title">
        Thoughts on
        <br />
        building and learning.
      </h1>
      <p className="page-subtitle">
        Notes on software, AI, research, and the people who help along the way.
      </p>
      <Catalog kind="blog" />
    </main>
  );
}
