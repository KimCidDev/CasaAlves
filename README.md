# Casa Alves · Loja virtual (amostra)

Amostra de e-commerce da Casa Alves (Lauro de Freitas, BA), feita pela Femik para a apresentação de orçamento.

- Abertura com um capacho "Bem-vindo" se desenrolando (1 s, visto de cima a 45°)
- Vitrine com 10 produtos reais da loja, vendidos por metro ou por unidade
- Página de produto com opções e cálculo de metragem
- Calculadora "Calcule antes de sair de casa"
- Carrinho com Pix ou link de pagamento e retirada na loja
- Demonstração do WhatsApp: automação **simples** (menu) × **robusta** (entende texto livre), no botão do canto inferior esquerdo
- Parallax suave e entradas de seção com GSAP + ScrollTrigger

## Como abrir

Abra `index.html` no navegador, ou acesse a versão no GitHub Pages (branch `main`, pasta raiz).

## Estrutura

- `index.html`: a página
- `css/style.css`: estilos
- `js/app.js`: produtos, carrinho, calculadora, chat e animações
- `js/config.js`: WhatsApp, Instagram e chave de teste do Stripe
- `assets/`: logo, fotos do mostruário e `assets/produtos/` com as fotos dos produtos

## Estado

Mockup v3 para apresentação. Preços, ofertas, medidas e opções são ilustrativos. O chat é uma simulação da automação; o botão verde leva ao WhatsApp real da loja. O pagamento usa o Stripe em modo de teste: cole a chave publicável de teste (`pk_test_…`) em `js/config.js` para ativar.
