# Direitos, recursos e história do projeto

## Intenção e licença

A intenção de quem disponibiliza este projeto é permitir a qualquer pessoa utilizá-lo, modificá-lo e distribuí-lo, incluindo para fins comerciais, sem exigir atribuição. O ficheiro [LICENSE](../LICENSE) contém o texto oficial da **CC0 1.0 Universal**. A pessoa que disponibiliza o projeto aplica-a aos direitos sobre os conteúdos do projeto que esteja em condições de renunciar ou licenciar. Quando a renúncia não é eficaz, a CC0 prevê uma licença alternativa ampla. O conteúdo é disponibilizado sem garantias, nos termos da licença e na medida permitida pela lei aplicável.

A CC0 não permite renunciar a direitos de outras pessoas. Também não elimina necessariamente direitos morais, direitos de personalidade ou responsabilidades que a lei não permita afastar. Os artigos e outros recursos de terceiros ligados neste repositório conservam as suas próprias condições. Ligações e referências não concedem autorização para republicar os artigos.

## Como foi desenvolvido

O projeto começou nesta conversa como um jogo offline de digitação em teclado português para crianças e adolescentes. A pessoa que o encomendou definiu os objetivos, testou versões e propôs alterações, com contributos de crianças para o cenário, as criaturas e a mecânica. O código, a interface, as ilustrações integradas e a história foram desenvolvidos iterativamente com assistência do ChatGPT/Codex. A raposa da primeira versão deu lugar à mansão, a Lume, a criaturas próprias e a uma narrativa.

A progressão foi revista depois de uma pesquisa sobre o ensino da digitação. A versão atual tem 60 salas, palavras e frases progressivas, treino de movimentos, perfis, estatísticas e revisão espaçada. O [relatório pedagógico](progressao.md) descreve as decisões e os limites da evidência. A [bibliografia](referencias.md) reúne os estudos identificados nos materiais de pesquisa, sem afirmar que todos foram verificados independentemente.

## Proveniência conhecida

- **Referências visuais da personagem.** Segundo a pessoa que encomendou o projeto, as imagens fornecidas na conversa foram geradas a seu pedido com Nano Banana 3. Serviram como referência. Os ficheiros originais dessas imagens não estão incluídos separadamente neste repositório. A proveniência exata da imagem de origem usada pelo serviço, os seus termos aplicáveis e eventuais direitos de terceiros não foram verificados nesta conversa.
- **Desenhos no jogo.** Lume, cenários e criaturas são desenhados pelo código no HTML. A imagem em `imagens/jogo.png` é uma captura da aplicação.
- **Sons.** O HTML contém três efeitos sonoros codificados no próprio ficheiro. Substituem os anteriores, cuja proveniência não estava confirmada. As páginas de origem, consultadas em 25 de dezembro de 2026, indicam a licença CC0 1.0. Os sons foram convertidos para WAV mono e ajustados no volume.
  1. Porta aberta e memória recuperada: `keys_04.ogg`, de rubberduck, em [100 CC0 metal and wood SFX](https://opengameart.org/content/100-cc0-metal-and-wood-sfx).
  2. Captura: `monster_16.ogg`, de rubberduck, em [80 CC0 creature SFX #2](https://opengameart.org/content/80-cc0-creture-sfx-2).
  3. Toque de tecla: `keypress-016.wav`, de unicaegames, em [Keyboard Soundpack #1](https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes).
- **Tipos de letra.** O HTML inclui três tipos de letra de terceiros, obtidos em 25 de dezembro de 2026 nos pacotes Fontsource 6.0.0 e usados sem alterações. Não estão abrangidos pela CC0. Conservam a SIL Open Font License 1.1, que permite usar, incluir e redistribuir, mas não vender os tipos de letra isoladamente. Quem redistribuir o jogo deve manter os avisos no início do HTML e os textos das licenças.
  1. Atkinson Hyperlegible, Copyright 2020 Braille Institute of America, Inc. [Licença](licencas/atkinson-hyperlegible-OFL.txt).
  2. Lexend, Copyright 2018 The Lexend Project Authors. [Licença](licencas/lexend-OFL.txt).
  3. OpenDyslexic, Copyright 2019 Abbie Gonzalez. [Licença](licencas/opendyslexic-OFL.txt).
- **Bibliotecas e serviços.** O HTML entregue funciona sem bibliotecas de terceiros ou serviços externos em tempo de execução. Os estudos citados são fontes de investigação, não componentes do jogo.

A indicação de uma licença para o projeto não garante, por si só, a situação jurídica de todos os recursos. Os pontos de proveniência ainda não confirmados devem ser resolvidos antes de distribuir o pacote como integralmente coberto pela CC0.
