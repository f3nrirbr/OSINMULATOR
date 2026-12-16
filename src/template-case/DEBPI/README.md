# Templates DEBPI

Templates fictícios do DEBPI — Departamento Especial de Busca e Proteção Infantil — para os cases do OSINMULATOR, criados para cobrir os documentos que os templates existentes (AICOI, Registro Civil, Registro Médico, Registro Policial, Registro bancário e Registro de acontecimento) não cobrem.

## Como usar

1. Copie o template para a pasta do case e renomeie para o documento final.
2. Substitua todos os campos `{{campo}}` pelo conteúdo do case.
3. Mantenha o cabeçalho oficial, o aviso de documento fictício e a classificação.
4. Endereço exato de criança e família nunca entra: bairro e cidade bastam, o resto é "restrito".
5. Horário de registro é exato; horário de relato é aproximado e deve dizer isso.
6. Tarja se escreve `████` e o motivo da ocultação vai no campo próprio do template.

## Templates

- `Template_DEBPI_Comunicado_Coordenador_FICTICIO.md`
- `Template_DEBPI_Relatorio_Encaminhamento_FICTICIO.md`
- `Template_DEBPI_Ficha_Identificacao_Crianca_Desaparecida_FICTICIO.md`
- `Template_DEBPI_Relatorio_Situacao_Inicial_FICTICIO.md`
- `Template_DEBPI_Registro_Desaparecimento_FICTICIO.md`
- `Template_DEBPI_Termo_Relato_FICTICIO.md`
- `Template_DEBPI_Registro_Escolar_Presenca_Saida_FICTICIO.md`
- `Template_DEBPI_Registro_Atividade_Extraclasse_FICTICIO.md`
- `Template_DEBPI_Extrato_Contatos_FICTICIO.md`
- `Template_DEBPI_Captura_Postagem_Publica_FICTICIO.md`
- `Template_DEBPI_Quadro_Rotina_Semanal_FICTICIO.md`
- `Template_DEBPI_Resumo_Caso_Correlato_FICTICIO.md`
- `Template_DEBPI_Registro_Internacional_Tarjado_FICTICIO.md`
- `Template_DEBPI_Dossie_Conclusao_Analista_FICTICIO.md`
- `Template_DEBPI_Tela_Encerramento_Caso_FICTICIO.md`

## Convenções do case

- Protocolo único por caso, repetido em todos os documentos.
- Fato, relato, hipótese e inferência nunca se misturam sem rótulo.
- Nenhum documento atribui culpa à família da criança desaparecida.

## Template × autos do case

Template é template: nesta pasta só entram modelos genéricos, com campos `{{campo}}`, sem nenhum dado de case concreto — nada de nome, data, cidade ou protocolo de um caso específico.

Documento preenchido é auto do case: vai para a pasta do case, em `src/cases/case_04/` para "O Mosaico" (subpastas `md/` e `pdf/`, no padrão dos cases 02 e 03), nunca de volta para `src/template-case/`.
