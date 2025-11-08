export default function soal1() {
  return (
    <main className="bg-[#1E1E2E] overflow-hidden relative w-full min-h-screen flex flex-col">
      {/* Bagian Atas */}
      <div className="flex justify-between relative z-20">
        <div className="w-[250px] h-[250px] bg-[#FAB387] max-md:w-20 max-md:h-20 relative">
          <div className="rounded-full bg-[#CBA6F7] w-[150px] h-[150px] max-md:w-10 max-md:h-10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="bg-[#FAB387] w-[150px] h-[150px] max-md:w-10 max-md:h-10"></div>
        <div className="bg-[#FAB387] w-[250px] h-[250px] max-md:w-20 max-md:h-20"></div>
      </div>

      {/* Bagian tengah */}
      <div className="flex-1 flex justify-center items-center relative">
        <div className="flex flex-col items-center gap-5">
          <div className="flex flex-wrap gap-5 max-md:flex-col">
            <div className="bg-[#FAB387] w-[150px] h-[150px] max-md:w-20 max-md:h-20"></div>
            <div className="bg-[#FAB387] w-[150px] h-[150px] max-md:w-20 max-md:h-20"></div>
            <div className="bg-[#FAB387] w-[150px] h-[150px] max-md:w-20 max-md:h-20"></div>
          </div>
          <div className="flex flex-wrap gap-5 max-md:flex-col">
            <div className="bg-[#FAB387] w-[150px] h-[150px] max-md:w-20 max-md:h-20"></div>
            <div className="bg-[#FAB387] w-[150px] h-[150px] max-md:w-20 max-md:h-20"></div>
          </div>
        </div>
      </div>

      {/* Bagian bawah */}
      <div className="flex justify-between items-end relative">
        <div className="w-[250px] h-[250px] bg-[#FAB387] max-md:w-20 max-md:h-20"></div>
        <div className="w-[150px] h-[150px] bg-[#FAB387] max-md:w-10 max-md:h-10"></div>
        <div className="w-[250px] h-[250px] bg-[#FAB387] max-md:w-20 max-md:h-20"></div>
      </div>

      {/* Garis Kiri Biru tua */}
      <div className="bg-[#11111B] h-full w-[125px] absolute left-0 top-0 max-md:w-10 z-10"></div>
    </main>
  );
}
