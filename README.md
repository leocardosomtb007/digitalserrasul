# 🚧 Super Operário

> **Jogo de plataforma 2D estilo Mario** ambientado no canteiro de obras da **Vale S11D Eliezer Batista — Área da Usina**, com personagem operário usando EPI completo.

[![Jogar agora](https://img.shields.io/badge/Jogar%20Agora-Abrir%20no%20Navegador-F7C600?style=for-the-badge&logo=html5&logoColor=1A1A1A)](./index.html)
[![Versão](https://img.shields.io/badge/Versão-1.0.0-F47A22?style=for-the-badge)]()
[![Tecnologia](https://img.shields.io/badge/Tecnologia-HTML5%20Canvas-1F4D7A?style=for-the-badge)]()

---

## 🎮 Sobre o Jogo

**Super Operário** é um side-scroller de plataforma construído 100% em HTML5 Canvas, sem dependências externas nem bibliotecas. O personagem principal é um operário da construção civil equipado com capacete amarelo, colete laranja e botas — representando a cultura de segurança do trabalho.

O cenário é inspirado fielmente no **Projeto S11D Eliezer Batista** da Vale, localizado no Pará, com:

- Floresta amazônica no horizonte distante
- Usina de beneficiamento de minério de ferro
- Pátio de estocagem com empilhadeiras-recuperadoras em verde Vale
- Correias transportadoras em cavaletes
- Névoa avermelhada característica do minério

---

## 🕹️ Controles

| Tecla | Ação |
|-------|------|
| `←` `→` | Mover o operário |
| `ESPAÇO` | Pular (segure para pular mais alto) |
| `P` | Pausar / Retomar |
| `M` | Ligar / Desligar som |
| `ENTER` | Confirmar / Avançar telas |

---

## 🏗️ Mecânicas

- **Pular em inimigos** (cones e barris) para derrotá-los — chain stomp dá pontuação dobrada
- **Coletar parafusos** — 30 parafusos = capacete extra (1UP)
- **Capacetes extras** — começe com 3 vidas
- **Checkpoint** no meio do nível — ativa ao passar
- **Timer** — fique de olho no cronômetro! Fica vermelho abaixo de 60s
- **Coyote time** — ainda pode pular por 0,1s após sair de uma plataforma
- **Jump buffer** — o pulo é registrado 0,12s antes de tocar o chão

### Inimigos

| Sprite | Nome | Comportamento |
|--------|------|---------------|
| Cone laranja | Cone de Obra | Patrulha e reverte na borda |
| Barril marrom | Barril | Rola e rebate nas paredes |

---

## 🛠️ Tecnologias

| Recurso | Solução |
|---------|---------|
| Renderização | HTML5 Canvas 2D API |
| Sprites | Pixel art gerado via `makeSprite()` em runtime |
| Áudio | Web Audio API — chiptune sequenciador 8 notas |
| Loop | Fixed-timestep 120Hz com acumulador |
| Colisão | AABB com passes separados X / Y |
| Parallax | 3 camadas em offscreen `<canvas>` |
| Tipografia | Press Start 2P, Saira Stencil One, Saira Condensed |
| Pixel density | Canvas 1280×720 com `ctx.setTransform(2,0,0,2,0,0)` |

---

## 📁 Estrutura do Projeto

```
super-operario/
├── index.html          # Jogo completo (HTML + CSS + JS em um único arquivo)
├── README.md           # Este arquivo
├── CHANGELOG.md        # Histórico de versões
├── .gitignore
└── docs/
    ├── GAMEPLAY.md     # Documentação de mecânicas
    └── CONTRIBUTING.md # Guia de contribuição
```

---

## 🚀 Como Jogar

### Opção 1 — Abrir diretamente
Dê **duplo clique** no arquivo `index.html` — o jogo abre no seu navegador padrão.

### Opção 2 — VS Code Live Server
1. Instale a extensão **Live Server** no VS Code
2. Clique com o botão direito em `index.html` → **Open with Live Server**

### Opção 3 — Terminal
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

---

## 🏆 Pontuação

| Ação | Pontos |
|------|--------|
| Coletar parafuso | 10 pts |
| Pisar em inimigo | 100 pts (dobra a cada chain) |
| Chegar ao fim | 500 pts + bônus de tempo |

---

## 🔒 Segurança do Trabalho

Este jogo é uma homenagem à cultura de **Saúde e Segurança no Trabalho (SST)**. O personagem usa os EPIs obrigatórios conforme NR-6:
- Capacete de segurança (Classe A)
- Colete de alta visibilidade
- Botas com biqueira de aço

> *"EPI salva vidas!"*

---

## 📄 Licença

Projeto desenvolvido para fins educacionais e de entretenimento interno.  
Inspirado no universo da **Vale S.A. — Projeto S11D Eliezer Batista**.

---

*Feito com ❤️ e muito `ctx.fillRect()`*
