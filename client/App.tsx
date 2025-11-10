import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Pendaftaran from "./pages/Pendaftaran";
import MahasiswaAktif from "./pages/MahasiswaAktif";
import PIC from "./pages/PIC";
import Absensi from "./pages/Absensi";
import Logbook from "./pages/Logbook";
import PenilaianSertifikat from "./pages/PenilaianSertifikat";
import Pengumuman from "./pages/Pengumuman";
import Pengaturan from "./pages/Pengaturan";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/pendaftaran" element={<Pendaftaran />} />
            <Route path="/mahasiswa-aktif" element={<MahasiswaAktif />} />
            <Route path="/pic" element={<PIC />} />
            <Route path="/absensi" element={<Absensi />} />
            <Route path="/logbook" element={<Logbook />} />
            <Route
              path="/penilaian-sertifikat"
              element={<PenilaianSertifikat />}
            />
            <Route path="/pengumuman" element={<Pengumuman />} />
            <Route path="/pengaturan" element={<Pengaturan />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
