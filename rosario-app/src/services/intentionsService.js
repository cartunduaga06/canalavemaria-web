// Las reglas que protegen estos datos viven en el repositorio canalavemaria-portal (firestore.rules).
import { collection, doc, getDocs, query, where, orderBy, limit, serverTimestamp, writeBatch, increment } from 'firebase/firestore';
import { db } from '../config/firebase';

const PRIVADAS = 'intenciones';
const PUBLICAS = 'intenciones_publicas';
const lista = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));

/** Versión del texto de autorización que la persona acepta. Cambiarla si cambia el texto. */
export const VERSION_AUTORIZACION = 'borrador-1';

/** Intenciones ya aprobadas, visibles para todos. */
export const getIntentions = async (cuantas = 20) =>
    lista(await getDocs(query(collection(db, PUBLICAS), orderBy('creada', 'desc'), limit(cuantas))));

/** Las propias, en cualquier estado. */
export const getUserIntentions = async (uid) =>
    lista(await getDocs(query(collection(db, PRIVADAS), where('uid', '==', uid))))
        .sort((a, b) => b.creada.toMillis() - a.creada.toMillis());

/** Envía una intención a revisión. Las reglas permiten una por persona cada 20 horas. */
export const createIntention = async (uid, { texto, categoria, nombre }) => {
    const lote = writeBatch(db);
    lote.set(doc(collection(db, PRIVADAS)), {
        uid, texto, categoria, nombre, estado: 'pendiente', creada: serverTimestamp(), acepto: VERSION_AUTORIZACION
    });
    lote.set(doc(db, 'limites', uid), { ultima: serverTimestamp() });
    await lote.commit();
};

/** Retira la propia intención, también de la web si ya estaba publicada. */
export const deleteIntention = async (intencion) => {
    const lote = writeBatch(db);
    lote.delete(doc(db, PRIVADAS, intencion.id));
    if (intencion.estado === 'aprobada') lote.delete(doc(db, PUBLICAS, intencion.id));
    await lote.commit();
};

/** «Recé por ti»: las reglas aceptan una sola vez por persona. */
export const prayForIntention = async (id, uid) => {
    const lote = writeBatch(db);
    lote.set(doc(db, PUBLICAS, id, 'rezos', uid), { fecha: serverTimestamp() });
    lote.update(doc(db, PUBLICAS, id), { rezos: increment(1) });
    await lote.commit();
};
