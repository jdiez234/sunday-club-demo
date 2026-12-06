/* Konzept-Bausteine: beantworten die zentralen Kursfragen (VL04.3 F15–20, VL01 Einführung F48).
   Jeder Inhalt mit Fundstelle; nichts darüber hinaus. */
(function () {
  const esc = SC.esc;
  const tbl = (head, rows) => `<table class="bt"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="f"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const ul = items => `<ul class="bl">${items.map(([t, s]) => `<li>${esc(t)}${s ? ` <span class="src">${esc(s)}</span>` : ""}</li>`).join("")}</ul>`;

  const graph = `<svg viewBox="0 0 480 220" class="graph" role="img" aria-label="Mateos Social Graph vor und nach dem Wochenende">
    <text x="110" y="18" text-anchor="middle" class="gt">VORHER: AUDIENCE-GRAPH</text>
    <text x="360" y="18" text-anchor="middle" class="gt">NACHHER: FREUNDSCHAFTSGRAPH</text>
    <line x1="240" y1="30" x2="240" y2="210" stroke="#16213E" stroke-opacity=".2" stroke-dasharray="4 4"/>
    <defs><marker id="ga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#16213E"/></marker></defs>
    <line x1="110" y1="160" x2="110" y2="86" stroke="#16213E" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#ga)"/>
    <circle cx="110" cy="66" r="22" fill="#16213E"/><text x="110" y="70" text-anchor="middle" fill="#FBF3E6" font-size="10" font-weight="700">Club</text>
    <circle cx="110" cy="176" r="18" fill="#BFD8EE" stroke="#16213E" stroke-width="2"/><text x="110" y="180" text-anchor="middle" font-size="11" font-weight="800">M</text>
    <text x="110" y="208" text-anchor="middle" font-size="10">folgt, kennt niemanden</text>
    <g stroke="#2E7A4C" stroke-width="2.5"><line x1="360" y1="120" x2="300" y2="62"/><line x1="360" y1="120" x2="420" y2="62"/><line x1="360" y1="120" x2="300" y2="180"/><line x1="360" y1="120" x2="420" y2="180"/><line x1="300" y1="62" x2="420" y2="62"/><line x1="300" y1="180" x2="420" y2="180" stroke-dasharray="4 4"/></g>
    <circle cx="360" cy="120" r="18" fill="#BFD8EE" stroke="#16213E" stroke-width="2"/><text x="360" y="124" text-anchor="middle" font-size="11" font-weight="800">M</text>
    ${[["300","62","L","Lena","#F2B230"],["420","62","A","Aiko","#FBD9D6"],["300","180","J","Jonas","#DDEFD9"],["420","180","+1","Buddy","#FBF3E6"]].map(([x,y,t,n,c]) =>
      `<circle cx="${x}" cy="${y}" r="16" fill="${c}" stroke="#16213E" stroke-width="2"/><text x="${x}" y="${+y+4}" text-anchor="middle" font-size="10" font-weight="800">${t}</text><text x="${x}" y="${+y+(+y<100?-22:30)}" text-anchor="middle" font-size="10">${n}</text>`).join("")}
  </svg>`;

  SC.blocks = {
    potenzial: {
      t: "Potenzial & kritische Masse", k: "Warum diese Zielgruppe trägt", q: "VL04.3 F15, F17 · VL01 F48",
      html: () => `<p class="what">Jeden Sonntag stellt sich dieselbe Frage neu, und jedes Semester kommt eine neue Kohorte an. Für den Start reicht eine kleine, dichte Community.</p>` +
        tbl(["Kennzahl", "Wert", "Quelle"], [
          ["Austauschstudierende HSG", "ca. 350 pro Semester (700 pro Jahr)", "GD 1.5 (Universität St. Gallen 2023)"],
          ["Zuzüge Stadt St. Gallen 2025", "8'688 Personen, darunter junge Berufstätige", "GD 1.5 (Stadt St. Gallen 2026)"],
          ["Erreichbare Interessierte (Annahme)", "rund 400", "GD 2.6"],
          ["Kritische Masse (Rogers 20–25 %)", "80–100 Mitglieder", "GD 2.6"],
          ["Verteilung kleiner Communities", "ca. 23 % Kern · 10 % gelegentlich · 67 % Lurker (statt 90-9-1)", "GD 2.6"],
          ["Harter Kern zum Start", "10 Local Hosts + 20 vorbereitete Tipps", "KP S. 16"]]) +
        `<h3 class="bh">Netzwerkeffekte</h3>` + ul([
          ["Direkt: mehr Members → mehr Leute für spontane Sonntage, schnellere Antworten im Q&A", "GD 2.6"],
          ["Indirekt: mehr Members → attraktiver für Partner und Hosts → mehr Angebote", "GD 2.6"],
          ["Viral: Mundpropaganda, Bring a Buddy, geteilte Fotos, Alumni empfehlen weiter", "GD 2.6 · KP S. 8"],
          ["Schwund: Exchange-Studierende gehen, jede neue Kohorte gleicht aus; Full-Degree und Locals bilden den stabilen Kern", "GD 2.6"]]),
      concepts: ["mass", "element"]
    },
    bestandteile: {
      t: "Purpose & 5 Bestandteile", k: "Mission bis Identifikation", q: "VL01 F48",
      html: () => tbl(["Bestandteil", "Sunday Club"], [
          ["Mission", "Den Schweizer Sonntag für Newcomer öffnen. Niemand soll am Sonntag allein sein, der es nicht will."],
          ["Motivation", "Newcomer: Zugehörigkeit und Orientierung. Locals: Kontakte und neue Perspektiven. Partner: neue Gäste."],
          ["Kommunikation", "Sunday Drop (1 an alle), Sunday Plans und Q&A (alle mit allen), Big Sunday (offline), Instagram (öffentlich)."],
          ["Instrumente", "WhatsApp-Community, Instagram, monatlicher Big Sunday. Phase 2: App mit Drop, Sundays, People und Tipps."],
          ["Identifikation", "Name, Slogan, Logo, Swiss-German-Wort der Woche, gemeinsames Ritual, Sticker."]]) +
        `<p class="src" style="margin-top:8px">Quelle: KP S. 9 · Pitch S. 3, 5, 10 · Kommunikation präzisiert nach GD 3.1</p>
        <h3 class="bh">Verbindendes Element</h3><p class="what" style="font-size:15px">Der Sonntag als Ritual. „We don't change the Swiss Sunday. We change how newcomers experience it.“ <span class="src">Pitch S. 3, 5</span></p>`,
      concepts: ["element", "soc"]
    },
    matrix: {
      t: "Bedürfnis-Matrix", k: "Kommunikation · Information · Funktion", q: "VL04.3 F15, F18 · VL02 F66–67",
      html: () => tbl(["Bedürfnis", "Kommunikation", "Information", "Funktion"], [
          ["Orientierung: „Was mache ich am Sonntag?“", "Sunday Drop, Sa 18:00 (one-to-many)", "Für Mitglieder: Tipps, Orte, Wetter, Öffnungszeiten, Wort der Woche", "Jede Woche Orientierung und ein fester Anlass"],
          ["Austausch mit Gleichgesinnten", "Sunday Plans und Q&A (many-to-many)", "Von Mitgliedern: Fragen, spontane Vorschläge („Wer kommt mit?“)", "Spontane Verabredungen zwischen Mitgliedern"],
          ["Zugehörigkeit", "Big Sunday 1× im Monat, Community Sundays (face-to-face)", "Über Mitglieder: wer mitkommt, Local Hosts stellen sich vor", "Persönliche Beziehungen Newcomer ↔ Locals"],
          ["Inspiration und Aktualität", "Instagram-Posts und Stories", "Von Mitgliedern: Fotos und Erfahrungen vom letzten Sonntag", "Macht die Community sichtbar, weckt Lust"],
          ["Mitgestalten und anderen helfen", "Eigene Tipps teilen, Sonntage selbst organisieren", "Von Mitgliedern: Insider-Tipps der Local Hosts", "Inhalte entstehen durch Mitglieder; Aktive werden Hosts"]]) +
        `<p class="src" style="margin-top:8px">Quelle: Pitch S. 7; Gruppennamen nach GD 3.1 · Informationsarten über / von / für Mitglieder: GD 4.1 (VL02 F46–47)</p>`,
      concepts: ["matrix", "commdesign", "lasswell"]
    },
    start: {
      t: "Start & Cold Start", k: "So kommt die Community in Gang", q: "VL04.3 F15, F19",
      html: () => tbl(["Phase", "Was passiert", "Quelle"], [
          ["1 · Awareness (Pre-Launch)", "10 Local Hosts aus dem eigenen Umfeld gewinnen, 20 Tipps vorproduzieren, Instagram aufbauen, Partner gewinnen, ESN und International Office als Multiplikatoren", "Pitch S. 9 · KP S. 16 · GD 6.2"],
          ["2 · Connect (Launch Sunday)", "In der Welcome Week: kennenlernen, kurzes Programm, Gruppenfoto, QR-Code → WhatsApp-Community. Anmeldung über Eventfrog, 5 CHF für Welcome Drink und Snacks", "Pitch S. 9 · GD 6.2 · Entscheidung 06.12.2026"],
          ["3 · Activate (erste Wochen)", "Erster Drop am folgenden Samstag; das Kernteam stösst in den ersten vier Wochen die Sonntage selbst an, bis Members übernehmen; nach einem Monat der erste reguläre Big Sunday", "Pitch S. 9 · KP S. 16 · GD 6.2"],
          ["Ziel", "Jeden Sonntag mindestens ein Treffen ohne das Kernteam", "Pitch S. 9"]]) +
        `<p class="what" style="font-size:15px;margin-top:12px">Gegen den Pinguin-Effekt (niemand springt zuerst) sind beim Launch Freunde und Bekannte des Teams als erste Locals dabei. <span class="src">GD 6.2 · Clement 2019</span></p>
        <p class="src">Die 5 CHF sind gegenüber dem Pitch („kostenloses Launch Event“, S. 9) geschärft. Der Beitritt zur Community bleibt gratis.</p>`,
      concepts: ["mass", "proof"]
    },
    technik: {
      t: "Plattform & Werkzeuge", k: "Umwandlung in Technik", q: "VL04.3 F14, F15, F18, F20",
      html: () => `<p class="what">Community first, platform second: Phase 1 läuft gratis auf Plattformen, die alle schon nutzen.</p>` +
        tbl(["Werkzeug", "Aufgabe", "Quelle"], [
          ["Instagram (öffentlich)", "Schaufenster: Drop-Teaser, Wort der Woche, Rückblicke mit Zustimmung, Big-Sunday-Link", "Pitch S. 10 · GD 3.1"],
          ["WhatsApp-Community (privat)", "Announcements (one-to-many), Sunday Plans und Q&A (many-to-many)", "GD 3.1"],
          ["WhatsApp Events und Polls", "Zusagen, Interessenabfragen, Erinnerungen", "GD 3.1"],
          ["Mailchimp", "Formular beim Beitritt, Kontaktverwaltung, Segmentierung nach Rolle, Umfragen (gratis bis 250 Kontakte)", "GD 3.1, 4.2"],
          ["Eventfrog", "Anmeldung und Bezahlung je Big Sunday, Teilnehmerübersicht", "GD 3.1, 4.2"],
          ["Phase 2: eigene App", "Drop, Sundays, People, Tipps; dazu Profile, Rollen und lokale Chapters – erst, wenn die Community sie braucht", "Pitch S. 10"]]) +
        `<h3 class="bh">Digitale Brückenelemente</h3><p class="what" style="font-size:15px">Newsletter → Sunday Drop · Forum → Q&A · Chat → Sunday Plans <span class="src">GD 1.2</span></p>`,
      concepts: ["commdesign", "graph"]
    },
    graph: {
      t: "Profile & Social Graph", k: "Wer ist wer, wer kennt wen", q: "VL04.3 F18, F20 · VL01 F54",
      html: () => tbl(["Profil-Ebene", "Sunday Club"], [
          ["Persönlich", "Name und Bild aus WhatsApp, freiwillige Kurzvorstellung: Herkunft, seit wann in der Schweiz, Lieblings-Sonntagsaktivität"],
          ["Öffentlich", "Name, Bild und eigene Nachrichten; Telefonnummer vor der Community verborgen"],
          ["System", "Mailchimp-Formular (u. a. Jahrgang, Akteursgruppe), Eventfrog-Anmeldungen; nur Kernteam; keine Teilnahmelisten, keine Rankings"]]) +
        `<p class="src" style="margin:6px 0 12px">Quelle: GD 2.7, 3.3</p>` + graph +
        `<p class="src" style="margin-top:6px">Mateos Graph nach seinem Wochenende (Demo-Szenario). Audience-Graph: Instagram und Announcements. Freundschaftsgraph: entsteht an Big und Community Sundays (GD 2.7).</p>` +
        `<h3 class="bh">Beziehungen</h3>` + tbl(["Beziehung", "Typ"], [
          ["Newcomer ↔ Newcomer · Newcomer ↔ Local · Erfahrene → Neue", "communal: geben ohne direkte Gegenleistung"],
          ["Member → Kernteam", "einseitig (Audience)"],
          ["Sunday Club ↔ Partner", "exchange: Gäste und Sichtbarkeit gegen Ort oder Rabatt"]]) + `<p class="src" style="margin-top:6px">Quelle: GD 2.4 · Pitch S. 6</p>`,
      concepts: ["graph", "roles", "recip"]
    },
    regeln: {
      t: "Regeln & Sicherheit", k: "Governance", q: "VL04.3 F18 · VL02 F22–24",
      html: () => `<h3 class="bh" style="margin-top:0">Fünf Hausregeln (angepinnt in jeder Gruppe)</h3>` + ul([
          ["Respekt – keine Diskriminierung, keine persönlichen Angriffe", ""], ["Englisch als gemeinsame Sprache", ""],
          ["Keine Werbung", ""], ["Fotos nur mit Einverständnis", ""], ["Probleme direkt ans Team", "KP S. 15 · GD 3.3"]]) +
        tbl(["Baustein", "Regelung"], [
          ["Zugang", "Nur über den Big Sunday: persönliches Kennenlernen, dann QR-Code. Kein öffentlicher Link."],
          ["Befugnisse", "Kernteam nimmt auf, vergibt Host-Rollen, entscheidet über Sanktionen. Hosts koordinieren Events ohne Moderationsrechte."],
          ["Meldung & Einspruch", "Vertraulich an feste Ansprechperson; Einspruch prüft ein anderes Teammitglied."],
          ["Interventionslogik", "Offene Fragen unterstützen, Kontroversen strukturieren, Angriffe stoppen; erst Verwarnung, dann gemeinsamer Entscheid."],
          ["Privacy", "Nur nötige Daten; Zugriff nur fürs zuständige Team; keine Weitergabe an Partner; Löschung, wenn nicht mehr nötig."],
          ["Treffen", "Big Sundays an öffentlichen Orten; Community Sundays in eigener Verantwortung; Alter 18–35."]]) +
        `<p class="src" style="margin-top:6px">Quelle: GD 3.3 · Alter: Entscheidung 06.12.2026</p>`,
      concepts: ["governance", "moderation"]
    },
    management: {
      t: "Community Management", k: "Wie das Team arbeitet", q: "VL04.3 F15, F19 · VL02 F16–18",
      html: () => tbl(["Aufgabenfeld", "Umsetzung"], [
          ["Betrieb organisieren", "Beitritt, QR-Code, Mailchimp, Eventfrog; jedes offizielle Event hat einen zuständigen Host"],
          ["Social & Technical Design", "Drop, Eventvorlage, Kanalstruktur; Anpassung an die tatsächliche Nutzung"],
          ["Mitglieder unterstützen", "Neue begrüssen, hilfreiche Beiträge erkennen, Initiatoren und Hosts begleiten"],
          ["Austausch moderieren", "Fragen beobachten, Konstruktives fördern, Meldungen vertraulich bearbeiten"]]) +
        `<h3 class="bh">Feedback-Kreislauf</h3>` + ul([
          ["Zuhören → Übersetzen → innert 24 h zurückmelden → Wirkung prüfen", "GD 6.1 · VL02 F17"],
          ["Empowerment: Strukturgeber, Vorbild, offenes Ohr – und Raum geben, wenn es läuft", "GD 6.1"],
          ["Aufwand: ein Drop pro Woche, ein Big Sunday pro Monat, dazu Moderation und Koordination", "Pitch S. 5 · GD 6.1"],
          ["Langfristig gehen Aufgaben vom Kernteam auf Hosts über", "GD 6.9"]]),
      concepts: ["moderation", "roles"]
    },
    finanzen: {
      t: "Marketing & Finanzierung", k: "Kommerzialisierung", q: "VL04.3 F15, F19",
      html: () => `<p class="what">Der Beitritt bleibt gratis. Geld kommt über Partner und Events, nie über Werbung im Chat.</p>` +
        tbl(["Weg", "Sunday Club", "Eignung"], [
          ["Sponsoring", "Lokale Partner präsentieren den Big Sunday; Pakete Basic, Plus, Premium", "hoch"],
          ["Veranstaltungen", "Big Sundays mit kostendeckendem Beitrag über Eventfrog; Launch Sunday 5 CHF", "hoch"],
          ["Eigene Produkte, Lizenz", "Tote Bag; das Format für weitere Schweizer Städte", "mittel"],
          ["Mitgliedschaft", "Freiwillige Supporter; der Kern bleibt gratis", "mittel"],
          ["Affiliate, Crowdfunding", "Zu wenig Volumen, schadet dem Vertrauen", "gering"]]) +
        `<p class="src" style="margin:6px 0 0">Quelle: GD 6.8</p><h3 class="bh">Marketing</h3>` + ul([
          ["Owned: Instagram, WhatsApp, Drop · Shared: Fotos und Empfehlungen der Members · Earned: ESN, International Office · Paid: bewusst keine", "GD 6.4"],
          ["Hosts, Locals und Alumni als glaubwürdige Meinungsführer (Two-Step-Flow)", "GD 6.4"],
          ["Partnerangebote werden gekennzeichnet", "GD 6.7"]]),
      concepts: ["brand", "recip"]
    },
    erfolg: {
      t: "Erfolg & Zielwerte", k: "Dauerhafter Erfolg, messbar", q: "VL04.3 F15, F19 · VL01 F48",
      html: () => `<p class="what">Gemessen wird das Miteinander, nicht die Zahl der Posts. Zielwerte für das Pilot-Semester in St. Gallen:</p>` +
        `<table class="bt kpi"><thead><tr><th>Kennzahl</th><th>Zielwert</th><th>Herleitung</th><th>Messung</th></tr></thead><tbody>${SC.kpis.map(([n, z, h, m, a]) =>
          `<tr><td class="f">${esc(n)} <span class="art art-${a}">${a === "Q" ? "Unterlagen" : a === "B" ? "Benchmark" : "Setzung"}</span></td><td><b>${esc(z)}</b></td><td>${esc(h)}</td><td>${esc(m)}</td></tr>`).join("")}</tbody></table>
        <p class="src" style="margin-top:6px">Zielwerte recherchiert und gesetzt am 06.12.2026; prüfen nach dem ersten Semester (SMART, Zerres 2020; Nudge-Kreislauf GD 6.5). Benchmarks: ${SC.kpiLinks.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(" · ")}</p>
        <h3 class="bh">Wenn Members eigene Gruppen bilden</h3>
        <p class="what" style="font-size:15px">Das ist das Ziel, kein Verlust: Treffen ohne Kernteam sind der Nordstern (Pitch S. 9). Verbunden mit dem Club bleiben sie über bestehende Hebel: monatlicher Big Sunday, Bring a Buddy, Einladung zur Host-Rolle, persönliches „Wir vermissen dich“. <span class="src">GD 2.7, 3.3, 6.4, 6.5 · Entscheidung 06.12.2026</span></p>
        <h3 class="bh">Dauerhaft tragen drei Dinge</h3>` + ul([
          ["Jedes Semester eine neue Kohorte internationaler Studierender", "GD 6.9"],
          ["Verantwortung geht vom Kernteam auf Hosts über", "GD 6.9"],
          ["Das bewährte Format geht in weitere Schweizer Städte", "GD 6.9 · KP S. 17"]]),
      concepts: ["jansen", "hook", "ethics"]
    }
  };
  SC.blockOrder = ["potenzial", "bestandteile", "matrix", "start", "technik", "graph", "regeln", "management", "finanzen", "erfolg"];

  SC.openBlock = function (id) {
    const b = SC.blocks[id];
    SC.openDrawer(`<div class="kick">Baustein · ${esc(b.k)}</div><h2>${esc(b.t)}</h2>${b.html()}
      <p class="src" style="margin-top:14px;color:#2F5FA8">Beantwortet Kursfrage: ${esc(b.q)}</p>${SC.conceptsHTML(b.concepts)}`);
    SC.drawerWide(true);
  };
})();
