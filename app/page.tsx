import { LangProvider } from "@/components/LangProvider";
import { ScrollManager } from "@/components/ScrollManager";
import { EditorialFooter } from "@/components/editorial/EditorialFooter";
import { EditorialMenu } from "@/components/editorial/EditorialMenu";
import { Masthead } from "@/components/editorial/Masthead";
import type { Menu } from "@/lib/types";
import menu from "@/public/menu.json";

export default function Home() {
  return (
    <LangProvider>
      <ScrollManager />
      <Masthead />
      <main>
        <EditorialMenu initial={menu as Menu} />
      </main>
      <EditorialFooter />
    </LangProvider>
  );
}
