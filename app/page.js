import Confete from "./confete";

async function buscarTotalDeConteudos() {
  const resposta = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
    { next: { revalidate: 60 } },
  );
  return Number(resposta.headers.get("x-pagination-total-rows"));
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Home quebrada</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {total.toLocaleString("pt-BR")} conteúdos publicados no TabNews
      </p>
      <a href="https://www.tabnews.com.br">Acessar o TabNews oficial</a>
    </main>
  );
}
