"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { award, credentials } from "@/lib/site";

type Doc = { src: string; alt: string; w: number; h: number };

// Awards and accreditations. Everything is visible without scrolling tricks;
// the certificates open full size in a native <dialog>.
export default function Recognition() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [doc, setDoc] = useState<Doc | null>(null);

  const open = (d: Doc) => {
    setDoc(d);
    dialog.current?.showModal();
  };

  return (
    <section className="section recognition" id="awards" aria-labelledby="awards-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="awards-title">Awarded and accredited</h2>
          <p>Trusted credentials stand behind every journey we plan, from IATA accreditation to an industry award for excellence in tourism.</p>
        </div>

        <div className="rec-grid">
          <article className="award-card">
            <button
              type="button"
              className="award-poster"
              onClick={() => open({ src: award.image, alt: `${award.title}: ${award.category}`, w: 1200, h: 1673 })}
              aria-label={`View the ${award.title} announcement`}
            >
              <Image src={award.image} alt={`${award.title} announcement with the Avila team receiving the award`} fill sizes="(max-width: 900px) 90vw, 300px" />
            </button>
            <div className="award-copy">
              <div className="award-badge">
                <Image src={award.logo} alt="FTCCI emblem" width={64} height={64} />
                <span>Award winner<b>2026</b></span>
              </div>
              <h3>{award.title}</h3>
              <p className="award-cat">{award.category}</p>
              <dl className="award-facts">
                <div><dt>Presented by</dt><dd>{award.by}</dd></div>
                <div><dt>Date</dt><dd>{award.date}</dd></div>
                <div><dt>Honour</dt><dd>{award.conferred}</dd></div>
              </dl>
            </div>
          </article>

          <ul className="cred-list">
            {credentials.map((c) => (
              <li key={c.name} className="cred">
                {"doc" in c && c.doc ? (
                  <button
                    type="button"
                    className="cred-thumb doc"
                    onClick={() => open({ src: c.doc!, alt: c.docAlt!, w: c.docW!, h: c.docH! })}
                    aria-label={`View the ${c.name} certificate`}
                  >
                    <Image src={c.doc} alt="" fill sizes="96px" />
                  </button>
                ) : (
                  <span className="cred-thumb">
                    <Image src={c.logo!} alt={c.logoAlt!} fill sizes="96px" />
                  </span>
                )}
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.detail}</p>
                  {"doc" in c && c.doc && (
                    <button type="button" className="cred-view" onClick={() => open({ src: c.doc!, alt: c.docAlt!, w: c.docW!, h: c.docH! })}>
                      View certificate
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dialog ref={dialog} className="doc-view" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        {doc && <Image src={doc.src} alt={doc.alt} width={doc.w} height={doc.h} sizes="90vw" />}
        <form method="dialog"><button className="btn gold small" type="submit">Close</button></form>
      </dialog>
    </section>
  );
}
