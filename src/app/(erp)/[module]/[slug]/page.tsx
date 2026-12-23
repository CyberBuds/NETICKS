import { notFound } from "next/navigation";
import {
  SPECIALIZED_ROUTES,
  SUBMENU_PAGE_REGISTRY,
  findSubmenuSpec,
} from "@/lib/registry/pages";
import { GenericDocPage } from "@/components/shared/generic-doc-page";
import { SpecializedSubpage } from "@/components/modules/specialized-views";

export function generateStaticParams() {
  const generic = SUBMENU_PAGE_REGISTRY.map((p) => ({
    module: p.module,
    slug: p.slug,
  }));
  return [...generic, ...SPECIALIZED_ROUTES];
}

export default async function SubmenuPage({
  params,
}: {
  params: Promise<{ module: string; slug: string }>;
}) {
  const { module, slug } = await params;

  const isSpecialized = SPECIALIZED_ROUTES.some(
    (r) => r.module === module && r.slug === slug
  );
  if (isSpecialized) {
    return <SpecializedSubpage module={module} slug={slug} />;
  }

  const spec = findSubmenuSpec(module, slug);
  if (!spec) {
    notFound();
  }

  return <GenericDocPage spec={spec} />;
}
