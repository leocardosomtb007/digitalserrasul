# Mecânicas de Jogo — Super Operário

## Estados do Jogo

```
TITLE → CARD → PLAY → DYING → (retorna ao PLAY ou GAMEOVER)
                    → WINSEQ → WIN
                    → PAUSE (toggle com P)
```

## Física do Personagem

| Parâmetro | Valor |
|-----------|-------|
| Aceleração horizontal | 1150 u/s² |
| Atrito (no chão) | 1500 u/s² |
| Velocidade máxima | 205 u/s |
| Força do pulo | −545 u/s |
| Gravidade (segurando pulo) | 1050 u/s² |
| Gravidade (soltando pulo) | 2050 u/s² |
| Coyote time | 0,1 s |
| Jump buffer | 0,12 s |

## Sistema de Tiles

| Enum | Nome | Comportamento |
|------|------|---------------|
| `EMPTY` | Vazio | Sem colisão |
| `GROUND` | Chão | Plataforma sólida |
| `BEAM` | Viga metálica | Plataforma sólida, estilo canteiro |
| `BLOCK` | Bloco de concreto | Sólido |
| `CRATE` | Caixa de madeira | Sólido |
| `QBOX` | Caixa interrogação | Sólido; ao bater por baixo libera parafuso |
| `USED` | Caixa usada | Caixa após ser acionada |
| `PLANK` | Prancha | Plataforma one-way (passa por baixo) |
| `SPIKE` | Espeto/Ferrão | Fatal ao tocar |
| `DUCT` | Duto/Tubulação | Decorativo, sem colisão |

## Inimigos

### Cone de Obra
- Patrulha horizontal
- Reverte ao bater em parede ou chegar à borda de plataforma
- Derrotado ao ser pisado (pulo em cima)

### Barril
- Rola continuamente
- Rebate nas paredes
- Derrotado ao ser pisado

### Chain Stomp (combo de stomps)
| Stomps consecutivos | Pontuação |
|--------------------|-----------|
| 1º | 100 pts |
| 2º | 200 pts |
| 3º | 400 pts |
| 4º+ | 800 pts |

## Coletáveis

### Parafuso (Bolt)
- Vale 10 pontos
- 30 parafusos = +1 vida (capacete extra)
- Aparecem no chão e ao ativar QBoxes

### Checkpoint
- Localizado no meio do nível (x = 88 × 32)
- Ao morrer após o checkpoint, reinicia do checkpoint

## Fim de Nível
- **Goal pole** localizado em x = 176 × 32
- Ao atingir: +500 pts + bônus de tempo (pontos restantes do timer)
- Sequência de vitória com animação e chuva de parafusos

## HUD

```
[♦♦♦]  BOLT: 00  SCORE: 000000  TIME: 300  [🔊]
```

- `♦♦♦` — Capacetes (vidas restantes)
- `BOLT` — Parafusos coletados
- `SCORE` — Pontuação (6 dígitos, com zero-fill)
- `TIME` — Timer regressivo; fica vermelho abaixo de 60s e pisca abaixo de 30s
- `🔊` — Indicador de som (clique para toggle)
