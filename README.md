# MINAS SEGURAS — versão final acadêmica

Projeto acadêmico UNA Betim — Victor, Larissa, Nayara, Gabriela, João, Luiza e Rosana.

## Publicação
Envie `index.html`, `barragens-mg.json` e `vercel.json` à raiz do repositório GitHub. A Vercel publica automaticamente quando vinculada à branch principal.

## Funcionalidades
- Tela de apresentação acadêmica exibida uma vez por aba/sessão (reaparece em nova sessão).
- Painel de indicadores: totais, municípios, CRI, DPA, emergência e ranking municipal; filtro por município.
- Mapa de barragens, camada de calor, pesquisa, fichas e importação opcional de CSV.
- Central de direitos e formulário de avaliação local.

**Fonte**: dados do arquivo Barragens.csv fornecido ao projeto, recortados para MG. Data de extração não identificada. Não é monitoramento em tempo real, avaliação de segurança ou alerta.

**Nota**: imagens, fontes, Leaflet, Leaflet.heat e mosaicos OpenStreetMap exigem conexão à internet. Avaliações ficam apenas no navegador do respondente.


Atualizacao: Observatorio da Cadeia Mineral, estudo academico em PDF, referencias e modulos educativos. Camadas novas de mapa ainda nao implementadas por falta de dados georreferenciados.


## Contador global de visitas
1. Crie um banco Redis no Upstash (ou pela integracao Upstash da Vercel).
2. Em Settings > Environment Variables da Vercel, configure UPSTASH_REDIS_REST_URL e UPSTASH_REDIS_REST_TOKEN com as credenciais REST do banco. Nunca publique o token no GitHub.
3. Envie todos os arquivos, incluindo api/visitas.js, e faca um novo deploy.
O contador inicia em zero e soma uma visita por sessao de aba quando sessionStorage esta disponivel. Nao mede visitantes unicos, nao recupera visitas anteriores e pode incluir bots ou chamadas diretas. Sem configuracao, exibe Indisponivel.
