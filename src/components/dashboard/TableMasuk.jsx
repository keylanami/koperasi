export default function TableMasuk() {
  const data = [
    {
      id: "chp07",
      nama: "Choco Pie Cheese",
      stock: "20/50",
      kategori: "Makanan",
      supplier: "PT. Indofood",
      waktu: "8/6 10:48",
    },
    {
      id: "myk07",
      nama: "Minyak Bimoli",
      stock: "10/100",
      kategori: "Bahan Dapur",
      supplier: "PT. Indofood",
      waktu: "8/6 10:48",
    },
    {
      id: "emn07",
      nama: "Emina Facial Wash",
      stock: "15/100",
      kategori: "Kosmetik",
      supplier: "PT. Indofood",
      waktu: "8/6 10:48",
    },
  ];

  return (
    <main className="flex-1 p-6 bg-white shadow font-sans text-gray-700">
      <h2 className="text-xl font-semibold mb-4">Rincian Barang Tersedia</h2>

      <div className="overflow-x-auto overflow-y-scroll h-120 border rounded-2xl">
        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-gray-50 border-b sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-500 border-r">ID</th>
              <th className="px-4 py-3 font-medium text-gray-500 border-r">NAMA BARANG</th>
              <th className="px-4 py-3 font-medium text-gray-500 border-r">STOCK</th>
              <th className="px-4 py-3 font-medium text-gray-500 border-r">KATEGORI</th>
              <th className="px-4 py-3 font-medium text-gray-500 border-r">SUPPLIER</th>
              <th className="px-4 py-3 font-medium text-gray-500 border-r">WAKTU MASUK</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3">{row.id}</td>
                <td className="px-4 py-3">{row.nama}</td>
                <td className="px-4 py-3 font-bold">{row.stock}</td>
                <td className="px-4 py-3">{row.kategori}</td>
                <td className="px-4 py-3">{row.supplier}</td>
                <td className="px-4 py-3">{row.waktu}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
