import { spawn } from "node:child_process";
import { once } from "node:events";
import { afterAll, beforeAll, expect, test } from "vitest";

let servidor;
let url;

beforeAll(async () => {
  // A porta 0 faz o sistema escolher uma porta livre.
  servidor = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", "0"],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );

  url = await new Promise((resolve, reject) => {
    let saida = "";
    servidor.stdout.on("data", (dados) => {
      saida += dados;
      const endereco = saida.match(/http:\/\/localhost:\d+/);
      if (endereco) resolve(endereco[0]);
    });
    servidor.once("error", reject);
    servidor.once("exit", () =>
      reject(new Error(`O servidor não iniciou:\n${saida}`)),
    );
  });
});

afterAll(async () => {
  if (servidor.exitCode !== null) return;
  servidor.kill();
  await once(servidor, "exit");
});

test('a home retorna 200 e mostra "Em construção"', async () => {
  const resposta = await fetch(url);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toMatch(/<h1[^>]*>Em construção<\/h1>/i);
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
