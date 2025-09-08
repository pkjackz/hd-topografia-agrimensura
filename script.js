// Scroll suave
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// WhatsApp mensagem personalizada ao clicar em um card
const numeroWhats = "5537999228262"; // número da empresa
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const servico = card.getAttribute('data-servico');
    const mensagem = `Olá! Gostaria de saber mais sobre o serviço: "${servico}"`;
    const url = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  });
});
