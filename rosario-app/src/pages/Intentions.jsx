import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../config/firebase';
import { createIntention, getIntentions, getUserIntentions, prayForIntention, deleteIntention } from '../services/intentionsService';
import { Heart, Plus, User, LogIn, HandHeart } from 'lucide-react';

const CATEGORIES = [
  { value: 'salud', label: 'Salud' },
  { value: 'familia', label: 'Familia' },
  { value: 'trabajo', label: 'Trabajo' },
  { value: 'conversion', label: 'Conversión' },
  { value: 'difuntos', label: 'Difuntos' },
  { value: 'agradecimiento', label: 'Agradecimiento' },
  { value: 'otros', label: 'Otros' }
];
const ESTADOS = { pendiente: 'En revisión', aprobada: 'Publicada', rechazada: 'No publicada' };
const primerNombre = (user) => (user.displayName || '').trim().split(/\s+/)[0].slice(0, 40);

const Intentions = () => {
  const { user, signInWithGoogle, signOut, loading: authLoading, error: authError } = useAuth();
  const [activeTab, setActiveTab] = useState('community'); // 'community' | 'mine'
  const [feed, setFeed] = useState([]);
  const [mine, setMine] = useState([]);
  const [loadingData, setLoadingData] = useState(Boolean(db));
  const [mensaje, setMensaje] = useState(null); // { texto, error }
  const [rezadas, setRezadas] = useState([]);

  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState('otros');
  const [conNombre, setConNombre] = useState(false);
  const [acepto, setAcepto] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const falla = (textoError) => (e) => { console.error(e); setMensaje({ texto: textoError, error: true }); };

  const cargar = useCallback(async () => {
    if (!db) return;
    try {
      setFeed(await getIntentions());
      setMine(user ? await getUserIntentions(user.uid) : []);
    } catch (e) {
      falla('No pudimos cargar las intenciones. Inténtalo de nuevo en un momento.')(e);
    } finally {
      setLoadingData(false);
    }
  }, [user]);

  useEffect(() => { cargar(); }, [cargar]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!texto.trim() || !acepto) return;
    setEnviando(true);
    setMensaje(null);
    try {
      await createIntention(user.uid, { texto: texto.trim(), categoria, nombre: conNombre ? primerNombre(user) : '' });
      setTexto('');
      setAcepto(false);
      setMensaje({ texto: 'Recibimos tu intención. La revisaremos antes de publicarla.' });
      setActiveTab('mine');
      await cargar();
    } catch (err) {
      falla(err.code === 'permission-denied'
        ? 'Puedes compartir una intención al día. Vuelve mañana, por favor.'
        : 'No pudimos enviar tu intención. Inténtalo de nuevo.')(err);
    } finally {
      setEnviando(false);
    }
  };

  const handleDelete = async (item) => {
    setMensaje(null);
    try {
      await deleteIntention(item);
      setMensaje({ texto: 'Retiramos tu intención.' });
      await cargar();
    } catch (e) {
      falla('No pudimos retirar tu intención. Inténtalo de nuevo.')(e);
    }
  };

  const handlePray = async (id) => {
    if (!user) return setMensaje({ texto: 'Entra con Google para decir que rezaste por esta intención.' });
    setMensaje(null);
    try {
      await prayForIntention(id, user.uid);
      setFeed((prev) => prev.map((x) => (x.id === id ? { ...x, rezos: x.rezos + 1 } : x)));
      setRezadas((prev) => [...prev, id]);
    } catch (e) {
      if (e.code !== 'permission-denied') return falla('No pudimos guardar tu oración. Inténtalo de nuevo.')(e);
      setRezadas((prev) => [...prev, id]);
      setMensaje({ texto: 'Ya habías rezado por esta intención. ¡Gracias!' });
    }
  };

  if (authLoading) return <div className="p-8 text-center">Cargando...</div>;

  const verMias = user && activeTab === 'mine';
  const items = verMias ? mine : feed;

  return (
    <div className="community-container">
      <div className="community-header">
        <h2>Comunidad de Oración</h2>
        <div className="tabs">
          <button className={`tab ${verMias ? '' : 'active'}`} onClick={() => setActiveTab('community')}>Comunidad</button>
          {user && (
            <button className={`tab ${verMias ? 'active' : ''}`} onClick={() => setActiveTab('mine')}>Mis Intenciones</button>
          )}
        </div>
      </div>

      {(mensaje || authError) && (
        <p className={`mensaje ${mensaje && !mensaje.error ? '' : 'error'}`} role="status">
          {mensaje ? mensaje.texto : 'No pudimos entrar con Google. Inténtalo de nuevo.'}
        </p>
      )}

      {!db ? (
        <div className="auth-card card">
          <Heart size={48} className="auth-icon" />
          <h3>Muy pronto</h3>
          <p>Estamos preparando este espacio para compartir intenciones y rezar unos por otros.</p>
        </div>
      ) : !user ? (
        <div className="auth-card card">
          <Heart size={48} className="auth-icon" />
          <h3>Únete a la Comunidad</h3>
          <p>Comparte tus intenciones y reza por los demás.</p>
          <button onClick={signInWithGoogle} className="btn btn-primary google-btn">
            <LogIn size={20} /> Entrar con Google
          </button>
        </div>
      ) : (
        <div className="create-card card">
          <h3>Compartir una intención</h3>
          <form onSubmit={handleCreate}>
            <textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="¿Por qué o por quién deseas pedir oración hoy?"
              aria-label="Tu intención"
              rows={3}
              maxLength={500}
              required
              className="intention-input"
            />
            <p className="aviso">Cualquiera podrá leerla. No escribas apellidos, teléfonos ni datos de otras personas.</p>
            <label className="checkbox-label">
              <input type="checkbox" checked={conNombre} onChange={(e) => setConNombre(e.target.checked)} />
              Mostrar mi nombre ({primerNombre(user) || 'sin nombre'}). Si no lo marcas, sale como «Anónimo».
            </label>
            <label className="checkbox-label">
              <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} required />
              <span>Soy mayor de 18 años y autorizo al Canal Ave María a revisar mi intención y publicarla aquí. Leí la <a href="/privacidad/">política de privacidad</a>.</span>
            </label>
            <div className="form-footer">
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="category-select" aria-label="Tema">
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
              <button type="submit" disabled={enviando} className="btn btn-primary">
                {enviando ? 'Enviando...' : <><Plus size={18} /> Enviar</>}
              </button>
            </div>
          </form>
        </div>
      )}

      {db && (
        <div className="feed-list">
          {loadingData ? <p className="text-center">Cargando intenciones...</p> : items.map((item) => (
            <div key={item.id} className="intention-card card">
              <div className="card-top">
                <span className="cat-badge">{CATEGORIES.find((c) => c.value === item.categoria)?.label || item.categoria}</span>
                <span className="date">{item.creada.toDate().toLocaleDateString('es')}</span>
              </div>
              <p className="intention-body">{item.texto}</p>
              <div className="card-footer">
                <span className="author"><User size={14} /> {item.nombre || 'Anónimo'}</span>
                {verMias ? (
                  <span className="author">
                    {ESTADOS[item.estado]}
                    <button className="quitar" onClick={() => handleDelete(item)}>Retirar</button>
                  </span>
                ) : (
                  <button className="pray-btn" onClick={() => handlePray(item.id)} disabled={rezadas.includes(item.id)}>
                    <HandHeart size={18} />
                    <span>{rezadas.includes(item.id) ? 'Rezaste' : 'Recé por ti'} · {item.rezos}</span>
                  </button>
                )}
              </div>
            </div>
          ))}
          {!loadingData && items.length === 0 && (
            <p className="text-center text-muted">{verMias ? 'Todavía no has compartido intenciones.' : 'Aún no hay intenciones. ¡Sé el primero!'}</p>
          )}
        </div>
      )}

      {user && <p className="text-center"><button className="quitar" onClick={signOut}>Salir de mi cuenta</button></p>}

      <style>{`
                .community-container {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                    max-width: 600px;
                    margin: 0 auto;
                }
                .community-header {
                    text-align: center;
                }
                .tabs {
                    display: flex;
                    justify-content: center;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                .tab {
                    background: none;
                    border: none;
                    border-bottom: 2px solid transparent;
                    padding: 0.5rem 1rem;
                    cursor: pointer;
                    font-weight: 500;
                    color: var(--color-text-light);
                }
                .tab.active {
                    color: var(--color-primary);
                    border-bottom-color: var(--color-primary);
                }
                .auth-card {
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                    padding: 2rem;
                }
                .auth-icon {
                    color: var(--color-primary);
                }
                .create-card h3 {
                    margin-top: 0;
                    font-size: 1.1rem;
                    margin-bottom: 1rem;
                    color: var(--color-primary-dark);
                }
                .intention-input {
                    width: 100%;
                    padding: 0.75rem;
                    border: 1px solid #e2e8f0;
                    border-radius: 8px;
                    margin-bottom: 1rem;
                    font-family: inherit;
                    resize: vertical;
                }
                .form-footer {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 1rem;
                    align-items: center;
                    justify-content: space-between;
                }
                .category-select {
                    padding: 0.5rem;
                    border-radius: 4px;
                    border: 1px solid #e2e8f0;
                }
                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.9rem;
                    cursor: pointer;
                }
                .feed-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .intention-card {
                    padding: 1rem;
                }
                .card-top {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 0.5rem;
                    font-size: 0.85rem;
                }
                .cat-badge {
                    background: #f1f5f9;
                    color: #475569;
                    padding: 2px 8px;
                    border-radius: 12px;
                    font-weight: 500;
                }
                .date {
                    color: #94a3b8;
                }
                .intention-body {
                    font-size: 1rem;
                    color: var(--color-text);
                    margin-bottom: 1rem;
                    line-height: 1.5;
                }
                .card-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-top: 1px solid #f1f5f9;
                    padding-top: 0.75rem;
                }
                .author {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.9rem;
                    color: var(--color-text-light);
                }
                .pray-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    background: #f0fdf4;
                    color: var(--color-primary);
                    border: 1px solid var(--color-primary-light);
                    padding: 0.4rem 0.8rem;
                    border-radius: 20px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .pray-btn:hover {
                    background: var(--color-primary);
                    color: white;
                }
                .checkbox-label input { flex: none; }
                .create-card .checkbox-label { margin-bottom: 0.75rem; }
                .aviso { font-size: 0.9rem; color: var(--color-text-light); margin: 0 0 1rem; }
                .mensaje { padding: 0.75rem 1rem; border-radius: 8px; background: #eef4ff; color: var(--color-text); }
                .mensaje.error { background: #fdecea; color: #8a1c12; }
                .intention-body { white-space: pre-wrap; overflow-wrap: anywhere; }
                .pray-btn:disabled { cursor: default; opacity: 0.7; }
                .quitar { background: none; border: none; color: #b91c1c; cursor: pointer; font: inherit; text-decoration: underline; }
            `}</style>
    </div>
  );
};

export default Intentions;
