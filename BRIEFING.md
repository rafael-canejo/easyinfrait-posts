# Briefing e processo semanal: @easyinfrait

## Briefing
- **Público:** profissionais de TI (sysadmins, analistas de infraestrutura, DevOps, suporte N2 e N3), do júnior ao pleno.
- **Proposta:** explicar de forma simples termos e práticas de infraestrutura que todo mundo usa no dia a dia, mas pouca gente sabe explicar direito.
- **Tom:** direto, didático e próximo, de profissional para profissional. Exemplos práticos e comandos reais, sem enrolação e sem tom de professor.
- **Pilares:**
  1. "O termo que todo mundo usa e ninguém explica"
  2. Boas práticas e erros comuns
  3. Dicas rápidas de comandos e troubleshooting
- **Formato:** carrossel de 5 a 7 slides (capa, explicação, exemplo prático, pegadinha, resumo com CTA) e legenda curta terminando com pergunta.
- **Evitar:** repetir temas já publicados (ver histórico abaixo), informação técnica sem verificação, marcas de concorrentes, tom alarmista.
- **Hashtags:** #Infraestrutura #TI #SysAdmin #DevOps + 2 a 3 do tema.

## Visual
Sempre gerado pelo `render.js` deste repositório (nunca pelo Canva). Tipos de slide em `post.json`:
- `cover`: eyebrow, title, subtitle
- `point`: eyebrow, number (ou "!"), title, text, example, exampleLabel (opcional)
- `list`: eyebrow, title, items[{title,text}], chipsLabel e chips (opcionais)
- `cta`: eyebrow, title, text, button ("Siga @easyinfrait")

Formatação: `*verde*`, `**negrito**`, `[[vermelho]]` (só dentro de `example`). Veja os posts em `posts/` como referência.
Depois de gerar, confira as imagens visualmente (texto cortado, sobreposição, slide vazio) antes de mostrar.

## Agenda
- Posts: **segunda, quarta e sexta às 12:00** (America/Sao_Paulo).
- Buffer: organização `6b18bf61e247ec93fea392e1`, canal Instagram @easyinfrait `6b18c2105ead0a865d6573d6`.
- Plano gratuito do Buffer: no máximo 10 posts agendados ao mesmo tempo.

## Processo semanal (toda sexta às 12:00)
1. Ler este arquivo e o histórico. Escolher 3 temas novos para segunda, quarta e sexta da semana seguinte.
2. Para cada post, criar `posts/AAAA-MM-DD-tema/post.json` e `legenda.txt` e rodar `node render.js posts/<pasta>/post.json posts/<pasta>`.
3. Mostrar ao Rafael as prévias e as legendas e **esperar a aprovação na conversa**.
4. **Nunca agendar nem publicar sem aprovação explícita.** Ajustes pedidos: refazer e mostrar de novo.
5. Após aprovar: commit e push para `main`; enviar cada slide ao Buffer com `upload_asset` usando o link
   `https://raw.githubusercontent.com/rafael-canejo/easyinfrait-posts/<commit>/posts/<pasta>/slide-NN.png`;
   criar o post com `create_post` (customScheduled, Instagram type post, alt text em cada imagem).
6. Atualizar o histórico abaixo e fazer push.

## Histórico de temas publicados
- 2026-12-09: Memória no Linux (buff/cache, coluna available)
- 2026-12-11: Load average
- Anteriores (feitos manualmente): Phishing / como identificar e-mail falso; Segurança de TI (usuários, máquinas e e-mail)
