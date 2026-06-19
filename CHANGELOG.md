# Changelog — Super Operário

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.  
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

---

## [1.0.0] — 2026-06-19

### Adicionado
- Jogo completo de plataforma 2D estilo Mario em HTML5 Canvas
- Personagem operário com capacete amarelo, colete laranja e botas marrons (EPIs)
- Sistema de tiles: GROUND, BEAM, BLOCK, CRATE, QBOX, PLANK, SPIKE, DUCT
- Dois tipos de inimigos: Cone de Obra (patrulha) e Barril (rola e rebate)
- Colecionável parafuso (10 pts) — 30 parafusos = 1UP (capacete extra)
- Sistema de vidas (começa com 3)
- Checkpoint no meio do nível
- HUD completo: vidas, parafusos, pontuação 6 dígitos, timer (vermelho <60s)
- Máquina de estados: TITLE → CARD → PLAY → DYING / WINSEQ / WIN / GAMEOVER / PAUSE
- Física responsiva: coyote time (0,1s) + jump buffer (0,12s)
- Física: aceleração horizontal 1150/720, atrito 1500, velocidade máx 205
- Pulo variável: força -545, gravidade 1050 (segurando) / 2050 (soltando)
- Chain stomp: 100 → 200 → 400 → 800 pts
- Pontuação de conclusão: 500 pts + bônus de tempo
- Áudio Web Audio API: música chiptune sequenciador 32 passos + 10 SFX
- Parallax de 3 camadas com cenário S11D Eliezer Batista
- Pixel density 2× (canvas 1280×720, lógica 640×360)
- Tipografia: Press Start 2P, Saira Stencil One, Saira Condensed
- Painel industrial com fita de alerta (caution tape), parafusos decorativos e scanlines CRT

### Cenário (Vale S11D Eliezer Batista — Área da Usina)
- **Camada de céu**: gradiente amazônico azul-tropical → poeira de minério no horizonte
- **Camada distante** (parallax 0.12×): floresta amazônica, usina de beneficiamento, prédio de peneiramento, silos de minério, correia truckless inclinada, galeria sobre cavaletes
- **Camada média** (parallax 0.38×): pátio de estocagem com pilhas de minério vermelho-ferro, empilhadeira-recuperadora verde Vale, galeria de correia transportadora, postes de iluminação
- Névoa de poeira de minério de ferro avermelhada (rgba(214,140,100,...))

---

## [0.9.0] — 2026-06-18

### Adicionado
- Versão inicial com cenário genérico de obra industrial
- Canvas original 640×360 (sem escala 2×)
- Background com predios industriais cinza genéricos

### Alterado
- Background substituído pelo cenário S11D Eliezer Batista
- Canvas ampliado para 1280×720 com escala 2× via `ctx.setTransform`
