import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { buildAdoptionUrl, NAME_MAX, NOTE_MAX, todayISO } from '../adoption';
import { useLanguage } from '../LanguageContext';
import type { Mushroom } from '../types';

interface Props {
  mushroom: Mushroom;
  onClose: () => void;
}

export default function AdoptDialog({ mushroom, onClose }: Props) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [qr, setQr] = useState('');
  const cleanName = name.trim();

  useEffect(() => {
    if (!cleanName) {
      setQr('');
      return;
    }
    let cancelled = false;
    const url = buildAdoptionUrl({
      mushroomId: mushroom.id,
      name: cleanName,
      note: note.trim(),
      lang,
      date: todayISO(),
    });
    QRCode.toDataURL(url, { errorCorrectionLevel: 'M', margin: 2, width: 560 })
      .then((data) => {
        if (!cancelled) setQr(data);
      })
      .catch(() => {
        if (!cancelled) setQr('');
      });
    return () => {
      cancelled = true;
    };
  }, [cleanName, note, lang, mushroom.id]);

  return (
    <div className="modal-overlay settings-overlay">
      <div className="modal-panel adopt-panel" role="dialog" aria-modal="true" aria-labelledby="adopt-title">
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        <div className="settings-title" id="adopt-title">{t.adoptTitle(mushroom.name)}</div>
        <div className="adopt-body">
          <div className="adopt-fields">
            <label className="adopt-label" htmlFor="adopt-name">{t.adoptNameLabel}</label>
            <input
              id="adopt-name"
              className="adopt-input"
              value={name}
              maxLength={NAME_MAX}
              placeholder={t.adoptNamePlaceholder}
              onChange={(e) => setName(e.target.value)}
              autoComplete="off"
            />
            <label className="adopt-label" htmlFor="adopt-note">
              {t.adoptNoteLabel} <span className="adopt-optional">{t.adoptOptional}</span>
            </label>
            <textarea
              id="adopt-note"
              className="adopt-input adopt-textarea"
              value={note}
              maxLength={NOTE_MAX}
              placeholder={t.adoptNotePlaceholder}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
            />
          </div>
          <div className="adopt-qr">
            {qr ? (
              <>
                <img className="adopt-qr-image" src={qr} alt={t.adoptQrAlt} />
                <div className="adopt-qr-hint">{t.adoptQrHint}</div>
              </>
            ) : (
              <div className="adopt-qr-empty">{t.adoptQrWaiting}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
