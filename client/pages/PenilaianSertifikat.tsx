import { Layout } from "@/components/Layout";
import { DataTable, Column } from "@/components/DataTable";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/FormModal";
import { Search, Plus, Edit, Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface PenilaianData {
  id: string;
  nama: string;
  bidang: string;
  lamaMagang: string;
  nilaiAkhir: number;
  statusSertifikat: "belum" | "proses" | "terbit";
  nilaiAbsensi?: number;
  nilaiLogbook?: number;
  nilaiKeaktifan?: number;
  bobotAbsensi?: number;
  bobotLogbook?: number;
  bobotKeaktifan?: number;
}

const initialData: PenilaianData[] = [
  {
    id: "1",
    nama: "Budi Santoso",
    bidang: "Sapras",
    lamaMagang: "2 bulan",
    nilaiAkhir: 85,
    statusSertifikat: "terbit",
    nilaiAbsensi: 90,
    nilaiLogbook: 80,
    nilaiKeaktifan: 85,
    bobotAbsensi: 30,
    bobotLogbook: 40,
    bobotKeaktifan: 30,
  },
  {
    id: "2",
    nama: "Siti Nurhaliza",
    bidang: "PGTK",
    lamaMagang: "3 bulan",
    nilaiAkhir: 90,
    statusSertifikat: "terbit",
    nilaiAbsensi: 95,
    nilaiLogbook: 88,
    nilaiKeaktifan: 90,
    bobotAbsensi: 25,
    bobotLogbook: 50,
    bobotKeaktifan: 25,
  },
  {
    id: "3",
    nama: "Ahmad Hidayat",
    bidang: "Umum",
    lamaMagang: "2 bulan",
    nilaiAkhir: 78,
    statusSertifikat: "proses",
    nilaiAbsensi: 82,
    nilaiLogbook: 75,
    nilaiKeaktifan: 77,
    bobotAbsensi: 35,
    bobotLogbook: 35,
    bobotKeaktifan: 30,
  },
  {
    id: "4",
    nama: "Rina Putri",
    bidang: "Kurikulum",
    lamaMagang: "3 bulan",
    nilaiAkhir: 0,
    statusSertifikat: "belum",
    nilaiAbsensi: 0,
    nilaiLogbook: 0,
    nilaiKeaktifan: 0,
    bobotAbsensi: 30,
    bobotLogbook: 40,
    bobotKeaktifan: 30,
  },
  {
    id: "5",
    nama: "Yudi Hermawan",
    bidang: "GTK",
    lamaMagang: "2 bulan",
    nilaiAkhir: 88,
    statusSertifikat: "terbit",
    nilaiAbsensi: 88,
    nilaiLogbook: 87,
    nilaiKeaktifan: 89,
    bobotAbsensi: 30,
    bobotLogbook: 40,
    bobotKeaktifan: 30,
  },
];

const statusColors = {
  belum: { bg: "bg-gray-100 text-gray-700", badge: "bg-gray-200" },
  proses: { bg: "bg-blue-100 text-blue-700", badge: "bg-blue-200" },
  terbit: { bg: "bg-green-100 text-green-700", badge: "bg-green-200" },
};

export default function PenilaianSertifikat() {
  const [data, setData] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Semua");
  const [filteredData, setFilteredData] = useState(initialData);

  // Modal states
  const [inputNilaiModalOpen, setInputNilaiModalOpen] = useState(false);
  const [generateCertModalOpen, setGenerateCertModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PenilaianData | null>(null);
  const [nilaiInput, setNilaiInput] = useState("");

  // Weighted grading state
  const [nilaiAbsensi, setNilaiAbsensi] = useState("");
  const [nilaiLogbook, setNilaiLogbook] = useState("");
  const [nilaiKeaktifan, setNilaiKeaktifan] = useState("");
  const [bobotAbsensi, setBobotAbsensi] = useState("30");
  const [bobotLogbook, setBobotLogbook] = useState("40");
  const [bobotKeaktifan, setBobotKeaktifan] = useState("30");

  const statusOptions = ["Belum", "Proses", "Terbit", "Semua"];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    applyFilters(term, selectedStatus);
  };

  const handleStatusFilter = (status: string) => {
    setSelectedStatus(status);
    applyFilters(searchTerm, status);
  };

  const applyFilters = (term: string, status: string) => {
    let filtered = data.filter(
      (item) =>
        (item.nama.toLowerCase().includes(term) ||
          item.bidang.toLowerCase().includes(term)) &&
        (status === "Semua" || item.statusSertifikat === status.toLowerCase()),
    );
    setFilteredData(filtered);
  };

  const openInputNilaiModal = (item: PenilaianData) => {
    setSelectedItem(item);
    setNilaiInput(item.nilaiAkhir > 0 ? item.nilaiAkhir.toString() : "");
    setNilaiAbsensi(item.nilaiAbsensi ? item.nilaiAbsensi.toString() : "");
    setNilaiLogbook(item.nilaiLogbook ? item.nilaiLogbook.toString() : "");
    setNilaiKeaktifan(
      item.nilaiKeaktifan ? item.nilaiKeaktifan.toString() : "",
    );
    setBobotAbsensi((item.bobotAbsensi || 30).toString());
    setBobotLogbook((item.bobotLogbook || 40).toString());
    setBobotKeaktifan((item.bobotKeaktifan || 30).toString());
    setInputNilaiModalOpen(true);
  };

  const openGenerateCertModal = (item: PenilaianData) => {
    setSelectedItem(item);
    setGenerateCertModalOpen(true);
  };

  const calculateFinalScore = (
    abs: number,
    log: number,
    akt: number,
    bAbs: number,
    bLog: number,
    bAkt: number,
  ): number => {
    const totalBobot = bAbs + bLog + bAkt;
    if (totalBobot === 0) return 0;

    const finalScore =
      (abs * (bAbs / 100) + log * (bLog / 100) + akt * (bAkt / 100)) /
      (totalBobot / 100);
    return Math.round(finalScore * 100) / 100;
  };

  const handleSaveNilai = () => {
    // Validate bobot first
    const bAbs = parseFloat(bobotAbsensi) || 0;
    const bLog = parseFloat(bobotLogbook) || 0;
    const bAkt = parseFloat(bobotKeaktifan) || 0;
    const totalBobot = bAbs + bLog + bAkt;

    if (totalBobot !== 100) {
      toast.error(`Jumlah bobot harus 100%. Saat ini: ${totalBobot}%`);
      return;
    }

    // Check if using weighted grading
    const hasWeightedGrades =
      nilaiAbsensi !== "" || nilaiLogbook !== "" || nilaiKeaktifan !== "";

    if (hasWeightedGrades) {
      // Validate weighted grades
      if (!nilaiAbsensi || !nilaiLogbook || !nilaiKeaktifan) {
        toast.error(
          "Masukkan semua nilai komponen (absensi, logbook, keaktifan)",
        );
        return;
      }

      const abs = parseFloat(nilaiAbsensi);
      const log = parseFloat(nilaiLogbook);
      const akt = parseFloat(nilaiKeaktifan);

      if (isNaN(abs) || isNaN(log) || isNaN(akt)) {
        toast.error("Nilai harus berupa angka");
        return;
      }

      if (
        abs < 0 ||
        abs > 100 ||
        log < 0 ||
        log > 100 ||
        akt < 0 ||
        akt > 100
      ) {
        toast.error("Semua nilai harus antara 0-100");
        return;
      }

      if (selectedItem) {
        const finalScore = calculateFinalScore(abs, log, akt, bAbs, bLog, bAkt);
        const updated = data.map((item) =>
          item.id === selectedItem.id
            ? {
                ...item,
                nilaiAkhir: finalScore,
                nilaiAbsensi: abs,
                nilaiLogbook: log,
                nilaiKeaktifan: akt,
                bobotAbsensi: bAbs,
                bobotLogbook: bLog,
                bobotKeaktifan: bAkt,
              }
            : item,
        );
        setData(updated);
        setFilteredData(
          filteredData.map((item) =>
            item.id === selectedItem.id
              ? {
                  ...item,
                  nilaiAkhir: finalScore,
                  nilaiAbsensi: abs,
                  nilaiLogbook: log,
                  nilaiKeaktifan: akt,
                  bobotAbsensi: bAbs,
                  bobotLogbook: bLog,
                  bobotKeaktifan: bAkt,
                }
              : item,
          ),
        );
        toast.success(
          `✓ Nilai ${selectedItem.nama} berhasil disimpan\nNilai Akhir: ${finalScore}`,
        );
        setInputNilaiModalOpen(false);
      }
    } else {
      // Simple grade input
      if (!nilaiInput || isNaN(parseFloat(nilaiInput))) {
        toast.error("Masukkan nilai yang valid (angka 0-100)");
        return;
      }

      const nilai = parseFloat(nilaiInput);
      if (nilai < 0 || nilai > 100) {
        toast.error("Nilai harus antara 0-100");
        return;
      }

      if (selectedItem) {
        const updated = data.map((item) =>
          item.id === selectedItem.id ? { ...item, nilaiAkhir: nilai } : item,
        );
        setData(updated);
        setFilteredData(
          filteredData.map((item) =>
            item.id === selectedItem.id ? { ...item, nilaiAkhir: nilai } : item,
          ),
        );
        toast.success(
          `✓ Nilai ${selectedItem.nama} berhasil disimpan: ${nilai}`,
        );
        setInputNilaiModalOpen(false);
      }
    }
  };

  const handleGenerateCertificate = () => {
    if (selectedItem) {
      const updated = data.map((item) =>
        item.id === selectedItem.id
          ? { ...item, statusSertifikat: "proses" as const }
          : item,
      );
      setData(updated);
      setFilteredData(
        filteredData.map((item) =>
          item.id === selectedItem.id
            ? { ...item, statusSertifikat: "proses" as const }
            : item,
        ),
      );
      toast.success(`✓ Sertifikat ${selectedItem.nama} sedang diproses...`);

      setTimeout(() => {
        const finalUpdated = data.map((item) =>
          item.id === selectedItem.id
            ? { ...item, statusSertifikat: "terbit" as const }
            : item,
        );
        setData(finalUpdated);
        setFilteredData(
          filteredData.map((item) =>
            item.id === selectedItem.id
              ? { ...item, statusSertifikat: "terbit" as const }
              : item,
          ),
        );
        toast.success(`✓ Sertifikat ${selectedItem.nama} berhasil digenerate`);
      }, 2000);

      setGenerateCertModalOpen(false);
    }
  };

  const handleDownloadCert = (nama: string) => {
    toast.success(`✓ Sertifikat ${nama} berhasil diunduh`);
  };

  const columns: Column<PenilaianData>[] = [
    {
      key: "nama",
      label: "Nama Mahasiswa",
      sortable: true,
    },
    {
      key: "bidang",
      label: "Bidang",
      sortable: true,
    },
    {
      key: "lamaMagang",
      label: "Lama Magang",
    },
    {
      key: "nilaiAkhir",
      label: "Nilai Akhir",
      render: (value) => (
        <span
          className={`font-semibold ${value === 0 ? "text-gray-400" : "text-gray-900"}`}
        >
          {value === 0 ? "-" : value}
        </span>
      ),
    },
    {
      key: "statusSertifikat",
      label: "Status Sertifikat",
      render: (value) => (
        <Badge
          className={statusColors[value as keyof typeof statusColors].badge}
        >
          {value === "belum"
            ? "Belum"
            : value === "proses"
              ? "Dalam Proses"
              : "Terbit"}
        </Badge>
      ),
    },
    {
      key: "id",
      label: "Aksi",
      sortable: false,
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => openInputNilaiModal(row)}
            className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            title="Input Nilai"
          >
            <Edit className="w-4 h-4" />
          </button>
          {row.statusSertifikat !== "belum" && row.nilaiAkhir > 0 && (
            <>
              {row.statusSertifikat === "belum" ? (
                <button
                  onClick={() => openGenerateCertModal(row)}
                  className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Generate Sertifikat"
                >
                  <Plus className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => handleDownloadCert(row.nama)}
                  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Unduh Sertifikat"
                >
                  <Download className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      ),
    },
  ];

  const totalSelesai = data.length;
  const totalSertifikat = data.filter(
    (x) => x.statusSertifikat === "terbit",
  ).length;
  const rataRataNilai =
    Math.round(
      data
        .filter((x) => x.nilaiAkhir > 0)
        .reduce((sum, x) => sum + x.nilaiAkhir, 0) /
        data.filter((x) => x.nilaiAkhir > 0).length,
    ) || 0;

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Penilaian & Sertifikat
            </h1>
            <p className="text-gray-600 mt-2">
              Kelola penilaian mahasiswa dan penerbitan sertifikat
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-0 shadow-sm">
            <p className="text-sm font-medium text-gray-600">
              Total Mahasiswa Selesai
            </p>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {totalSelesai}
            </p>
          </Card>
          <Card className="p-6 border-0 shadow-sm">
            <p className="text-sm font-medium text-gray-600">
              Sertifikat Terbit
            </p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {totalSertifikat}
            </p>
          </Card>
          <Card className="p-6 border-0 shadow-sm">
            <p className="text-sm font-medium text-gray-600">Rata-Rata Nilai</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {rataRataNilai}
            </p>
          </Card>
        </div>

        <Card className="p-6 border-0 shadow-sm">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cari Mahasiswa
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan nama atau bidang..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter Status Sertifikat
              </label>
              <div className="flex flex-wrap gap-2">
                {statusOptions.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedStatus === status
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-4 text-sm text-gray-600">
            Menampilkan {filteredData.length} mahasiswa
          </div>

          <DataTable columns={columns} data={filteredData} keyField="id" />
        </Card>
      </div>

      {/* Input Nilai Modal */}
      <FormModal
        open={inputNilaiModalOpen}
        onOpenChange={setInputNilaiModalOpen}
        title={`Input Nilai: ${selectedItem?.nama}`}
        submitLabel="Simpan Nilai"
        onSubmit={handleSaveNilai}
      >
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <div>
            <p className="text-sm text-gray-600 mb-2">Mahasiswa</p>
            <p className="font-medium text-gray-900">{selectedItem?.nama}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Bidang</p>
            <p className="font-medium text-gray-900">{selectedItem?.bidang}</p>
          </div>

          {/* Weighted Grading Section */}
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Nilai Komponen (Penilaian Berbobot)
            </p>

            {/* Nilai Absensi */}
            <div className="mb-3">
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Nilai Absensi (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={nilaiAbsensi}
                onChange={(e) => setNilaiAbsensi(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Nilai Logbook */}
            <div className="mb-3">
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Nilai Logbook (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={nilaiLogbook}
                onChange={(e) => setNilaiLogbook(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Nilai Keaktifan */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Nilai Keaktifan (0-100)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={nilaiKeaktifan}
                onChange={(e) => setNilaiKeaktifan(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Bobot Section */}
            <div className="border-t border-gray-200 pt-3 mt-3">
              <p className="text-xs font-medium text-gray-600 mb-2">
                Atur Bobot (%)
              </p>

              <div className="grid grid-cols-3 gap-2 mb-2">
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Bobot Absensi
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={bobotAbsensi}
                    onChange={(e) => setBobotAbsensi(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-red-600"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Bobot Logbook
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={bobotLogbook}
                    onChange={(e) => setBobotLogbook(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-red-600"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-600 block mb-1">
                    Bobot Keaktifan
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={bobotKeaktifan}
                    onChange={(e) => setBobotKeaktifan(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-red-600"
                  />
                </div>
              </div>

              <p className="text-xs text-gray-600">
                Total:{" "}
                {(parseFloat(bobotAbsensi) || 0) +
                  (parseFloat(bobotLogbook) || 0) +
                  (parseFloat(bobotKeaktifan) || 0)}
                %
              </p>
            </div>

            {/* Preview Nilai Akhir */}
            {nilaiAbsensi && nilaiLogbook && nilaiKeaktifan && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-xs text-gray-600 mb-1">
                  Preview Nilai Akhir:
                </p>
                <p className="text-lg font-bold text-blue-600">
                  {calculateFinalScore(
                    parseFloat(nilaiAbsensi) || 0,
                    parseFloat(nilaiLogbook) || 0,
                    parseFloat(nilaiKeaktifan) || 0,
                    parseFloat(bobotAbsensi) || 0,
                    parseFloat(bobotLogbook) || 0,
                    parseFloat(bobotKeaktifan) || 0,
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Alternative: Simple Nilai Akhir */}
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Atau Input Nilai Akhir Langsung
            </p>
            <input
              type="number"
              min="0"
              max="100"
              value={nilaiInput}
              onChange={(e) => setNilaiInput(e.target.value)}
              placeholder="Masukkan nilai akhir (0-100)"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
            />
            <p className="text-xs text-gray-500 mt-1">
              Gunakan salah satu: nilai komponen berbobot ATAU nilai akhir
              langsung
            </p>
          </div>
        </div>
      </FormModal>

      {/* Generate Certificate Modal */}
      <FormModal
        open={generateCertModalOpen}
        onOpenChange={setGenerateCertModalOpen}
        title="Generate Sertifikat"
        submitLabel="Generate Sertifikat"
        onSubmit={handleGenerateCertificate}
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Apakah Anda yakin ingin membuat sertifikat untuk mahasiswa berikut?
          </p>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm font-medium text-gray-700">
              {selectedItem?.nama}
            </p>
            <p className="text-sm text-gray-600">
              Bidang: {selectedItem?.bidang}
            </p>
            <p className="text-sm text-gray-600">
              Nilai: {selectedItem?.nilaiAkhir}
            </p>
          </div>
        </div>
      </FormModal>
    </Layout>
  );
}
