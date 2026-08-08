import { useEffect } from 'react';
import { initScrollExperience } from '../../scripts/scroll-setup';

export default function SmoothScrollProvider() {
  useEffect(() => {
    initScrollExperience();
  }, []);

  return null;
}
