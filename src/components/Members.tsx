import imageOne from "@/assets/imagens pastor-alemão/CBPA.png";
import imagetwo from "@/assets/imagens pastor-alemão/criador-blindado.png";

export default function Members() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 mb-16 p-3 w-full">
      <h1 className="section-heading">Membros</h1>
      {/* O container pai precisa de min-w-0 para gerenciar corretamente o encolhimento dos filhos */}
      <div className="grid grid-cols-1 items-center justify-center md:flex md:flex-nowrap gap-4 md:gap-8 w-full max-w-6xl min-w-0">
        
        <img
          src="favicon.png"
          alt="Logotipo"
          className="max-h-40 md:max-h-60 rounded-full mx-auto min-w-0 object-contain flex-shrink"
        />
        
        <img
          src={imageOne}
          alt="CBPA"
          className="w-full md:max-w-3xl rounded-2xl object-cover min-w-0 flex-shrink h-auto "
        />
        
        <img
          src={imagetwo}
          alt="Criador blindado"
          className="max-h-40 md:max-h-60 rounded-full min-w-0 mx-auto object-contain flex-shrink"
        />
        
      </div>
    </div>
  );
}
