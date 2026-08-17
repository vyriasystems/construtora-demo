export const site = {
  name: "VÓRTICE",
  legal: "VÓRTICE Empreendimentos",
  building: "Vórtice Alto da Serra",
  city: "Senador Canedo",
  state: "Goiás",
  phoneDisplay: "(62) 99999-0000",
  phoneHref: "tel:+5562999990000",
  whatsappHref:
    "https://wa.me/5562999990000?text=" +
    encodeURIComponent("Olá, tenho interesse no Vórtice Alto da Serra."),
  mapsQuery: "Senador Canedo, Goiás",
  mapsEmbed:
    "https://maps.google.com/maps?q=Senador%20Canedo%2C%20Goi%C3%A1s&z=14&output=embed",
};

export const nav = [
  { id: "hero", label: "Início" },
  { id: "manifesto", label: "Manifesto" },
  { id: "empreendimento", label: "O prédio" },
  { id: "plantas", label: "Plantas" },
  { id: "lazer", label: "Lazer" },
  { id: "localizacao", label: "Localização" },
  { id: "galeria", label: "Galeria" },
  { id: "contato", label: "Contato" },
] as const;

export const stats = [
  { value: "120", label: "famílias" },
  { value: "18", label: "pavimentos" },
  { value: "4", label: "plantas exclusivas" },
] as const;

export const specs = [
  { label: "Localização", value: "Alto da Serra, Senador Canedo" },
  { label: "Unidades", value: "120 apartamentos" },
  { label: "Torre", value: "18 pavimentos + cobertura" },
  { label: "Pé-direito", value: "2,80 m nas unidades tipo" },
  { label: "Vagas", value: "Até 4 por unidade" },
  { label: "Entrega", value: "Previsão 2028" },
] as const;

export const plants = [
  {
    id: "3-suites",
    tab: "3 suítes",
    name: "Tipo A — 3 suítes",
    area: "98 m²",
    parking: "2 vagas",
    rooms: "Sala integrada, varanda gourmet, lavabo",
    note: "Planta pensada para o entardecer: living e varanda voltados ao horizonte da serra.",
  },
  {
    id: "4-suites",
    tab: "4 suítes",
    name: "Tipo B — 4 suítes",
    area: "142 m²",
    parking: "3 vagas",
    rooms: "Living em L, escritório, copa e varanda linear",
    note: "Circulação privada para as suítes e uma suíte master com closet e banho em ilha.",
  },
  {
    id: "cobertura",
    tab: "Cobertura duplex",
    name: "Cobertura duplex",
    area: "268 m²",
    parking: "4 vagas",
    rooms: "Dois pavimentos, rooftop privado e piscina",
    note: "Térreo social e íntimo no superior, com rooftop aberto para a linha do horizonte.",
  },
] as const;

export const amenities = [
  { id: "piscina", title: "Piscina infinita", copy: "Borda infinita voltada à serra, deck em madeira e iluminação submersa." },
  { id: "academia", title: "Academia", copy: "Equipamentos de alto desempenho com vista e ventilação cruzada." },
  { id: "coworking", title: "Coworking", copy: "Salas silenciosas, cabines e fibra dedicada para quem trabalha em casa." },
  { id: "pet", title: "Espaço pet", copy: "Pet place gramado, lavagem e acesso independente pelo térreo." },
  { id: "salao", title: "Salão de festas", copy: "Dois salões com copa gourmet e abertura para o jardim." },
  { id: "kids", title: "Brinquedoteca", copy: "Espaço infantil climatizado, com supervisão e piso de impacto." },
  { id: "seguranca", title: "Segurança 24h", copy: "Portaria presencial, CFTV e controle de acesso por biometria." },
] as const;

export const nearby = [
  { time: "5 min", place: "Centro de Senador Canedo" },
  { time: "8 min", place: "Futuro polo Made In Senador Canedo" },
  { time: "12 min", place: "Acesso à BR-153" },
  { time: "25 min", place: "Goiânia — setor Bueno" },
] as const;

export const gallery = [
  { src: "/images/galeria/fachada.jpg", alt: "Fachada do Vórtice Alto da Serra ao entardecer", span: "wide" },
  { src: "/images/galeria/lobby.jpg", alt: "Lobby de dupla altura com pedra e bronze", span: "tall" },
  { src: "/images/galeria/living.jpg", alt: "Living integrado com varanda gourmet", span: "square" },
  { src: "/images/galeria/piscina.jpg", alt: "Piscina infinita e deck ao entardecer", span: "wide" },
  { src: "/images/galeria/suite.jpg", alt: "Suíte master com vista para a serra", span: "square" },
  { src: "/images/galeria/aerea.jpg", alt: "Vista aérea do empreendimento em Senador Canedo", span: "wide" },
] as const;
