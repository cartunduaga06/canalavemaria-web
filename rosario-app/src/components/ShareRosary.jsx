import React from 'react';
import { Share2 } from 'lucide-react';

const URL_ROSARIO = 'https://canalavemaria.com/rosario/#/rezar';
const MENSAJE = 'Hoy recé el Rosario y pensé en ti. Puedes rezarlo aquí:';

const ShareRosary = () => {
  const share = async () => {
    window.avmMedir?.('rosario_compartido');
    if (navigator.share) {
      try {
        await navigator.share({ text: MENSAJE, url: URL_ROSARIO });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${MENSAJE} ${URL_ROSARIO}`)}`,
      '_blank',
      'noopener'
    );
  };

  return (
    <button type="button" onClick={share} className="btn btn-primary w-full">
      <Share2 size={20} /> Envíale este Rosario a alguien por quien rezaste
    </button>
  );
};

export default ShareRosary;
