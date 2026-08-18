import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import DesignCategoryGrid from "@/components/projektovani/DesignCategoryGrid";

export const metadata: Metadata = {
  title: "Проєктування будівель у Карпатах — готелі, садиби, будинки, СПА",
  description:
    "Архітектурне проєктування для Карпат: готелі та пансіонати, туристичні садиби, приватні будинки, ресторани, СПА, апартаменти й комерційні простори у Верховині.",
};

export default function ProektuvannyaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Проєктування"
        title="Архітектура, адаптована до гірського рельєфу"
        text="Сім напрямів проєктування в межах однієї команди — від концепції до дозволу на будівництво. Кожен проєкт враховує схил, клімат і місцеві матеріали."
      />
      <section className="section">
        <div className="container">
          <DesignCategoryGrid />
        </div>
      </section>
    </>
  );
}
