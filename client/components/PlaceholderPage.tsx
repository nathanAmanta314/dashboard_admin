import { Layout } from "./Layout";
import { AlertCircle } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function PlaceholderPage({
  title,
  description,
  icon = <AlertCircle className="w-12 h-12" />,
}: PlaceholderPageProps) {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="text-center">
          <div className="flex justify-center mb-4 text-gray-400">{icon}</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600 max-w-md">{description}</p>
          <p className="text-sm text-gray-500 mt-6">
            Lanjutkan chat untuk mengisi halaman ini dengan konten yang sesuai
          </p>
        </div>
      </div>
    </Layout>
  );
}
