import Dashboard from "@/components/dashboard";
import LisaAssistant from "@/components/lisa";

export default function Home() {
  return (
    <main className="min-h-dvh w-full bg-white">
      <Dashboard />
      <LisaAssistant className="fixed right-4 bottom-5 z-50 sm:right-6 sm:bottom-6" />
    </main>
  );
}
