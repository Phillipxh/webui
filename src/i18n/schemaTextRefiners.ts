/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

function localeBase(locale: string): string {
  return locale.toLowerCase().split(/[-_]/, 1)[0] ?? locale.toLowerCase();
}

const GERMAN_SOURCE_OVERRIDES: Record<string, string> = {
  'Action: Cache: Invalidate all caches': 'Aktion: Cache: Alle Caches leeren',
  'Action: Cache: Invalidate negative caches': 'Aktion: Cache: Negative Caches leeren',
  'Action: DMARC: Troubleshooting': 'Aktion: DMARC: Fehleranalyse',
  'Action: MTA: Pause queue processing': 'Aktion: MTA: Warteschlangenverarbeitung anhalten',
  'Action: MTA: Resume queue processing': 'Aktion: MTA: Warteschlangenverarbeitung fortsetzen',
  'Action: Reload: Blocked IPs list': 'Aktion: Neuladen: Liste blockierter IP-Adressen',
  'Action: Reload: Lookup stores': 'Aktion: Neuladen: Lookup Stores',
  'Action: Reload: Server settings': 'Aktion: Neuladen: Servereinstellungen',
  'Action: Reload: TLS certificates': 'Aktion: Neuladen: TLS-Zertifikate',
  'Action: Spam Filter: Classify a message': 'Aktion: Spamfilter: Nachricht klassifizieren',
  Blob: 'Blob',
  'Blob Cleanup': 'Blob-Bereinigung',
  'Blob ID': 'Blob-ID',
  'Blob Read Time': 'Blob-Lesezeit',
  'Blob Store': 'Blob Store',
  'Blob Store Latency': 'Blob-Store-Latenz',
  'Blob Write Time': 'Blob-Schreibzeit',
  'Blob delete operation': 'Blob-Löschvorgang',
  'Blob missing marker': 'Fehlende Blob-Markierung',
  'Blob not found for task': 'Blob für Aufgabe nicht gefunden',
  'Blob quota limit reached': 'Blob-Kontingent erreicht',
  'Blob read operation': 'Blob-Lesevorgang',
  'Blob store purge completed': 'Bereinigung des Blob Stores abgeschlossen',
  'Blob store read time': 'Lesezeit des Blob Stores',
  'Blob store write time': 'Schreibzeit des Blob Stores',
  'Blob write operation': 'Blob-Schreibvorgang',
  'Data Store': 'Data Store',
  'Data Store Latency': 'Data-Store-Latenz',
  'Do not store tracing data': 'Keine Trace-Daten speichern',
  'Enable Tracing Searching': 'Trace-Suche aktivieren',
  Host: 'Host',
  ID: 'ID',
  'Hooks Management: Create hooks': 'Hooks-Verwaltung: Hooks erstellen',
  'Hooks Management: Destroy hooks': 'Hooks-Verwaltung: Hooks löschen',
  'Hooks Management: Get hooks': 'Hooks-Verwaltung: Hooks anzeigen',
  'Hooks Management: Query hooks': 'Hooks-Verwaltung: Hooks durchsuchen',
  'Hooks Management: Update hooks': 'Hooks-Verwaltung: Hooks bearbeiten',
  'In-Memory Store': 'In-Memory Store',
  'Index Document': 'Dokument indexieren',
  'Index Trace': 'Trace indexieren',
  'Index document': 'Dokument indexieren',
  'Index telemetry trace': 'Telemetrie-Trace indexieren',
  'Live Tracing': 'Live-Trace',
  'Metrics Store': 'Metrics Store',
  'MTA Hooks': 'MTA-Hooks',
  Principal: 'Verzeichnisobjekt',
  Principals: 'Verzeichnisobjekte',
  Queued: 'In Warteschlange',
  'Queue Quotas': 'Queue-Kontingente',
  Storage: 'Storage',
  Tenant: 'Mandant',
  'Tenant Maintenance': 'Mandantenwartung',
  'Tenant Roles': 'Mandantenrollen',
  'Tenant quota limit reached': 'Mandantenkontingent erreicht',
  Throttle: 'Throttle',
  Trace: 'Trace',
  'Trace Event': 'Trace-Ereignis',
  'Trace - Errors, warnings, info, debug and trace are logged':
    'Trace: Fehler-, Warn-, Info-, Debug- und Trace-Meldungen werden protokolliert',
  'Tracer settings': 'Tracer-Einstellungen',
  'Tracer type': 'Tracer-Typ',
  Traces: 'Traces',
  'Tracing Fields to Index': 'Zu indizierende Trace-Felder',
  'Tracing History': 'Trace-Verlauf',
  'Tracing Indexing': 'Trace-Indexierung',
  'Tracing Store': 'Tracing Store',
  'Tracing event level': 'Detailstufe für Trace-Ereignisse',
  principal: 'Verzeichnisobjekt',
  principals: 'Verzeichnisobjekte',
  tracer: 'Tracer',
  tracers: 'Tracer',
  'View principals that can own or share resources':
    'Verzeichnisobjekte anzeigen, die Ressourcen besitzen oder freigeben können',
  'View tracing history': 'Trace-Verlauf anzeigen',
  'Time To Live': 'Lebensdauer',
  Timeout: 'Zeitüberschreitung',
  Timeouts: 'Zeitüberschreitungen',
  'To Address': 'Empfängeradresse',
  'To address': 'Empfängeradresse',
  Training: 'Training',
  'Total Emails': 'E-Mails insgesamt',
  'Total Files': 'Dateien insgesamt',
  'Total successes': 'Erfolgreiche Vorgänge insgesamt',
  'Try TCP on Error': 'Bei Fehler TCP verwenden',
  'Treat failing messages as suspicious': 'Fehlgeschlagene Nachrichten als verdächtig behandeln',
  'Milter timeout': 'Zeitüberschreitung beim Milter',
  'Perform tenant maintenance operations': 'Mandantenwartung ausführen',
  'Reading from Milter': 'Von Milter lesen',
  'Task: Perform tenant maintenance operations': 'Aufgabe: Mandantenwartung ausführen',
  'WebDAV: List available principals in the system': 'WebDAV: Verfügbare Verzeichnisobjekte im System auflisten',
  'WebDAV: Manage access control properties on principals':
    'WebDAV: Zugriffssteuerungseigenschaften für Verzeichnisobjekte verwalten',
  'WebDAV: Match principals based on specified criteria':
    'WebDAV: Verzeichnisobjekte anhand definierter Kriterien abgleichen',
  'WebDAV: Query which properties can be searched on principals':
    'WebDAV: Durchsuchbare Eigenschaften von Verzeichnisobjekten ermitteln',
  'WebDAV: Search for principals by property values': 'WebDAV: Verzeichnisobjekte nach Eigenschaftswerten durchsuchen',
  'WebDAV: Expand properties that reference other resources':
    'WebDAV: Eigenschaften erweitern, die auf andere Ressourcen verweisen',
  'WebDAV: Query free/busy time information for scheduling':
    'WebDAV: Frei-/Gebucht-Informationen für die Terminplanung abfragen',
  'Writing to Milter': 'An Milter schreiben',
  traces: 'Traces',
  'Email address of the principal in addr-spec syntax, or null if not available':
    'E-Mail-Adresse des Verzeichnisobjekts in Addr-Spec-Syntax oder leer, wenn nicht verfügbar',
  'Domain identifier of the account to be destroyed, if applicable':
    'Gegebenenfalls Domain-ID des zu löschenden Kontos',
};

const GERMAN_FRAGMENT_OVERRIDES: Record<string, string> = {
  accounts: 'Konten',
  actions: 'Aktionen',
  addresses: 'Adressen',
  'address book collections': 'Adressbuchsammlungen',
  'address book entries': 'Adressbucheinträge',
  'address books': 'Adressbücher',
  alerts: 'Warnungen',
  applications: 'Anwendungen',
  'archived items': 'Archivobjekte',
  'calendar entries': 'Kalendereinträge',
  'calendar event notification details': 'Details zu Kalenderbenachrichtigungen',
  'calendar event notifications': 'Kalenderbenachrichtigungen',
  'calendar events': 'Kalenderereignisse',
  'calendar query results': 'Abfrageergebnisse für Kalender',
  calendars: 'Kalender',
  certificates: 'Zertifikate',
  'cluster nodes': 'Clusterknoten',
  directories: 'Verzeichnisse',
  domains: 'Domänen',
  emails: 'E-Mails',
  events: 'Ereignisse',
  extensions: 'Erweiterungen',
  'file collections or directories': 'Dateisammlungen oder Verzeichnisse',
  'file node details and properties': 'Details und Eigenschaften von Dateiknoten',
  'file node query results': 'Abfrageergebnisse für Dateiknoten',
  'file nodes': 'Dateiknoten',
  'file resources': 'Dateiressourcen',
  hooks: 'Hooks',
  identities: 'Identitäten',
  mailboxes: 'Postfächer',
  'participant identities': 'Teilnehmeridentitäten',
  principals: 'Verzeichnisobjekte',
  principal: 'Verzeichnisobjekt',
  'principal details and properties': 'Details und Eigenschaften von Verzeichnisobjekten',
  'principal query results': 'Abfrageergebnisse für Verzeichnisobjekte',
  quotas: 'Kontingente',
  'quota query results': 'Abfrageergebnisse für Kontingente',
  'quota usage and limits': 'Kontingentnutzung und -grenzen',
  schedules: 'Zeitpläne',
  'search result snippets for emails': 'Suchausschnitte für E-Mails',
  'sender identities': 'Absenderidentitäten',
  'share notification details': 'Details zu Freigabebenachrichtigungen',
  'share notification query results': 'Abfrageergebnisse für Freigabebenachrichtigungen',
  'share notifications': 'Freigabebenachrichtigungen',
  'Sieve filter script details': 'Details zu Sieve-Filterskripten',
  'Sieve filter scripts': 'Sieve-Filterskripte',
  tenants: 'Mandanten',
  throttles: 'Drosselungen',
  threads: 'Threads',
  tracers: 'Tracer',
  traces: 'Traces',
  'vacation response configuration': 'Konfiguration der Urlaubsantwort',
  'vacation response settings': 'Urlaubsantwort-Einstellungen',
  webhooks: 'Webhooks',
};

function titleCaseGerman(text: string): string {
  return text ? text[0].toUpperCase() + text.slice(1) : text;
}

function cleanupGermanTerms(text: string): string {
  return (
    text
      // Sieve (RFC-5228-Filtersprache) darf nicht übersetzt werden
      .replace(/\bSieb(?:-Skript|-Skripte|-Aktion|-Fehler|-Liste|-Meldung|-Kontingent|-Interpreter)?\b/g, (m) =>
        m.replace('Sieb', 'Sieve'),
      )
      // Listener bleibt Listener (nicht Zuhörer)
      .replace(/\bZuhörer\b/g, 'Listener')
      .replace(/\bZuhörers\b/g, 'Listeners')
      // Ham (Spam-Klassifizierung) bleibt Ham (nicht Schinken)
      .replace(/\bSchinken\b/g, 'Ham')
      .replace(/\bSchinkenproben?\b/g, 'Ham-Samples')
      // Klecks ist kein Fachbegriff
      .replace(/\bKlecks\b/g, 'Blob')
      .replace(/\bKleckse\b/g, 'Blobs')
      .replace(/\bBlobspeicher\b/g, 'Blob Store')
      .replace(/\bBlob-Speichers\b/g, 'Blob Stores')
      .replace(/\bBlob-Speicher\b/g, 'Blob Store')
      .replace(/\bSuchspeicher\b/g, 'Tracing Store')
      .replace(/\bPrinzipalen\b/g, 'Verzeichnisobjekten')
      .replace(/\bPrinzipale\b/g, 'Verzeichnisobjekte')
      .replace(/\bPrinzipal\b/g, 'Verzeichnisobjekt')
      .replace(/\bPrincipals\b/g, 'Verzeichnisobjekte')
      .replace(/\bPrincipal\b/g, 'Verzeichnisobjekt')
      .replace(/\bprincipals\b/g, 'Verzeichnisobjekte')
      .replace(/\bprincipal\b/g, 'Verzeichnisobjekt')
      .replace(/\bSchulleiter\b/g, 'Verzeichnisobjekte')
      .replace(/\bApp-Kennwörter\b/g, 'App-Passwörter')
      .replace(/\bApp-Kennwort\b/g, 'App-Passwort')
      .replace(/\bMieterverwaltung\b/g, 'Mandantenverwaltung')
      .replace(/\bMieter\b/g, 'Mandanten')
      .replace(/\bBewerbungsmanagement\b/g, 'Anwendungsverwaltung')
      .replace(/\bVeranstaltungsmanagement\b/g, 'Ereignisverwaltung')
      .replace(/\bAlarmverwaltung\b/g, 'Warnungsverwaltung')
      .replace(/\bBenachrichtigungsverwaltung\b/g, 'Warnungsverwaltung')
      .replace(/\bGastgeber\b/g, 'Host')
      .replace(/\bGeheimer Ausweis\b/g, 'Secret-ID')
      .replace(/\bAusweises\b/g, 'Zugangsdaten')
      .replace(/\bAusweis\b/g, 'Zugangsdaten')
      .replace(/\bLagerung\b/g, 'Storage')
      .replace(/\bLichtschutzfaktor\b/g, 'SPF')
      .replace(/\bLieferung\b/g, 'Zustellung')
      .replace(/\bGeschäfte\b/g, 'Stores')
      .replace(/\bGeschäft\b/g, 'Store')
      .replace(/\bDÄNE\b/g, 'DANE')
      .replace(/\bPOST VON\b/g, 'MAIL FROM')
      .replace(/\bHurrikan Electric\b/g, 'Hurricane Electric')
      .replace(/\bVulkanmotor\b/g, 'Volcano Engine')
      .replace(/\bNASS\b/g, 'WET')
      .replace(/\bHerzschlag\b/g, 'Heartbeat')
      .replace(/\bRelais\b/g, 'Relay')
      .replace(/\bMilter-Rahmen\b/g, 'Milter-Frame')
      .replace(/\bDomänennamen\b/g, 'Domainnamen')
      .replace(/\bDomänenname\b/g, 'Domainname')
      .replace(/\bDomänenbesitz\b/g, 'Domainbesitz')
      .replace(/\bDomänen\b/g, 'Domains')
      .replace(/\bDomäne\b/g, 'Domain')
      .replace(/\bRatenbegrenzungszähler\b/g, 'Rate-Limit-Zähler')
      .replace(/\bRatenbegrenzungen\b/g, 'Rate-Limits')
      .replace(/\bRatenbegrenzung\b/g, 'Rate-Limiting')
      .replace(/\bRatenbegrenzer\b/g, 'Rate-Limiter')
      .replace(/\bRatenlimits\b/g, 'Rate-Limits')
      .replace(/\bRatenlimit\b/g, 'Rate-Limit')
      .replace(/\bAktualisierungstokens\b/g, 'Refresh Tokens')
      .replace(/\bAktualisierungstoken\b/g, 'Refresh Token')
      .replace(/\bZugriffstokens\b/g, 'Access Tokens')
      .replace(/\bZugriffstoken\b/g, 'Access Token')
      .replace(/\bUmleitungs-URIs\b/g, 'Redirect URIs')
      .replace(/\bUmleitungs-URI\b/g, 'Redirect URI')
      .replace(/\bDatenspeichers\b/g, 'Data Stores')
      .replace(/\bDatenspeicher\b/g, 'Data Store')
      .replace(/\bDateispeicherung\b/g, 'Datei-Storage')
      .replace(/\bObjektspeicherdienst\b/g, 'Object-Storage-Dienst')
      .replace(/\bNeu laden\b/g, 'Neuladen')
      .replace(/\bungültig machen\b/g, 'leeren')
      .replace(/\bTrace-Ebene\b/g, 'Trace-Stufe')
      .replace(/\bTrace - /g, 'Trace: ')
      .replace(/\bLive-Tracing\b/g, 'Live-Trace')
      .replace(/\bTracing-Verlauf\b/g, 'Trace-Verlauf')
      .replace(/\bTracing-Suche\b/g, 'Trace-Suche')
      .replace(/\bTracing-Daten\b/g, 'Trace-Daten')
      .replace(/\bTrace-Eintrag\b/g, 'Trace-Eintrag')
      .replace(/\bTrace-Ereignissebene\b/g, 'Detailstufe für Trace-Ereignisse')
      .replace(/\bMTA-Haken\b/g, 'MTA-Hooks')
      .replace(/\bHaken\b/g, 'Hooks')
      .replace(/\bMetrikspeicher\b/g, 'Metrics Store')
      .replace(/\bMetrik-Speicher\b/g, 'Metrics Store')
      .replace(/\bIndexverfolgung\b/g, 'Trace indexieren')
      .replace(/\bAblaufverfolgungsebene\b/g, 'Trace-Stufe')
      .replace(/\bLesung von Milter\b/g, 'Von Milter lesen')
      .replace(/\bIch schreibe an Milter\b/g, 'An Milter schreiben')
      .replace(/\bVerfolgen Sie Änderungen an /g, 'Änderungen an ')
      .replace(/\bAuf Trace-Stufe zum Debuggen\b/g, 'Zur Fehleranalyse auf Trace-Stufe')
      .replace(/Zur Fehleranalyse auf Trace-Stufe zur Fehleranalyse /g, 'Zur Fehleranalyse ')
      .replace(
        /Zur Fehleranalyse von Abfragen protokolliert\./g,
        'Zur Fehleranalyse von Abfragen auf Trace-Stufe protokolliert.',
      )
      .replace(
        /Zur Fehleranalyse der Regellogik protokolliert\./g,
        'Zur Fehleranalyse der Regellogik auf Trace-Stufe protokolliert.',
      )
      .replace(
        /Zur Fehleranalyse der KI-gestützten Klassifizierung oder Generierung protokolliert\./g,
        'Zur Fehleranalyse der KI-gestützten Klassifizierung oder Generierung auf Trace-Stufe protokolliert.',
      )
      .replace(
        /zur Fehleranalyse des Speichers protokolliert\./g,
        'zur Fehleranalyse des Speichers auf Trace-Stufe protokolliert.',
      )
      .replace(/\bzum Speicher-Debugging\b/g, 'zur Fehleranalyse des Speichers')
      .replace(/\bzum Debuggen von Abfragen\b/g, 'zur Fehleranalyse von Abfragen')
      .replace(/\bzum Debuggen der Regellogik\b/g, 'zur Fehleranalyse der Regellogik')
      .replace(
        /\bzum Debuggen der KI-gestützten Klassifizierung oder Generierung\b/g,
        'zur Fehleranalyse der KI-gestützten Klassifizierung oder Generierung',
      )
      .replace(/\bHintergrund-Worker-Thread\b/g, 'Hintergrund-Worker')
      .replace(/\bTrainingsmuster\b/g, 'Trainingsbeispiel')
      .replace(/\bLease-Erneuerung\b/g, 'Lease-Verlängerung')
      .replace(/\s+oder null, wenn\b/g, ' oder leer, wenn')
      .replace(/\s+or null, when\b/g, ' oder leer, wenn')
      .replace(/\bnull, wenn\b/g, 'leer, wenn')
      .replace(/\bvernichten\b/g, 'löschen')
      .replace(/\bzerstören\b/g, 'löschen')
      .replace(/\bgewinnen\b/g, 'abrufen')
      .replace(/\s{2,}/g, ' ')
      .trim()
  );
}

function cleanupTranslatedObject(text: string): string {
  return cleanupGermanTerms(
    text
      .trim()
      .replace(
        /^(Erstellen Sie|Holen Sie sich|Erhalten Sie|Rufen Sie|Fragen Sie ab|Verfolgen Sie|Suchen Sie nach|Suche nach|Zeigen Sie|Gleichen Sie)\s+/i,
        '',
      )
      .replace(
        /\s+(erstellen|aktualisieren|abfragen|abrufen|anzeigen|ändern|bearbeiten|durchsuchen|entfernen|gewinnen|holen|klassifizieren|kopieren|löschen|verfolgen|vernichten|zerstören)$/i,
        '',
      )
      .replace(/\.$/, ''),
  );
}

function germanFragment(source: string, fallback: string): string {
  return cleanupGermanTerms(GERMAN_FRAGMENT_OVERRIDES[source] ?? cleanupTranslatedObject(fallback));
}

function polishManagementLabel(source: string, translated: string): string {
  const match = source.match(/^(.*) Management: (Create|Destroy|Get|Query|Update) (.+)$/);
  if (!match) {
    return cleanupGermanTerms(translated);
  }

  const [, , action] = match;
  const parts = translated.split(':');
  if (parts.length < 2) {
    return cleanupGermanTerms(translated);
  }

  const prefix = cleanupGermanTerms(parts.slice(0, -1).join(':').trim());
  const subject = cleanupTranslatedObject(parts.at(-1) ?? translated);
  const verb =
    {
      Create: 'erstellen',
      Destroy: 'löschen',
      Get: 'anzeigen',
      Query: 'durchsuchen',
      Update: 'bearbeiten',
    }[action] ?? 'bearbeiten';

  return `${prefix}: ${subject} ${verb}`;
}

function polishJmapLabel(source: string, translated: string): string {
  const tail = translated.replace(/^JMAP:\s*/i, '');

  if (/^JMAP: Create new (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Create new /, ''), tail).replace(/^Neue?\s+/i, '');
    return `JMAP: Neue ${object} erstellen`;
  }

  if (/^JMAP: Modify existing (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Modify existing /, ''), tail).replace(/^Vorhandene?\s+/i, '');
    return `JMAP: Vorhandene ${object} bearbeiten`;
  }

  if (/^JMAP: Remove (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Remove /, ''), tail);
    return `JMAP: ${object} löschen`;
  }

  if (/^JMAP: Retrieve (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Retrieve /, ''), tail);
    return `JMAP: ${object} abrufen`;
  }

  if (/^JMAP: Search for (.+) matching criteria$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Search for /, '').replace(/ matching criteria$/, ''), tail);
    return `JMAP: ${object} nach Kriterien durchsuchen`;
  }

  if (/^JMAP: Track changes to (.+) since a given state$/.test(source)) {
    const object = germanFragment(
      source.replace(/^JMAP: Track changes to /, '').replace(/ since a given state$/, ''),
      tail,
    );
    return `JMAP: Änderungen an ${object} seit einem bestimmten Status verfolgen`;
  }

  if (/^JMAP: Track changes to (.+) query results$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Track changes to /, '').replace(/ query results$/, ''), tail);
    return `JMAP: Änderungen an den Abfrageergebnissen für ${object} verfolgen`;
  }

  if (/^JMAP: Copy (.+) to another account$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Copy /, '').replace(/ to another account$/, ''), tail);
    return `JMAP: ${object} in ein anderes Konto kopieren`;
  }

  if (/^JMAP: Parse raw (.+) without storing$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Parse raw /, '').replace(/ without storing$/, ''), tail);
    return `JMAP: Rohe ${object} ohne Speicherung analysieren`;
  }

  if (/^JMAP: Validate (.+) without storing$/.test(source)) {
    const object = germanFragment(source.replace(/^JMAP: Validate /, '').replace(/ without storing$/, ''), tail);
    return `JMAP: ${titleCaseGerman(object)} ohne Speicherung validieren`;
  }

  return cleanupGermanTerms(translated);
}

function polishWebDavLabel(source: string, translated: string): string {
  const tail = translated.replace(/^WebDAV:\s*/i, '');

  if (/^WebDAV: Copy (.+) to new locations$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Copy /, '').replace(/ to new locations$/, ''), tail);
    return `WebDAV: ${object} an neue Speicherorte kopieren`;
  }

  if (/^WebDAV: Create new (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Create new /, ''), tail).replace(/^Neue?\s+/i, '');
    return `WebDAV: Neue ${object} erstellen`;
  }

  if (/^WebDAV: Download (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Download /, ''), tail);
    return `WebDAV: ${object} herunterladen`;
  }

  if (/^WebDAV: Lock (.+) to prevent concurrent modifications$/.test(source)) {
    const object = germanFragment(
      source.replace(/^WebDAV: Lock /, '').replace(/ to prevent concurrent modifications$/, ''),
      tail,
    );
    return `WebDAV: ${object} sperren, um gleichzeitige Änderungen zu verhindern`;
  }

  if (/^WebDAV: Manage access control lists for (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Manage access control lists for /, ''), tail);
    return `WebDAV: Zugriffssteuerungslisten für ${object} verwalten`;
  }

  if (/^WebDAV: Modify properties of (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Modify properties of /, ''), tail);
    return `WebDAV: Eigenschaften von ${object} bearbeiten`;
  }

  if (/^WebDAV: Move (.+) to new locations$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Move /, '').replace(/ to new locations$/, ''), tail);
    return `WebDAV: ${object} an neue Speicherorte verschieben`;
  }

  if (/^WebDAV: Remove (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Remove /, ''), tail);
    return `WebDAV: ${object} entfernen`;
  }

  if (/^WebDAV: Retrieve multiple (.+) in a single request$/.test(source)) {
    const object = germanFragment(
      source.replace(/^WebDAV: Retrieve multiple /, '').replace(/ in a single request$/, ''),
      tail,
    );
    return `WebDAV: Mehrere ${object} in einer Anfrage abrufen`;
  }

  if (/^WebDAV: Retrieve properties of (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Retrieve properties of /, ''), tail);
    return `WebDAV: Eigenschaften von ${object} abrufen`;
  }

  if (/^WebDAV: Search for (.+) matching criteria$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Search for /, '').replace(/ matching criteria$/, ''), tail);
    return `WebDAV: ${object} nach Kriterien durchsuchen`;
  }

  if (/^WebDAV: Upload or modify (.+)$/.test(source)) {
    const object = germanFragment(source.replace(/^WebDAV: Upload or modify /, ''), tail);
    return `WebDAV: ${object} hochladen oder bearbeiten`;
  }

  return cleanupGermanTerms(translated);
}

function refineGermanSchemaText(source: string, translated: string): string {
  const exact = GERMAN_SOURCE_OVERRIDES[source];
  if (exact) {
    return exact;
  }

  // Curated catalog entries are authoritative. Structural fallbacks are only
  // for schema additions that do not exist in the local catalog yet.
  if (translated !== source) {
    return cleanupGermanTerms(translated);
  }

  if (source.includes(' Management: ')) {
    return polishManagementLabel(source, translated);
  }

  if (source.startsWith('JMAP: ')) {
    return polishJmapLabel(source, translated);
  }

  if (source.startsWith('WebDAV: ')) {
    return polishWebDavLabel(source, translated);
  }

  return cleanupGermanTerms(translated);
}

export function refineSchemaText(locale: string, source: string, translated: string): string {
  if (localeBase(locale) === 'de') {
    return refineGermanSchemaText(source, translated);
  }

  return translated;
}
