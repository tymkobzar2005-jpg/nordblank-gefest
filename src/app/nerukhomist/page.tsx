import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PropertyCatalog from "@/components/nemovitosti/PropertyCatalog";

export const metadata: Metadata = {
  title: "Нерухомість Карпати — земельні ділянки, комерція та житло у Верховині",
  description:
    "Каталог нерухомості в Карпатах: ділянки під забудову та лісові ділянки, комерційні об'єкти й приватні будинки у Верховині та околицях. Перевірене право власності.",
};

export default function NerukhomistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Каталог нерухомості"
        title="Земельні ділянки, комерція та житло в серці Карпат"
        text="Кожен об'єкт перевірений нашою командою землевпорядників — ви знаєте межі ділянки, права власності та технічні можливості забудови ще до перегляду."
      />
      <section className="section">
        <div className="container">
          <PropertyCatalog />
        </div>
      </section>
    </>
  );
}
