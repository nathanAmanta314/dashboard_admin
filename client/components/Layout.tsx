import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="flex-1 pt-16 overflow-y-auto">
          <div className="p-6">{children}</div>
        </main>
        <footer className="px-6 py-4 bg-white border-t border-gray-200 text-center text-sm text-gray-600">
          Dinas Pendidikan Kabupaten Banyumas © 2025
        </footer>
      </div>
    </div>
  );
}
