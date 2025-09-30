// Image optimization utilities
export const getOptimizedImageUrl = (
  baseUrl: string,
  width: number,
  height?: number,
  quality: number = 80
): string => {
  const url = new URL(baseUrl);
  
  // For Pexels images
  if (url.hostname.includes('pexels.com')) {
    const params = new URLSearchParams();
    params.set('auto', 'compress');
    params.set('cs', 'tinysrgb');
    params.set('w', width.toString());
    if (height) {
      params.set('h', height.toString());
      params.set('fit', 'crop');
    }
    params.set('q', quality.toString());
    
    return `${url.origin}${url.pathname}?${params.toString()}`;
  }
  
  return baseUrl;
};

export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

export const lazyLoadImage = (
  element: HTMLImageElement,
  src: string,
  placeholder?: string
) => {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target as HTMLImageElement;
          img.src = src;
          img.classList.remove('opacity-0');
          img.classList.add('opacity-100');
          observer.unobserve(img);
        }
      });
    });
    
    if (placeholder) {
      element.src = placeholder;
    }
    element.classList.add('opacity-0', 'transition-opacity', 'duration-300');
    observer.observe(element);
  } else {
    element.src = src;
  }
};