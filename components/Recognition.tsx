"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { awardPhotos, certificates, type RecognitionItem } from "@/lib/site";

// Awards and accreditations as a gallery: the award photos and the certificates lead,
// each with a one-line caption. Any image opens full size in a native <dialog>.
function Gallery({ items, className, open }: { items: RecognitionItem[]; className: string; open: (i: RecognitionItem) => void }) {
  return (
    <ul className={`rec-gallery ${className}`} style={{ gridTemplateColumns: items.map((i) => `${(i.w / i.h).toFixed(3)}fr`).join(" ") }}>
      {items.map((it) => (
        <li key={it.src}>
          <button type="button" className="rec-frame" onClick={() => open(it)} aria-label={`View full size: ${it.title}`}>
            <Image src={it.src} alt={it.alt} width={it.w} height={it.h} sizes="(max-width: 700px) 90vw, 420px" />
          </button>
          <p className="rec-cap"><b>{it.title}</b>{it.note}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Recognition() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [doc, setDoc] = useState<RecognitionItem | null>(null);

  const open = (d: RecognitionItem) => {
    setDoc(d);
    dialog.current?.showModal();
  };

  return (
    <section className="section recognition" id="awards" aria-labelledby="awards-title">
      <div className="wrap">
        <div className="rec-head">
          <span className="rec-kicker">Award winner 2026</span>
          <h2 id="awards-title">Awarded and accredited</h2>
          <p>Honoured with the FTCCI Excellence Award for Tourism Promotion &amp; Hospitality, and backed by IATA, ETOA and Amadeus.</p>
        </div>
        <Gallery items={awardPhotos} className="awards" open={open} />
        <Gallery items={certificates} className="certs" open={open} />
      </div>

      <dialog ref={dialog} className="doc-view" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        {doc && <Image src={doc.src} alt={doc.alt} width={doc.w} height={doc.h} sizes="90vw" />}
        <form method="dialog"><button className="btn gold small" type="submit">Close</button></form>
      </dialog>
    </section>
  );
}
