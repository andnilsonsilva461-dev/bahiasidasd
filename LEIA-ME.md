# Augusto Móveis Planejados — site

## Como a pasta está organizada
- index.html — o conteúdo e a estrutura das seções
- css/style.css — todos os estilos (com índice no topo)
- js/data.js — fotos, categorias e fotos que já vêm no catálogo
- js/main.js — animações, abertura, carrossel, paralaxe e aviso de privacidade
- js/catalogo.js — catálogo, "Ver catálogo completo" e painel administrativo
- js/backend-supabase.js — conversa com o Supabase (login, fotos e dados)
- config.js — as únicas configurações que você edita (Supabase e Google Analytics)
- imagens/ — fotos e logo
- supabase-setup.sql — cria tudo no Supabase (pode rodar de novo sem problema)

## Passo a passo
1. **Supabase**: em supabase.com crie um projeto (nome augusto-site, região South America – São Paulo).
2. **Banco**: SQL Editor > New query > cole o supabase-setup.sql > Run.
3. **Administrador**: Authentication > Users > Add user (e-mail e senha, marque Auto Confirm User). Depois, em Sign In / Providers > Email, desligue "Allow new users to sign up".
4. **Ligar o site**: Project Settings > API, copie a Project URL e a chave anon e cole no config.js.
5. **Vercel**: coloque a pasta num repositório do GitHub > vercel.com > Add New > Project > Framework Preset "Other" > Deploy. Domínio: Settings > Domains.
6. **Painel**: no rodapé do site, clique em "Painel administrativo", entre com o e-mail e a senha do passo 3.
   - Cada catálogo aceita fotos "em destaque" (até 9 aparecem logo) ou "somente em Ver catálogo completo".
   - Cada foto tem botão para remover e para trocar entre destaque e completo. As fotos que já vêm no site podem ser removidas e restauradas.
7. **Google Analytics** (opcional): crie a propriedade em analytics.google.com e cole o ID G-... no config.js. Só é carregado depois que o visitante aceitar o aviso.

## WhatsApp
O número está em js/main.js (procure por 5581987892706).

## Grafismos 3D (js/grafismos3d.js)
Formas 3D (triângulos, paralelogramos, semitrapézios e o símbolo A, com fotos nas faces) flutuam sobre o site, nas bordas, e se movem com a rolagem e o mouse. Usam Three.js (carregado do CDN no index.html). Para trocar quais formas e fotos aparecem, edite a lista "defs" no começo de js/grafismos3d.js. Para desligar, remova as duas linhas de script do Three.js e do grafismos3d.js no index.html. Quem usa "reduzir movimento" no aparelho não vê as formas.

## Buscadores (Google)
- O site já traz título, descrição, dados estruturados de empresa local (schema.org), Open Graph, sitemap.xml e robots.txt. Eles valem depois que o site estiver no domínio real (augustoplanejados.com.br).
- Se o domínio for outro, troque a URL em todos os arquivos (busque por "augustoplanejados.com.br") e nos dois arquivos sitemap.xml e robots.txt.
- Cadastre o site no Google Search Console (search.google.com/search-console), envie o sitemap.xml e peça a indexação da página inicial.
- O fator mais forte para aparecer na busca local é o Perfil da Empresa no Google (Google Meu Negócio), com endereço, telefone, fotos, horários e avaliações reais dos clientes. Peça avaliações aos clientes atendidos.
- Não há garantia de primeiro lugar. O resultado depende da concorrência, das avaliações e do tempo de indexação, que costuma levar de algumas semanas a alguns meses.

## Painel administrativo (abas)
- **Catálogo:** enviar, remover e mover fotos entre "Destacar" e "Só completo". Oculte ou restaure as fotos de fábrica.
- **Hero:** fotos do topo do site. Adicione, remova, reordene (↑ ↓) e oculte ou mostre as fotos de fábrica.
- **Contato:** número do WhatsApp usado em todos os botões de WhatsApp do site (com DDD).
- Quem já tinha o Supabase configurado precisa rodar o arquivo supabase-atualizacao-4.sql uma vez, no SQL Editor.

