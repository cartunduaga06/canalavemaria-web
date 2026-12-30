import React, { useState, useSyncExternalStore } from 'react';
import { Smartphone } from 'lucide-react';
import { subscribe, getPrompt, install } from '../utils/installPrompt';

const isInstalled = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

// iPhone y iPad no tienen botón de instalación: hay que explicar los pasos.
const isIOS = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const InstallApp = () => {
  const prompt = useSyncExternalStore(subscribe, getPrompt);
  const [showSteps, setShowSteps] = useState(false);
  const ios = isIOS();

  if (isInstalled() || (!prompt && !ios)) return null;

  return (
    <div className="w-full">
      <button
        type="button"
        className="btn btn-secondary w-full"
        onClick={() => (prompt ? install() : setShowSteps(true))}
      >
        <Smartphone size={20} /> Poner el Rosario en mi celular
      </button>
      {showSteps && (
        <p className="install-steps">
          Toca el botón <strong>Compartir</strong> de tu navegador y luego{' '}
          <strong>Agregar a inicio</strong>.
        </p>
      )}
    </div>
  );
};

export default InstallApp;
