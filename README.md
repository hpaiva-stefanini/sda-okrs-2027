# Ficha de OKRs 2027 (SDA)

Três páginas estáticas, sem servidor e sem dependências externas:

- `index.html`: página do time. A ficha de pontos (RPG) abre numa janela, pelo botão fixo na borda direita ou pelo botão da Parte 4.
- `lider/index.html`: painel do líder, só leitura: resumo do Playbook, metas e calibragem de pontos, com botão para a Mesa.
- `lider/campanha/index.html`: Mesa da campanha: o único lugar da ficha do líder, mais as fichas do time e as anotações só do líder.

## Publicar no GitHub Pages
1. Crie um repositório e envie `index.html`, a pasta `lider/` e este `README.md`.
2. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.
3. O time abre `https://<usuario>.github.io/<repositorio>/` e o líder abre `.../lider/` e a Mesa em `.../lider/campanha/` (há link no painel e um botão fixo na borda direita).

Atenção: o endereço do painel do líder é público para quem tiver o link. O painel não guarda dados do time:
ele só lê os arquivos que você carregar, dentro do seu navegador.

## KRs do item
Cada item escolhido na ficha (cada unidade, como "Certificação 1") tem a sua lista de KRs: as etapas para chegar lá. Cada KR tem descrição (com a meta), prazo opcional em 2027 e a marca de concluída. É preciso cadastrar ao menos uma; sem isso o item aparece como pendente (aviso, sem bloquear). As KRs entram no backup, no histórico (adicionada, alterada, concluída, removida), na Mesa, no consolidado e no CSV. Marcar uma KR como concluída não muda os pontos.

## Itens travados e cancelados
- **Importar um backup** traz tudo travado: os itens e as KRs aparecem como foram preenchidos, mas só para leitura (selo "Travado").
- **Salvar** trava os itens e as KRs atuais e registra uma versão no histórico. Salvar não gera arquivo: ainda é preciso **Fazer backup**.
- Num item travado, ainda é possível **marcar KRs como concluídas** e **adicionar KRs novas**. O resto só muda cancelando o item.
- **Cancelar item** marca o item em vermelho, sem excluir, e **libera os pontos** para redistribuir (o item cancelado não conta pontos nem ocupa o limite). **Reativar** só funciona se houver pontos livres. O cancelamento aparece no histórico, na Mesa, no consolidado e no CSV.
- É uma proteção de uso, não de segurança: o arquivo `.json` pode ser editado à mão, mas o histórico mostra as mudanças entre versões.

## Como os dados funcionam
- A ficha é salva automaticamente no navegador (localStorage). Trocar de navegador ou de computador não leva a ficha junto.
- **Fazer backup** baixa um arquivo `.json` (ficha, datas e histórico) com nome, data e hora, por exemplo `Backup-OKR-2027-Ana-Souza-2027-03-10_14-30.json`, para cada backup ficar único. **Importar backup** restaura esse arquivo.
- O líder importa os backups do time na Mesa da campanha, onde também está o consolidado.

## Mesa da campanha (só o líder)
- **Importar fichas** lê os backups `.json` do time (vários de uma vez). Mesmo nome = atualiza a ficha e mostra o que mudou; backup mais antigo que o da Mesa é ignorado.
- **Consolidado do time:** tabelas por pessoa e por item (a sua ficha e os liderados da Mesa), com **Exportar CSV**. Atualiza sozinho.
- **Recolher/Expandir:** a sua ficha e cada cartão de liderado podem ser recolhidos (há também Expandir todos e Recolher todos). O estado não fica salvo.
- **Sua ficha de líder** é preenchida no topo da Mesa (e só lá, para não haver duas versões), com backup e importar backup próprios.
- **Anotações do mestre** ficam em cada cartão, só neste navegador, e não entram em nenhuma ficha exportada.
- **Exportar ficha** gera o backup da pessoa (mesmo formato que ela importa), sem anotações.
- **Backup da campanha** baixa `Backup-Campanha-OKR-2027.json` com a sua ficha, as fichas do time e as anotações; **Carregar backup da campanha** restaura. Esse arquivo tem as anotações privadas: não envie ao time.
- Os dados da Mesa ficam no localStorage desta origem: faça o backup antes de formatar a máquina ou limpar o navegador.
