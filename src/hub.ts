// Everything the hub lists. Edit here; the page has no other content.
// `url` is where the running app lives (null hides the "abrir" link),
// `repo` is the GitHub repository name under lf-arede.

export type Tool = {
  name: string;
  text: string;
  tag: string;
  url: string | null;
  repo?: string;
};

export type Shortcut = { name: string; url: string };

export const github = "https://github.com/lf-arede";

export const tools: Tool[] = [
  { name: "CFO", tag: "finanças", url: "https://cfo-vps.tailf072d.ts.net:8443/", repo: "cfo", text: "Painel financeiro pessoal: sobra real, vazamentos, financiamentos e metas, mês a mês." },
  { name: "Bargalia", tag: "ofertas", url: "https://cfo-vps.tailf072d.ts.net:8447/", repo: "bargalia", text: "Monitor de ofertas em grupos do Telegram, com alertas por palavra-chave." },
  { name: "Coisatron", tag: "3d", url: "https://cfo-vps.tailf072d.ts.net:8445/", repo: "coisatron", text: "Geradores paramétricos para impressão 3D: ajusta as medidas e exporta 3MF, STL ou SVG." },
  { name: "Coisatório", tag: "loja", url: null, repo: "coisatorio", text: "Loja de impressos 3D: catálogo, checkout Mercado Pago, frete Melhor Envio e admin." },
  { name: "Raio-X de Vendas", tag: "dados", url: null, repo: "raiox-vendas", text: "Notas fiscais, ERP e planilhas viram cesta de compras, cross-selling, RFV e ações." },
  { name: "Cluster fiscal", tag: "dados", url: null, repo: "cluster-fiscal", text: "XMLs de NF-e para uma base SQLite por loja, exportável para Excel." },
  { name: "Pulso sinais", tag: "dados", url: null, repo: "pulso-sinais", text: "Conversas de WhatsApp das lojas marcadas por IA e listas por nicho para campanhas." },
  { name: "Storyboard", tag: "comunicação", url: "https://cfo-vps.tailf072d.ts.net:8448/", repo: "storyboard", text: "Planeja, simula e valida réguas de comunicação antes de irem ao ar." },
  { name: "Dark Army", tag: "vídeo", url: null, repo: "dark-army", text: "Esteira de produção para canais documentais: pesquisa, roteiro, narração, edição e publicação." },
  { name: "Infra", tag: "infra", url: null, repo: "infra", text: "VPS com Coolify, Traefik, Tailscale e backups do Postgres." },
];

export const shortcuts: Shortcut[] = [
  { name: "Coolify", url: "https://cfo-vps.tailf072d.ts.net:8446/" },
  { name: "GitHub", url: `${github}?tab=repositories` },
  { name: "Vercel", url: "https://vercel.com/dashboard" },
  { name: "Tailscale", url: "https://login.tailscale.com/admin/machines" },
];
