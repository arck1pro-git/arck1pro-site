// Depoimentos em vídeo dos investidores, usados na home e na /superlive.
//
// Os vídeos saem do Drive (Marketing › 7. Conteudos › 4. Depoimentos),
// reduzidos para 540x960 em public/superlive/{id}.mp4, com a capa em
// public/superlive/{id}.jpg.

export type Depoimento = {
  id: string;
  nome: string;
  contexto: string;
  frase: string;
};

export const DEPOIMENTOS: Depoimento[] = [
  {
    id: "douglas",
    nome: "Douglas",
    contexto: "Sorocaba, SP · visitou o escritório em Porto Belo",
    frase:
      "Eu investia na bolsa, mas não tinha previsibilidade, transparência e solidez. A melhor coisa que eu fiz na minha vida até agora.",
  },
  {
    id: "jose-filho",
    nome: "José Guilherme Filho",
    contexto: "Investidor e cliente do empreendimento",
    frase:
      "É extremamente transparente. A gente consegue entender o que está acontecendo momento a momento.",
  },
  {
    id: "valdemar",
    nome: "Valdemar Pasquali",
    contexto: "Depoimento em áudio",
    frase:
      "Meu jurídico analisou tudo e concluímos a negociação pela seriedade que eu vi em toda a equipe.",
  },
  {
    id: "jose-silva",
    nome: "José Guilherme Silva",
    contexto: "Veio a Porto Belo conhecer o empreendimento",
    frase:
      "Com o tempo a gente vai conhecendo vocês e vai vendo que o negócio é real mesmo.",
  },
  {
    id: "jose-filho-live",
    nome: "Guilherme Filho",
    contexto: "Depoimento numa das lives",
    frase:
      "Eu me sinto parte do negócio. E se eu sou parte, quero que ele evolua e realmente aconteça.",
  },
];
