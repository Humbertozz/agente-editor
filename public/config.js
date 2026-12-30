// Flamefields — configuração pública (pode ficar visível no navegador).
window.FF_CONFIG = {
  SUPABASE_URL: "https://SEU-PROJETO.supabase.co",
  SUPABASE_ANON_KEY: "COLE_AQUI_A_ANON_KEY",

  // Endereço do servidor na Vercel (ex.: "https://flamefields.vercel.app").
  // Deixe vazio se o site estiver hospedado na própria Vercel. Preencha se o site estiver no GitHub Pages.
  API_BASE: "",

  // Links de pagamento (Hypercash). Abrem exatamente como estão aqui.
  CHECKOUT: {
    live:            "https://pay.hypercash.com.br/pt/payment-link/7b705539-5516-4ad6-8487-67e13ea90824",  // ODS Studio: live completa (R$ 395,96)
    estrutura1:      "",  // 1 estrutura de anúncios (R$ 180)
    estrutura2:      "https://pay.hypercash.com.br/pt/checkout/121935a7-2cdf-49e0-8843-4e1e002587d8",  // 2 estruturas (R$ 300)
    estrutura4:      "",  // 4 estruturas (R$ 520)
    hospedagem:      "https://pay.hypercash.com.br/pt/checkout/7ec367af-5cde-4353-96b0-d0dd5b00f653",  // Hospedagem + Domínio vitalício (pagamento único)
    vfx:             "https://pay.hypercash.com.br/pt/payment-link/e1ebed6b-a703-4a53-aea7-94bf99d9ae67",  // Pacote VFX (R$ 125,90)
    mensal:          "https://pay.hypercash.com.br/pt/checkout/2c1c2a00-c873-43a0-ab96-dca3162aaa33", // R$ 329,90 por mês (120 vídeos/mês)
    vitalicio:       "https://pay.hypercash.com.br/pt/checkout/b470cd3b-9c39-4ba3-b2cf-d76210413e74", // R$ 1.190,90 pagamento único
    creditos_mensal: "https://pay.hypercash.com.br/pt/checkout/b470cd3b-9c39-4ba3-b2cf-d76210413e74", // assinatura mensal de créditos
    recarga100:      "",  // opcional
    recarga300:      ""   // opcional
  },
  // Conta de demonstração do produtor enquanto o Supabase não está ligado (gera demoVideos vídeos para mostrar a clientes).
  // A senha NÃO fica aqui: só um resumo criptográfico dela (PBKDF2). Depois de ligar o Supabase, este bloco deixa de ser usado.
  OWNER: { name: "José Humberto", email: "humbertooliviera21@gmail.com", salt: "q0rtWWI+Jft2KEfx5s53gQ==", hash: "0uhSuN5/IJX3pSagmNNH60MUjR99wN9gGS/SlkR+/gA=", iter: 310000, demoVideos: 3,
    alt: [{ salt: "qxpQlzoHjzMYYzq7HHXSYA==", hash: "mMQKr5Eg5fdz+Iv4sR0+p6S/WGGwDOKaSbsBIBjry24=" }] },

  TRIAL_VIDEOS: 3,       // vídeos grátis para quem se cadastra sozinho no site
  DEMO_LINK: "",         // IMAP agent: link da agenda ou do WhatsApp (ex.: "https://wa.me/55..."). Vazio = usa o formulário da página
  LIVE_WHATSAPP: "",     // WhatsApp da ODS Studio com DDI e DDD, ex.: "5579999999999" (botões de orçamento da página de lives)
  MONTHLY_PRICE: 0,      // preço da assinatura mensal de créditos (ex.: 197.90). 0 = não mostra o preço
  MONTHLY_CREDITS: 300,  // vídeos somados a cada mês pago
  STYLE_COST: 5          // créditos por análise de estilo
};
