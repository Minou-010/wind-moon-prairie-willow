import { createFileRoute } from "@tanstack/react-router";
import { Presentation } from "@/components/chrono/presentation";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Chronoverre — du cycle de Rankine au couple vectoriel" },
      {
        name: "description",
        content:
          "Présentation 3D en français de la morphogenèse automobile : vapeur, cycle d’Otto, électrochimie du Tesla Roadster, moteurs et systèmes de sûreté.",
      },
    ],
  }),
});

function Home() {
  return <Presentation />;
}
