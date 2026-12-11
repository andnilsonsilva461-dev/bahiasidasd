/* Dados do site: fotos, categorias e fotos que já vêm no catálogo */
window.Site={
  IMG:["imagens/cozinha-integrada.jpg", "imagens/bancada-pedra.jpg", "imagens/painel-ripado.jpg", "imagens/lavabo.jpg", "imagens/estar-refeicao.jpg", "imagens/copa-azul.jpg", "imagens/dormitorio-luminaria.jpg", "imagens/escritorio.jpg", "imagens/banheiro-nicho-led.jpg", "imagens/painel-tv-ripado.jpg", "imagens/estudo-azul.jpg", "imagens/nicho-marmore.jpg", "imagens/bancada-estante.jpg", "imagens/quarto-compacto.jpg"], /* 0 cozinha · 1 bancada · 2 painel ripado · 3 lavabo · 4 estar · 5 copa · 6 dormitório · 7 escritório */
  CATS:[["cozinhas","Cozinhas"],["salas","Salas"],["banheiros","Banheiros"],["dormitorios","Dormitórios"],["escritorios","Escritórios"]],
  HERO:[2,1,0,4,3,5],
  hidden:new Set(),
  $:(s,r=document)=>r.querySelector(s),
  $$:(s,r=document)=>[...r.querySelectorAll(s)]
};
Site.SEED=[["Cozinha & integração","cozinhas",0,"Ilha em pedra com base verde, marcenaria amadeirada e pendentes cilíndricos."],
   ["Estar & acolher","salas",4,"Painéis em madeira, canto de refeição com bancos estofados e espelho."],
   ["Texturas & luz","salas",2,"Painel liso e aparador ripado com fita de LED embutida."],
   ["Conexões naturais","cozinhas",1,"Bancada em pedra natural integrada ao estar e à marcenaria."],
   ["Pausa & bem-estar","banheiros",3,"Lavabo com painel ripado, bancada em granito e espelho com luz."],
   ["Rotina bem planejada","cozinhas",5,"Copa com armário suspenso azul, ripado de madeira e bancada em granito."],
   ["Descanso & luz","dormitorios",6,"Cabeceira estofada com iluminação indireta e luminária de parede."],
   ["Foco & ordem","escritorios",7,"Bancada em L, prateleiras suspensas com luz e gaveteiros."],
   ["Nicho & luz","banheiros",8,"Nicho em madeira com fita de LED, espelheira e bancada em granito."],
   ["Painel & vitrine","salas",9,"Painel de TV em madeira clara, rack suspenso ripado e vitrine iluminada."],
   ["Estudo em azul","escritorios",10,"Cantinho de estudo com bancada e nichos em azul e portas em madeira."],
   ["Nicho em mármore","dormitorios",11,"Nicho com painel em mármore, prateleiras de vidro, penteadeira suspensa e LED."],
   ["Bancada & estante","escritorios",12,"Bancada em madeira com cantos arredondados, tomadas embutidas e estante."],
   ["Quarto bem resolvido","dormitorios",13,"Cabeceira baixa, criados, bancada de trabalho e piso em espinha de peixe."]]
  .map(x=>({t:x[0],c:x[1],k:x[2],d:x[3],s:Site.IMG[x[2]],f:false}));
