export const scrollToCalculator = (e?: React.MouseEvent<HTMLElement>) => {
  if (e) {
    e.preventDefault();
  }
  
  // If we're not on the home page, navigate first
  if (window.location.pathname !== '/') {
    window.location.href = '/#calculator';
    return;
  }
  
  // If we're already on home page, just scroll
  const calculatorSection = document.getElementById('calculator');
  if (calculatorSection) {
    calculatorSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

