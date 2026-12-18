# ara1945 · Northeast Brazil Flavors Notebook

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Acarajé, baião e ingredientes del sertão, escalados en un cuaderno de olla de barro.**

## Qué hace

Escala siete clásicos del Nordeste brasileño (acarajé, baião de dois, carne de sol, vatapá, moqueca baiana, cuscuz nordestino y escondidinho) a cualquier número de porciones, ajusta el picante malagueta de 0 a 5 e informa gramos por ingrediente, peso total, tamaño de olla y avisos honestos sobre aceite de palma y camarón seco.

## Demo (determinística, sin conexión)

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

Gráfico generado por la propia herramienta (`./bin/ara1945 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1945 serve        # http://127.0.0.1:19450
./bin/ara1945 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1945","porta":19450}` — revisión de salud |
| `GET /api/demo` | resultado demo determinístico |
| `POST /api/plate` | cálculo principal, cuerpo JSON como `exemplo/plate.json` |

## Pruebas

```bash
make check
```

Las pruebas cubren cálculos del núcleo, validación, determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES, selector, localStorage) y los tres README.

## Privacidad

Todo corre localmente en 127.0.0.1 con cero dependencias: sin llamadas de red, sin telemetría, sin cuenta. Tus entradas nunca salen de tu máquina.

## Límites honestos

Un cuaderno de cocina con proporciones aproximadas. No reemplaza a cocineros locales, consejo sobre alergias ni seguridad alimentaria; revisa alergias a camarón y maní antes de servir.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx · Comida, Sabor y Orígenes).
