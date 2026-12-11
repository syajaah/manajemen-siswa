import { notFound } from "next/navigation";

const sections: Record<string, string> = {
  register: "Register",
  login: "Login",
  inbox: "Inbox",
  calendar: "Calendar",
  email: "Email",
  search: "Search",
  settings: "Settings",
};

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

type SectionPageProps = {
  params: Promise<{ section: string }>;
};

export default async function SectionPage({
  params,
}: SectionPageProps) {
  const { section } = await params;
  const title = sections[section];

  if (!title) {
    notFound();
  }

  return (
    <section>
      <h1 className="text-2xl font-bold leading-tight">
        Welcome to the {title} Page
      </h1>
      <p className="mt-1 text-base">This is a subheading</p>
    </section>
  );
}
