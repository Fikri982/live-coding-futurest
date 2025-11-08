export default function soal1() {
  return (
    <main className="bg-[#0178D3] overflow-hidden relative w-full min-h-screen">
      <div className="rounded-full bg-[#FFD000] w-[400px] h-[400px] absolute  right-[21px] top-[21px]"></div>

      <div className="absolute bottom-0 left-0 right-0 h-[60vh]">
        <svg
          viewBox="0 0 1200 400"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,250 Q100,50 200,250 Q300,50 400,250 Q500,50 600,250 Q700,50 800,250 Q900,50 1000,250 Q1100,50 1200,250 L1200,400 L0,400 Z"
            fill="white"
          />
        </svg>
      </div>

      <div className="absolute bottom-[25vh] left-1/2 transform -translate-x-1/2 w-[888px] h-[61px] bg-[#7D4C08]"></div>
    </main>
  );
}
