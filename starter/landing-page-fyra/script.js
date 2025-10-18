const menu = document.querySelector('#menu');
const toggle = document.querySelector('.nav-toggle');
const calcular = document.querySelector('#calcular');
const resultado = document.querySelector('.calculator-result .value');
const anoAtual = document.querySelector('#ano-atual');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 2,
  }).format(value);
}

function calcularInvestimento() {
  const area = Number(document.querySelector('#area').value) || 0;
  const custoMaterial = Number(document.querySelector('#custo-material').value) || 0;
  const custoEquipe = Number(document.querySelector('#custo-equipe').value) || 0;
  const contingencia = Number(document.querySelector('#contingencia').value) || 0;

  const custoBase = area * (custoMaterial + custoEquipe);
  const total = custoBase * (1 + contingencia / 100);

  resultado.textContent = formatCurrency(total);
}

if (calcular) {
  calcular.addEventListener('click', calcularInvestimento);
  calcularInvestimento();
}

if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}
