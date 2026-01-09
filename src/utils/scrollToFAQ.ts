export const scrollToFAQ = (e?: React.MouseEvent<HTMLElement>) => {
  if (e) {
    e.preventDefault();
  }
  
  // If we're not on the home page, navigate first
  if (window.location.pathname !== '/') {
    window.location.href = '/#faq';
    return;
  }
  
  // If we're already on home page, just scroll
  const faqSection = document.getElementById('faq');
  if (faqSection) {
    faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

