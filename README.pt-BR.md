# ara1945 · Northeast Brazil Flavors Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Acarajé, baião e ingredientes do sertão, escalados num caderno de panela de barro.**

## O que faz

Escala sete clássicos do Nordeste (acarajé, baião de dois, carne de sol, vatapá, moqueca baiana, cuscuz nordestino e escondidinho) para qualquer número de porções, ajusta a pimenta malagueta de 0 a 5 e mostra gramas por ingrediente, peso total, tamanho da panela e alertas honestos sobre dendê e camarão seco.

## Demo (determinística, offline)

```bash
./bin/ara1945 demo
./bin/ara1945 plate exemplo/plate.json
```

```json
{
  "dish": "baiao_de_dois",
  "region": "Ceará / sertão",
  "servings": 6,
  "ingredients_g": {
    "rice": 420,
    "cowpea_beans": 330,
    "queijo_coalho": 210,
    "carne_de_sol": 270,
    "butter": 60,
    "coriander": 24,
    "onion": 120,
    "garlic": 18,
    "tomato": 96
  },
  "pepper_g": 7.2,
  "total_g": 1548,
  "pot_l": 2.5,
  "time_min": 55,
  "warnings": []
}
```

![Screenshot](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1945 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1945 serve        # http://127.0.0.1:19450
./bin/ara1945 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1945","porta":19450}` — checagem de saúde |
| `GET /api/demo` | resultado demo determinístico |
| `POST /api/plate` | cálculo principal, corpo JSON como `exemplo/plate.json` |

## Testes

```bash
make check
```

Os testes cobrem cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES, seletor, localStorage) e os três READMEs.

## Privacidade

Tudo roda localmente em 127.0.0.1 com zero dependências: sem chamadas de rede, sem telemetria, sem conta. Suas entradas nunca saem da sua máquina.

## Limites honestos

Um caderno de cozinha com proporções aproximadas. Não substitui cozinheiros locais, orientação sobre alergias nem segurança alimentar; confira alergia a camarão e amendoim antes de servir.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx · Comida, Sabor & Origens).
