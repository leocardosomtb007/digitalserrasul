# Guia de Contribuição — Super Operário

Obrigado pelo interesse em contribuir! Este documento orienta como colaborar com o projeto.

---

## Estrutura do Código (`index.html`)

O jogo inteiro está em um único arquivo HTML. O JavaScript está dividido nas seguintes seções (use `Ctrl+F` para navegar):

| Marcador | Conteúdo |
|----------|----------|
| `//==== BASE ====` | Constantes, canvas, utilitários |
| `//==== AUDIO ====` | Web Audio API, SFX, música chiptune |
| `//==== SPRITES ====` | Pixel art via `makeSprite()` |
| `//==== TILES ====` | Enum de tiles e renderização |
| `//==== LEVEL ====` | `buildLevel()` e funções auxiliares |
| `//==== PHYSICS ====` | `playerPhysics(dt)` e colisões AABB |
| `//==== ENEMIES ====` | IA de cone e barril |
| `//==== BACKGROUND ====` | Camadas parallax S11D |
| `//==== DRAW ====` | Pipeline de renderização |
| `//==== STATES ====` | Máquina de estados |
| `//==== LOOP ====` | Game loop fixed-timestep |
| `//==== BOOT ====` | Inicialização |

---

## Como Adicionar um Novo Inimigo

1. Crie os sprites em `//==== SPRITES ====` usando `makeSprite(map, pal)`
2. Adicione a lógica de IA na seção `//==== ENEMIES ====`
3. Coloque instâncias no nível em `buildLevel()` com `bEnemy(x, y, 'tipo')`
4. Adicione colisão no loop de update

## Como Adicionar um Novo Tile

1. Adicione a constante no enum `T` (ex: `LADDER: 10`)
2. Adicione o caso de renderização em `drawTile(t, x, y)`
3. Adicione lógica de colisão especial se necessário em `playerPhysics(dt)`
4. Use o tile em `buildLevel()`

## Como Modificar a Física

Os parâmetros de física estão em `playerPhysics(dt)` como constantes locais:
```javascript
const ACC = 1150, FRI = 1500, MAXV = 205;
const JFORCE = -545;
const GHOLD = 1050, GREL = 2050;
```

---

## Convenções de Código

- Constantes em `MAIÚSCULAS`
- Variáveis de estado em `camelCase`
- Sprites armazenados no objeto global `SPR` (direita) e `SPRL` (esquerda/espelhado)
- Coordenadas do jogo em pixels lógicos (640×360); a escala 2× é aplicada só no `draw()`
- `TS = 32` — tamanho de cada tile em pixels lógicos

## Paleta de Cores do Personagem

```javascript
const PAL_OPERARIO = {
  H: '#F5C52E',  // capacete amarelo
  O: '#F47A22',  // colete laranja
  B: '#1F4D7A',  // calça azul
  N: '#5A321B',  // bota marrom
  K: '#1A1A1A',  // contorno escuro
  S: '#E8C490',  // pele
  W: '#FFFFFF',  // transparente / branco
};
```

---

## Pull Requests

1. Fork o repositório
2. Crie uma branch: `git checkout -b feature/nome-da-feature`
3. Faça as alterações e teste no navegador
4. Abra um Pull Request descrevendo o que foi mudado e por quê

## Reportar Bugs

Abra uma **Issue** com:
- Navegador e versão
- Passos para reproduzir
- Comportamento esperado vs. observado
- Screenshot ou gravação de tela (se possível)
