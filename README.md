# Meia-Noite · O minuto perdido

Um jogo de digitação em português europeu para crianças e adolescentes. Há cem anos, Inês parou o relógio da mansão para salvar toda a gente de uma cheia e ficou presa nesse minuto. Tu escreves, Lume avança e cada sala aberta devolve um segundo ao relógio. A história dá prioridade às idades dos 10 aos 12 anos. Para abrir as portas, pratica movimentos dos dedos, palavras, frases e pequenos textos num teclado físico português.

![O arquivo, uma das salas do jogo](imagens/jogo.png)

## Jogar

Abre o ficheiro [index.html](index.html) num navegador atual. Não é preciso instalar programas nem criar uma conta. Depois de descarregar o ficheiro, o jogo funciona sem ligação à internet.

Seleciona **Português (Portugal)** nas definições do sistema operativo e usa um teclado físico com disposição portuguesa. Em **Como jogar**, escolhe o esquema PC ou Mac e experimenta as teclas F e J. O jogo foi pensado para Windows, macOS e Linux. As teclas mortas podem comportar-se de forma diferente consoante o sistema, a configuração e o navegador.

Para jogar em linha, a pessoa responsável pelo repositório pode ativar o GitHub Pages seguindo as instruções em [Publicar](docs/publicar.md). O primeiro acesso à página publicada precisa de internet. Para jogar sem ligação, descarrega o HTML e abre-o localmente.

## Como funciona

- Percorre 60 salas com sequências graduais, desde as teclas de referência até aos acentos, à pontuação, aos números e a pequenos textos.
- Escolhe exploração sem limite de tempo ou perseguição. A precisão abre as portas e o tempo permite comparar tentativas da mesma sala.
- Pratica etapas isoladas, movimentos das mãos e teclas com mais erros. A revisão espaçada sugere variantes em sessões posteriores.
- Descobre missões, salas secretas, criaturas, relíquias e troféus.
- Cria perfis locais e exporta ou importa o histórico em JSON.

O jogo indica o dedo recomendado pela posição da tecla. Não consegue detetar o dedo utilizado nem garantir a posição das mãos. A progressão e os intervalos de revisão são propostas pedagógicas ajustáveis, não uma sequência comprovadamente ótima. A fundamentação e o mapa de salas estão em [Progressão pedagógica](docs/progressao.md).

## Privacidade e cópias de segurança

O jogo guarda perfis e resultados no armazenamento local do navegador, no dispositivo utilizado. Não inclui contas, envio de resultados para um servidor ou ferramentas de análise. Usa uma alcunha em vez de dados pessoais.

Para cada perfil, ficam guardados:

1. A alcunha, as preferências e o progresso no jogo.
2. A data, a hora e o resultado de cada sessão.
3. Os acertos e erros por tecla e por par de letras.
4. O ritmo de escrita, incluindo o momento de cada acerto na última travessia de cada sala.

O jogo não guarda o texto livre que alguém escreva. O ficheiro JSON exportado contém todos estes dados, de todos os perfis, pelo que deve ser partilhado com cuidado.

Quem usar o mesmo navegador e a mesma conta do computador pode ver todos os perfis. Em **Perfis locais**, usa **Apagar este perfil** ou **Apagar tudo** para remover os dados desse navegador. Os ficheiros já exportados têm de ser apagados à parte. Apagar o `index.html` não apaga o histórico.

A página inclui uma política de segurança (Content Security Policy) que indica ao navegador para bloquear pedidos de rede e recursos externos. Se o histórico guardado não puder ser lido, o jogo conserva uma cópia antes de gravar dados novos.

Limpar os dados do navegador, usar outro navegador, outro dispositivo ou outro endereço pode impedir o acesso ao histórico anterior. Antes de mudar, usa **Perfis locais → Exportar .json** e importa a cópia no novo local. A importação acrescenta perfis, por isso evita importar repetidamente o mesmo ficheiro. Convém testar a persistência no equipamento da escola, especialmente quando as sessões são temporárias.

Se publicares o jogo no GitHub Pages, outras páginas da mesma conta partilham o endereço `github.io` e podem conseguir ler estes dados. Para utilização por crianças, recomenda-se a versão descarregada.

Ao usar uma versão publicada, o navegador comunica com o alojamento para descarregar os ficheiros. O GitHub pode registar informação técnica dessas visitas segundo as suas próprias políticas. O funcionamento e a conservação dos dados locais dependem também das configurações do navegador e do dispositivo.

## Quando uma sala não abre

As etapas com pelo menos 90% de precisão ficam guardadas e basta repetir as que faltam. Uma sala aberta desta forma dá uma estrela. Para duas ou três, é preciso fazer a sala completa de seguida.

Cada etapa também pode ser treinada em rondas curtas e variadas, em três durações. O treino não abre portas.

## Acessibilidade e cuidados

As mãos e as teclas têm números além de cores. O modo Exploração permite praticar sem perseguição. Em **Som e aspeto**, podes ajustar o volume, desligar o som e escolher entre a moldura escura e a clara. O texto a escrever aparece sempre sobre fundo claro.

Em **Leitura e conforto**, cada perfil pode escolher:

1. tamanho do texto, espaço e tipo de letra;
2. mostrar só a palavra atual;
3. esconder medidas ou dicas dos dedos;
4. acalmar a cena, com menos movimento e decoração.

As opções descrevem necessidades e não pedem nem guardam qualquer diagnóstico. Ficam no perfil e no histórico exportado. A primeira versão ainda não foi testada com crianças com dislexia ou outros perfis de neurodivergência. Os tipos de letra especiais são uma preferência possível, sem benefício geral demonstrado.

Faz pausas e ajusta o tempo de prática ao conforto de quem joga. O jogo não substitui aconselhamento especializado.

## Reportar um problema

Abre um issue no repositório e indica o sistema operativo, o navegador, o esquema de teclado, a sala e os passos para reproduzir o problema. Evita incluir nomes de crianças, históricos exportados ou outros dados pessoais.

## Licença e origem

O projeto é disponibilizado sob [CC0 1.0 Universal](LICENSE), relativamente aos direitos que quem o disponibiliza possa validamente renunciar ou licenciar. Pode ser usado, alterado e distribuído, incluindo para fins comerciais, sem obrigação de atribuição. É fornecido sem garantias, nos termos da licença e na medida permitida por lei. A CC0 não elimina direitos de terceiros nem obrigações legais que possam aplicar-se.

Os três tipos de letra incluídos no jogo são uma exceção à CC0. Conservam a SIL Open Font License 1.1, com os [textos completos](docs/licencas).

A [nota de direitos e recursos](docs/direitos.md) descreve a proveniência conhecida e os pontos que ainda precisam de confirmação. A [bibliografia](docs/referencias.md) reúne as fontes identificadas nas pesquisas. As referências a estudos não transferem direitos sobre os respetivos artigos.
