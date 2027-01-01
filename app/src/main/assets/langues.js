'use strict';
/* Langues de l'interface, administrateur et agents : français, anglais, allemand.
   Les écrans restent écrits en français. Le texte affiché est traduit juste avant d'apparaître, à partir du tableau ci-dessous.
   Ce que les personnes ont écrit (pannes, messages, noms, listes de l'usine) n'est pas traduit. Les fichiers PDF et Excel restent en français.
   Une phrase absente du tableau reste en français : elle n'est jamais devinée. */
const WORDS=`
Se connecter|Log in|Anmelden
Identifiant|User name|Benutzername
Mot de passe|Password|Passwort
Changer|Change|Ändern
Choisissez votre mot de passe|Choose your password|Wählen Sie Ihr Passwort
Mot de passe actuel|Current password|Aktuelles Passwort
Nouveau mot de passe|New password|Neues Passwort
Encore une fois|Once more|Noch einmal
Mot de passe changé|Password changed|Passwort geändert
Vous choisirez ensuite votre propre mot de passe.|You will then choose your own password.|Danach wählen Sie Ihr eigenes Passwort.
{n} caractères ou plus, avec une lettre et un chiffre.|{n} characters or more, with a letter and a digit.|Mindestens {n} Zeichen, mit einem Buchstaben und einer Ziffer.
Première ouverture|First opening|Erster Start
Version {a}|Version {a}|Version {a}
connexion sécurisée|secure connection|sichere Verbindung
Entrez l’identifiant et le mot de passe|Enter the user name and the password|Geben Sie Benutzername und Passwort ein
Identifiant ou mot de passe incorrect|Wrong user name or password|Benutzername oder Passwort falsch
Serveur injoignable, et ce compte ne s’est jamais connecté sur cet appareil.|Server unreachable, and this account has never logged in on this device.|Server nicht erreichbar, und dieses Konto wurde auf diesem Gerät noch nie angemeldet.
Ce compte est désactivé|This account is disabled|Dieses Konto ist gesperrt
Ce compte a été désactivé|This account has been disabled|Dieses Konto wurde gesperrt
Ce compte a été désactivé par l’administrateur|This account has been disabled by the administrator|Dieses Konto wurde vom Administrator gesperrt
Les deux mots de passe sont différents|The two passwords are different|Die beiden Passwörter sind verschieden
Mot de passe actuel incorrect|Current password is wrong|Aktuelles Passwort falsch
Choisissez un mot de passe différent|Choose a different password|Wählen Sie ein anderes Passwort
Trop d’essais. Attendez {a}|Too many attempts. Wait {a}|Zu viele Versuche. Warten Sie {a}
Trop d’essais. Attendez un moment|Too many attempts. Wait a moment|Zu viele Versuche. Warten Sie einen Moment
Session terminée, reconnectez-vous|Session ended, log in again|Sitzung beendet, melden Sie sich neu an
Session du serveur expirée : déconnectez-vous puis reconnectez-vous|Server session expired: log out, then log in again|Sitzung am Server abgelaufen: abmelden und neu anmelden
Connectez-vous avec le serveur joignable pour synchroniser|Log in with the server reachable to synchronise|Melden Sie sich bei erreichbarem Server an, um abzugleichen
Serveur injoignable. Tout reste enregistré sur cet appareil.|Server unreachable. Everything stays saved on this device.|Server nicht erreichbar. Alles bleibt auf diesem Gerät gespeichert.
Vérification…|Checking…|Prüfung…
Préparation…|Preparing…|Vorbereitung…
Ouverture du PDF…|Opening the PDF…|PDF wird geöffnet…
Nouveau BT|New WO|Neu melden
Mes BT|My WOs|Aufträge
À traiter|To do|Zu tun
À traiter ({n})|To do ({n})|Zu tun ({n})
Actualiser|Refresh|Neu laden
Profil|Profile|Profil
Équipe|Team|Team
Équipe ({n})|Team ({n})|Team ({n})
Messages|Messages|Nachrichten
Messages ({n})|Messages ({n})|Nachrichten ({n})
Production|Production|Produktion
Passation|Handover|Übergabe
Qualité|Quality|Qualität
Documents|Documents|Dokumente
Document|Document|Dokument
Commandes|Commands|Befehle
Retour|Back|Zurück
Fermer|Close|Schließen
Valider|Confirm|Bestätigen
Chercher|Search|Suchen
Aucun résultat|No result|Kein Ergebnis
Quitter|Leave|Verlassen
Quitter sans enregistrer ?|Leave without saving?|Ohne Speichern verlassen?
Effacer|Clear|Löschen
Annuler|Cancel|Abbrechen
Enregistrer|Save|Speichern
Modifier|Edit|Bearbeiten
Corriger|Correct|Korrigieren
Ajouter|Add|Hinzufügen
Retirer|Remove|Entfernen
Envoyer|Send|Senden
Ouvrir|Open|Öffnen
Confirmer|Confirm|Bestätigen
Choisir|Choose|Auswählen
Afficher plus|Show more|Mehr anzeigen
Suivi|Follow-up|Verfolgung
Historique|History|Verlauf
(facultatif)|(optional)|(optional)
En direct|Live|Live
Connecté|Connected|Verbunden
Hors ligne|Offline|Offline
À jour|Up to date|Aktuell
Cet appareil seul|This device only|Nur dieses Gerät
{n} à envoyer|{n} to send|{n} zu senden
Droits insuffisants|Not allowed|Keine Berechtigung
Votre rôle ne permet pas cette opération|Your role does not allow this|Ihre Rolle erlaubt dies nicht
Refusé par le serveur : {a}|Refused by the server: {a}|Vom Server abgelehnt: {a}
Message plus récent|Newer message|Neuere Nachricht
Provisoire|Provisional|Vorläufig
Erreur inattendue : {a}|Unexpected error: {a}|Unerwarteter Fehler: {a}
Cette fiche n’existe plus|This record no longer exists|Dieser Eintrag existiert nicht mehr
Cette fiche n’est pas disponible.|This record is not available.|Dieser Eintrag ist nicht verfügbar.
Non enregistré ! Libérez de l’espace sur l’appareil|Not saved! Free some space on the device|Nicht gespeichert! Geben Sie Speicherplatz auf dem Gerät frei
Photo non enregistrée ! Libérez de l’espace sur l’appareil|Photo not saved! Free some space on the device|Foto nicht gespeichert! Geben Sie Speicherplatz auf dem Gerät frei
Fichier non enregistré ! Libérez de l’espace sur l’appareil|File not saved! Free some space on the device|Datei nicht gespeichert! Geben Sie Speicherplatz auf dem Gerät frei
{a} : à remplir|{a}: required|{a}: bitte ausfüllen
Fonction|Role|Funktion
Matricule|Staff number|Personalnummer
Service|Department|Abteilung
Poste|Position|Arbeitsplatz
Site|Site|Standort
Zone|Zone|Zone
Ligne|Line|Linie
Machine|Machine|Maschine
Machines|Machines|Maschinen
Article|Item|Artikel
Changer mon mot de passe|Change my password|Mein Passwort ändern
Se déconnecter|Log out|Abmelden
Actualiser les données|Refresh the data|Daten aktualisieren
Affichage|Display|Anzeige
Auto|Auto|Auto
Clair|Light|Hell
Sombre|Dark|Dunkel
Langue|Language|Sprache
Administrateur|Administrator|Administrator
Chef de ligne|Line leader|Linienführer
Chef d’équipe|Team leader|Teamleiter
Chef de service|Department head|Abteilungsleiter
Maintenancier|Maintenance technician|Instandhalter
Technicien méthode|Methods technician|Methodentechniker
Ingénieur|Engineer|Ingenieur
Magasinier|Storekeeper|Lagerist
Opérateur (consultation)|Operator (view only)|Bediener (nur Ansicht)
{a}, version {b}. Dernière synchronisation : {c}|{a}, version {b}. Last synchronisation: {c}|{a}, Version {b}. Letzter Abgleich: {c}
{a}, version {b}|{a}, version {b}|{a}, Version {b}
Aujourd’hui|Today|Heute
Hier|Yesterday|Gestern
Matin|Morning|Früh
Après-midi|Afternoon|Spät
Nuit|Night|Nacht
Journée|Day|Tagschicht
Repos|Day off|Frei
Congé|Leave|Urlaub
Absent|Absent|Abwesend
En formation|In training|In Schulung
Formation|Training|Schulung
Mon planning|My schedule|Mein Dienstplan
Semaine du {a}|Week of {a}|Woche vom {a}
Lundi {a}|Monday {a}|Montag {a}
Mardi {a}|Tuesday {a}|Dienstag {a}
Mercredi {a}|Wednesday {a}|Mittwoch {a}
Jeudi {a}|Thursday {a}|Donnerstag {a}
Vendredi {a}|Friday {a}|Freitag {a}
Samedi {a}|Saturday {a}|Samstag {a}
Dimanche {a}|Sunday {a}|Sonntag {a}
{n}:{m} à {o}:{p}|{n}:{m} to {o}:{p}|{n}:{m} bis {o}:{p}
Pas encore renseignée.|Not filled in yet.|Noch nicht ausgefüllt.
Équipe A|Team A|Team A
Équipe B|Team B|Team B
Équipe C|Team C|Team C
Équipe D|Team D|Team D
Équipe centrale|Central team|Zentrales Team
Équipe {a}|Team {a}|Team {a}
Centrale|Central|Zentral
{n} BT ouvert|{n} open WO|{n} offener Auftrag
{n} BT ouverts|{n} open WOs|{n} offene Aufträge
AUCUN BT À TRAITER|NO WORK ORDER TO DO|KEIN AUFTRAG ZU TUN
Un nouveau BT apparaîtra ici dès qu’il sera déclaré.|A new work order will appear here as soon as it is opened.|Ein neuer Auftrag erscheint hier, sobald er gemeldet ist.
Vous n’avez aucun BT en cours.|You have no work order in progress.|Sie haben keinen laufenden Auftrag.
Vous n’avez aucun BT terminé.|You have no finished work order.|Sie haben keinen erledigten Auftrag.
En cours|In progress|In Arbeit
Terminés|Finished|Erledigt
Terminées|Finished|Erledigt
Terminée|Finished|Erledigt
Ouvert|Open|Offen
Ouverte|Open|Offen
Ouvertes|Open|Offen
Clôturé|Closed|Abgeschlossen
Clôturée|Closed|Abgeschlossen
clôturé|closed|abgeschlossen
annulé|cancelled|storniert
Annulé|Cancelled|Storniert
Annulée|Cancelled|Storniert
Nouvelle|New|Neu
Prise en charge|Taken|Übernommen
Pris en charge|Taken|Übernommen
En attente|Waiting|Wartend
Attente pièce|Waiting for part|Wartet auf Teil
Attribuée|Assigned|Zugewiesen
Annulé par le déclarant|Cancelled by the opener|Vom Melder storniert
BT {d}|WO {d}|Auftrag {d}
BT {a}, {b}|WO {a}, {b}|Auftrag {a}, {b}
BT {a} : {b} sur {c}|WO {a}: {b} of {c}|Auftrag {a}: {b} von {c}
N° {d}|No. {d}|Nr. {d}
BT N°|WO No.|Auftrag Nr.
BT|WO|Auftrag
BT à traiter|Work orders to do|Offene Aufgaben
BT ouvert|Work order open|Auftrag offen
BT clôturé|Work order closed|Auftrag abgeschlossen
BT annulé|Work order cancelled|Auftrag storniert
BT annulé par le déclarant|Work order cancelled by the opener|Auftrag vom Melder storniert
BT pris en charge|Work order taken|Auftrag übernommen
Bon de travail|Work order|Arbeitsauftrag
BON DE TRAVAIL|WORK ORDER|AUFTRAG
Maintenance industrielle|Industrial maintenance|Industrielle Instandhaltung
Ce bon de travail n’est pas disponible.|This work order is not available.|Dieser Arbeitsauftrag ist nicht verfügbar.
Ouvert le {a} par {b}|Opened on {a} by {b}|Geöffnet am {a} von {b}
Ouvert le {a}|Opened on {a}|Geöffnet am {a}
Ouvert par|Opened by|Geöffnet von
Clôturé par|Closed by|Abgeschlossen von
Par {a}, le {b}|By {a}, on {b}|Von {a}, am {b}
Par {a}|By {a}|Von {a}
Laissé par {a}|Left by {a}|Hinterlassen von {a}
Le {a}, {n} min d’intervention|On {a}, {n} min of work|Am {a}, {n} min Arbeit
Le {a}, par {b}. Motif : {c}|On {a}, by {b}. Reason: {c}|Am {a}, von {b}. Grund: {c}
Le {a}, par {b}|On {a}, by {b}|Am {a}, von {b}
Numéro provisoire {a}. Le serveur donne le numéro définitif dès que le réseau revient.|Provisional number {a}. The server gives the final number when the network is back.|Vorläufige Nummer {a}. Der Server vergibt die endgültige Nummer, sobald das Netz wieder da ist.
Numéro attribué|Number given|Nummer vergeben
: {a} (provisoire : {b})|: {a} (provisional: {b})|: {a} (vorläufig: {b})
Pris en charge par {a}. Vous pouvez ajouter votre intervention.|Taken by {a}. You can add your own work.|Von {a} übernommen. Sie können Ihre Arbeit ergänzen.
Pris en charge par {a}|Taken by {a}|Von {a} übernommen
Suivi par|Followed by|Betreut von
Vous avez ouvert ce BT : un autre agent doit le clôturer.|You opened this work order: another person must close it.|Sie haben diesen Auftrag geöffnet: eine andere Person muss ihn abschließen.
Vous avez ouvert ce BT : un autre agent doit le clôturer|You opened this work order: another person must close it|Sie haben diesen Auftrag geöffnet: eine andere Person muss ihn abschließen
Vous avez ouvert ce BT. Un autre agent doit le clôturer.|You opened this work order. Another person must close it.|Sie haben diesen Auftrag geöffnet. Eine andere Person muss ihn abschließen.
Le BT reste ouvert jusqu’à sa clôture par un autre agent.|The work order stays open until another person closes it.|Der Auftrag bleibt offen, bis eine andere Person ihn abschließt.
Un autre agent doit clôturer ce BT.|Another person must close this work order.|Eine andere Person muss diesen Auftrag abschließen.
Prendre en charge|Take it|Übernehmen
Remplir ce BT|Fill in this work order|Auftrag ausfüllen
Télécharger le BT|Download the work order|Auftrag herunterladen
Annuler mon BT|Cancel my work order|Meinen Auftrag stornieren
Demander l’annulation|Ask to cancel|Stornierung anfragen
Demander l’annulation ?|Ask to cancel?|Stornierung anfragen?
Annulation demandée|Cancellation asked|Stornierung angefragt
Annulation demandée le {a}. Un responsable doit répondre.|Cancellation asked on {a}. A manager must answer.|Stornierung am {a} angefragt. Ein Verantwortlicher muss antworten.
Annulation du bon de travail|Cancel the work order|Arbeitsauftrag stornieren
Confirmer l’annulation|Confirm the cancellation|Stornierung bestätigen
Ce BT est déjà pris en charge. L’annulation nécessite une autorisation.|This work order is already taken. Cancelling it needs an authorisation.|Dieser Auftrag ist schon übernommen. Die Stornierung braucht eine Genehmigung.
Ce BT est déjà pris en charge par {a}|This work order is already taken by {a}|Dieser Auftrag ist schon von {a} übernommen
Ce BT est déjà pris en charge|This work order is already taken|Dieser Auftrag ist schon übernommen
Ce BT vient d’être {a} par un autre agent|This work order has just been {a} by another person|Dieser Auftrag wurde gerade von einer anderen Person {a}
Ce BT est clôturé ou annulé|This work order is closed or cancelled|Dieser Auftrag ist abgeschlossen oder storniert
Ce BT est clôturé ou n’existe plus.|This work order is closed or no longer exists.|Dieser Auftrag ist abgeschlossen oder existiert nicht mehr.
Cette panne est clôturée|This breakdown is closed|Diese Störung ist abgeschlossen
Seul l’agent qui a ouvert ce BT peut l’annuler|Only the person who opened this work order can cancel it|Nur wer diesen Auftrag geöffnet hat, kann ihn stornieren
Motif|Reason|Grund
Motif obligatoire|Reason required|Grund erforderlich
Choisissez le motif|Choose the reason|Wählen Sie den Grund
Précisez le motif|Give the reason|Nennen Sie den Grund
Indiquez le motif|Give the reason|Geben Sie den Grund an
Erreur de déclaration|Opened by mistake|Irrtümlich gemeldet
Panne disparue|Breakdown gone|Störung verschwunden
Redémarrage spontané|Restarted by itself|Von selbst wieder angelaufen
Double déclaration de panne|Breakdown reported twice|Störung doppelt gemeldet
Mauvaise machine|Wrong machine|Falsche Maschine
Autre motif|Other reason|Anderer Grund
Autres informations|Other information|Weitere Angaben
La machine a-t-elle repris son fonctionnement normal sans intervention ?|Is the machine working normally again without any repair?|Läuft die Maschine ohne Eingriff wieder normal?
Temps|Times|Zeiten
Suivi du BT|Work order history|Verlauf des Auftrags
Temps d’arrêt|Downtime|Stillstandszeit
Avant la prise en charge|Before it was taken|Vor der Übernahme
Interventions ({n}), total|Work done ({n}), total|Arbeiten ({n}), gesamt
Sans arrêt|No stop|Ohne Stillstand
Réalisé|Done|Erledigt
Prévu|Planned|Geplant
Reste ouvert|Stays open|Bleibt offen
Déclaration|Report|Meldung
Clôture|Closing|Abschluss
Attribution|Assignment|Zuweisung
Modification|Change|Änderung
Création|Creation|Erstellung
Correction|Correction|Korrektur
Fiche de déclaration signée|Signed report|Unterschriebene Meldung
Demande d’aide|Help request|Hilfe angefragt
Fiche de clôture signée|Signed closing|Unterschriebener Abschluss
Pourquoi le BT reste-t-il ouvert ?|Why does the work order stay open?|Warum bleibt der Auftrag offen?
Suite par un autre agent|Another person continues|Eine andere Person macht weiter
En attente de pièces|Waiting for parts|Wartet auf Teile
En attente de fournisseur|Waiting for the supplier|Wartet auf den Lieferanten
Réglage long|Long adjustment|Lange Einstellung
Le BT reste ouvert|The work order stays open|Der Auftrag bleibt offen
Le BT reste ouvert, {a}|The work order stays open, {a}|Der Auftrag bleibt offen, {a}
Votre saisie a été retrouvée|Your entry was recovered|Ihre Eingabe wurde wiederhergestellt
Notification|Notification|Benachrichtigung
Notifications sur cet appareil|Notifications on this device|Benachrichtigungen auf diesem Gerät
Réponse du serveur incorrecte|Wrong answer from the server|Falsche Antwort vom Server
L’application n’est pas encore prête : rechargez la page|The app is not ready yet: reload the page|Die App ist noch nicht bereit: Seite neu laden
Notifications bloquées par le navigateur|Notifications blocked by the browser|Benachrichtigungen vom Browser blockiert
Activation impossible sur cet appareil|Cannot be turned on on this device|Aktivierung auf diesem Gerät nicht möglich
Terminez d’abord votre saisie, puis ouvrez la fiche|Finish your entry first, then open the record|Beenden Sie erst Ihre Eingabe, dann öffnen Sie den Eintrag
Être prévenu sur ce téléphone ?|Get alerts on this phone?|Auf diesem Telefon benachrichtigt werden?
Pannes urgentes et travail qui vous est confié, même quand l’application est fermée.|Urgent breakdowns and work given to you, even when the app is closed.|Dringende Störungen und Ihnen zugewiesene Arbeit, auch wenn die App geschlossen ist.
Activer|Turn on|Einschalten
Non merci|No thanks|Nein danke
Pas disponibles ici. Ouvrez la page Web de l’application avec Chrome, ou sur iPhone ajoutez-la d’abord à l’écran d’accueil.|Not available here. Open the web page of the app with Chrome, or on iPhone add it to the home screen first.|Hier nicht verfügbar. Öffnen Sie die Webseite der App mit Chrome, oder fügen Sie sie auf dem iPhone zuerst zum Startbildschirm hinzu.
Elles sont bloquées. Dans Chrome, touchez l’icône à gauche de l’adresse, puis « Autorisations », et autorisez les notifications.|They are blocked. In Chrome, tap the icon left of the address, then “Permissions”, and allow notifications.|Sie sind blockiert. Tippen Sie in Chrome auf das Symbol links neben der Adresse, dann auf „Berechtigungen“, und erlauben Sie Benachrichtigungen.
L’important|Important only|Nur Wichtiges
Toutes les pannes|All breakdowns|Alle Störungen
« L’important » : pannes urgentes et ce qui vous est confié.|“Important only”: urgent breakdowns and what is given to you.|„Nur Wichtiges“: dringende Störungen und was Ihnen zugewiesen ist.
Envoyer un essai|Send a test|Test senden
Désactiver|Turn off|Ausschalten
Recevez les pannes même quand l’application est fermée. Elles s’arrêtent quand vous vous déconnectez.|Receive breakdowns even when the app is closed. They stop when you log out.|Sie erhalten Störungen auch bei geschlossener App. Nach dem Abmelden kommen keine mehr.
Notifications non activées|Notifications not turned on|Benachrichtigungen nicht eingeschaltet
Notifications activées|Notifications turned on|Benachrichtigungen eingeschaltet
Notifications désactivées|Notifications turned off|Benachrichtigungen ausgeschaltet
Essai envoyé|Test sent|Test gesendet
Panne urgente {a} : {b}|Urgent breakdown {a}: {b}|Dringende Störung {a}: {b}
Panne urgente {a} : {b} et {n} de plus|Urgent breakdown {a}: {b} and {n} more|Dringende Störung {a}: {b} und {n} weitere
1. OUVERTURE DU BT|1. OPENING|1. ÖFFNUNG DES AUFTRAGS
2. INTERVENTIONS|2. WORK DONE|2. ARBEITEN
3. CLÔTURE DU BT|3. CLOSING|3. ABSCHLUSS DES AUFTRAGS
2. CLÔTURE DU BT|2. CLOSING|2. ABSCHLUSS DES AUFTRAGS
3. INTERVENTIONS|3. WORK DONE|3. ARBEITEN
: agent qui ouvre le BT|: the person who opens|: wer den Auftrag öffnet
: agent qui intervient et clôture|: the person who repairs and closes|: wer repariert und abschließt
Ouverture et clôture|Opening and closing|Öffnung und Abschluss
Formulaire|Form|Formular
Date|Date|Datum
Page|Page|Seite
Code machine|Machine code|Maschinencode
Réf. câble|Cable ref.|Kabel-Ref.
Date et heure de début|Start date and time|Beginn (Datum und Uhrzeit)
Date et heure de fin|End date and time|Ende (Datum und Uhrzeit)
Priorité|Priority|Priorität
A = Urgent|A = Urgent|A = Dringend
B = Court terme|B = Short term|B = Kurzfristig
C = Normal / jour|C = Normal / day|C = Normal / Tag
Urgent|Urgent|Dringend
Court terme|Short term|Kurzfristig
Normal / jour|Normal / day|Normal / Tag
Panne|Breakdown|Störung
Précision|Details|Genauere Angabe
Signature de l’ouverture|Signature, opening|Unterschrift zur Öffnung
Signature de la clôture|Signature, closing|Unterschrift zum Abschluss
Toucher pour signer|Touch to sign|Zum Unterschreiben tippen
Début de l’intervention|Start of the work|Beginn der Arbeit
Fin de l’intervention|End of the work|Ende der Arbeit
Travaux réalisés|Work done|Ausgeführte Arbeiten
Travaux|Work|Arbeiten
Résumé des travaux|Summary of the work|Zusammenfassung der Arbeiten
Résumé écrit sur la feuille|Summary written on the sheet|Zusammenfassung auf dem Blatt
Pièce changée|Part changed|Ersetztes Teil
Pièce changée (réf.)|Part changed (ref.)|Ersetztes Teil (Ref.)
Cause de la panne|Cause of the breakdown|Ursache der Störung
Cause|Cause|Ursache
État de la machine|State of the machine|Zustand der Maschine
État final de la machine|Final state of the machine|Endzustand der Maschine
En fonctionnement|Running|In Betrieb
En marche limitée|Running with limits|Eingeschränkt
Arrêtée|Stopped|Steht still
Non disponible|Not available|Nicht verfügbar
Disponible|Available|Verfügbar
Avec limitations|With limits|Mit Einschränkungen
Avec limites|With limits|Mit Einschränkungen
Visa : ouvert par|Signed: opened by|Unterschrift: geöffnet von
Visa : clôturé par|Signed: closed by|Unterschrift: abgeschlossen von
Équipe qui clôture|Team that closes|Abschließendes Team
Votre équipe|Your team|Ihr Team
Intervenant|Technician|Techniker
Intervention|Work|Arbeit
Intervention en cours|Work in progress|Laufende Arbeit
Intervention commencée|Work started|Arbeit begonnen
Ajouter une intervention|Add my work|Arbeit ergänzen
Ajoute votre ligne au tableau. Le BT reste ouvert pour le poste suivant.|Adds your line to the table. The work order stays open for the next shift.|Fügt Ihre Zeile in die Tabelle ein. Der Auftrag bleibt für die nächste Schicht offen.
Intervention ajoutée, le BT reste ouvert|Work added, the work order stays open|Arbeit ergänzt, der Auftrag bleibt offen
Touchez une case pour la remplir.|Touch a box to fill it in.|Tippen Sie auf ein Feld, um es auszufüllen.
{a} : vide, toucher pour remplir|{a}: empty, touch to fill in|{a}: leer, zum Ausfüllen tippen
signé|signed|unterschrieben
Signez la feuille|Sign the sheet|Unterschreiben Sie das Blatt
Signez pour clôturer|Sign to close|Unterschreiben Sie zum Abschließen
Signez dans le cadre|Sign in the box|Unterschreiben Sie im Feld
Signez dans le cadre avant d’enregistrer|Sign in the box before saving|Unterschreiben Sie im Feld, bevor Sie speichern
{a}, signez dans le cadre. C’est une signature simple : elle montre qui a signé et quand.|{a}, sign in the box. It is a simple signature: it shows who signed and when.|{a}, unterschreiben Sie im Feld. Es ist eine einfache Unterschrift: sie zeigt, wer wann unterschrieben hat.
Zone de signature|Signature area|Unterschriftsfeld
Feuille modifiée : signez à nouveau|Sheet changed: sign again|Blatt geändert: bitte neu unterschreiben
Feuille : {a} sur {b}|Sheet: {a} of {b}|Blatt: {a} von {b}
BT précédent|Previous work order|Vorheriger Auftrag
BT suivant|Next work order|Nächster Auftrag
Zoom avant|Zoom in|Vergrößern
Zoom arrière|Zoom out|Verkleinern
Taille de la feuille|Sheet size|Größe des Blatts
Largeur|Width|Breite
Plein écran|Full screen|Vollbild
Quitter le plein écran|Leave full screen|Vollbild beenden
Lecture|Reading|Lesen
Déclarer|Report|Melden
Déclarer la panne|Report the breakdown|Störung melden
Clôturer|Close|Abschließen
Clôturer le BT|Close the work order|Auftrag abschließen
Ouvrir un BT|Open a work order|Auftrag öffnen
Ouvrir le BT|Open the work order|Auftrag öffnen
Ouvrir ce BT|Open this work order|Diesen Auftrag öffnen
Déjà signalée : BT {a}|Already reported: WO {a}|Schon gemeldet: Auftrag {a}
Formulaire rapide|Quick form|Schnellformular
Lancer seulement le chrono|Only start the timer|Nur die Zeitmessung starten
Quelle machine ?|Which machine?|Welche Maschine?
Quelle panne ?|Which breakdown?|Welche Störung?
Choisir la machine|Choose the machine|Maschine auswählen
Choisir la ligne|Choose the line|Linie auswählen
Choisissez la machine|Choose the machine|Wählen Sie die Maschine
Choisissez l’équipement|Choose the machine|Wählen Sie die Maschine
Choisissez le site|Choose the site|Wählen Sie den Standort
Cochez le site|Tick the site|Kreuzen Sie den Standort an
Cochez votre équipe|Tick your team|Kreuzen Sie Ihr Team an
Choisissez votre équipe|Choose your team|Wählen Sie Ihr Team
Cochez l’état de la machine|Tick the state of the machine|Kreuzen Sie den Zustand der Maschine an
Cochez l’état final de la machine|Tick the final state of the machine|Kreuzen Sie den Endzustand der Maschine an
Indiquez l’état de la machine|Give the state of the machine|Geben Sie den Zustand der Maschine an
Indiquez la disponibilité de la machine|Give the state of the machine|Geben Sie an, ob die Maschine verfügbar ist
Choisissez la priorité|Choose the priority|Wählen Sie die Priorität
Indiquez la panne|Describe the breakdown|Geben Sie die Störung an
Choisissez le type de panne ou décrivez-la|Choose the type of breakdown or describe it|Wählen Sie die Art der Störung oder beschreiben Sie sie
Indiquez les travaux réalisés|Write the work done|Geben Sie die ausgeführten Arbeiten an
Indiquez ce qui a été fait|Write what was done|Geben Sie an, was gemacht wurde
Indiquez le début de l’intervention|Give the start of the work|Geben Sie den Beginn der Arbeit an
Indiquez la date et l’heure|Give the date and time|Geben Sie Datum und Uhrzeit an
Indiquez la date et l’heure de début|Give the start date and time|Geben Sie Datum und Uhrzeit des Beginns an
Indiquez la date et l’heure de fin|Give the end date and time|Geben Sie Datum und Uhrzeit des Endes an
Indiquez le déclarant|Give the name of the person who reports|Geben Sie den Melder an
Cette heure n’est pas encore passée|This time has not come yet|Diese Uhrzeit liegt noch in der Zukunft
La fin est avant le début|The end is before the start|Das Ende liegt vor dem Beginn
La fin est avant une intervention déjà saisie|The end is before work already entered|Das Ende liegt vor einer schon erfassten Arbeit
L’intervention est avant le début de la panne|The work is before the start of the breakdown|Die Arbeit liegt vor dem Beginn der Störung
Votre intervention n’est pas terminée : indiquez sa fin|Your work is not finished: give its end|Ihre Arbeit ist nicht beendet: geben Sie das Ende an
Une intervention n’est pas terminée : indiquez sa fin|Some work is not finished: give its end|Eine Arbeit ist nicht beendet: geben Sie das Ende an
Changement d’état impossible|This change of state is not possible|Statuswechsel nicht möglich
Terminer maintenant|Finish now|Jetzt beenden
Commencer maintenant|Start now|Jetzt beginnen
Maintenant|Now|Jetzt
Début|Start|Beginn
Fin|End|Ende
Ou choisir la date et l’heure|Or choose the date and time|Oder Datum und Uhrzeit wählen
Ou écrire la cause|Or write the cause|Oder die Ursache schreiben
Écrire|Write|Schreiben
Écrire le travail fait|Write the work done|Ausgeführte Arbeit schreiben
Décrire avec vos mots|Describe in your own words|Mit eigenen Worten beschreiben
Vider la case|Empty the box|Feld leeren
Pas dans la liste : écrivez-le dessous.|Not in the list: write it below.|Nicht in der Liste: unten eintragen.
Afficher toutes les machines ({n})|Show all machines ({n})|Alle Maschinen anzeigen ({n})
Machine pas dans la liste :|Machine not in the list:|Maschine nicht in der Liste:
Machine pas dans la liste : {a}|Machine not in the list: {a}|Maschine nicht in der Liste: {a}
Utiliser la référence « {a} »|Use the reference “{a}”|Referenz „{a}“ verwenden
Utiliser « {a} »|Use “{a}”|„{a}“ verwenden
en stock : {a}|in stock: {a}|auf Lager: {a}
en stock : à compter|in stock: to be counted|auf Lager: noch zu zählen
à compter|to be counted|noch zu zählen
Photos|Photos|Fotos
Photo de la panne|Photo of the breakdown|Foto der Störung
Photos du défaut|Photos of the defect|Fotos des Fehlers
Prendre une photo|Take a photo|Foto aufnehmen
Choisir une image|Choose a picture|Bild auswählen
Photo indisponible|Photo not available|Foto nicht verfügbar
Agrandir la photo|Enlarge the photo|Foto vergrößern
Retirer la photo|Remove the photo|Foto entfernen
Prendre la photo|Take the photo|Foto aufnehmen
Aucune caméra trouvée|No camera found|Keine Kamera gefunden
Autorisez la caméra dans les réglages du téléphone|Allow the camera in the phone settings|Erlauben Sie die Kamera in den Telefoneinstellungen
La caméra ne s’ouvre pas. Fermez les applications qui l’utilisent et réessayez|The camera does not open. Close the apps that use it and try again|Die Kamera öffnet sich nicht. Schließen Sie Apps, die sie benutzen, und versuchen Sie es erneut
Aucune application ne peut ouvrir une image|No app can open a picture|Keine App kann ein Bild öffnen
Fichier enregistré : {a}|File saved: {a}|Datei gespeichert: {a}
Export impossible : pas assez de place|Export not possible: not enough space|Export nicht möglich: zu wenig Speicherplatz
Équipement non précisé|Machine not given|Maschine nicht angegeben
Type non précisé|Type not given|Art nicht angegeben
Non précisé|Not given|Nicht angegeben
Non précisée|Not given|Nicht angegeben
Non renseigné|Not filled in|Nicht ausgefüllt
Non renseignée|Not filled in|Nicht ausgefüllt
Autre|Other|Andere
Ce fichier est illisible|This file cannot be read|Diese Datei ist nicht lesbar
J’ai besoin d’aide|I need help|Ich brauche Hilfe
De quoi avez-vous besoin ?|What do you need?|Was brauchen Sie?
Besoin d’un collègue|Need a colleague|Kollege benötigt
Pièce manquante|Missing part|Fehlendes Teil
Outillage manquant|Missing tools|Fehlendes Werkzeug
Documentation ou schéma|Documentation or diagram|Dokumentation oder Plan
Besoin de formation|Need training|Schulung benötigt
Situation à risque|Risk situation|Gefährliche Situation
Trop de travail en même temps|Too much work at once|Zu viel Arbeit gleichzeitig
Autre besoin|Other need|Anderer Bedarf
Expliquez en quelques mots|Explain in a few words|Erklären Sie es in wenigen Worten
Décrivez en quelques mots|Describe in a few words|Beschreiben Sie es in wenigen Worten
Envoyer au chef|Send to the manager|An die Leitung senden
Envoyer la demande|Send the request|Anfrage senden
Demande envoyée au chef|Request sent to the manager|Anfrage an die Leitung gesendet
Demande envoyée|Request sent|Anfrage gesendet
Cette demande est déjà envoyée|This request has already been sent|Diese Anfrage wurde schon gesendet
Cette demande est déjà terminée|This request is already finished|Diese Anfrage ist schon beendet
Choisissez ce dont vous avez besoin|Choose what you need|Wählen Sie, was Sie brauchen
Si le danger est immédiat, mettez-vous en sécurité et prévenez quelqu’un de vive voix.|If the danger is immediate, get to safety and tell someone in person.|Bei unmittelbarer Gefahr: bringen Sie sich in Sicherheit und sagen Sie jemandem persönlich Bescheid.
Le message peut arriver plus tard s’il n’y a pas de réseau.|The message may arrive later if there is no network.|Ohne Netz kann die Nachricht später ankommen.
Visible par vous et par le chef.|Visible to you and the manager.|Sichtbar für Sie und die Leitung.
Visible seulement par la personne, le chef et le collègue choisi.|Visible only to the person, the manager and the chosen colleague.|Nur sichtbar für die Person, die Leitung und den gewählten Kollegen.
Demandes d’aide|Help requests|Hilfeanfragen
Demandé par|Asked by|Angefragt von
Aide un collègue|Helping a colleague|Hilft einem Kollegen
: Confiée à {a}|: Given to {a}|: {a} zugeteilt
Je n’en ai plus besoin|I no longer need it|Ich brauche es nicht mehr
Je m’en occupe|I will handle it|Ich kümmere mich darum
Terminer la demande|Finish the request|Anfrage beenden
Demande terminée|Request finished|Anfrage beendet
Demande prise en charge|Request taken|Anfrage übernommen
Cette demande n’est pas disponible.|This request is not available.|Diese Anfrage ist nicht verfügbar.
Réponse ou résultat|Answer or result|Antwort oder Ergebnis
Reçue|Received|Erhalten
Le chef est prévenu|The manager has been told|Die Leitung ist informiert
Ma disponibilité|My availability|Meine Verfügbarkeit
Disponibilité|Availability|Verfügbarkeit
Disponibilité enregistrée|Availability saved|Verfügbarkeit gespeichert
En pause|On a break|In Pause
Choisissez votre disponibilité|Choose your availability|Wählen Sie Ihre Verfügbarkeit
Vu seulement par le chef, pour mieux répartir le travail. Aucune position, aucun chrono. Se périme après {n} heures.|Seen only by the manager, to share the work better. No location, no timer. Expires after {n} hours.|Nur die Leitung sieht dies, um die Arbeit besser zu verteilen. Kein Standort, keine Zeitmessung. Läuft nach {n} Stunden ab.
depuis le {a}|since {a}|seit {a}
Charte de l’équipe|Team charter|Charta des Teams
Nous surveillons les problèmes pour aider les personnes, et non les personnes pour créer des problèmes.|We watch problems to help people, not people to create problems.|Wir beobachten Probleme, um Menschen zu helfen, und nicht Menschen, um Probleme zu schaffen.
Message du chef, {a}|Message from the manager, {a}|Nachricht der Leitung, {a}
J’ai compris|I understand|Ich habe verstanden
Prévisualisation :|Preview:|Vorschau:
Déclarer la production|Report the production|Produktion melden
Corriger la production|Correct the production|Produktion korrigieren
Production déclarée|Production reported|Produktion gemeldet
Production corrigée|Production corrected|Produktion korrigiert
Production du {a}|Production of {a}|Produktion vom {a}
Importer un fichier|Import a file|Datei importieren
Importer la production|Import the production|Produktion importieren
Importer|Import|Importieren
Filtrer|Filter|Filtern
Tous|All|Alle
Toutes|All|Alle
Tous les sites|All sites|Alle Standorte
Aucune|None|Keine
Aucune ligne|No line|Keine Linie
Jour|Day|Tag
Jour (équipe de nuit : jour du début)|Day (night shift: day it starts)|Tag (Nachtschicht: Tag des Beginns)
Jour, équipe, site|Day, team, site|Tag, Team, Standort
Quantité|Quantity|Menge
Quantité bonne|Good quantity|Gutmenge
Quantité prévue|Planned quantity|Geplante Menge
Qté bonne|Good qty|Gutmenge
Bonnes|Good|Gut
Prévues|Planned|Geplant
Objectif|Target|Ziel
Rebut|Scrap|Ausschuss
Retouches|Rework|Nacharbeit
Unité|Unit|Einheit
Unité de tout le fichier|Unit for the whole file|Einheit der ganzen Datei
pièces|pieces|Stück
faisceaux|harnesses|Kabelbäume
câbles|cables|Kabel
mètres|metres|Meter
Ordre|Order|Fertigungsauftrag
Ordre de fabrication|Production order|Fertigungsauftrag
Référence|Reference|Referenz
Référence produit|Product reference|Produktreferenz
Remarque|Remark|Bemerkung
Cause de l’écart|Reason for the gap|Grund der Abweichung
Article, poste, cause de l’écart|Item, position, reason for the gap|Artikel, Arbeitsplatz, Grund der Abweichung
Panne, matière, réglage, attente…|Breakdown, material, adjustment, waiting…|Störung, Material, Einstellung, Warten…
Laissez vide ce que vous ne savez pas : vide ne veut pas dire zéro.|Leave empty what you do not know: empty does not mean zero.|Lassen Sie leer, was Sie nicht wissen: leer heißt nicht Null.
Non calculé, objectif absent|Not calculated, no target|Nicht berechnet, kein Ziel
Objectif non renseigné, taux non calculé|No target given, rate not calculated|Kein Ziel angegeben, Quote nicht berechnet
Rebut non renseigné|Scrap not filled in|Ausschuss nicht ausgefüllt
Aucune production déclarée sur cette période.|No production reported for this period.|Für diesen Zeitraum ist keine Produktion gemeldet.
Aucune déclaration sur cette période.|No report for this period.|Keine Meldung in diesem Zeitraum.
Déclarations|Reports|Meldungen
Arrêts déclarés sur la même période|Stops reported in the same period|Gemeldete Stillstände im selben Zeitraum
Aucun arrêt déclaré.|No stop reported.|Kein Stillstand gemeldet.
Par ligne ou machine|By line or machine|Nach Linie oder Maschine
Par équipe|By team|Nach Team
Par poste|By position|Nach Arbeitsplatz
Par article|By item|Nach Artikel
Dernière déclaration ou correction le {a}. Taux : bonnes ÷ prévues, sur les déclarations qui ont un objectif.|Last report or correction on {a}. Rate: good ÷ planned, on reports that have a target.|Letzte Meldung oder Korrektur am {a}. Quote: gut ÷ geplant, bei Meldungen mit Ziel.
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut non renseigné.|{p}% of the target, target known for {n} report of {m}. Scrap not filled in.|{p} % des Ziels, Ziel bekannt bei {n} Meldung von {m}. Ausschuss nicht ausgefüllt.
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut non renseigné.|{p}% of the target, target known for {n} reports of {m}. Scrap not filled in.|{p} % des Ziels, Ziel bekannt bei {n} Meldungen von {m}. Ausschuss nicht ausgefüllt.
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut {q}, soit {r} %.|{p}% of the target, target known for {n} report of {m}. Scrap {q}, or {r}%.|{p} % des Ziels, Ziel bekannt bei {n} Meldung von {m}. Ausschuss {q}, das sind {r} %.
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut {q}, soit {r} %.|{p}% of the target, target known for {n} reports of {m}. Scrap {q}, or {r}%.|{p} % des Ziels, Ziel bekannt bei {n} Meldungen von {m}. Ausschuss {q}, das sind {r} %.
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut {q}, soit {r} % ({s} déclaration sur {t}).|{p}% of the target, target known for {n} report of {m}. Scrap {q}, or {r}% ({s} report of {t}).|{p} % des Ziels, Ziel bekannt bei {n} Meldung von {m}. Ausschuss {q}, das sind {r} % ({s} Meldung von {t}).
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut {q}, soit {r} % ({s} déclaration sur {t}).|{p}% of the target, target known for {n} reports of {m}. Scrap {q}, or {r}% ({s} report of {t}).|{p} % des Ziels, Ziel bekannt bei {n} Meldungen von {m}. Ausschuss {q}, das sind {r} % ({s} Meldung von {t}).
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut {q}, soit {r} % ({s} déclarations sur {t}).|{p}% of the target, target known for {n} reports of {m}. Scrap {q}, or {r}% ({s} reports of {t}).|{p} % des Ziels, Ziel bekannt bei {n} Meldungen von {m}. Ausschuss {q}, das sind {r} % ({s} Meldungen von {t}).
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut {q}, soit {r} % ({s} déclarations sur {t}).|{p}% of the target, target known for {n} report of {m}. Scrap {q}, or {r}% ({s} reports of {t}).|{p} % des Ziels, Ziel bekannt bei {n} Meldung von {m}. Ausschuss {q}, das sind {r} % ({s} Meldungen von {t}).
{p} % de l’objectif. Rebut {q}, soit {r} % ({s} déclaration sur {t}).|{p}% of the target. Scrap {q}, or {r}% ({s} report of {t}).|{p} % des Ziels. Ausschuss {q}, das sind {r} % ({s} Meldung von {t}).
{p} % de l’objectif. Rebut {q}, soit {r} % ({s} déclarations sur {t}).|{p}% of the target. Scrap {q}, or {r}% ({s} reports of {t}).|{p} % des Ziels. Ausschuss {q}, das sind {r} % ({s} Meldungen von {t}).
{p} % de l’objectif. Rebut {q}, soit {r} %.|{p}% of the target. Scrap {q}, or {r}%.|{p} % des Ziels. Ausschuss {q}, das sind {r} %.
{p} % de l’objectif. Rebut non renseigné.|{p}% of the target. Scrap not filled in.|{p} % des Ziels. Ausschuss nicht ausgefüllt.
Objectif non renseigné, taux non calculé. Rebut non renseigné.|No target given, rate not calculated. Scrap not filled in.|Kein Ziel angegeben, Quote nicht berechnet. Ausschuss nicht ausgefüllt.
Objectif non renseigné, taux non calculé. Rebut {q}, soit {r} %.|No target given, rate not calculated. Scrap {q}, or {r}%.|Kein Ziel angegeben, Quote nicht berechnet. Ausschuss {q}, das sind {r} %.
{n} min, sur {m} BT : {a}|{n} min, on {m} WO: {a}|{n} min, Aufträge {m}: {a}
Déclaré par|Reported by|Gemeldet von
Déclaré à la main|Entered by hand|Von Hand eingegeben
Déclaré à la main par {a}, {b}|Entered by hand by {a}, {b}|Von Hand eingegeben von {a}, {b}
Importé d’un fichier|Imported from a file|Aus einer Datei importiert
Importé d’un fichier par {a}, {b}|Imported from a file by {a}, {b}|Aus einer Datei importiert von {a}, {b}
Source|Source|Quelle
Production du {a}, {b}|Production of {a}, {b}|Produktion vom {a}, {b}
Annuler la déclaration|Cancel the report|Meldung stornieren
Annuler cette déclaration ?|Cancel this report?|Diese Meldung stornieren?
Déclaration annulée|Report cancelled|Meldung storniert
Déclaration annulée. Elle ne compte plus dans les totaux.|Report cancelled. It no longer counts in the totals.|Meldung storniert. Sie zählt nicht mehr in den Summen.
Choisissez la ligne ou la machine|Choose the line or the machine|Wählen Sie die Linie oder die Maschine
Aucune machine précise|No particular machine|Keine bestimmte Maschine
Aucune ligne enregistrée. Choisissez une machine, ou demandez à l’administrateur d’ajouter les lignes|No line saved. Choose a machine, or ask the administrator to add the lines|Keine Linie gespeichert. Wählen Sie eine Maschine, oder bitten Sie den Administrator, die Linien anzulegen
Indiquez la quantité bonne|Give the good quantity|Geben Sie die Gutmenge an
Indiquez le jour|Give the day|Geben Sie den Tag an
Choisissez l’équipe|Choose the team|Wählen Sie das Team
Ce jour n’est pas encore arrivé|This day has not come yet|Dieser Tag liegt noch in der Zukunft
Unité incorrecte|Wrong unit|Falsche Einheit
Cette machine n’existe plus|This machine no longer exists|Diese Maschine existiert nicht mehr
Cette déclaration est annulée|This report is cancelled|Diese Meldung ist storniert
Prévu : laissez vide si l’objectif n’est pas connu|Planned: leave empty if the target is not known|Geplant: leer lassen, wenn das Ziel nicht bekannt ist
{a} : quantité incorrecte|{a}: wrong quantity|{a}: falsche Menge
Quantité incorrecte|Wrong quantity|Falsche Menge
Déjà déclaré par {a} pour ce jour, cette équipe et cette ligne : corrigez cette déclaration|Already reported by {a} for this day, team and line: correct that report|Schon von {a} für diesen Tag, dieses Team und diese Linie gemeldet: korrigieren Sie diese Meldung
Seule la personne qui a déclaré, ou l’administrateur, peut corriger|Only the person who reported, or the administrator, can correct it|Nur der Melder oder der Administrator kann korrigieren
Seule la personne qui a déclaré, ou l’administrateur, peut annuler|Only the person who reported, or the administrator, can cancel it|Nur der Melder oder der Administrator kann stornieren
Préparez une liste Excel (.xlsx) ou CSV : une ligne par jour, équipe et ligne (ou machine), les titres des colonnes en haut. Le jour, l’équipe, la ligne ou la machine et la quantité bonne sont obligatoires.|Prepare an Excel (.xlsx) or CSV list: one row per day, team and line (or machine), column titles at the top. The day, the team, the line or machine and the good quantity are required.|Bereiten Sie eine Excel-Liste (.xlsx) oder CSV-Liste vor: eine Zeile pro Tag, Team und Linie (oder Maschine), Spaltentitel oben. Tag, Team, Linie oder Maschine und Gutmenge sind Pflicht.
Rien n’est enregistré avant votre accord : vous voyez d’abord le résultat.|Nothing is saved before you agree: you see the result first.|Vor Ihrer Zustimmung wird nichts gespeichert: Sie sehen zuerst das Ergebnis.
Choisir le fichier|Choose the file|Datei auswählen
Choisir un autre fichier|Choose another file|Andere Datei auswählen
Télécharger un modèle|Download a template|Vorlage herunterladen
Excel|Excel|Excel
PDF|PDF|PDF
Nouvelles|New|Neu
À corriger|To correct|Zu korrigieren
Déjà là, inchangées|Already there, unchanged|Schon vorhanden, unverändert
Refusées|Refused|Abgelehnt
Refusée|Refused|Abgelehnt
Colonnes reconnues : {n} sur {m}|Columns recognised: {n} of {m}|Erkannte Spalten: {n} von {m}
Pas dans le fichier|Not in the file|Nicht in der Datei
Corriger aussi les déclarations qui existent déjà. L’ancienne valeur reste dans l’historique. Une case vide n’efface rien.|Also correct reports that already exist. The old value stays in the history. An empty cell erases nothing.|Auch schon vorhandene Meldungen korrigieren. Der alte Wert bleibt im Verlauf. Eine leere Zelle löscht nichts.
Les lignes refusées ne seront pas ajoutées. Corrigez-les dans le fichier, puis recommencez : les autres ne seront pas doublées.|Refused rows will not be added. Correct them in the file, then start again: the others will not be doubled.|Abgelehnte Zeilen werden nicht hinzugefügt. Korrigieren Sie sie in der Datei und beginnen Sie neu: die anderen werden nicht verdoppelt.
Ligne {n} du fichier|File row {n}|Zeile {n} der Datei
Ligne inconnue : {a}. Demandez à l’administrateur de l’ajouter|Unknown line: {a}. Ask the administrator to add it|Unbekannte Linie: {a}. Bitten Sie den Administrator, sie anzulegen
Équipe inconnue : {a}|Unknown team: {a}|Unbekanntes Team: {a}
Peut-être la même production que la ligne {n} du fichier : même jour, équipe et ligne|Maybe the same production as file row {n}: same day, team and line|Vielleicht dieselbe Produktion wie Zeile {n} der Datei: gleicher Tag, gleiches Team und gleiche Linie
Enregistrer {n} déclarations|Save {n} reports|{n} Meldungen speichern
Enregistrer {n} déclaration|Save {n} report|{n} Meldung speichern
Enregistrer {n} déclarations ?|Save {n} reports?|{n} Meldungen speichern?
Enregistrer {n} déclaration ?|Save {n} report?|{n} Meldung speichern?
{n} déclarations ajoutées, {m} corrigée|{n} reports added, {m} corrected|{n} Meldungen hinzugefügt, {m} korrigiert
{n} déclarations ajoutées, {m} corrigées|{n} reports added, {m} corrected|{n} Meldungen hinzugefügt, {m} korrigiert
{n} déclarations ajoutées|{n} reports added|{n} Meldungen hinzugefügt
{n} déclaration ajoutée|{n} report added|{n} Meldung hinzugefügt
{n} déclarations corrigées|{n} reports corrected|{n} Meldungen korrigiert
{n} déclaration corrigée|{n} report corrected|{n} Meldung korrigiert
Résultat du {a} au {b}|Result from {a} to {b}|Ergebnis vom {a} bis {b}
Résultat le {a}|Result on {a}|Ergebnis am {a}
Fichier trop grand|File too large|Datei zu groß
Fichier abîmé|Damaged file|Beschädigte Datei
Ce fichier est vide|This file is empty|Diese Datei ist leer
Ce fichier ne peut pas être lu|This file cannot be read|Diese Datei kann nicht gelesen werden
Choisissez un fichier Excel (.xlsx) ou CSV|Choose an Excel (.xlsx) or CSV file|Wählen Sie eine Excel-Datei (.xlsx) oder CSV-Datei
Ancien format .xls : dans Excel, enregistrez le fichier en .xlsx|Old .xls format: in Excel, save the file as .xlsx|Altes Format .xls: speichern Sie die Datei in Excel als .xlsx
Aucune production à enregistrer|No production to save|Keine Produktion zu speichern
Rien à enregistrer|Nothing to save|Nichts zu speichern
Faire la passation|Hand over|Übergabe machen
Transmettre et recevoir|Give and receive|Übergeben und annehmen
Nouvelle passation|New handover|Neue Übergabe
Équipe qui part|Team leaving|Abgebendes Team
Équipe qui arrive|Team arriving|Übernehmendes Team
Équipe {a} vers équipe {b}|Team {a} to team {b}|Team {a} an Team {b}
Rempli automatiquement|Filled in automatically|Automatisch ausgefüllt
À terminer par l’équipe suivante|To finish by the next team|Vom nächsten Team zu beenden
À terminer|To finish|Zu beenden
Sécurité et consignes|Safety and instructions|Sicherheit und Anweisungen
Sécurité|Safety|Sicherheit
Après l’enregistrement, la passation ne change plus. L’équipe qui arrive la reçoit avec son nom.|After saving, the handover no longer changes. The arriving team receives it with their name.|Nach dem Speichern ändert sich die Übergabe nicht mehr. Das übernehmende Team nimmt sie mit Namen an.
Enregistrer la passation|Save the handover|Übergabe speichern
Passation enregistrée|Handover saved|Übergabe gespeichert
Recevoir la passation|Receive the handover|Übergabe annehmen
J’ai reçu la passation|I received the handover|Ich habe die Übergabe erhalten
J’ai reçu|I received it|Erhalten
Passation reçue|Handover received|Übergabe erhalten
Pas encore reçue|Not received yet|Noch nicht angenommen
À recevoir|To receive|Anzunehmen
Reçue par|Received by|Angenommen von
Reçue par {a}|Received by {a}|Angenommen von {a}
Un agent de l’équipe qui arrive doit la recevoir.|Someone from the arriving team must receive it.|Jemand aus dem übernehmenden Team muss sie annehmen.
Un autre agent doit recevoir cette passation|Another person must receive this handover|Eine andere Person muss diese Übergabe annehmen
Déjà reçue par {a}|Already received by {a}|Schon von {a} angenommen
Choisissez l’équipe qui part|Choose the team leaving|Wählen Sie das abgebende Team
Choisissez l’équipe qui arrive|Choose the team arriving|Wählen Sie das übernehmende Team
L’équipe qui arrive doit être différente|The arriving team must be different|Das übernehmende Team muss ein anderes sein
Aucune passation enregistrée.|No handover saved.|Keine Übergabe gespeichert.
Passation du {a}|Handover of {a}|Übergabe vom {a}
Passation du {a}, {b}|Handover of {a}, {b}|Übergabe vom {a}, {b}
Situation le {a}|Situation on {a}|Stand am {a}
Rédigée par|Written by|Verfasst von
{n} BT ouvert, {m} machine arrêtée|{n} open WO, {m} machine stopped|{n} offener Auftrag, {m} Maschine steht
{n} BT ouverts, {m} machine arrêtée|{n} open WOs, {m} machine stopped|{n} offene Aufträge, {m} Maschine steht
{n} BT ouvert, {m} machines arrêtées|{n} open WO, {m} machines stopped|{n} offener Auftrag, {m} Maschinen stehen
{n} BT ouverts, {m} machines arrêtées|{n} open WOs, {m} machines stopped|{n} offene Aufträge, {m} Maschinen stehen
{n} machine arrêtée, {m} en marche limitée|{n} machine stopped, {m} running with limits|{n} Maschine steht, {m} eingeschränkt
{n} machines arrêtées, {m} en marche limitée|{n} machines stopped, {m} running with limits|{n} Maschinen stehen, {m} eingeschränkt
{n} machine arrêtée|{n} machine stopped|{n} Maschine steht
{n} machines arrêtées|{n} machines stopped|{n} Maschinen stehen
{n} en marche limitée|{n} running with limits|{n} eingeschränkt
Aucune machine arrêtée ou limitée|No machine stopped or limited|Keine Maschine steht oder ist eingeschränkt
Aucun BT ouvert|No open work order|Kein offener Auftrag
Aucun BT clôturé ces {n} dernières heures|No work order closed in the last {n} hours|Kein Auftrag in den letzten {n} Stunden abgeschlossen
{n} BT clôturés ces {m} dernières heures|{n} WOs closed in the last {m} hours|{n} Aufträge in den letzten {m} Stunden abgeschlossen
{n} BT clôturé ces {m} dernières heures|{n} WO closed in the last {m} hours|{n} Auftrag in den letzten {m} Stunden abgeschlossen
Aucun préventif à faire|No preventive work to do|Keine vorbeugende Wartung fällig
{n} préventifs à faire|{n} preventive jobs to do|{n} vorbeugende Wartungen fällig
{n} préventif à faire|{n} preventive job to do|{n} vorbeugende Wartung fällig
Aucune production déclarée pour cette équipe aujourd’hui|No production reported for this team today|Heute keine Produktion für dieses Team gemeldet
Production déclarée de l’équipe : {a}|Production reported by the team: {a}|Gemeldete Produktion des Teams: {a}
priorité {a}|priority {a}|Priorität {a}
personne désignée|no one assigned|niemand zugewiesen
Déclarer une non-conformité|Report a non-conformity|Abweichung melden
Non-conformité|Non-conformity|Abweichung
Non-conformités et contrôles|Non-conformities and checks|Abweichungen und Prüfungen
Non-conformités de ce BT|Non-conformities of this work order|Abweichungen zu diesem Auftrag
Non-conformité déclarée|Non-conformity reported|Abweichung gemeldet
Faire un contrôle|Do a check|Prüfung machen
Contrôles|Checks|Prüfungen
Contrôle|Check|Prüfung
Contrôle qualité|Quality check|Qualitätsprüfung
Contrôle visuel|Visual check|Sichtprüfung
Contrôle enregistré|Check saved|Prüfung gespeichert
Enregistrer le contrôle|Save the check|Prüfung speichern
Autre contrôle|Other check|Andere Prüfung
Validation première pièce|First piece approval|Erstteilfreigabe
Contrôle après intervention|Check after repair|Prüfung nach Reparatur
Échantillonnage|Sampling|Stichprobe
Lots bloqués|Blocked batches|Gesperrte Chargen
Lots suspects|Suspect batches|Verdächtige Chargen
Actions en retard|Late actions|Verspätete Maßnahmen
Action en retard|Late action|Verspätete Maßnahme
Numéro, lot, article, ligne…|Number, batch, item, line…|Nummer, Charge, Artikel, Linie…
Aucune non-conformité ouverte.|No open non-conformity.|Keine offene Abweichung.
Aucune non-conformité terminée.|No finished non-conformity.|Keine erledigte Abweichung.
Aucun contrôle enregistré.|No check saved.|Keine Prüfung gespeichert.
Défauts les plus déclarés|Most reported defects|Am häufigsten gemeldete Fehler
Compté sur les non-conformités déclarées. Le nombre de pièces contrôlées n’est pas connu : aucun taux n’est calculé.|Counted on reported non-conformities. The number of pieces checked is not known: no rate is calculated.|Gezählt nach gemeldeten Abweichungen. Die Zahl der geprüften Teile ist nicht bekannt: es wird keine Quote berechnet.
Liée au BT {a}|Linked to WO {a}|Verknüpft mit Auftrag {a}
Lié au BT {a}|Linked to WO {a}|Verknüpft mit Auftrag {a}
Défaut|Defect|Fehler
Que constate-t-on ?|What do you see?|Was stellen Sie fest?
Choisir l’article|Choose the item|Artikel auswählen
Aucun article précis|No particular item|Kein bestimmter Artikel
Lot|Batch|Charge
Numéro de lot|Batch number|Chargennummer
Lot {a}|Batch {a}|Charge {a}
Lot bloqué|Batch blocked|Charge gesperrt
Lot suspect|Batch suspect|Charge verdächtig
Lot libéré|Batch released|Charge freigegeben
Lot à retoucher|Batch to rework|Charge zur Nacharbeit
Lot rebuté|Batch scrapped|Charge Ausschuss
Suspect|Suspect|Verdächtig
Bloqué|Blocked|Gesperrt
Libéré|Released|Freigegeben
À retoucher|To rework|Nachzuarbeiten
Rebuté|Scrapped|Ausschuss
Lot {a} bloqué.|Batch {a} blocked.|Charge {a} gesperrt.
Lot {a} suspect.|Batch {a} suspect.|Charge {a} verdächtig.
: Lot {a} : bloqué|: Batch {a}: blocked|: Charge {a}: gesperrt
: Lot {a} : suspect|: Batch {a}: suspect|: Charge {a}: verdächtig
Ne pas utiliser ni livrer avant la décision.|Do not use or deliver before the decision.|Vor der Entscheidung nicht verwenden und nicht liefern.
À isoler en attendant la décision.|Keep apart until the decision.|Bis zur Entscheidung getrennt lagern.
Bloquer ce lot tout de suite|Block this batch now|Diese Charge sofort sperren
Sans cette case, le lot est noté « suspect ». Seule une personne autorisée peut le libérer.|Without this box, the batch is marked “suspect”. Only an authorised person can release it.|Ohne dieses Häkchen gilt die Charge als „verdächtig“. Nur eine berechtigte Person kann sie freigeben.
Seule une personne autorisée peut libérer le lot.|Only an authorised person can release the batch.|Nur eine berechtigte Person kann die Charge freigeben.
Quantité concernée|Quantity concerned|Betroffene Menge
Fait tout de suite|Done right away|Sofort gemacht
Action immédiate|Immediate action|Sofortmaßnahme
Actions|Actions|Maßnahmen
Aucune action.|No action.|Keine Maßnahme.
Mes actions qualité|My quality actions|Meine Qualitätsmaßnahmen
Chercher la cause|Look for the cause|Ursache suchen
Pas encore trouvée|Not found yet|Noch nicht gefunden
Avant de clôturer : {a}|Before closing: {a}|Vor dem Abschluss: {a}
Décider du lot|Decide on the batch|Über die Charge entscheiden
Bloquer le lot|Block the batch|Charge sperren
Bloquer|Block|Sperren
Libérer|Release|Freigeben
Envoyer en retouche|Send to rework|Zur Nacharbeit geben
Mettre au rebut|Scrap|Als Ausschuss buchen
Raison de la décision|Reason for the decision|Grund der Entscheidung
Indiquez la raison de la décision|Give the reason for the decision|Geben Sie den Grund der Entscheidung an
Décision enregistrée|Decision saved|Entscheidung gespeichert
On cherche ce qui, dans la méthode, la machine ou la matière, a permis le défaut. Pas un coupable.|We look for what, in the method, the machine or the material, allowed the defect. Not for someone to blame.|Wir suchen, was in der Methode, der Maschine oder dem Material den Fehler ermöglicht hat. Keinen Schuldigen.
Pourquoi {n} ?|Why {n}?|Warum {n}?
Pourquoi ?|Why?|Warum?
Cause retenue|Cause kept|Festgestellte Ursache
Ajouter une action|Add an action|Maßnahme hinzufügen
Corrective|Corrective|Korrektur
Préventive|Preventive|Vorbeugung
Corrective : supprimer la cause|Corrective: remove the cause|Korrektur: Ursache beseitigen
Préventive : éviter ailleurs|Preventive: avoid it elsewhere|Vorbeugung: anderswo vermeiden
Action|Action|Maßnahme
Responsable|Person in charge|Verantwortlich
Choisir une personne|Choose a person|Person auswählen
Pour le|Due on|Bis zum
pour le {a}|due on {a}|bis zum {a}
en retard|late|verspätet
Faite le {a}|Done on {a}|Erledigt am {a}
Fait|Done|Erledigt
Action ajoutée|Action added|Maßnahme hinzugefügt
Action faite|Action done|Maßnahme erledigt
Action retirée|Action removed|Maßnahme entfernt
Retirer cette action ?|Remove this action?|Diese Maßnahme entfernen?
Vérifier l’efficacité|Check that it worked|Wirksamkeit prüfen
Les actions ont-elles réglé le problème ?|Did the actions solve the problem?|Haben die Maßnahmen das Problem gelöst?
Oui, efficace|Yes, it worked|Ja, wirksam
Non, à reprendre|No, start again|Nein, neu beginnen
Efficace|It worked|Wirksam
Pas efficace|Did not work|Nicht wirksam
Efficacité vérifiée|Checked, it worked|Wirksamkeit geprüft
Action pas efficace|The action did not work|Maßnahme nicht wirksam
Ce qui a été vérifié|What was checked|Was geprüft wurde
Indiquez ce qui a été vérifié|Write what was checked|Geben Sie an, was geprüft wurde
Vérification enregistrée|Check saved|Prüfung gespeichert
Conclusion|Conclusion|Fazit
Écrivez une conclusion|Write a conclusion|Schreiben Sie ein Fazit
Clôturée le {a}|Closed on {a}|Abgeschlossen am {a}
Non-conformité clôturée|Non-conformity closed|Abweichung abgeschlossen
Annuler cette fiche|Cancel this record|Diesen Eintrag stornieren
Annuler cette fiche ?|Cancel this record?|Diesen Eintrag stornieren?
Annuler la fiche|Cancel the record|Eintrag stornieren
Fiche annulée|Record cancelled|Eintrag storniert
Rouvrir|Reopen|Wieder öffnen
Rouvrir cette fiche ?|Reopen this record?|Diesen Eintrag wieder öffnen?
Fiche rouverte|Record reopened|Eintrag wieder geöffnet
Fiche corrigée|Record corrected|Eintrag korrigiert
Cette fiche ne peut plus être corrigée.|This record can no longer be corrected.|Dieser Eintrag kann nicht mehr korrigiert werden.
Sera noté sur la fiche : {a}|Will be written on the record: {a}|Wird im Eintrag vermerkt: {a}
Conforme|Conforming|In Ordnung
Non conforme|Not conforming|Nicht in Ordnung
Visuel|Visual|Sichtprüfung
Mesures|Measurements|Messwerte
Mesure|Measurement|Messwert
Aucune mesure.|No measurement.|Kein Messwert.
Dans les limites|Within limits|Innerhalb der Grenzen
Hors limites|Out of limits|Außerhalb der Grenzen
Non mesuré : {a}|Not measured: {a}|Nicht gemessen: {a}
Une mesure laissée vide est notée « non mesurée ».|A measurement left empty is marked “not measured”.|Ein leer gelassener Messwert gilt als „nicht gemessen“.
Après l’enregistrement, un contrôle ne change plus.|After saving, a check no longer changes.|Nach dem Speichern ändert sich eine Prüfung nicht mehr.
Aucune limite enregistrée. L’administrateur les ajoute à partir des documents de l’entreprise. Le contrôle visuel reste possible.|No limit saved. The administrator adds them from company documents. The visual check is still possible.|Keine Grenzwerte gespeichert. Der Administrator trägt sie aus den Unterlagen der Firma ein. Die Sichtprüfung bleibt möglich.
Aucune limite enregistrée pour cet article. L’administrateur les ajoute à partir des documents de l’entreprise. Le contrôle visuel reste possible.|No limit saved for this item. The administrator adds them from company documents. The visual check is still possible.|Keine Grenzwerte für diesen Artikel gespeichert. Der Administrator trägt sie aus den Unterlagen der Firma ein. Die Sichtprüfung bleibt möglich.
Déclarer la non-conformité|Report the non-conformity|Abweichung melden
Contrôle d’origine|Original check|Ursprüngliche Prüfung
Fait par|Done by|Gemacht von
Choisissez le défaut|Choose the defect|Wählen Sie den Fehler
Décrivez le défaut|Describe the defect|Beschreiben Sie den Fehler
Indiquez la ligne, la machine ou l’article|Give the line, the machine or the item|Geben Sie Linie, Maschine oder Artikel an
Quantité concernée : laissez vide si elle n’est pas connue|Quantity concerned: leave empty if not known|Betroffene Menge: leer lassen, wenn nicht bekannt
Indiquez le lot à bloquer|Give the batch to block|Geben Sie die zu sperrende Charge an
Contrôle visuel : conforme ou non conforme ?|Visual check: conforming or not?|Sichtprüfung: in Ordnung oder nicht?
Décrivez ce qui n’est pas conforme|Describe what is not conforming|Beschreiben Sie, was nicht in Ordnung ist
Choisissez le contrôle|Choose the check|Wählen Sie die Prüfung
Mesure incorrecte : {a}|Wrong measurement: {a}|Falscher Messwert: {a}
Décrivez l’action|Describe the action|Beschreiben Sie die Maßnahme
Choisissez le responsable de l’action|Choose the person in charge of the action|Wählen Sie den Verantwortlichen der Maßnahme
Indiquez la date de l’action|Give the date of the action|Geben Sie das Datum der Maßnahme an
Terminez d’abord les actions|Finish the actions first|Beenden Sie zuerst die Maßnahmen
Aucune action à vérifier|No action to check|Keine Maßnahme zu prüfen
Cette action est déjà faite|This action is already done|Diese Maßnahme ist schon erledigt
Indiquez d’abord le numéro du lot|Give the batch number first|Geben Sie zuerst die Chargennummer an
Seule la personne qui a déclaré, ou la personne qui décide des lots, peut corriger|Only the person who reported, or the person who decides on batches, can correct it|Nur der Melder oder wer über Chargen entscheidet, kann korrigieren
Seule la personne qui a déclaré, ou la personne qui décide des lots, peut annuler|Only the person who reported, or the person who decides on batches, can cancel it|Nur der Melder oder wer über Chargen entscheidet, kann stornieren
Procédures, schémas, solutions|Procedures, diagrams, solutions|Anleitungen, Pläne, Lösungen
Procédures, schémas et solutions validées.|Approved procedures, diagrams and solutions.|Freigegebene Anleitungen, Pläne und Lösungen.
Chercher un document|Search for a document|Dokument suchen
Machine, panne, code erreur, mot-clé…|Machine, breakdown, error code, keyword…|Maschine, Störung, Fehlercode, Stichwort…
Proposer un document|Suggest a document|Dokument vorschlagen
Ajouter un document|Add a document|Dokument hinzufügen
Nouveau document|New document|Neues Dokument
Modifier le document|Edit the document|Dokument bearbeiten
Garder la solution|Keep the solution|Lösung aufbewahren
Documents utiles|Useful documents|Nützliche Dokumente
Proposé : {a}|Suggested: {a}|Vorgeschlagen: {a}
Genre|Kind|Art
Aucun document pour le moment.|No document yet.|Noch kein Dokument.
Aucun document ne correspond.|No document matches.|Kein passendes Dokument.
Rien dans cette liste.|Nothing in this list.|Nichts in dieser Liste.
La recherche lit le titre, les mots-clés, les machines et le texte des fiches. Elle ne lit pas l’intérieur des PDF.|The search reads the title, the keywords, the machines and the text of the records. It does not read inside PDFs.|Die Suche liest Titel, Stichwörter, Maschinen und Text der Einträge. Sie liest nicht den Inhalt der PDF.
Ce document n’est pas disponible.|This document is not available.|Dieses Dokument ist nicht verfügbar.
Ce document ne peut pas être modifié.|This document cannot be edited.|Dieses Dokument kann nicht bearbeitet werden.
Validé|Approved|Freigegeben
Validés|Approved|Freigegeben
À valider|To approve|Freizugeben
À valider ({n})|To approve ({n})|Freizugeben ({n})
À valider.|To approve.|Freizugeben.
À corriger.|To correct.|Zu korrigieren.
Archivé|Archived|Archiviert
Archivé.|Archived.|Archiviert.
Archivés|Archived|Archiviert
: À valider|: To approve|: Freizugeben
: Validé|: Approved|: Freigegeben
Les autres ne voient pas encore cette fiche.|The others do not see this record yet.|Die anderen sehen diesen Eintrag noch nicht.
Cette fiche n’est plus utilisée.|This record is no longer used.|Dieser Eintrag wird nicht mehr verwendet.
Validé par|Approved by|Freigegeben von
Ajouté par|Added by|Hinzugefügt von
Version|Version|Version
Famille|Family|Familie
Famille de machines|Machine family|Maschinenfamilie
Pannes|Breakdowns|Störungen
Mots-clés|Keywords|Stichwörter
Mots-clés, codes erreur|Keywords, error codes|Stichwörter, Fehlercodes
Accès|Access|Zugriff
Accès réservé|Restricted access|Beschränkter Zugriff
Accès réservé à|Access restricted to|Zugriff nur für
Réservé : {a}|Restricted: {a}|Beschränkt: {a}
Tous les comptes|All accounts|Alle Konten
Avec un accès réservé, seuls ces services, l’auteur et les personnes qui valident voient la fiche et ses PDF.|With restricted access, only these departments, the author and the people who approve see the record and its PDFs.|Bei beschränktem Zugriff sehen nur diese Abteilungen, der Verfasser und die Freigebenden den Eintrag und seine PDF.
Service, famille, accès|Department, family, access|Abteilung, Familie, Zugriff
Titre|Title|Titel
Texte|Text|Text
Fichiers PDF|PDF files|PDF-Dateien
Choisir un PDF|Choose a PDF|PDF auswählen
{n} Mo au plus par fichier. Ajoutez seulement des documents que l’usine autorise.|{n} MB at most per file. Only add documents the factory allows.|Höchstens {n} MB pro Datei. Fügen Sie nur Dokumente hinzu, die das Werk erlaubt.
{n} Ko|{n} KB|{n} KB
{n} Mo|{n} MB|{n} MB
PDF, {a}|PDF, {a}|PDF, {a}
Choisir les machines|Choose the machines|Maschinen auswählen
Choisir les pannes|Choose the breakdowns|Störungen auswählen
Types de panne|Types of breakdown|Störungsarten
Envoyer pour validation|Send for approval|Zur Freigabe senden
Envoyé pour validation|Sent for approval|Zur Freigabe gesendet
Enregistrer et valider|Save and approve|Speichern und freigeben
Document enregistré|Document saved|Dokument gespeichert
Document validé|Document approved|Dokument freigegeben
Ce qu’il faut corriger|What must be corrected|Was zu korrigieren ist
Dites ce qu’il faut corriger|Say what must be corrected|Sagen Sie, was zu korrigieren ist
Envoyé à l’auteur|Sent to the author|An den Verfasser gesendet
Archiver|Archive|Archivieren
Archiver ce document ?|Archive this document?|Dieses Dokument archivieren?
Document archivé|Document archived|Dokument archiviert
Remettre à valider|Send back for approval|Erneut zur Freigabe
Document à valider|Document to approve|Dokument zur Freigabe
Préparé à partir du BT {a}. Relisez et corrigez avant d’enregistrer.|Prepared from WO {a}. Read and correct before saving.|Aus Auftrag {a} vorbereitet. Vor dem Speichern lesen und korrigieren.
Ce PDF dépasse 5 Mo|This PDF is over 5 MB|Diese PDF ist größer als 5 MB
Ce fichier n’est pas un PDF|This file is not a PDF|Diese Datei ist keine PDF
PDF pas encore sur cet appareil : ouvrez-le une fois avec le réseau|PDF not on this device yet: open it once with the network|PDF noch nicht auf diesem Gerät: öffnen Sie sie einmal mit Netz
PDF pas encore disponible : la personne qui l’a ajouté doit être en ligne|PDF not available yet: the person who added it must be online|PDF noch nicht verfügbar: wer sie hinzugefügt hat, muss online sein
Donnez un titre|Give a title|Geben Sie einen Titel an
Choisissez le genre de document|Choose the kind of document|Wählen Sie die Art des Dokuments
Ajoutez un texte, une photo ou un fichier|Add a text, a photo or a file|Fügen Sie einen Text, ein Foto oder eine Datei hinzu
Texte trop long|Text too long|Text zu lang
Un document validé est corrigé par une personne autorisée|An approved document is corrected by an authorised person|Ein freigegebenes Dokument wird von einer berechtigten Person korrigiert
Procédure|Procedure|Verfahren
Instruction|Instruction|Anweisung
Gamme|Work routing|Arbeitsplan
Fiche de réglage|Setting sheet|Einstellblatt
Fiche de sécurité|Safety sheet|Sicherheitsblatt
Manuel machine|Machine manual|Maschinenhandbuch
Notice|Leaflet|Merkblatt
Schéma électrique|Electrical diagram|Elektroplan
Schéma pneumatique|Pneumatic diagram|Pneumatikplan
Schéma mécanique|Mechanical diagram|Mechanikplan
Documentation fabricant|Manufacturer documentation|Herstellerdokumentation
Solution|Solution|Lösung
Leçon apprise|Lesson learned|Erfahrungswert
Écrire à un service|Write to a department|Abteilung anschreiben
Écrire à un autre service|Write to another department|An eine andere Abteilung schreiben
Répondre|Reply|Antworten
Votre réponse|Your reply|Ihre Antwort
Message|Message|Nachricht
Message envoyé|Message sent|Nachricht gesendet
Réponse envoyée|Reply sent|Antwort gesendet
À lire|To read|Ungelesen
{n} à lire|{n} to read|{n} ungelesen
Transmise au chef|Passed to the manager|An die Leitung weitergegeben
Transmettre au chef|Pass to the manager|An die Leitung weitergeben
Transmettre|Pass on|Weitergeben
Transmise au chef par {a} : {b}|Passed to the manager by {a}: {b}|Von {a} an die Leitung weitergegeben: {b}
Conversation|Conversation|Unterhaltung
Terminer la conversation|End the conversation|Unterhaltung beenden
Conversation terminée|Conversation ended|Unterhaltung beendet
Conversation rouverte|Conversation reopened|Unterhaltung wieder geöffnet
Cette conversation est terminée|This conversation is over|Diese Unterhaltung ist beendet
Cette conversation n’est pas disponible|This conversation is not available|Diese Unterhaltung ist nicht verfügbar
Cette conversation n’est pas disponible.|This conversation is not available.|Diese Unterhaltung ist nicht verfügbar.
Cette conversation est terminée ou n’est pas disponible.|This conversation is over or not available.|Diese Unterhaltung ist beendet oder nicht verfügbar.
Aucune conversation en cours.|No conversation in progress.|Keine laufende Unterhaltung.
Aucune conversation terminée.|No finished conversation.|Keine beendete Unterhaltung.
Chercher une conversation|Search for a conversation|Unterhaltung suchen
Sujet, service, BT…|Subject, department, WO…|Betreff, Abteilung, Auftrag…
Sujet|Subject|Betreff
De la part du service {a}|From the {a} department|Von der Abteilung {a}
À quel service ?|To which department?|An welche Abteilung?
{a} vers {b}|{a} to {b}|{a} an {b}
Demande d’information|Request for information|Bitte um Auskunft
Demande d’assistance|Request for assistance|Bitte um Unterstützung
Demande de réunion technique|Request for a technical meeting|Bitte um technische Besprechung
Demande de validation|Request for approval|Bitte um Freigabe
Information à transmettre|Information to pass on|Information zum Weitergeben
Date proposée|Proposed date|Vorgeschlagenes Datum
Réunion proposée le {a}|Meeting proposed on {a}|Besprechung vorgeschlagen am {a}
Lié à|Linked to|Verknüpft mit
Un BT ou une machine|A work order or a machine|Ein Auftrag oder eine Maschine
Rien de précis|Nothing in particular|Nichts Bestimmtes
Prévenir quelqu’un|Tell someone|Jemanden informieren
Prévenir|Tell|Informieren
J’ai vu|Seen|Gesehen
Noté|Noted|Notiert
« J’ai vu » : {a}|Seen by: {a}|Gesehen von: {a}
Accepter|Accept|Annehmen
Accepté|Accepted|Angenommen
Accepté.|Accepted.|Angenommen.
Refuser|Refuse|Ablehnen
Refusé|Refused|Abgelehnt
Accepté par {a}|Accepted by {a}|Angenommen von {a}
Refusé par {a}|Refused by {a}|Abgelehnt von {a}
Raison|Reason|Grund
Dites pourquoi|Say why|Sagen Sie warum
Votre compte n’a pas de service. L’administrateur doit l’indiquer pour que vous puissiez écrire.|Your account has no department. The administrator must set it so that you can write.|Ihr Konto hat keine Abteilung. Der Administrator muss sie eintragen, damit Sie schreiben können.
Votre compte n’a pas de service. Demandez à l’administrateur de l’indiquer.|Your account has no department. Ask the administrator to set it.|Ihr Konto hat keine Abteilung. Bitten Sie den Administrator, sie einzutragen.
Services de l’usine|Departments of the factory|Abteilungen des Werks
Demandez à l’administrateur d’ajouter les services.|Ask the administrator to add the departments.|Bitten Sie den Administrator, die Abteilungen anzulegen.
Choisissez le service|Choose the department|Wählen Sie die Abteilung
Choisissez le genre de demande|Choose the kind of request|Wählen Sie die Art der Anfrage
Indiquez le sujet|Give the subject|Geben Sie den Betreff an
Écrivez votre message|Write your message|Schreiben Sie Ihre Nachricht
La date proposée est passée|The proposed date is past|Das vorgeschlagene Datum ist vorbei
Une autre personne doit valider|Another person must approve|Eine andere Person muss freigeben
Le chef est déjà prévenu|The manager has already been told|Die Leitung ist schon informiert
Maintenance|Maintenance|Instandhaltung
Méthode|Methods|Methoden
Logistique|Logistics|Logistik
Magasin|Store|Lager
Industrialisation|Industrialisation|Industrialisierung
HSE|HSE|Arbeitsschutz
Ressources humaines|Human resources|Personalabteilung
Direction|Management|Geschäftsleitung
Informatique industrielle|Industrial IT|Industrielle IT
ligne {a}|line {a}|Linie {a}
Ligne {d}|Line {d}|Linie {d}
article {a}|item {a}|Artikel {a}
par {a}|by {a}|von {a}
même machine|same machine|gleiche Maschine
même famille|same family|gleiche Familie
même type de panne|same type of breakdown|gleiche Störungsart
{n} à {m}|{n} to {m}|{n} bis {m}
{n} à {m} {a}|{n} to {m} {a}|{n} bis {m} {a}
min {a}, max {b}|min {a}, max {b}|min. {a}, max. {b}
Aperçu : données d’essai, pas la production|Preview: test data, not production|Vorschau: Testdaten, nicht die Produktion
{n} min|{n} min|{n} min
{n} h {m}|{n} h {m}|{n} h {m}
{n} j {m} h|{n} d {m} h|{n} T {m} h
{n} jours|{n} days|{n} Tage
{n} pièces|{n} pieces|{n} Stück
{n} pièce|{n} piece|{n} Stück
: oui|: yes|: ja
: zone|: zone|: Zone
: fausse alerte|: false alert|: Fehlalarm
Prévisualisation : rien n’est enregistré|Preview: nothing is saved|Vorschau: nichts wird gespeichert
Désactiver ({a})|Turn off ({a})|Ausschalten ({a})
Erreur|Error|Fehler
Hauteur de sertissage hors tolérance|Crimp height out of tolerance|Crimphöhe außerhalb der Toleranz
Poinçon usé|Worn punch|Stempel verschlissen
Applicateur encrassé|Dirty applicator|Applikator verschmutzt
Couteaux de dénudage usés|Worn stripping blades|Abisoliermesser verschlissen
Capteur en panne|Faulty sensor|Sensor defekt
Câble coincé|Cable stuck|Kabel eingeklemmt
Fuite d’air|Air leak|Luftleck
Pièce cassée|Broken part|Teil gebrochen
Panne électrique|Electrical breakdown|Elektrische Störung
Erreur logiciel|Software error|Softwarefehler
Réglage|Adjustment|Einstellung
Défaut électrique|Electrical fault|Elektrischer Fehler
Changement gabarit|Template change|Schablonenwechsel
Problème réseau|Network problem|Netzwerkproblem
Problème afficheur|Display problem|Problem mit der Anzeige
Problème continuité|Continuity problem|Problem mit dem Durchgang
Problème étiquette|Label problem|Problem mit dem Etikett
Problème vissage|Screwing problem|Problem beim Verschrauben
Coupure courant|Power cut|Stromausfall
Coupure d’air (compresseur)|Air cut (compressor)|Druckluftausfall (Kompressor)
Défaut de contact|Contact fault|Kontaktfehler
Défaut de sertissage (coupe câble)|Crimping fault (cable cut)|Crimpfehler (Kabel abgeschnitten)
Remplacé|Replaced|Ersetzt
Réglé|Adjusted|Eingestellt
Nettoyé|Cleaned|Gereinigt
Graissé|Greased|Geschmiert
Réparé|Repaired|Repariert
Débloqué|Unblocked|Gelöst
Redémarré|Restarted|Neu gestartet
Changement vérin|Cylinder change|Zylinderwechsel
Calibrage pistolet|Gun calibration|Kalibrierung der Pistole
Changement bobine|Coil change|Spulenwechsel
Changement capteur|Sensor change|Sensorwechsel
Changement de pièce défectueuse|Faulty part changed|Defektes Teil ersetzt
Changement de référence|Reference change|Referenzwechsel
Changement des plateaux|Plates change|Plattenwechsel
Changement guide|Guide change|Wechsel der Führung
Changement lame|Blade change|Messerwechsel
Changement lovage|Coiling change|Wechsel der Wicklung
Changement pin|Pin change|Pinwechsel
Changement planchette|Board change|Brettwechsel
Changement Poka yoké|Poka-yoke change|Poka-Yoke-Wechsel
Changement posage|Fixture change|Aufnahmewechsel
Changement résistance|Resistor change|Widerstandswechsel
Changement sonotrode|Sonotrode change|Sonotrodenwechsel
Changement tapis|Belt change|Bandwechsel
Contrôle de l’état des lames de coupe|Check of the cutting blades|Zustand der Schneidmesser geprüft
Déblocage soft|Software unlock|Software entsperrt
Déblocage mécanisme|Mechanism unblocked|Mechanismus gelöst
Demande électrolyte|Electrolyte request|Elektrolyt angefordert
Démarrage du cycle d’apprentissage|Learning cycle started|Lernzyklus gestartet
Entretien : nettoyage|Maintenance: cleaning|Wartung: Reinigung
Entretien complet : changement filtres et ajustement paramètres|Full maintenance: filters changed and settings adjusted|Komplette Wartung: Filterwechsel und Anpassung der Parameter
Entretien mensuel|Monthly maintenance|Monatliche Wartung
Fixation posage|Fixture fastened|Aufnahme befestigt
Lubrification|Lubrication|Schmierung
Manque capteur|Sensor missing|Sensor fehlt
Mise à jour PC|PC update|PC-Update
Nettoyage circuit encre|Ink circuit cleaned|Reinigung des Tintenkreislaufs
Paramétrage|Settings|Parametrierung
Paramétrage SLE|SLE settings|SLE-Parametrierung
Positionnement du pin|Pin positioning|Positionierung des Pins
Positionnement de lame|Blade positioning|Positionierung des Messers
Positionnement du capteur|Sensor positioning|Positionierung des Sensors
Positionnement du Poka yoké|Poka-yoke positioning|Positionierung des Poka-Yoke
Positionnement du posage|Fixture positioning|Positionierung der Aufnahme
Redémarrage machine|Machine restart|Neustart der Maschine
Redémarrage PC|PC restart|Neustart des PC
Réglage électrique|Electrical adjustment|Elektrische Einstellung
Réglage électromécanique|Electromechanical adjustment|Elektromechanische Einstellung
Réglage hydraulique|Hydraulic adjustment|Hydraulische Einstellung
Réglage mécanique|Mechanical adjustment|Mechanische Einstellung
Réglage pneumatique|Pneumatic adjustment|Pneumatische Einstellung
Réglage Poka yoké|Poka-yoke adjustment|Poka-Yoke-Einstellung
Réglage pression|Pressure adjustment|Druckeinstellung
Réparation électrique|Electrical repair|Elektrische Reparatur
Réparation électronique|Electronic repair|Elektronische Reparatur
Réparation hydraulique|Hydraulic repair|Hydraulische Reparatur
Réparation mécanique|Mechanical repair|Mechanische Reparatur
Réparation pneumatique|Pneumatic repair|Pneumatische Reparatur
Soft|Software|Software
Validation vissage|Screwing approved|Verschraubung freigegeben
Test électrique|Electrical test|Elektrische Prüfung
Presses de sertissage|Crimping presses|Crimppressen
Enrubannage|Taping|Umwicklung
Convoyeurs|Conveyors|Förderbänder
Postes et planches|Stations and boards|Arbeitsplätze und Bretter
Impression et marquage|Printing and marking|Druck und Markierung
Armoires électriques|Electrical cabinets|Schaltschränke
Air comprimé|Compressed air|Druckluft
Climatisation|Air conditioning|Klimaanlage
Chariots élévateurs|Forklifts|Gabelstapler
Usure|Wear|Verschleiß
Sertissage|Crimping|Crimpen
Hauteur de sertissage|Crimp height|Crimphöhe
Largeur de sertissage|Crimp width|Crimpbreite
Force de traction|Pull force|Zugkraft
Câble|Cable|Kabel
Cosse|Terminal|Kontaktteil
Coupe|Cutting|Schneiden
Dénudage|Stripping|Abisolieren
Soudure ultrasonique|Ultrasonic welding|Ultraschallschweißen
Positionnement|Positioning|Positionierung
Connecteur|Connector|Steckverbinder
Dimension|Dimension|Abmessung
Électrique|Electrical|Elektrisch
Vision|Vision|Bildprüfung
Traçabilité|Traceability|Rückverfolgbarkeit
Matière|Material|Material
Personnel et formation|People and training|Personal und Schulung
Environnement|Environment|Umgebung
Mesure et réglage|Measurement and adjustment|Messung und Einstellung
Lieu|Place|Ort
Arrêt de la machine|Machine stop|Stillstand der Maschine
passage numéro {n}|entry number {n}|Durchgang Nummer {n}
Terminer|Finish|Beenden
Terminer ?|Finish?|Beenden?
Danger pour les personnes (priorité A)|Danger for people (priority A)|Gefahr für Personen (Priorität A)
Identifiant :|User name:|Benutzername:
Mot de passe :|Password:|Passwort:
Déclarer et corriger|Report and correct|Melden und korrigieren
Enregistré|Saved|Gespeichert
Connexion…|Connecting…|Verbindung…
Équipements|Machines|Maschinen
Site {n}|Site {n}|Standort {n}
Essais non terminés|Unfinished tests|Nicht beendete Versuche
décider du lot {a}|decide on batch {a}|über Charge {a} entscheiden
terminer {n} actions|finish {n} actions|{n} Maßnahmen beenden
terminer une action|finish one action|eine Maßnahme beenden
refaire la vérification|do the check again|Prüfung wiederholen
l’action n’a pas été efficace|the action did not work|die Maßnahme war nicht wirksam
Ouvrir le compte|Open the account|Konto öffnen
{n} fois, tous les {m} jours en moyenne, {a} d’arrêt|{n} times, every {m} days on average, {a} of downtime|{n}-mal, im Schnitt alle {m} Tage, {a} Stillstand
Analyser|Analyse|Analysieren
Aucune panne répétée {n} fois ou plus. L’assistant devient plus utile quand les causes et les actions sont bien remplies.|No breakdown repeated {n} times or more. The assistant becomes more useful when causes and actions are filled in well.|Keine Störung trat {n}-mal oder öfter auf. Der Assistent wird nützlicher, wenn Ursachen und Maßnahmen gut ausgefüllt sind.
Aucune panne semblable dans l’historique pour l’instant.|No similar breakdown in the history for now.|Noch keine ähnliche Störung im Verlauf.
Chercher une solution|Find a solution|Lösung suchen
Pannes répétitives, {n} jours|Repeated breakdowns, {n} days|Wiederkehrende Störungen, {n} Tage
Pannes répétitives|Repeated breakdowns|Wiederkehrende Störungen
Panne répétitive|Repeated breakdown|Wiederkehrende Störung
Prévention suggérée :|Suggested prevention:|Vorgeschlagene Vorbeugung:
Prévention suggérée|Suggested prevention|Vorgeschlagene Vorbeugung
Que se passe-t-il ?|What is happening?|Was passiert?
Voir les pannes|See the breakdowns|Störungen ansehen
Assistant local : il travaille hors ligne avec l’historique de votre atelier et des règles générales de maintenance. Ses réponses sont des suggestions, à valider par un technicien.|Local assistant: it works offline with the history of your workshop and general maintenance rules. Its answers are suggestions, to be checked by a technician.|Lokaler Assistent: er arbeitet offline mit dem Verlauf Ihrer Werkstatt und allgemeinen Instandhaltungsregeln. Seine Antworten sind Vorschläge, die ein Techniker prüfen muss.
Faire une chasse aux fuites chaque trimestre|Carry out a leak search every quarter|Jedes Quartal eine Lecksuche durchführen
Fuite sur raccord ou tuyau|Leak on a fitting or hose|Leckage an Verschraubung oder Schlauch
Joint de vérin usé|Worn cylinder seal|Zylinderdichtung verschlissen
Nettoyer et graisser l’applicateur selon le nombre de coups|Clean and grease the applicator according to the stroke count|Applikator nach Hubzahl reinigen und schmieren
Suivre le nombre de coups des poinçons|Track the stroke count of the punches|Hubzahl der Stempel verfolgen
Pression réseau trop basse|Mains pressure too low|Netzdruck zu niedrig
Purger les condensats|Drain the condensate|Kondensat ablassen
Électrovanne bloquée|Solenoid valve stuck|Magnetventil klemmt
{n} opération|{n} operation|{n} Vorgang
{n} opérations|{n} operations|{n} Vorgänge
Aucune opération|No operation|Kein Vorgang
Chercher dans le journal|Search the log|Im Protokoll suchen
Journal des opérations|Activity log|Protokoll der Vorgänge
Nom, opération, numéro…|Name, operation, number…|Name, Vorgang, Nummer…
Réglages|Settings|Einstellungen
Accepte les sauvegardes de cette version et celles de Pannes {a}. Vous choisirez entre ajouter ce qui manque et tout remplacer.|Accepts backups from this version and from Pannes {a}. You will choose between adding what is missing and replacing everything.|Nimmt Sicherungen dieser Version und von Pannes {a} an. Sie wählen zwischen Ergänzen und vollständigem Ersetzen.
Ajouter ce qui manque|Add what is missing|Fehlendes ergänzen
Avec les photos|With the photos|Mit Fotos
Ce fichier n’est pas une sauvegarde valide|This file is not a valid backup|Diese Datei ist keine gültige Sicherung
Cette opération est définitive. Les mots de passe redeviennent ceux de la sauvegarde.|This cannot be undone. Passwords go back to those in the backup.|Dies kann nicht rückgängig gemacht werden. Es gelten wieder die Passwörter der Sicherung.
Conseillé : le fichier contient les comptes et tout l’historique. Sans ce mot de passe, il sera illisible, même pour vous.|Recommended: the file contains the accounts and the whole history. Without this password it cannot be read, even by you.|Empfohlen: die Datei enthält die Konten und den ganzen Verlauf. Ohne dieses Passwort ist sie unlesbar, auch für Sie.
Dernière sauvegarde : {a}|Last backup: {a}|Letzte Sicherung: {a}
Enregistrer la sauvegarde|Save the backup|Sicherung speichern
Enregistrer une sauvegarde|Save a backup|Sicherung erstellen
Les données actuelles sont effacées|Current data is erased|Die aktuellen Daten werden gelöscht
Les données sont seulement sur cet appareil. Si vous le perdez ou désinstallez l’application, elles sont perdues : faites une sauvegarde chaque semaine et gardez-la ailleurs.|The data is only on this device. If you lose it or uninstall the app, the data is lost: make a backup every week and keep it elsewhere.|Die Daten sind nur auf diesem Gerät. Bei Verlust oder Deinstallation sind sie weg: machen Sie jede Woche eine Sicherung und bewahren Sie sie woanders auf.
Le serveur garde déjà une copie. Cette sauvegarde est une sécurité de plus.|The server already keeps a copy. This backup is an extra safety.|Der Server hat schon eine Kopie. Diese Sicherung ist eine zusätzliche Sicherheit.
Mot de passe du fichier|File password|Passwort der Datei
Mot de passe du fichier incorrect|Wrong file password|Passwort der Datei falsch
Ouvrir une sauvegarde|Open a backup|Sicherung öffnen
Remplacer|Replace|Ersetzen
Restaurer|Restore|Wiederherstellen
Sauvegarde du {a} : {b}|Backup of {a}: {b}|Sicherung vom {a}: {b}
Sauvegarde de Pannes {c} : ajouter {a} et {b} ?|Backup from Pannes {c}: add {a} and {b}?|Sicherung von Pannes {c}: {a} und {b} hinzufügen?
Sauvegarde de Pannes {c} : ajouter {a} ?|Backup from Pannes {c}: add {a}?|Sicherung von Pannes {c}: {a} hinzufügen?
{n} chrono en cours|{n} running timer|{n} laufende Zeitmessung
{n} chronos en cours|{n} running timers|{n} laufende Zeitmessungen
Sauvegarde protégée|Protected backup|Geschützte Sicherung
Sauvegarde créée|Backup created|Sicherung erstellt
Sauvegarde ajoutée|Backup added|Sicherung hinzugefügt
Sauvegarde restaurée|Backup restored|Sicherung wiederhergestellt
Sauvegarde restaurée, reconnectez-vous|Backup restored, log in again|Sicherung wiederhergestellt, bitte neu anmelden
Sauvegarde impossible : {a}|Backup not possible: {a}|Sicherung nicht möglich: {a}
Cette sauvegarde est incomplète|This backup is incomplete|Diese Sicherung ist unvollständig
Ouvrez cette sauvegarde sur le téléphone ou en https|Open this backup on the phone or over https|Öffnen Sie diese Sicherung auf dem Telefon oder über https
protégée par mot de passe|password protected|passwortgeschützt
sans mot de passe|without password|ohne Passwort
Tout remplacer|Replace everything|Alles ersetzen
Tout remplacer par cette sauvegarde ?|Replace everything with this backup?|Alles durch diese Sicherung ersetzen?
Vos fiches actuelles ne changent pas|Your current records do not change|Ihre aktuellen Einträge ändern sich nicht
Arrêts déclarés hier : {a}|Downtime reported yesterday: {a}|Gestern gemeldete Stillstände: {a}
aucun|none|keine
aucune|none|keine
Aucun BT n’attend de pièce.|No WO is waiting for a part.|Kein Auftrag wartet auf ein Teil.
Aucune production déclarée hier.|No production reported yesterday.|Gestern keine Produktion gemeldet.
Aucun message pour aujourd’hui.|No message for today.|Keine Nachricht für heute.
Aucun BT urgent ouvert.|No urgent WO open.|Kein dringender Auftrag offen.
Aucune machine déclarée arrêtée.|No machine reported as stopped.|Keine Maschine als stehend gemeldet.
En retard depuis le {a}|Late since {a}|Überfällig seit {a}
Dernière passation|Last handover|Letzte Übergabe
Déclaré|Reported|Gemeldet
Réel|Real|Gemessen
Calculé|Calculated|Berechnet
Les agents le voient dans « Mes BT » et dans leur profil, aujourd’hui seulement.|Staff see it in “My WOs” and in their profile, today only.|Die Mitarbeiter sehen es unter „Aufträge“ und im Profil, nur heute.
Message du chef|Message from the manager|Nachricht der Leitung
Message du jour|Message of the day|Nachricht des Tages
Message du jour écrit|Message of the day written|Nachricht des Tages geschrieben
Message enregistré|Message saved|Nachricht gespeichert
Message retiré|Message removed|Nachricht entfernt
Production d’hier|Yesterday’s production|Produktion von gestern
Préventif du jour et en retard|Preventive work due today and late|Vorbeugende Wartung heute und überfällig
Rien de prévu aujourd’hui.|Nothing planned today.|Heute nichts geplant.
Tous les BT ont quelqu’un.|Every WO has someone.|Jeder Auftrag ist vergeben.
Urgences|Urgent|Dringend
Visible par tous les agents aujourd’hui. Laissez vide pour le retirer.|Visible to all staff today. Leave empty to remove it.|Heute für alle Mitarbeiter sichtbar. Leer lassen, um sie zu entfernen.
Écrire le message|Write the message|Nachricht schreiben
, non utilisée|, not used|, nicht benutzt
, attendue|, expected|, erwartet
, remplie|, filled in|, ausgefüllt
, à traiter|, to be handled|, zu bearbeiten
A Urgent|A Urgent|A Dringend
B Court terme|B Short term|B Kurzfristig
C Normal / jour|C Normal / day|C Normal / Tag
ACTION CORRECTIVE|CORRECTIVE ACTION|KORREKTURMASSNAHME
ACTION RESTANTE|REMAINING ACTION|OFFENE MASSNAHME
ANALYSE TECHNIQUE|TECHNICAL ANALYSIS|TECHNISCHE ANALYSE
CAUSE IDENTIFIÉE|CAUSE FOUND|GEFUNDENE URSACHE
CAUSE RACINE|ROOT CAUSE|GRUNDURSACHE
COMPTE RENDU FINAL|FINAL REPORT|ABSCHLUSSBERICHT
DESCRIPTION DE LA PANNE|DESCRIPTION OF THE BREAKDOWN|BESCHREIBUNG DER STÖRUNG
DESCRIPTION DU DÉFAUT|DESCRIPTION OF THE DEFECT|BESCHREIBUNG DES FEHLERS
DIAGNOSTIC|DIAGNOSIS|DIAGNOSE
DÉCISION TECHNIQUE|TECHNICAL DECISION|TECHNISCHE ENTSCHEIDUNG
ESSAIS ET RÉSULTATS|TESTS AND RESULTS|TESTS UND ERGEBNISSE
MATIÈRES ET PIÈCES DE RECHANGE CONSOMMÉES|MATERIALS AND SPARE PARTS USED|VERBRAUCHTES MATERIAL UND ERSATZTEILE
MODIFICATION OU AMÉLIORATION PROPOSÉE|PROPOSED CHANGE OR IMPROVEMENT|VORGESCHLAGENE ÄNDERUNG ODER VERBESSERUNG
OBSERVATIONS DE L’INTERVENANT|TECHNICIAN’S REMARKS|BEMERKUNGEN DES TECHNIKERS
PROCHAINE INTERVENTION|NEXT VISIT|NÄCHSTER EINSATZ
PRÉCISION SUR L’ACTION IMMÉDIATE|DETAILS OF THE IMMEDIATE ACTION|ANGABEN ZUR SOFORTMASSNAHME
REPRISE DU BT|WO RESUMED|AUFTRAG FORTGESETZT
TRAVAUX RÉALISÉS|WORK DONE|AUSGEFÜHRTE ARBEITEN
VISA|SIGN-OFF|SICHTVERMERK
Annulation demandée par {a}|Cancellation requested by {a}|Stornierung angefragt von {a}
Annuler ce BT|Cancel this WO|Auftrag stornieren
Arrêt de la production|Production stopped|Produktionsstopp
Compte du déclarant|Reporter’s account|Konto des Melders
Contrôle renforcé|Tightened inspection|Verschärfte Prüfung
Date et heure de la panne|Date and time of the breakdown|Datum und Uhrzeit der Störung
Décision|Decision|Entscheidung
Déclaration qualité|Quality report|Qualitätsmeldung
Elles ne bloquent pas la clôture.|They do not block closing.|Sie verhindern den Abschluss nicht.
Engin / Équipement|Machine / Equipment|Gerät / Ausrüstung
Externe|External|Extern
Interne|Internal|Intern
Fiche méthode signée|Method sheet signed|Methodenblatt unterschrieben
Fiche qualité signée|Quality sheet signed|Qualitätsblatt unterschrieben
Fiche simple|Simple sheet|Einfaches Blatt
Fiches du bon de travail|Work order sheets|Blätter des Arbeitsauftrags
Fiches détaillées (facultatives)|Detailed sheets (optional)|Detaillierte Blätter (freiwillig)
Fiche du BT|WO sheet|Auftragsblatt
Hauteur|Height|Höhe
Heure de fin|End time|Endzeit
Heure de prise en charge|Time taken over|Zeit der Übernahme
Historique du BT|WO history|Verlauf des Auftrags
Information du client|Customer informed|Kunde informiert
Intervention maintenance|Maintenance work|Instandhaltungsarbeit
Isolement des pièces|Parts set aside|Teile ausgesondert
Machine et historique|Machine and history|Maschine und Verlauf
Majeur|Major|Schwer
Mineur|Minor|Gering
Critique|Critical|Kritisch
Nom du contrôleur|Inspector’s name|Name des Prüfers
Matricule du contrôleur|Inspector’s staff number|Personalnummer des Prüfers
Nom du déclarant|Reporter’s name|Name des Melders
Non signé|Not signed|Nicht unterschrieben
Noter pourquoi il reste ouvert|Note why it stays open|Notieren, warum er offen bleibt
Ouvrir la panne|Open the breakdown|Störung öffnen
Ouvrir la panne {a}|Open breakdown {a}|Störung {a} öffnen
PDF complet|Full PDF|Vollständiges PDF
PDF de cette fiche|PDF of this sheet|PDF dieses Blatts
PDF du BT|WO PDF|PDF des Auftrags
Remise en production|Back in production|Wieder in Produktion
Remise en production sous surveillance|Back in production under watch|Unter Beobachtung wieder in Produktion
Remplacement|Replacement|Austausch
Reprise|Resumed|Fortsetzung
Reprise des pièces|Parts reworked|Nacharbeit der Teile
Responsable méthode|Methods manager|Verantwortlicher Methoden
Reste ouvert, en attente|Stays open, on hold|Bleibt offen, wartet
Risque qualité|Quality risk|Qualitätsrisiko
Rédacteur|Written by|Verfasser
Référence produit / câble|Product / cable reference|Produkt-/Kabelreferenz
Signer la déclaration|Sign the report|Meldung unterschreiben
Signer la reprise|Sign the restart|Fortsetzung unterschreiben
Suivi méthode|Methods follow-up|Methodenverfolgung
Suivi par {a}, reprise prévue le {b}|Followed by {a}, restart planned on {b}|Betreut von {a}, Fortsetzung geplant am {b}
Sécurité ou réglementaire|Safety or legal|Sicherheit oder Vorschrift
Technicien intervenant|Technician on the job|Ausführender Techniker
Temps d’intervention|Working time|Arbeitszeit
Trouvé pendant « {a} » : {b}|Found during “{a}”: {b}|Gefunden bei „{a}“: {b}
Type de défaut|Type of defect|Fehlerart
fausse alerte|false alarm|Fehlalarm
version remplacée|replaced version|ersetzte Version
À signer|To be signed|Zu unterschreiben
À évaluer|To be assessed|Zu bewerten
{n} bon de travail|{n} work order|{n} Arbeitsauftrag
{n} bons de travail|{n} work orders|{n} Arbeitsaufträge
Aucun BT en attente d’une pièce, d’une aide ou d’une décision.|No WO waiting for a part, for help or for a decision.|Kein Auftrag wartet auf ein Teil, auf Hilfe oder auf eine Entscheidung.
Chercher un bon de travail|Search a work order|Arbeitsauftrag suchen
N° de BT, machine, agent, équipe…|WO no., machine, person, team…|Auftragsnr., Maschine, Person, Team…
Clôturés|Closed|Abgeschlossen
Clôturées|Closed|Abgeschlossen
Clôturés par moi|Closed by me|Von mir abgeschlossen
Ouverts|Open|Offen
Ouverts par moi|Opened by me|Von mir geöffnet
Tous les agents|All staff|Alle Mitarbeiter
Toutes les équipes|All teams|Alle Teams
Reprise en retard|Restart overdue|Fortsetzung überfällig
{n} disponible, {m} en pause, {o} en formation, {p} non disponible, {q} sans information récente|{n} available, {m} on break, {o} in training, {p} not available, {q} without recent information|{n} verfügbar, {m} in Pause, {o} in Schulung, {p} nicht verfügbar, {q} ohne aktuelle Angabe
{n} disponibles, {m} en pause, {o} en formation, {p} non disponible, {q} sans information récente|{n} available, {m} on break, {o} in training, {p} not available, {q} without recent information|{n} verfügbar, {m} in Pause, {o} in Schulung, {p} nicht verfügbar, {q} ohne aktuelle Angabe
{n} disponible, {m} en pause, {o} en formation, {p} non disponibles, {q} sans information récente|{n} available, {m} on break, {o} in training, {p} not available, {q} without recent information|{n} verfügbar, {m} in Pause, {o} in Schulung, {p} nicht verfügbar, {q} ohne aktuelle Angabe
{n} disponibles, {m} en pause, {o} en formation, {p} non disponibles, {q} sans information récente|{n} available, {m} on break, {o} in training, {p} not available, {q} without recent information|{n} verfügbar, {m} in Pause, {o} in Schulung, {p} nicht verfügbar, {q} ohne aktuelle Angabe
{n} déclaration, dernière le {a}|{n} report, last one on {a}|{n} Meldung, letzte am {a}
{n} déclarations, dernière le {a}|{n} reports, last one on {a}|{n} Meldungen, letzte am {a}
{a} au total, sur {n} BT|{a} in total, over {n} WO|{a} gesamt, bei {n} Aufträgen
{a}, sur {n} BT : {b}|{a}, over {n} WO: {b}|{a}, bei {n} Aufträgen: {b}
Arrêts déclarés, le {a}|Downtime reported, on {a}|Gemeldete Stillstände, am {a}
Arrêts déclarés, {a}|Downtime reported, {a}|Gemeldete Stillstände, {a}
Arrêts déclarés|Downtime reported|Gemeldete Stillstände
Résultat {a}|Result {a}|Ergebnis {a}
le {n}/{m}/{o}|on {n}/{m}/{o}|am {n}/{m}/{o}
du {n}/{m}/{o} au {p}/{q}/{r}|from {n}/{m}/{o} to {p}/{q}/{r}|vom {n}/{m}/{o} bis {p}/{q}/{r}
Atelier maintenant|Workshop now|Werkstatt jetzt
Attente de pièces|Waiting for parts|Wartet auf Teile
Au planning aujourd’hui : {a}|On today’s schedule: {a}|Heute im Dienstplan: {a}
{n} nuit|{n} night|{n} Nacht
{n} matin|{n} morning|{n} Früh
{n} après-midi|{n} afternoon|{n} Spät
{n} journée|{n} day|{n} Tagschicht
{n} repos|{n} rest|{n} frei
{n} congé|{n} on leave|{n} Urlaub
{n} formation|{n} training|{n} Schulung
{n} absent|{n} absent|{n} abwesend
{n} absence|{n} absent|{n} abwesend
{n} sans planning|{n} not scheduled|{n} ohne Dienstplan
aucun compte|no account|kein Konto
Aucun compte|No account|Kein Konto
Données du serveur reçues le {a}|Server data received on {a}|Serverdaten empfangen am {a}
Données du serveur reçues le {a}. Hors ligne.|Server data received on {a}. Offline.|Serverdaten empfangen am {a}. Offline.
Pas encore de synchronisation.|Not synchronised yet.|Noch nicht abgeglichen.
Données de cet appareil seul.|Data of this device only.|Nur Daten dieses Geräts.
Données anciennes|Old data|Alte Daten
Déclaré par chacun|Reported by each person|Von jedem selbst gemeldet
Déclaré sur les BT|Reported on the WOs|Auf den Aufträgen gemeldet
Indicateurs non calculés|Figures not calculated|Nicht berechnete Kennzahlen
TRS, cadence réelle et temps d’ouverture : il manque la cadence théorique, les horaires et une source de l’usine (automate, MES ou ERP). L’application n’affiche pas de valeur estimée à la place.|OEE, real rate and opening time: the theoretical rate, the hours and a factory source (PLC, MES or ERP) are missing. The app does not show an estimate instead.|OEE, echte Taktrate und Betriebszeit: Solltakt, Zeiten und eine Quelle aus dem Werk (SPS, MES oder ERP) fehlen. Die App zeigt stattdessen keinen Schätzwert.
MTTR, MTBF, disponibilité et coûts sont dans Statistiques, avec les pannes prises en compte.|MTTR, MTBF, availability and costs are in Statistics, with the breakdowns taken into account.|MTTR, MTBF, Verfügbarkeit und Kosten stehen unter Statistik, mit den berücksichtigten Störungen.
Interventions en cours|Work in progress|Laufende Arbeiten
Machines arrêtées|Machines stopped|Stehende Maschinen
Pièces sous le minimum|Parts below minimum|Teile unter Mindestbestand
Préventifs en retard|Preventive work late|Überfällige Wartungen
Voir la production|See production|Produktion ansehen
Voir mon équipe|See my team|Mein Team ansehen
Appareil : {a}|Device: {a}|Gerät: {a}
Serveur : {a}|Server: {a}|Server: {a}
Aucun conflit.|No conflict.|Kein Konflikt.
Garder le serveur|Keep the server value|Serverwert behalten
Prendre l’appareil|Take the device value|Gerätewert nehmen
La même information a été changée sur deux appareils. La valeur du serveur est active ; vous pouvez la remplacer par l’autre.|The same information was changed on two devices. The server value is active; you can replace it with the other one.|Dieselbe Angabe wurde auf zwei Geräten geändert. Der Serverwert gilt; Sie können ihn durch den anderen ersetzen.
Valeur de l’appareil reprise|Device value restored|Gerätewert übernommen
Valeur du serveur gardée|Server value kept|Serverwert behalten
, normal / jour|, normal / day|, normal / Tag
, urgent|, urgent|, dringend
, court terme|, short term|, kurzfristig
Autre…|Other…|Andere…
Danger pour les personnes|Danger to people|Gefahr für Personen
Déjà signalée : panne {a}|Already reported: breakdown {a}|Schon gemeldet: Störung {a}
Formulaire détaillé|Detailed form|Ausführliches Formular
nouvelle|new|neu
en cours|in progress|in Arbeit
La machine tourne-t-elle ?|Is the machine running?|Läuft die Maschine?
Non, arrêtée|No, stopped|Nein, sie steht
Oui, mais mal|Yes, but badly|Ja, aber schlecht
Oui, normalement|Yes, normally|Ja, normal
Ouvrir cette panne|Open this breakdown|Diese Störung öffnen
Où et quand ?|Where and when?|Wo und wann?
Photo|Photo|Foto
Priorité proposée :|Suggested priority:|Vorgeschlagene Priorität:
Priorité proposée|Suggested priority|Vorgeschlagene Priorität
Que voyez-vous ?|What do you see?|Was sehen Sie?
Quelques mots|A few words|Einige Worte
Scanner|Scan|Scannen
Souvent utilisées|Often used|Oft benutzt
Touchez ce que vous voyez, ou décrivez-le|Tap what you see, or describe it|Tippen Sie an, was Sie sehen, oder beschreiben Sie es
Confier à|Assign to|Übergeben an
Aucune demande d’aide en attente.|No help request waiting.|Keine Hilfeanfrage offen.
(dernier : {a})|(last: {a})|(letzter: {a})
(obligatoire s’il y a un défaut)|(required if there is a defect)|(Pflicht bei einem Mangel)
(vide = maintenant)|(empty = now)|(leer = jetzt)
(vide = fin moins début)|(empty = end minus start)|(leer = Ende minus Beginn)
(vide si en cours)|(empty if in progress)|(leer, wenn noch in Arbeit)
(plusieurs choix possibles)|(several choices possible)|(mehrere möglich)
(si une pièce est changée)|(if a part is replaced)|(wenn ein Teil ersetzt wurde)
(si vous avez travaillé)|(if you worked on it)|(wenn Sie daran gearbeitet haben)
(peut être remplie plus tard)|(can be filled in later)|(kann später ausgefüllt werden)
(un par ligne)|(one per line)|(einer pro Zeile)
(automatique)|(automatic)|(automatisch)
{a} (automatique)|{a} (automatic)|{a} (automatisch)
Bon|Good|Gut
Sans objet|Not applicable|Entfällt
Carter fermé|Guard closed|Abdeckung geschlossen
Confirmez d’abord que la machine est arrêtée et consignée|First confirm that the machine is stopped and locked out|Bestätigen Sie zuerst, dass die Maschine steht und gesichert ist
Contrôle sans réponse : {a}|Check without an answer: {a}|Prüfpunkt ohne Antwort: {a}
Mesure manquante : {a}|Missing measurement: {a}|Fehlender Messwert: {a}
Décrivez le défaut trouvé|Describe the defect found|Beschreiben Sie den gefundenen Mangel
Entre {a} et {b}|Between {a} and {b}|Zwischen {a} und {b}
entre {a} et {b}|between {a} and {b}|zwischen {a} und {b}
au moins {a}|at least {a}|mindestens {a}
au plus {a}|at most {a}|höchstens {a}
Faire le contrôle|Carry out the check|Prüfung durchführen
Machine arrêtée et consignée : j’ai vérifié|Machine stopped and locked out: I have checked|Maschine steht und ist gesichert: ich habe es geprüft
Machine arrêtée et consignée|Machine stopped and locked out|Maschine steht und ist gesichert
Niveau d’huile bon|Oil level good|Ölstand gut
Pression d’air|Air pressure|Luftdruck
Consignation|Lockout|Sicherung (Lockout)
{n} défaut|{n} defect|{n} Mangel
{n} défauts|{n} defects|{n} Mängel
DÉFAUT|DEFECT|MANGEL
{n} étiquette QR|{n} QR label|{n} QR-Etikett
{n} étiquettes QR|{n} QR labels|{n} QR-Etiketten
Étiquettes QR|QR labels|QR-Etiketten
Étiquettes et liste de machines|Labels and machine list|Etiketten und Maschinenliste
environ {a} par jour|about {a} per day|etwa {a} pro Tag
nouveau compteur|new meter|neuer Zähler
Ajouter un plan|Add a plan|Plan hinzufügen
Arrêt, {n} jours|Downtime, {n} days|Stillstand, {n} Tage
Aucun changement enregistré.|No change saved.|Keine Änderung gespeichert.
Aucun document pour cette machine.|No document for this machine.|Kein Dokument für diese Maschine.
Aucun plan pour cette machine.|No plan for this machine.|Kein Plan für diese Maschine.
Aucune panne enregistrée.|No breakdown recorded.|Keine Störung erfasst.
Changer la disponibilité|Change availability|Verfügbarkeit ändern
Codes QR|QR codes|QR-Codes
Compteur, en {a}|Meter, in {a}|Zähler, in {a}
Dernier relevé : {a}|Last reading: {a}|Letzter Stand: {a}
Derniers relevés|Last readings|Letzte Stände
Déclarer une panne|Report a breakdown|Störung melden
Fiche|Record|Datenblatt
Historique de disponibilité|Availability history|Verlauf der Verfügbarkeit
Historique des pannes|Breakdown history|Verlauf der Störungen
Historique des réparations|Repair history|Verlauf der Reparaturen
Imprimer l’étiquette|Print the label|Etikett drucken
Jamais relevé.|Never read.|Nie abgelesen.
Jamais relevé, en {a}|Never read, in {a}|Nie abgelesen, in {a}
Lu le|Read on|Abgelesen am
Lu|Reading|Stand
MTBF|MTBF|MTBF
Panne {d}|Breakdown {d}|Störung {d}
Plus petit que le relevé précédent : {a}. Si le compteur a été remplacé, cochez la case|Lower than the previous reading: {a}. If the meter was replaced, tick the box|Kleiner als der vorige Stand: {a}. Wurde der Zähler ersetzt, kreuzen Sie das Feld an
Plus d’heures que le temps écoulé depuis le relevé de {a}. Vérifiez le nombre|More hours than the time elapsed since the reading of {a}. Check the number|Mehr Stunden als seit dem Stand {a} vergangen sind. Prüfen Sie die Zahl
Plus grand que le relevé suivant : {a}|Higher than the next reading: {a}|Größer als der nächste Stand: {a}
Le compteur a été remplacé|The meter was replaced|Der Zähler wurde ersetzt
Compteur remplacé|Meter replaced|Zähler ersetzt
Relever|Read|Ablesen
Relever le compteur|Read the meter|Zähler ablesen
Relevé enregistré|Reading saved|Stand gespeichert
Relevé supprimé|Reading deleted|Stand gelöscht
Relevé incorrect|Wrong reading|Stand falsch
Supprimer ce relevé ?|Delete this reading?|Diesen Stand löschen?
Réparation moyenne|Average repair|Mittlere Reparatur
Ses anciennes pannes restent dans l’historique.|Its old breakdowns stay in the history.|Alte Störungen bleiben im Verlauf.
Supprimer cet équipement|Delete this machine|Diese Maschine löschen
Supprimer cet équipement ?|Delete this machine?|Diese Maschine löschen?
Tous les {a} · {b}|Every {a} · {b}|Alle {a} · {b}
Tous les {a}|Every {a}|Alle {a}
Toutes les {a}|Every {a}|Alle {a}
Tous les {a}. {b} depuis le dernier entretien, {c}|Every {a}. {b} since the last service, {c}|Alle {a}. {b} seit der letzten Wartung, {c}
Tous les {a}, jamais relevé|Every {a}, never read|Alle {a}, nie abgelesen
Tous les {n} jours|Every {n} days|Alle {n} Tage
Toutes les {n} semaines|Every {n} weeks|Alle {n} Wochen
Tous les {n} mois|Every {n} months|Alle {n} Monate
Chaque jour|Every day|Jeden Tag
Chaque semaine|Every week|Jede Woche
Chaque mois|Every month|Jeden Monat
Chaque année|Every year|Jedes Jahr
reste {a}|{a} left|noch {a}
dépassé de {a}|overdue by {a}|um {a} überschritten
Compteur jamais relevé|Meter never read|Zähler nie abgelesen
Compteur à relever|Meter to be read|Zähler abzulesen
Vers le {a}|Around {a}|Etwa am {a}
En retard de {n} jour|{n} day late|{n} Tag überfällig
En retard de {n} jours|{n} days late|{n} Tage überfällig
Demain|Tomorrow|Morgen
Dans {n} jours|In {n} days|In {n} Tagen
Vidange|Oil change|Ölwechsel
À compléter : {a}|To be completed: {a}|Zu ergänzen: {a}
À compléter|To be completed|Zu ergänzen
marque|make|Marke
modèle|model|Modell
numéro de série|serial number|Seriennummer
usine|plant|Werk
centre de coûts|cost centre|Kostenstelle
désignation|description|Bezeichnung
nom|name|Name
nom court|short name|Kurzname
Équipement supprimé|Machine deleted|Maschine gelöscht
Équipement enregistré|Machine saved|Maschine gespeichert
Équipement modifié|Machine changed|Maschine geändert
Équipement ajouté|Machine added|Maschine hinzugefügt
Équipement|Machine|Maschine
{n} équipement|{n} machine|{n} Maschine
{n} équipements|{n} machines|{n} Maschinen
{n} petites ({a})|{n} small ({a})|{n} kleine ({a})
{n} moyennes ({a})|{n} medium ({a})|{n} mittlere ({a})
{n} grandes ({a})|{n} large ({a})|{n} große ({a})
{n} machine ajoutée|{n} machine added|{n} Maschine hinzugefügt
{n} machines ajoutées|{n} machines added|{n} Maschinen hinzugefügt
{n} complétée|{n} completed|{n} ergänzt
{n} complétées|{n} completed|{n} ergänzt
{n} pièce ajoutée|{n} part added|{n} Teil hinzugefügt
{n} pièces ajoutées|{n} parts added|{n} Teile hinzugefügt
{n} corrigée|{n} corrected|{n} korrigiert
{n} corrigées|{n} corrected|{n} korrigiert
Chercher un équipement|Search a machine|Maschine suchen
Créer le PDF|Create the PDF|PDF erstellen
Disponible avec limitations|Available with limitations|Mit Einschränkungen verfügbar
Nom, code, centre de coûts…|Name, code, cost centre…|Name, Code, Kostenstelle…
Places déjà utilisées sur la feuille|Labels already used on the sheet|Schon benutzte Plätze auf dem Blatt
Taille|Size|Größe
Toutes les disponibilités|All availabilities|Alle Zustände
Toutes les familles|All families|Alle Familien
Toutes les usines|All plants|Alle Werke
Aucune machine à imprimer|No machine to print|Keine Maschine zum Drucken
{n} panne semblable trouvée dans l’historique|{n} similar breakdown found in the history|{n} ähnliche Störung im Verlauf gefunden
{n} pannes semblables trouvées dans l’historique|{n} similar breakdowns found in the history|{n} ähnliche Störungen im Verlauf gefunden
Action réalisée|Action done|Ausgeführte Maßnahme
Analyser la cause|Analyse the cause|Ursache analysieren
Annuler cette panne ?|Cancel this breakdown?|Diese Störung stornieren?
Annuler la panne|Cancel the breakdown|Störung stornieren
Annulé par un responsable|Cancelled by a manager|Von einem Verantwortlichen storniert
Archivage|Archiving|Archivierung
Arrêt depuis|Stopped since|Steht seit
Arrêt d’urgence ou sécurité ouverte|Emergency stop or safety circuit open|Not-Halt oder Sicherheitskreis offen
Attribuer|Assign|Zuweisen
Attribuer à|Assign to|Zuweisen an
Attribution (non utilisé)|Assignment (not used)|Zuweisung (nicht benutzt)
{a} (non utilisé)|{a} (not used)|{a} (nicht benutzt)
{a} : à faire|{a}: to do|{a}: zu tun
Aucun BT en cours.|No WO in progress.|Kein laufender Auftrag.
Aucun BT en cours|No WO in progress|Kein laufender Auftrag
Aucune intervention.|No work recorded.|Keine Arbeit erfasst.
Avancement|Progress|Fortschritt
Bon de travail {d}|Work order {d}|Arbeitsauftrag {d}
Capteur encrassé|Dirty sensor|Sensor verschmutzt
Capteur mal positionné ou déréglé|Sensor badly placed or out of adjustment|Sensor falsch positioniert oder verstellt
Causes possibles|Possible causes|Mögliche Ursachen
Changer le technicien|Change the technician|Techniker ändern
Code associé|Code linked|Code verknüpft
Code associé. Signaler une panne sur cette machine ?|Code linked. Report a breakdown on this machine?|Code verknüpft. Störung an dieser Maschine melden?
Combien ?|How many?|Wie viele?
Commentaire ajouté|Comment added|Kommentar hinzugefügt
Commentaires|Comments|Kommentare
Commentaire|Comment|Kommentar
Nouveau commentaire|New comment|Neuer Kommentar
Votre commentaire|Your comment|Ihr Kommentar
Composant électrique en défaut|Faulty electrical component|Elektrisches Bauteil defekt
Connexion desserrée ou échauffée|Loose or overheated connection|Lose oder überhitzte Verbindung
Consigner la machine avant d’ouvrir l’armoire (personnel habilité)|Lock out the machine before opening the cabinet (authorised staff)|Maschine sichern, bevor der Schaltschrank geöffnet wird (befugtes Personal)
Contrôler les tensions, puis chercher un échauffement|Check the voltages, then look for overheating|Spannungen prüfen, dann nach Erwärmung suchen
Copier en allemand|Copy in German|Auf Deutsch kopieren
Texte allemand copié|German text copied|Deutscher Text kopiert
Texte allemand|German text|Deutscher Text
Coût|Cost|Kosten
Câble ou connecteur du capteur coupé|Sensor cable or connector broken|Sensorkabel oder Stecker unterbrochen
Demande de pièces|Parts request|Teileanfrage
Demander|Request|Anfordern
Demander une pièce|Request a part|Teil anfordern
Description|Description|Beschreibung
Diagnostic|Diagnosis|Diagnose
Disponibilité non renseignée|Availability not given|Verfügbarkeit nicht angegeben
disponibilité non renseignée|availability not given|Verfügbarkeit nicht angegeben
{a} → {b}|{a} → {b}|{a} → {b}
Enregistré. Un autre agent doit clôturer le BT|Saved. Another person must close the WO|Gespeichert. Eine andere Person muss den Auftrag abschließen
Enregistrée le|Saved on|Gespeichert am
Explication|Explanation|Erklärung
Faire un contrôle thermographique|Do a thermographic check|Thermografieprüfung durchführen
Fiche de la machine|Machine record|Maschinendatenblatt
Fin de l’arrêt|End of downtime|Ende des Stillstands
Je la prends|I take it|Ich übernehme
Nettoyer les capteurs pendant l’entretien mensuel|Clean the sensors during monthly maintenance|Sensoren bei der Monatswartung reinigen
Noter mon intervention|Record my work|Meine Arbeit erfassen
Observations|Remarks|Bemerkungen
Ouvert par {a}|Opened by {a}|Geöffnet von {a}
Panne {d} déclarée|Breakdown {d} reported|Störung {d} gemeldet
Panne archivée|Breakdown archived|Störung archiviert
Panne attribuée|Breakdown assigned|Störung zugewiesen
Panne enregistrée|Breakdown saved|Störung gespeichert
Panne modifiée|Breakdown changed|Störung geändert
Panne déclarée|Breakdown reported|Störung gemeldet
Panne supprimée|Breakdown deleted|Störung gelöscht
Panne clôturée|Breakdown closed|Störung abgeschlossen
Pannes semblables|Similar breakdowns|Ähnliche Störungen
Passer en cours|Set in progress|Auf „in Arbeit“ setzen
Pièce commandée|Part ordered|Teil bestellt
Pièce demandée, la panne attend la pièce|Part requested, the breakdown waits for the part|Teil angefordert, die Störung wartet auf das Teil
Protection déclenchée (disjoncteur, thermique, fusible)|Protection tripped (breaker, thermal relay, fuse)|Schutz ausgelöst (Schalter, Thermorelais, Sicherung)
Prévention|Prevention|Vorbeugung
Quelle pièce ?|Which part?|Welches Teil?
Qui peut intervenir ?|Who can do the work?|Wer kann arbeiten?
Qu’est-ce qui ne marche pas ?|What does not work?|Was funktioniert nicht?
Quelles sont les limitations ?|What are the limitations?|Welche Einschränkungen gibt es?
Rapport de panne|Breakdown report|Störungsbericht
Regarder la LED du capteur en présentant la pièce|Watch the sensor LED while presenting the part|LED des Sensors beobachten, während das Teil davor ist
Reprendre les travaux|Resume the work|Arbeiten wieder aufnehmen
Reprendre les travaux ?|Resume the work?|Arbeiten wieder aufnehmen?
Repérer la position correcte du capteur|Mark the correct position of the sensor|Richtige Position des Sensors markieren
Resserrer les connexions une fois par an|Retighten the connections once a year|Verbindungen einmal im Jahr nachziehen
Retenir|Keep|Übernehmen
Retenue par {a}|Kept by {a}|Übernommen von {a}
retenue par {a}|kept by {a}|übernommen von {a}
écartée par {a}|dismissed by {a}|verworfen von {a}
Règle générale de maintenance|General maintenance rule|Allgemeine Instandhaltungsregel
Historique de l’atelier, {n} fois|Workshop history, {n} times|Werkstattverlauf, {n}-mal
Compatible avec cette machine|Compatible with this machine|Passend für diese Maschine
Réparation|Repair|Reparatur
Répétée {n} fois en {m} jours|Repeated {n} times in {m} days|{n}-mal in {m} Tagen
Répétée {n} fois|Repeated {n} times|{n}-mal aufgetreten
{n} fois en {m} jours|{n} times in {m} days|{n}-mal in {m} Tagen
Panne répétitive : {n} fois en {m} jours. Cherchez la cause de fond.|Repeated breakdown: {n} times in {m} days. Look for the root cause.|Wiederkehrende Störung: {n}-mal in {m} Tagen. Suchen Sie die Grundursache.
Résultat du test de fonctionnement|Result of the functional test|Ergebnis des Funktionstests
Réussi|Passed|Bestanden
Échoué|Failed|Nicht bestanden
Réussi, disponible avec limitations|Passed, available with limitations|Bestanden, mit Einschränkungen verfügbar
Réussi, machine disponible|Passed, machine available|Bestanden, Maschine verfügbar
Saisie rapide|Quick entry|Schnelleingabe
Se déclare disponible. Aucun BT en cours.|Says they are available. No WO in progress.|Meldet sich verfügbar. Kein laufender Auftrag.
Se déclare disponible|Says they are available|Meldet sich verfügbar
Une intervention est commencée|Work has been started|Eine Arbeit ist begonnen
A signalé trop de travail|Has reported too much work|Hat zu viel Arbeit gemeldet
Compétence : {a}|Skill: {a}|Fähigkeit: {a}
Connaît déjà cette machine|Already knows this machine|Kennt diese Maschine schon
Affecté à cette ligne|Assigned to this line|Dieser Linie zugeteilt
Affecté à {a}|Assigned to {a}|Zugeteilt: {a}
Même site|Same site|Gleicher Standort
A ouvert ce BT : un autre agent devra le clôturer|Opened this WO: another person will have to close it|Hat diesen Auftrag geöffnet: eine andere Person muss ihn abschließen
Prévu au poste : {a}|Scheduled: {a}|Im Dienstplan: {a}
Planning : {a}|Schedule: {a}|Dienstplan: {a}
Signé par {a} le {b}|Signed by {a} on {b}|Unterschrieben von {a} am {b}
Sortir des archives|Take out of the archive|Aus dem Archiv holen
Panne sortie des archives|Breakdown taken out of the archive|Störung aus dem Archiv geholt
Suggestion retenue|Suggestion kept|Vorschlag übernommen
Suggestion écartée|Suggestion dismissed|Vorschlag verworfen
Suggestions retenues|Suggestions kept|Übernommene Vorschläge
Temps passé|Time spent|Aufgewendete Zeit
Test|Test|Test
Test de fonctionnement|Functional test|Funktionstest
Test réussi|Test passed|Test bestanden
Test échoué|Test failed|Test nicht bestanden
Test échoué, la panne reste ouverte|Test failed, the breakdown stays open|Test nicht bestanden, die Störung bleibt offen
Validation|Validation|Freigabe
Validée|Validated|Freigegeben
Voir les suggestions|See the suggestions|Vorschläge ansehen
Vérifier disjoncteurs, fusibles et chaîne de sécurité|Check breakers, fuses and safety circuit|Schalter, Sicherungen und Sicherheitskreis prüfen
Vérifier l’alimentation et le signal au multimètre|Check the supply and the signal with a multimeter|Versorgung und Signal mit dem Multimeter prüfen
Écarter|Dismiss|Verwerfen
Échanger avec un capteur identique|Swap with an identical sensor|Gegen baugleichen Sensor tauschen
Contrôles à faire|Checks to do|Durchzuführende Prüfungen
Actions qui ont déjà marché|Actions that have already worked|Maßnahmen, die schon geholfen haben
Pièces à prévoir|Parts to have ready|Bereitzulegende Teile
{n} h en allemand|{n} h in German|{n} Std. auf Deutsch
Annulées|Cancelled|Storniert
Archives|Archive|Archiv
Archives seulement|Archive only|Nur Archiv
Avec les archives|With the archive|Mit Archiv
Sans les archives|Without the archive|Ohne Archiv
Arrêt|Downtime|Stillstand
Attente fournisseur|Waiting for supplier|Wartet auf Lieferant
Attente pièces|Waiting for parts|Wartet auf Teile
Du|From|Von
Au|To|Bis
Aucune panne ne correspond. Changez les filtres ou déclarez une panne.|No breakdown matches. Change the filters or report a breakdown.|Keine passende Störung. Ändern Sie die Filter oder melden Sie eine Störung.
Chercher une panne|Search a breakdown|Störung suchen
Date et heure ↓|Date and time ↓|Datum und Uhrzeit ↓
Date et heure ↑|Date and time ↑|Datum und Uhrzeit ↑
Date et heure|Date and time|Datum und Uhrzeit
Effacer les filtres|Clear the filters|Filter löschen
Emplacement|Location|Ort
Emplacement actuel|Current location|Aktueller Ort
Filtres|Filters|Filter
Filtres ({n})|Filters ({n})|Filter ({n})
Nom court|Short name|Kurzname
N°, machine, déclarant…|No., machine, reporter…|Nr., Maschine, Melder…
Prio.|Prio.|Prio.
Technicien|Technician|Techniker
Type de panne|Type of breakdown|Störungsart
arrêt total|total downtime|Stillstand gesamt
À clôturer|To be closed|Abzuschließen
État|Status|Status
Action restante|Remaining action|Offene Maßnahme
Assistance externe|External help|Externe Hilfe
Assistance nécessaire|Help needed|Nötige Hilfe
Date prévue de reprise|Planned restart date|Geplantes Datum der Fortsetzung
Décision méthode ou qualité|Methods or quality decision|Entscheidung Methoden oder Qualität
Fiche signée et enregistrée|Sheet signed and saved|Blatt unterschrieben und gespeichert
Motif de non-clôture|Reason for not closing|Grund für Nichtabschluss
Prochaine intervention|Next visit|Nächster Einsatz
Production non disponible|Production not available|Produktion nicht verfügbar
Précision sur l’action immédiate|Details of the immediate action|Angaben zur Sofortmaßnahme
Responsable du suivi|Person following up|Verantwortlich für die Verfolgung
Réglage ou essai long|Long adjustment or trial|Lange Einstellung oder Erprobung
Signature : {a}|Signature: {a}|Unterschrift: {a}
Signature|Signature|Unterschrift
Signer et enregistrer|Sign and save|Unterschreiben und speichern
Signer à nouveau|Sign again|Neu unterschreiben
Une fiche signée ne peut plus être modifiée. Pour corriger, signez une nouvelle fiche : l’ancienne reste dans l’historique.|A signed sheet can no longer be changed. To correct it, sign a new sheet: the old one stays in the history.|Ein unterschriebenes Blatt kann nicht mehr geändert werden. Zum Korrigieren ein neues Blatt unterschreiben: das alte bleibt im Verlauf.
: {a}, en cours|: {a}, in progress|: {a}, in Arbeit
: {a}, fin {b}|: {a}, end {b}|: {a}, Ende {b}
Déjà fait|Already done|Schon gemacht
Elle marche|It works|Sie läuft
Elle marche avec limites|It works with limits|Sie läuft eingeschränkt
Intervention enregistrée, le BT reste ouvert|Work saved, the WO stays open|Arbeit gespeichert, der Auftrag bleibt offen
La machine maintenant|The machine now|Die Maschine jetzt
Laisser au poste suivant|Leave to the next shift|An die nächste Schicht übergeben
Mon intervention|My work|Meine Arbeit
Votre intervention|Your work|Ihre Arbeit
Travail pas fini ? Laissez le BT au poste suivant : il reste ouvert.|Work not finished? Leave the WO to the next shift: it stays open.|Arbeit nicht fertig? Übergeben Sie den Auftrag der nächsten Schicht: er bleibt offen.
Atelier|Workshop|Werkstatt
Code unique|Unique code|Eindeutiger Code
Compteur|Meter|Zähler
Compteurs|Meters|Zähler
Fiche équipement|Machine record|Maschinendatenblatt
Marque|Make|Marke
Modèle|Model|Modell
Nom de l’équipement|Machine name|Name der Maschine
Numéro de série|Serial number|Seriennummer
Pas de compteur|No meter|Kein Zähler
Remarques|Remarks|Bemerkungen
cycles|cycles|Zyklen
tonnes|tonnes|Tonnen
Ajouter un type de panne|Add a type of breakdown|Störungsart hinzufügen
Ajouter une machine|Add a machine|Maschine hinzufügen
Catégorie|Category|Kategorie
Centre de coûts|Cost centre|Kostenstelle
Cette image est illisible|This image cannot be read|Dieses Bild ist nicht lesbar
Changement de gabarits|Jig change|Vorrichtungswechsel
Changement référence|Reference change|Referenzwechsel
Check-liste conditionnel|Conditional checklist|Bedingte Checkliste
Choisir le type|Choose the type|Art auswählen
Contrôle d’état des lames|Blade condition check|Zustandsprüfung der Klingen
Date cible|Target date|Zieldatum
Description détaillée|Detailed description|Ausführliche Beschreibung
Diagnostic défaut SPS / Software|PLC / software fault diagnosis|Fehlerdiagnose SPS / Software
Diagnostic défaut hydraulique|Hydraulic fault diagnosis|Fehlerdiagnose Hydraulik
Diagnostic défaut mécanique|Mechanical fault diagnosis|Fehlerdiagnose Mechanik
Diagnostic défaut électrique|Electrical fault diagnosis|Fehlerdiagnose Elektrik
Diagnostic défaut pneumatique|Pneumatic fault diagnosis|Fehlerdiagnose Pneumatik
Disponibilité de la machine|Machine availability|Verfügbarkeit der Maschine
Disponibilité des machines|Machine availability|Verfügbarkeit der Maschinen
Déclarant|Reported by|Melder
Déclaration détaillée|Detailed report|Ausführliche Meldung
Entretien annuel|Yearly maintenance|Jahreswartung
Entretien semestriel|Half-yearly maintenance|Halbjahreswartung
Entretien trimestriel|Quarterly maintenance|Quartalswartung
Entretien hebdomadaire|Weekly maintenance|Wochenwartung
Graissage complet|Full greasing|Komplette Schmierung
Groupe d’activité|Activity group|Aktivitätsgruppe
Groupe|Group|Gruppe
Huile / Hydraulique|Oil / Hydraulics|Öl / Hydraulik
Inconnu|Unknown|Unbekannt
Machine arrêtée depuis|Machine stopped since|Maschine steht seit
Mesures de prévention|Preventive measures|Vorbeugende Maßnahmen
Minutes d’arrêt corrigées|Corrected downtime minutes|Korrigierte Stillstandsminuten
Minutes d’arrêt|Downtime minutes|Stillstandsminuten
Mécanique|Mechanical|Mechanik
Mécanique + électrique|Mechanical + electrical|Mechanik + Elektrik
Pneumatique|Pneumatic|Pneumatik
Numéro|Number|Nummer
Outil|Tool|Werkzeug
Presse|Press|Presse
Four|Oven|Ofen
Tableau|Panel|Schalttafel
Armoire|Cabinet|Schaltschrank
Relevé du compteur|Meter reading|Zählerstand
Responsable de maintenance|Maintenance manager|Verantwortlicher Instandhaltung
Résolution|Resolution|Lösung
Sécurité / Environnement|Safety / Environment|Sicherheit / Umwelt
Recherche|Search|Suche
Rechercher partout|Search everywhere|Überall suchen
Rechercher|Search|Suchen
N° de panne, machine, n° de série, pièce, personne…|Breakdown no., machine, serial no., part, person…|Störungsnr., Maschine, Seriennr., Teil, Person…
Écrivez au moins {n} caractères.|Type at least {n} characters.|Geben Sie mindestens {n} Zeichen ein.
Rien ne correspond à « {a} »|Nothing matches “{a}”|Nichts gefunden für „{a}“
Désignation (Teilebezeichnung)|Description (Teilebezeichnung)|Teilebezeichnung
Désignation|Description|Bezeichnung
Emplacement magasin|Store location|Lagerort
Fiche pièce|Part record|Teiledatenblatt
Pièce enregistrée|Part saved|Teil gespeichert
Pièce modifiée|Part changed|Teil geändert
Pièce ajoutée|Part added|Teil hinzugefügt
Pièce supprimée|Part deleted|Teil gelöscht
Prix unitaire ({a})|Unit price ({a})|Stückpreis ({a})
Prix unitaire|Unit price|Stückpreis
Référence (Teilenummer)|Reference (Teilenummer)|Teilenummer
Stock minimum|Minimum stock|Mindestbestand
Équipements compatibles|Compatible machines|Passende Maschinen
+ {a}|+ {a}|+ {a}
{n}. {a}|{n}. {a}|{n}. {a}
{n} mois|{n} months|{n} Monate
Ajouter ce contrôle|Add this check|Diesen Prüfpunkt hinzufügen
Ajoutez au moins un contrôle|Add at least one check|Fügen Sie mindestens einen Prüfpunkt hinzu
Année|Year|Jahr
Mois|Month|Monat
Semaine|Week|Woche
Au plus tard le|At the latest on|Spätestens am
Au premier disponible|First person available|Wer zuerst frei ist
Personne en particulier|Nobody in particular|Niemand Bestimmtes
Consignes|Instructions|Anweisungen
C’est une mesure (pression, température…)|It is a measurement (pressure, temperature…)|Es ist ein Messwert (Druck, Temperatur…)
Dernier entretien au compteur|Meter at last service|Zählerstand bei letzter Wartung
Durée prévue en minutes|Planned time in minutes|Geplante Dauer in Minuten
Durée prévue|Planned time|Geplante Dauer
En stock : {a}|In stock: {a}|Bestand: {a}
En stock|In stock|Bestand
Enregistrer le plan|Save the plan|Plan speichern
Et au moins une fois|And at least once|Und mindestens einmal
Au moins une fois : {a}|At least once: {a}|Mindestens einmal: {a}
Exemple : {n}|Example: {n}|Beispiel: {n}
Exemple : entretien mensuel|Example: monthly maintenance|Beispiel: Monatswartung
Exemple : fuites répétées du vérin|Example: repeated cylinder leaks|Beispiel: wiederholte Leckagen am Zylinder
Garder les dates prévues|Keep the planned dates|Geplante Termine beibehalten
Repartir du jour où il est fait|Start again from the day it is done|Ab dem Tag der Ausführung neu zählen
Indiquez ce qu’il faut faire|Say what has to be done|Geben Sie an, was zu tun ist
Indiquez l’intervalle du compteur|Enter the meter interval|Geben Sie das Zählerintervall an
La machine doit être arrêtée et consignée|The machine must be stopped and locked out|Die Maschine muss stehen und gesichert sein
Le premier atteint compte : le compteur, ou la durée ci-dessous. Dernier relevé : {a}.|Whichever comes first counts: the meter, or the time below. Last reading: {a}.|Es zählt, was zuerst erreicht ist: der Zähler oder die Dauer unten. Letzter Stand: {a}.
Le premier atteint compte : le compteur, ou la durée ci-dessous. Ce compteur n’a pas encore été relevé.|Whichever comes first counts: the meter, or the time below. This meter has not been read yet.|Es zählt, was zuerst erreicht ist: der Zähler oder die Dauer unten. Dieser Zähler wurde noch nicht abgelesen.
Maximum|Maximum|Maximum
Minimum|Minimum|Minimum
Monter|Move up|Nach oben
Descendre|Move down|Nach unten
Nombre|Number|Anzahl
Nouveau contrôle|New check|Neuer Prüfpunkt
Plan enregistré|Plan saved|Plan gespeichert
Plan préventif|Preventive plan|Wartungsplan
Première date|First date|Erster Termin
Que faut-il faire ?|What has to be done?|Was ist zu tun?
Si le contrôle est fait en retard|If the check is done late|Wenn die Prüfung verspätet erfolgt
Suivre le compteur de la machine|Follow the machine meter|Nach dem Zähler der Maschine
Tous les combien ?|How often?|Wie oft?
À faire tous les ({a})|To be done every ({a})|Zu erledigen alle ({a})
jours|days|Tage
mois|months|Monate
semaines|weeks|Wochen
Ajouter cette action|Add this action|Diese Maßnahme hinzufügen
Analyse de cause|Cause analysis|Ursachenanalyse
Analyse des causes|Cause analysis|Ursachenanalyse
Analyses de cause|Cause analyses|Ursachenanalysen
Analyse enregistrée|Analysis saved|Analyse gespeichert
Analyse supprimée|Analysis deleted|Analyse gelöscht
Cause racine|Root cause|Grundursache
Ce qui empêchera la panne de revenir.|What will stop the breakdown coming back.|Was verhindert, dass die Störung wiederkommt.
Enregistrer l’analyse|Save the analysis|Analyse speichern
Famille de cause|Cause family|Ursachengruppe
Nouvelle action|New action|Neue Maßnahme
Pourquoi {n}|Why {n}|Warum {n}
Pourquoi suivant|Next why|Nächstes Warum
Pourquoi|Why|Warum
Tous les types|All types|Alle Arten
Affectation|Assignment|Zuordnung
Annuler le BT d’un autre agent|Cancel another person’s WO|Auftrag einer anderen Person stornieren
Annuler son propre BT, si personne n’a commencé|Cancel one’s own WO, if nobody has started|Eigenen Auftrag stornieren, wenn niemand begonnen hat
Aucun|None|Keine
Clôturer un BT ouvert par un autre agent|Close a WO opened by another person|Von anderer Person geöffneten Auftrag abschließen
Compte|Account|Konto
Compte actif|Active account|Aktives Konto
Compte enregistré|Account saved|Konto gespeichert
Compte supprimé|Account deleted|Konto gelöscht
Contrôleur qualité|Quality inspector|Qualitätsprüfer
Corriger la déclaration d’un autre agent|Correct another person’s report|Meldung einer anderen Person korrigieren
Demander de l’aide et indiquer sa disponibilité|Ask for help and give one’s availability|Hilfe anfragen und eigene Verfügbarkeit angeben
Décider d’un lot, suivre et clôturer une non-conformité|Decide on a batch, follow and close a non-conformity|Über eine Charge entscheiden, Abweichung verfolgen und abschließen
Déclarer la production de son équipe|Report the team’s production|Produktion des Teams melden
Déclarer une non-conformité et enregistrer un contrôle|Report a non-conformity and record an inspection|Abweichung melden und Prüfung erfassen
Déclarer une panne (ouvrir un BT)|Report a breakdown (open a WO)|Störung melden (Auftrag öffnen)
Mot de passe provisoire|Temporary password|Vorläufiges Passwort
Nouveau mot de passe provisoire|New temporary password|Neues vorläufiges Passwort
Nom et prénom|Full name|Vor- und Nachname
Nom|Name|Name
Non|No|Nein
Oui|Yes|Ja
Permissions de cette personne|This person’s permissions|Rechte dieser Person
Prendre en charge et intervenir|Take over and do the work|Übernehmen und arbeiten
Proposer un document ou une solution|Suggest a document or a solution|Dokument oder Lösung vorschlagen
Rouvrir un BT clôturé ou annulé|Reopen a closed or cancelled WO|Abgeschlossenen oder stornierten Auftrag wieder öffnen
Rédiger et recevoir la passation d’équipe|Write and receive the team handover|Schichtübergabe schreiben und annehmen
Selon le rôle (non)|According to role (no)|Nach Rolle (nein)
Selon le rôle (oui)|According to role (yes)|Nach Rolle (ja)
Site, zone, ligne et équipe sont proposés sur la feuille de cette personne.|Site, zone, line and team are suggested on this person’s sheet.|Standort, Zone, Linie und Team werden auf dem Blatt dieser Person vorgeschlagen.
Supprimer ce compte|Delete this account|Dieses Konto löschen
Supprimer le compte de {a} ?|Delete the account of {a}?|Konto von {a} löschen?
Son accès est coupé. Ses anciennes interventions restent dans l’historique.|Their access is cut. Their past work stays in the history.|Der Zugang wird gesperrt. Frühere Arbeiten bleiben im Verlauf.
Télécharger le PDF d’un BT|Download the PDF of a WO|PDF eines Auftrags herunterladen
Valider, corriger et archiver les documents|Validate, correct and archive documents|Dokumente freigeben, korrigieren und archivieren
Voir les BT des autres agents|See other people’s WOs|Aufträge anderer Personen sehen
Voir seulement les BT de ce site|See only the WOs of this site|Nur Aufträge dieses Standorts sehen
Échanger avec les autres services|Exchange messages with other departments|Nachrichten mit anderen Abteilungen austauschen
L’administrateur a tous les droits et l’interface complète. Aucun autre rôle ne peut l’avoir.|The administrator has all rights and the full interface. No other role can have it.|Der Administrator hat alle Rechte und die volle Oberfläche. Keine andere Rolle kann sie haben.
droits particuliers|special rights|besondere Rechte
désactivé|disabled|gesperrt
désactivée|disabled|deaktiviert
mot de passe à changer|password to be changed|Passwort zu ändern
Aucun compte trouvé.|No account found.|Kein Konto gefunden.
Aucun résultat.|No result.|Kein Ergebnis.
Liste vide.|Empty list.|Leere Liste.
Carnet de bons de travail|Work order book|Auftragsbuch
Carnet BT|WO book|Auftragsbuch
Chrono|Timer|Zeitmessung
Dans « Réglages », activez les notifications sur chaque téléphone. Vous choisissez de tout recevoir, ou seulement les pannes urgentes et ce qui vous est confié. Elles s’arrêtent quand vous vous déconnectez.|In “Settings”, turn on notifications on each phone. You choose to receive everything, or only urgent breakdowns and what is assigned to you. They stop when you log out.|Schalten Sie unter „Einstellungen“ die Benachrichtigungen auf jedem Telefon ein. Sie wählen: alles, oder nur dringende Störungen und was Ihnen zugewiesen ist. Nach dem Abmelden kommen keine mehr.
Déclarer et valider pour la production : chef d’équipe, chef de ligne.|Report and validate for production: team leader, line leader.|Melden und freigeben für die Produktion: Teamleiter, Linienführer.
Déclarer un défaut et valider pour la qualité : contrôleur qualité.|Report a defect and validate for quality: quality inspector.|Fehler melden und freigeben für die Qualität: Qualitätsprüfer.
Intervenir et clôturer : maintenancier, technicien méthode, ingénieur, chef de service.|Do the work and close: maintenance technician, methods technician, engineer, department manager.|Arbeiten und abschließen: Instandhalter, Methodentechniker, Ingenieur, Abteilungsleiter.
Fiche méthode : technicien méthode, ingénieur, chef de service.|Method sheet: methods technician, engineer, department manager.|Methodenblatt: Methodentechniker, Ingenieur, Abteilungsleiter.
Comptes et accès : administrateur seulement.|Accounts and access: administrator only.|Konten und Zugang: nur Administrator.
Une panne peut rester ouverte aussi longtemps qu’il faut : attente de pièce, de fournisseur ou réglage long.|A breakdown can stay open as long as needed: waiting for a part, a supplier or a long adjustment.|Eine Störung kann so lange offen bleiben wie nötig: Warten auf Teil, Lieferant oder lange Einstellung.
Il compte seulement quand la machine est « Non disponible ». Il s’arrête quand le test est réussi.|It counts only when the machine is “Not available”. It stops when the test is passed.|Sie zählt nur, wenn die Maschine „Nicht verfügbar“ ist. Sie stoppt, wenn der Test bestanden ist.
La loupe en haut cherche partout : numéro de panne, machine, numéro de série, pièce, personne.|The magnifier at the top searches everywhere: breakdown number, machine, serial number, part, person.|Die Lupe oben sucht überall: Störungsnummer, Maschine, Seriennummer, Teil, Person.
Le premier stock se saisit avec « Inventaire ». Les pièces utilisées dans une intervention sortent du stock toutes seules. Une pièce demandée reste réservée jusqu’à son utilisation. « Importer » ajoute une liste Excel ou CSV après contrôle.|Enter the first stock with “Stocktake”. Parts used in a repair leave the stock by themselves. A requested part stays reserved until it is used. “Import” adds an Excel or CSV list after checking.|Den ersten Bestand geben Sie mit „Inventur“ ein. Bei einer Reparatur verwendete Teile gehen von selbst vom Bestand ab. Ein angefordertes Teil bleibt bis zur Verwendung reserviert. „Importieren“ fügt nach Prüfung eine Excel- oder CSV-Liste hinzu.
Notifications|Notifications|Benachrichtigungen
Qui peut faire quoi|Who can do what|Wer darf was
Saisie interrompue|Interrupted entry|Unterbrochene Eingabe
Sans Internet|Without Internet|Ohne Internet
Suivre une panne|Follow a breakdown|Störung verfolgen
Touchez « Signaler », ou scannez le QR de la machine. Choisissez la machine, touchez ce que vous voyez, votre équipe, puis « Ouvrir le BT ». Le numéro, l’heure et la priorité se mettent seuls.|Tap “Report”, or scan the machine QR. Choose the machine, tap what you see, your team, then “Open the WO”. The number, time and priority are filled in by themselves.|Tippen Sie auf „Melden“ oder scannen Sie den QR-Code der Maschine. Maschine wählen, antippen, was Sie sehen, Ihr Team, dann „Auftrag öffnen“. Nummer, Uhrzeit und Priorität kommen von selbst.
Pour tout préciser, ouvrez « Formulaire détaillé ».|To give every detail, open “Detailed form”.|Für alle Angaben öffnen Sie „Ausführliches Formular“.
Tout marche hors ligne. Avec un serveur, les changements partent dès que le réseau revient.|Everything works offline. With a server, changes are sent as soon as the network is back.|Alles funktioniert offline. Mit einem Server gehen Änderungen raus, sobald das Netz wieder da ist.
Un agent ouvre le BT, un autre le clôture. Sans cette clôture, il reste ouvert.|One person opens the WO, another closes it. Without that closing, it stays open.|Eine Person öffnet den Auftrag, eine andere schließt ihn ab. Ohne diesen Abschluss bleibt er offen.
Pour ouvrir : « Signaler une panne », la machine, ce que vous voyez, votre équipe (A, B, C ou Centrale).|To open: “Report a breakdown”, the machine, what you see, your team (A, B, C or Central).|Zum Öffnen: „Störung melden“, die Maschine, was Sie sehen, Ihr Team (A, B, C oder Zentral).
Pour clôturer : « Clôturer le BT », ce que vous avez fait, l’état de la machine, votre équipe, votre signature.|To close: “Close the WO”, what you did, the state of the machine, your team, your signature.|Zum Abschließen: „Auftrag abschließen“, was Sie gemacht haben, Zustand der Maschine, Ihr Team, Ihre Unterschrift.
Celui qui a ouvert ne peut pas clôturer. Le métier ne compte pas.|The person who opened it cannot close it. The job does not matter.|Wer geöffnet hat, kann nicht abschließen. Der Beruf spielt keine Rolle.
Les fiches détaillées (qualité, méthode, motif d’attente) sont facultatives.|The detailed sheets (quality, method, reason for waiting) are optional.|Die detaillierten Blätter (Qualität, Methode, Wartegrund) sind freiwillig.
Un BT ne se supprime pas.|A WO cannot be deleted.|Ein Auftrag wird nicht gelöscht.
{n}. Attribuer à un technicien.|{n}. Assign to a technician.|{n}. Einem Techniker zuweisen.
{n}. Ajouter une intervention : diagnostic, cause, action, pièces, photos, signature.|{n}. Add the work: diagnosis, cause, action, parts, photos, signature.|{n}. Arbeit ergänzen: Diagnose, Ursache, Maßnahme, Teile, Fotos, Unterschrift.
{n}. Faire le test de fonctionnement : l’arrêt se termine à ce moment.|{n}. Do the functional test: the downtime ends at that moment.|{n}. Funktionstest durchführen: damit endet der Stillstand.
{n}. Un autre agent touche « Clôturer le BT » et signe.|{n}. Another person taps “Close the WO” and signs.|{n}. Eine andere Person tippt auf „Auftrag abschließen“ und unterschreibt.
Un formulaire commencé est gardé sur l’appareil. L’accueil propose de le reprendre.|A form you have started is kept on the device. The home page offers to resume it.|Ein begonnenes Formular bleibt auf dem Gerät. Die Startseite bietet an, es fortzusetzen.
« Lancer seulement le chrono » compte l’arrêt tout de suite. Quand la machine repart, touchez « Terminé » et indiquez la panne et l’action.|“Start the timer only” counts the downtime at once. When the machine runs again, tap “Finished” and give the breakdown and the action.|„Nur die Zeitmessung starten“ zählt den Stillstand sofort. Wenn die Maschine wieder läuft, tippen Sie auf „Fertig“ und geben Störung und Maßnahme an.
{n} personne disponible|{n} person available|{n} Person verfügbar
{n} personnes disponibles|{n} people available|{n} Personen verfügbar
{n} lot bloqué|{n} batch blocked|{n} Charge gesperrt
{n} lots bloqués|{n} batches blocked|{n} Chargen gesperrt
{n} fiche ouverte|{n} record open|{n} Eintrag offen
{n} fiches ouvertes|{n} records open|{n} Einträge offen
{n} à valider|{n} to validate|{n} freizugeben
{n} panne|{n} breakdown|{n} Störung
{n} pannes|{n} breakdowns|{n} Störungen
{a} : {n} panne|{a}: {n} breakdown|{a}: {n} Störung
{a} : {n} pannes|{a}: {n} breakdowns|{a}: {n} Störungen
{n} panne ouverte|{n} open breakdown|{n} offene Störung
{n} pannes ouvertes|{n} open breakdowns|{n} offene Störungen
{n} ouverte|{n} open|{n} offen
{n} ouvertes|{n} open|{n} offen
{n} panne urgente ouverte|{n} urgent breakdown open|{n} dringende Störung offen
{n} pannes urgentes ouvertes|{n} urgent breakdowns open|{n} dringende Störungen offen
{n} pièce sous le stock minimum|{n} part below minimum stock|{n} Teil unter Mindestbestand
{n} pièces sous le stock minimum|{n} parts below minimum stock|{n} Teile unter Mindestbestand
{n} personne au planning aujourd’hui|{n} person scheduled today|{n} Person heute im Dienstplan
{n} personnes au planning aujourd’hui|{n} people scheduled today|{n} Personen heute im Dienstplan
{n} déclaration aujourd’hui|{n} report today|{n} Meldung heute
{n} déclarations aujourd’hui|{n} reports today|{n} Meldungen heute
{n} passation à recevoir|{n} handover to receive|{n} Übergabe anzunehmen
{n} passations à recevoir|{n} handovers to receive|{n} Übergaben anzunehmen
{n} demande d’aide à traiter|{n} help request to handle|{n} Hilfeanfrage zu bearbeiten
{n} demandes d’aide à traiter|{n} help requests to handle|{n} Hilfeanfragen zu bearbeiten
{n} situation à risque signalée|{n} risky situation reported|{n} Gefahrensituation gemeldet
{n} situations à risque signalées|{n} risky situations reported|{n} Gefahrensituationen gemeldet
{n} réparation, BT à clôturer|{n} repair, WO to close|{n} Reparatur, Auftrag abzuschließen
{n} réparations, BT à clôturer|{n} repairs, WOs to close|{n} Reparaturen, Aufträge abzuschließen
{n} analyse de cause avec une action en retard|{n} cause analysis with a late action|{n} Ursachenanalyse mit überfälliger Maßnahme
{n} analyses de cause avec une action en retard|{n} cause analyses with a late action|{n} Ursachenanalysen mit überfälliger Maßnahme
{n} préventif en retard|{n} preventive job late|{n} Wartung überfällig
{n} préventifs en retard|{n} preventive jobs late|{n} Wartungen überfällig
{n} défaut à traiter|{n} defect to handle|{n} Mangel zu bearbeiten
{n} défauts à traiter|{n} defects to handle|{n} Mängel zu bearbeiten
{n} bon de travail à reprendre aujourd’hui ou en retard|{n} work order to resume today or late|{n} Auftrag heute fortzusetzen oder überfällig
{n} bons de travail à reprendre aujourd’hui ou en retard|{n} work orders to resume today or late|{n} Aufträge heute fortzusetzen oder überfällig
{n} conflit de synchronisation à trancher|{n} synchronisation conflict to settle|{n} Abgleichkonflikt zu klären
{n} conflits de synchronisation à trancher|{n} synchronisation conflicts to settle|{n} Abgleichkonflikte zu klären
et {n} de plus|and {n} more|und {n} weitere
Accueil|Home|Start
Action faite ?|Action done?|Maßnahme erledigt?
Aide|Help|Hilfe
Annuler le chrono de cette machine ?|Cancel the timer of this machine?|Zeitmessung dieser Maschine abbrechen?
Appareil relié au serveur|Device linked to the server|Gerät mit dem Server verbunden
Arrêts prévus pour entretien|Stops planned for maintenance|Geplante Stillstände für Wartung
Arrêtée depuis {a}|Stopped since {a}|Steht seit {a}
Assistant|Assistant|Assistent
Aucune demande en attente.|No request waiting.|Keine Anfrage offen.
Aucune en attente|None waiting|Keine offen
Aucune intervention pour l’instant.|No work for now.|Noch keine Arbeit.
Aucune panne attribuée pour l’instant.|No breakdown assigned for now.|Noch keine Störung zugewiesen.
Aucune panne ne vous est attribuée. Prenez-en une ci-dessous.|No breakdown is assigned to you. Take one below.|Ihnen ist keine Störung zugewiesen. Übernehmen Sie eine unten.
Aucune panne n’attend de pièce.|No breakdown is waiting for a part.|Keine Störung wartet auf ein Teil.
Aucune panne ouverte.|No open breakdown.|Keine offene Störung.
Aucune panne sans technicien.|No breakdown without a technician.|Keine Störung ohne Techniker.
Autres pannes ouvertes|Other open breakdowns|Andere offene Störungen
Briefing du jour|Daily briefing|Tagesbesprechung
Causes|Causes|Ursachen
Ce qu’il faut savoir ce matin|What to know this morning|Was heute früh wichtig ist
Charge des techniciens|Technicians’ workload|Auslastung der Techniker
Chrono annulé|Timer cancelled|Zeitmessung abgebrochen
Chrono démarré : {a}|Timer started: {a}|Zeitmessung gestartet: {a}
Commencée le {a}|Started on {a}|Begonnen am {a}
Dernières interventions|Latest work|Letzte Arbeiten
Disponible avec limitations : {n}|Available with limitations: {n}|Mit Einschränkungen verfügbar: {n}
Disponible : {n}|Available: {n}|Verfügbar: {n}
Non disponible : {n}|Not available: {n}|Nicht verfügbar: {n}
Données|Data|Daten
En cours ou en attente|In progress or waiting|In Arbeit oder wartend
Entre services|Between departments|Zwischen Abteilungen
Entrées, sorties, inventaire|In, out, stocktake|Zugang, Abgang, Inventur
Il permet de retrouver l’accès si vous oubliez le mot de passe. Il ne sera plus affiché.|It lets you get back in if you forget the password. It will not be shown again.|Damit kommen Sie wieder hinein, wenn Sie das Passwort vergessen. Er wird nicht mehr angezeigt.
Je l’ai noté|I have written it down|Ich habe ihn notiert
Journal|Log|Protokoll
Lampe|Light|Licht
Lancer le chrono tout de suite|Start the timer now|Zeitmessung sofort starten
Machine arrêtée|Machine stopped|Maschine steht
Machines indisponibles|Machines not available|Nicht verfügbare Maschinen
Machines les plus arrêtées|Machines with most downtime|Maschinen mit dem meisten Stillstand
Menu|Menu|Menü
Mes actions correctives|My corrective actions|Meine Korrekturmaßnahmen
Mes demandes|My requests|Meine Anfragen
Mes interventions|My work|Meine Arbeiten
Mon compte|My account|Mein Konto
Mon équipe|My team|Mein Team
Nombre de pannes par jour|Breakdowns per day|Störungen pro Tag
Notez votre code de secours|Write down your recovery code|Notieren Sie Ihren Notfallcode
Oui, annuler|Yes, cancel|Ja, abbrechen
Ouvrir la panne en cours|Open the current breakdown|Laufende Störung öffnen
Pannes en attente de pièces|Breakdowns waiting for parts|Störungen warten auf Teile
Pannes ouvertes|Open breakdowns|Offene Störungen
Pannes par jour, {n} jours|Breakdowns per day, {n} days|Störungen pro Tag, {n} Tage
Pièces|Parts|Teile
Pièces demandées|Requested parts|Angeforderte Teile
Pièces et stock|Parts and stock|Teile und Bestand
Placez le code de la machine dans le cadre|Place the machine code in the frame|Maschinencode in den Rahmen halten
Planning|Schedule|Dienstplan
Plus|More|Mehr
Procédures, solutions|Procedures, solutions|Verfahren, Lösungen
Préventif|Preventive|Wartung
Préventif, {n} jours|Preventive, {n} days|Wartung, {n} Tage
Quelle machine est arrêtée ?|Which machine is stopped?|Welche Maschine steht?
Rapports|Reports|Berichte
Remplir la feuille du BT|Fill in the WO sheet|Auftragsblatt ausfüllen
Reprendre|Resume|Fortsetzen
Rien de déclaré aujourd’hui|Nothing reported today|Heute nichts gemeldet
Rien de renseigné aujourd’hui|Nothing entered today|Heute nichts eingetragen
Rien d’ouvert|Nothing open|Nichts offen
Saisie non terminée : {a}|Unfinished entry: {a}|Nicht abgeschlossene Eingabe: {a}
Sauvegarde|Backup|Sicherung
Scanner une machine|Scan a machine|Maschine scannen
Signaler ou suivre une panne|Report or follow a breakdown|Störung melden oder verfolgen
Statistiques|Statistics|Statistik
Synchronisation|Synchronisation|Abgleich
Tableau de bord|Dashboard|Übersicht
Terminé|Finished|Fertig
Tout voir|See all|Alle ansehen
Toutes les pannes ouvertes ont un technicien.|All open breakdowns have a technician.|Alle offenen Störungen haben einen Techniker.
Urgentes ouvertes|Urgent, open|Dringend, offen
Urgentes, déjà prises|Urgent, already taken|Dringend, schon übernommen
Utilisateurs|Users|Benutzer
Utilisateur|User|Benutzer
Vous n’avez aucune demande en cours. Touchez « Signaler une panne » quand une machine a un problème.|You have no request in progress. Tap “Report a breakdown” when a machine has a problem.|Sie haben keine laufende Anfrage. Tippen Sie auf „Störung melden“, wenn eine Maschine ein Problem hat.
À attribuer|To assign|Zuzuweisen
À prendre|To take|Zu übernehmen
à envoyer|to send|zu senden
Nouvelle version prête|New version ready|Neue Version bereit
Mettre à jour|Update|Aktualisieren
En retard sur la date cible|Past the target date|Zieldatum überschritten
Historique vide|Empty history|Leerer Verlauf
Autre nom|Other name|Anderer Name
Casier|Bin|Fach
Ce fichier n’est pas un classeur Excel|This file is not an Excel workbook|Diese Datei ist keine Excel-Mappe
Code manquant|Missing code|Code fehlt
Compléter aussi les machines qui existent déjà (même code). Une case vide n’efface rien.|Also complete machines that already exist (same code). An empty cell erases nothing.|Auch schon vorhandene Maschinen ergänzen (gleicher Code). Eine leere Zelle löscht nichts.
Compléter aussi les pièces qui existent déjà (même référence). Une case vide n’efface rien.|Also complete parts that already exist (same reference). An empty cell erases nothing.|Auch schon vorhandene Teile ergänzen (gleiche Referenz). Eine leere Zelle löscht nichts.
Corriger aussi les déclarations qui existent déjà. L’ancienne valeur reste dans l’historique|Also correct reports that already exist. The old value stays in the history|Auch schon vorhandene Meldungen korrigieren. Der alte Wert bleibt im Verlauf
Créer un code pour les lignes sans code|Create a code for lines without one|Code für Zeilen ohne Code erstellen
Différences non reprises : {a}|Differences not taken over: {a}|Nicht übernommene Unterschiede: {a}
Doublon|Duplicate|Doppelt
Déjà là|Already there|Schon vorhanden
Nouveau|New|Neu
Enregistrer {n} machine|Save {n} machine|{n} Maschine speichern
Enregistrer {n} machines|Save {n} machines|{n} Maschinen speichern
Enregistrer {n} machine ?|Save {n} machine?|{n} Maschine speichern?
Enregistrer {n} machines ?|Save {n} machines?|{n} Maschinen speichern?
Enregistrer {n} pièce|Save {n} part|{n} Teil speichern
Enregistrer {n} pièces|Save {n} parts|{n} Teile speichern
Enregistrer {n} pièce ?|Save {n} part?|{n} Teil speichern?
Enregistrer {n} pièces ?|Save {n} parts?|{n} Teile speichern?
Fabricant|Manufacturer|Hersteller
Feuille du classeur|Sheet of the workbook|Blatt der Mappe
Importer des machines|Import machines|Maschinen importieren
Importer des pièces|Import parts|Teile importieren
Joint torique|O-ring|O-Ring
Même code deux fois dans le fichier|Same code twice in the file|Gleicher Code zweimal in der Datei
Même référence deux fois dans le fichier|Same reference twice in the file|Gleiche Referenz zweimal in der Datei
Prendre les quantités du fichier comme inventaire d’aujourd’hui|Take the quantities in the file as today’s stocktake|Mengen der Datei als heutige Inventur übernehmen
Votre rôle n’enregistre pas les quantités : le magasinier fera l’inventaire.|Your role does not record quantities: the storekeeper will do the stocktake.|Ihre Rolle erfasst keine Mengen: der Lagerist macht die Inventur.
Préparez une liste Excel (.xlsx) ou CSV : une ligne par machine, les titres des colonnes en haut. Le code et le nom sont obligatoires.|Prepare an Excel (.xlsx) or CSV list: one line per machine, column titles at the top. The code and the name are required.|Bereiten Sie eine Excel- (.xlsx) oder CSV-Liste vor: eine Zeile pro Maschine, Spaltentitel oben. Code und Name sind Pflicht.
Préparez une liste Excel (.xlsx) ou CSV : une ligne par pièce, les titres des colonnes en haut. La référence et la désignation sont obligatoires.|Prepare an Excel (.xlsx) or CSV list: one line per part, column titles at the top. The reference and the description are required.|Bereiten Sie eine Excel- (.xlsx) oder CSV-Liste vor: eine Zeile pro Teil, Spaltentitel oben. Referenz und Bezeichnung sind Pflicht.
Colonnes reconnues : {a}|Columns recognised: {a}|Erkannte Spalten: {a}
Référence manquante|Missing reference|Referenz fehlt
Désignation manquante|Missing description|Bezeichnung fehlt
Nom manquant|Missing name|Name fehlt
Sans code|No code|Ohne Code
Sans référence|No reference|Ohne Referenz
Sans ligne|No line|Ohne Linie
Sans nom|No name|Ohne Name
Aucune ligne.|No line.|Keine Zeile.
Stock : {a}|Stock: {a}|Bestand: {a}
stock : {a}|stock: {a}|Bestand: {a}
Action spéciale|Special action|Sondermaßnahme
Coût externe|External cost|Externe Kosten
Coût externe incorrect|Wrong external cost|Externe Kosten falsch
Détail de l’action|Details of the action|Einzelheiten der Maßnahme
Enregistrer l’intervention|Save the work|Arbeit speichern
Fournisseur intervenant|Supplier on the job|Ausführender Lieferant
Intervention enregistrée|Work saved|Arbeit gespeichert
Intervention modifiée|Work changed|Arbeit geändert
Intervention ajoutée|Work added|Arbeit hinzugefügt
Photos après|Photos after|Fotos nachher
Photos avant|Photos before|Fotos vorher
Avant|Before|Vorher
Après|After|Nachher
Signature du technicien|Technician’s signature|Unterschrift des Technikers
Sortie PDR|Spare part issue|Ersatzteilausgabe
Temps passé en minutes|Time spent in minutes|Aufgewendete Zeit in Minuten
Terminée maintenant|Finished now|Jetzt fertig
Validation de TSK|TSK validation|TSK-Freigabe
Vérification du fonctionnement de la machine de test après arrêt + dummy test par QS|Check of the test machine after a stop + dummy test by QS|Funktionsprüfung der Testmaschine nach Stillstand + Dummy-Test durch QS
Ajouter une limite|Add a limit|Grenzwert hinzufügen
Modifier la limite|Change the limit|Grenzwert ändern
Limite enregistrée|Limit saved|Grenzwert gespeichert
Aucune limite.|No limit.|Kein Grenzwert.
Limites de contrôle|Control limits|Prüfgrenzen
{a} : min {n}, max {m} {b}|{a}: min {n}, max {m} {b}|{a}: min. {n}, max. {m} {b}
{a} : min {n} {b}|{a}: min {n} {b}|{a}: min. {n} {b}
{a} : max {n} {b}|{a}: max {n} {b}|{a}: max. {n} {b}
Écrivez ici les limites de vos documents validés. L’application n’en propose aucune.|Write here the limits from your approved documents. The app suggests none.|Tragen Sie hier die Grenzwerte aus Ihren freigegebenen Dokumenten ein. Die App schlägt keine vor.
Tous les articles|All articles|Alle Artikel
Vide : tous les articles|Empty: all articles|Leer: alle Artikel
Document de l’entreprise|Company document|Dokument der Firma
Référence et version|Reference and version|Referenz und Version
Réactiver|Enable again|Wieder aktivieren
A = {a}|A = {a}|A = {a}
B = {a}|B = {a}|B = {a}
C = {a}|C = {a}|C = {a}
D = {a}|D = {a}|D = {a}
Urgence immédiate|Immediate emergency|Sofortiger Notfall
Amélioration|Improvement|Verbesserung
Actions rapides|Quick actions|Schnelle Maßnahmen
Ajouter une sous-catégorie|Add a sub-category|Unterkategorie hinzufügen
Ajouté|Added|Hinzugefügt
Articles|Articles|Artikel
Bleu|Blue|Blau
Gris|Grey|Grau
Rouge|Red|Rot
Vert|Green|Grün
Orange|Orange|Orange
Jaune|Yellow|Gelb
Violet|Purple|Violett
Causes de panne|Breakdown causes|Störungsursachen
Compétences|Skills|Fähigkeiten
Couleur de {a}|Colour of {a}|Farbe von {a}
Nom de la priorité {a}|Name of priority {a}|Name der Priorität {a}
Utiliser la priorité D|Use priority D|Priorität D benutzen
Données de référence|Reference data|Stammdaten
Défauts qualité|Quality defects|Qualitätsfehler
Déjà dans la liste|Already in the list|Schon in der Liste
Déjà dans la liste, mais désactivé : activez-le dans Données|Already in the list, but disabled: enable it in Data|Schon in der Liste, aber deaktiviert: unter Daten aktivieren
Désactiver ou supprimer ne change pas les anciens BT. Modifier un nom change aussi les machines et les comptes qui l’utilisent.|Disabling or deleting does not change old WOs. Changing a name also changes the machines and accounts that use it.|Deaktivieren oder Löschen ändert alte Aufträge nicht. Ein geänderter Name gilt auch für Maschinen und Konten, die ihn benutzen.
Désactivé|Disabled|Deaktiviert
Activé|Enabled|Aktiviert
Détails|Details|Einzelheiten
Détail|Detail|Einzelheit
Familles|Families|Familien
Les anciens BT gardent cette valeur. « Désactiver » permet de la remettre plus tard.|Old WOs keep this value. “Disable” lets you bring it back later.|Alte Aufträge behalten diesen Wert. Mit „Deaktivieren“ können Sie ihn später zurückholen.
Lignes|Lines|Linien
Modifié|Changed|Geändert
Pas encore de sous-catégorie.|No sub-category yet.|Noch keine Unterkategorie.
Personnes|People|Personen
Postes|Workstations|Arbeitsplätze
Priorités|Priorities|Prioritäten
Rechercher dans la liste|Search in the list|In der Liste suchen
Retirer un élément ne change pas les anciennes pannes.|Removing an item does not change old breakdowns.|Das Entfernen eines Eintrags ändert alte Störungen nicht.
Retirer « {a} » ?|Remove “{a}”?|„{a}“ entfernen?
Retiré|Removed|Entfernt
Réf. câbles|Cable refs|Kabel-Refs
Résolutions|Resolutions|Lösungen
Services|Departments|Abteilungen
Sites|Sites|Standorte
Supprimer « {a} » de la liste ?|Delete “{a}” from the list?|„{a}“ aus der Liste löschen?
Séparez les niveaux par le signe >. Un seul niveau suffit.|Separate the levels with the > sign. One level is enough.|Trennen Sie die Ebenen mit dem Zeichen >. Eine Ebene genügt.
Types d’intervention|Types of work|Arten der Arbeit
Un danger pour les personnes donne toujours la priorité A. La priorité A envoie la notification urgente.|A danger to people always gives priority A. Priority A sends the urgent notification.|Gefahr für Personen ergibt immer Priorität A. Priorität A sendet die dringende Benachrichtigung.
Usines|Plants|Werke
Usine|Plant|Werk
Utilisateurs et rôles|Users and roles|Benutzer und Rollen
Utilisateurs et permissions|Users and permissions|Benutzer und Rechte
Rôles et permissions|Roles and permissions|Rollen und Rechte
Zones|Zones|Zonen
Équipes|Teams|Teams
Gardez au moins une valeur|Keep at least one value|Behalten Sie mindestens einen Wert
Ce type de panne n’est plus dans la liste.|This type of breakdown is no longer in the list.|Diese Störungsart ist nicht mehr in der Liste.
Changer le mot de passe|Change the password|Passwort ändern
Code de secours|Recovery code|Notfallcode
Code de secours incorrect|Wrong recovery code|Notfallcode falsch
Mot de passe oublié|Forgotten password|Passwort vergessen
Mot de passe administrateur oublié|Administrator password forgotten|Administrator-Passwort vergessen
Entrez le code de secours donné à l’administrateur au premier changement de mot de passe.|Enter the recovery code given to the administrator at the first password change.|Geben Sie den Notfallcode ein, den der Administrator bei der ersten Passwortänderung bekommen hat.
Mot de passe récupéré|Password recovered|Passwort wiederhergestellt
Créer un nouveau code de secours ?|Create a new recovery code?|Neuen Notfallcode erstellen?
Créer|Create|Erstellen
L’ancien ne marchera plus.|The old one will no longer work.|Der alte funktioniert dann nicht mehr.
{n} pourquoi, actions, efficacité|{n} whys, actions, effectiveness|{n}-Warum, Maßnahmen, Wirksamkeit
Causes possibles et prévention|Possible causes and prevention|Mögliche Ursachen und Vorbeugung
Comptes, rôles et permissions|Accounts, roles and permissions|Konten, Rollen und Rechte
Disponibilité, compétences, charge|Availability, skills, workload|Verfügbarkeit, Fähigkeiten, Auslastung
Enregistrer ou restaurer|Save or restore|Speichern oder wiederherstellen
Entre deux équipes|Between two teams|Zwischen zwei Teams
MTBF, MTTR, coûts, rapports|MTBF, MTTR, costs, reports|MTBF, MTTR, Kosten, Berichte
Machines, BT, production, équipe|Machines, WOs, production, team|Maschinen, Aufträge, Produktion, Team
Mode d’emploi|User guide|Anleitung
Non-conformités, lots, contrôles|Non-conformities, batches, inspections|Abweichungen, Chargen, Prüfungen
Ouvrir, clôturer, PDF|Open, close, PDF|Öffnen, abschließen, PDF
Prévu, réalisé, rebut, par ligne|Planned, done, scrap, by line|Geplant, erreicht, Ausschuss, je Linie
Qui a fait quoi, et quand|Who did what, and when|Wer hat was wann gemacht
Rapport de poste, rapport du mois|Shift report, monthly report|Schichtbericht, Monatsbericht
Relier plusieurs téléphones et PC|Link several phones and PCs|Mehrere Telefone und PCs verbinden
Reliée au serveur|Linked to the server|Mit dem Server verbunden
Répondre aux agents|Answer the staff|Mitarbeitern antworten
Saisir une panne passée|Enter a past breakdown|Frühere Störung erfassen
Déjà réparée, à ajouter au journal|Already repaired, to be added to the log|Schon repariert, im Protokoll nachtragen
Sites, zones, lignes, articles, câbles, équipes…|Sites, zones, lines, articles, cables, teams…|Standorte, Zonen, Linien, Artikel, Kabel, Teams…
Stock, entrées, sorties, réservations|Stock, in, out, reservations|Bestand, Zugänge, Abgänge, Reservierungen
Thème, mot de passe, paramètres|Theme, password, settings|Design, Passwort, Einstellungen
Annuler cette réservation ?|Cancel this reservation?|Diese Reservierung stornieren?
Aucun mouvement. Faites un inventaire pour saisir le stock de départ.|No movement. Do a stocktake to enter the opening stock.|Keine Bewegung. Machen Sie eine Inventur, um den Anfangsbestand einzugeben.
Combien de pièces réserver ?|How many parts to reserve?|Wie viele Teile reservieren?
Compatible avec|Compatible with|Passend für
Entrée|In|Zugang
Entrée en stock|Stock in|Lagerzugang
Sortie|Out|Abgang
Sortie de stock|Stock out|Lagerabgang
Utilisée|Used|Verwendet
utilisée|used|verwendet
Inventaire|Stocktake|Inventur
Mouvements|Movements|Bewegungen
Pièce réservée|Part reserved|Teil reserviert
Quantité comptée|Quantity counted|Gezählte Menge
Quantité reçue|Quantity received|Erhaltene Menge
Quantité sortie|Quantity taken out|Entnommene Menge
Réservation annulée|Reservation cancelled|Reservierung storniert
Réservations|Reservations|Reservierungen
Réserver|Reserve|Reservieren
Réservées|Reserved|Reserviert
{n} réservée|{n} reserved|{n} reserviert
{n} réservées|{n} reserved|{n} reserviert
{a} pour la panne {b}|{a} for breakdown {b}|{a} für Störung {b}
Stock insuffisant|Not enough stock|Bestand reicht nicht
Supprimer cette pièce|Delete this part|Dieses Teil löschen
Supprimer cette pièce ?|Delete this part?|Dieses Teil löschen?
Bouton d’arrêt d’urgence|Emergency stop button|Not-Halt-Taster
Capteur|Sensor|Sensor
Chercher une pièce|Search a part|Teil suchen
Contacteur|Contactor|Schütz
Courroie|Belt|Riemen
Filtre|Filter|Filter
Fournisseur|Supplier|Lieferant
Fusible|Fuse|Sicherung
Joint|Seal|Dichtung
Pièces de rechange|Spare parts|Ersatzteile
Poinçon|Punch|Stempel
Position|Position|Position
Raccord|Fitting|Verschraubung
Relais|Relay|Relais
Ressort|Spring|Feder
Roulement|Bearing|Lager
Référence, désignation, magasin…|Reference, description, store…|Referenz, Bezeichnung, Lager…
Sous le minimum ({n})|Below minimum ({n})|Unter Minimum ({n})
Voyant|Indicator light|Leuchtmelder
À compter|To be counted|Zu zählen
Électrovanne|Solenoid valve|Magnetventil
{n} plan copié|{n} plan copied|{n} Plan kopiert
{n} plans copiés|{n} plans copied|{n} Pläne kopiert
{n} plan|{n} plan|{n} Plan
{n} plans|{n} plans|{n} Pläne
Aucun report.|No postponement.|Keine Verschiebung.
Calcul des dates|Date calculation|Terminberechnung
Date changée|Date changed|Termin geändert
Dates fixes|Fixed dates|Feste Termine
À partir du dernier contrôle fait|From the last check done|Ab der letzten Prüfung
Ensuite|Then|Danach
Faire maintenant|Do it now|Jetzt durchführen
Il sera compté comme non fait dans les indicateurs.|It will count as not done in the figures.|Zählt in den Kennzahlen als nicht erledigt.
Jamais fait pour l’instant.|Never done so far.|Bisher nie durchgeführt.
Les contrôles déjà faits restent dans l’historique.|Checks already done stay in the history.|Erledigte Prüfungen bleiben im Verlauf.
Les dates suivantes partiront de la nouvelle date.|The following dates will start from the new date.|Die nächsten Termine zählen ab dem neuen Datum.
Limite atteinte le|Limit reached on|Grenze erreicht am
Non fait, passé|Not done, skipped|Nicht erledigt, übersprungen
Nouvelle date|New date|Neuer Termin
Passer|Skip|Überspringen
Passer ce préventif cette fois ?|Skip this preventive job this time?|Diese Wartung diesmal überspringen?
Passer cette fois|Skip this time|Diesmal überspringen
Passé, prochaine date calculée|Skipped, next date calculated|Übersprungen, nächster Termin berechnet
Plan repris|Plan resumed|Plan fortgesetzt
Plan supprimé|Plan deleted|Plan gelöscht
Plan suspendu|Plan suspended|Plan ausgesetzt
Prochaine date|Next date|Nächster Termin
Prévu le {a}|Planned for {a}|Geplant am {a}
prévu le {a}|planned for {a}|geplant am {a}
Prévu le {a}, fait le {b}|Planned for {a}, done on {b}|Geplant am {a}, erledigt am {b}
Périodicité|Frequency|Häufigkeit
Reporter|Postpone|Verschieben
Reporter ce préventif|Postpone this preventive job|Diese Wartung verschieben
Reports|Postponements|Verschiebungen
Supprimer ce plan ?|Delete this plan?|Diesen Plan löschen?
Suspendre|Suspend|Aussetzen
Suspendu|Suspended|Ausgesetzt
Date estimée|Estimated date|Geschätzter Termin
{a}, d’après les derniers relevés|{a}, from the last readings|{a}, nach den letzten Ständen
Modifier le plan|Change the plan|Plan ändern
Copier sur d’autres machines|Copy to other machines|Auf andere Maschinen kopieren
{n}/{m}/{o}, {p} fait|{n}/{m}/{o}, {p} done|{n}/{m}/{o}, {p} erledigt
{n}/{m}/{o}, {p} faits|{n}/{m}/{o}, {p} done|{n}/{m}/{o}, {p} erledigt
{n}/{m}/{o}, {p} prévu|{n}/{m}/{o}, {p} planned|{n}/{m}/{o}, {p} geplant
{n}/{m}/{o}, {p} prévus|{n}/{m}/{o}, {p} planned|{n}/{m}/{o}, {p} geplant
Aucun plan préventif pour l’instant. Touchez « Ajouter un plan » pour commencer.|No preventive plan yet. Tap “Add a plan” to begin.|Noch kein Wartungsplan. Tippen Sie auf „Plan hinzufügen“, um zu beginnen.
Aucun plan préventif pour l’instant.|No preventive plan yet.|Noch kein Wartungsplan.
Rien à faire dans les {n} prochains jours.|Nothing to do in the next {n} days.|In den nächsten {n} Tagen nichts zu tun.
Aucune machine ne correspond.|No machine matches.|Keine passende Maschine.
Aucune machine n’a de compteur. Ouvrez une machine, « Modifier », puis choisissez l’unité de son compteur.|No machine has a meter. Open a machine, “Edit”, then choose the unit of its meter.|Keine Maschine hat einen Zähler. Öffnen Sie eine Maschine, „Bearbeiten“, und wählen Sie die Einheit ihres Zählers.
Aucune machine n’a de compteur.|No machine has a meter.|Keine Maschine hat einen Zähler.
Aucun plan ne correspond.|No plan matches.|Kein passender Plan.
Défauts à traiter ({n})|Defects to handle ({n})|Zu bearbeitende Mängel ({n})
Défauts à traiter|Defects to handle|Zu bearbeitende Mängel
Aucun défaut à traiter.|No defect to handle.|Kein Mangel zu bearbeiten.
Aucun préventif enregistré.|No preventive job recorded.|Keine Wartung erfasst.
Ce plan n’existe plus.|This plan no longer exists.|Dieser Plan existiert nicht mehr.
Calendrier|Calendar|Kalender
Chercher dans le préventif|Search in preventive|In der Wartung suchen
Dans les {n} jours|Within {n} days|In den nächsten {n} Tagen
En retard|Late|Überfällig
Faits|Done|Erledigt
Faits sur prévus, {n} jours|Done out of planned, {n} days|Erledigt von geplant, {n} Tage
Janvier {n}|January {n}|Januar {n}
Février {n}|February {n}|Februar {n}
Mars {n}|March {n}|März {n}
Avril {n}|April {n}|April {n}
Mai {n}|May {n}|Mai {n}
Juin {n}|June {n}|Juni {n}
Juillet {n}|July {n}|Juli {n}
Août {n}|August {n}|August {n}
Septembre {n}|September {n}|September {n}
Octobre {n}|October {n}|Oktober {n}
Novembre {n}|November {n}|November {n}
Décembre {n}|December {n}|Dezember {n}
janvier {n}|January {n}|Januar {n}
février {n}|February {n}|Februar {n}
mars {n}|March {n}|März {n}
avril {n}|April {n}|April {n}
mai {n}|May {n}|Mai {n}
juin {n}|June {n}|Juni {n}
juillet {n}|July {n}|Juli {n}
août {n}|August {n}|August {n}
septembre {n}|September {n}|September {n}
octobre {n}|October {n}|Oktober {n}
novembre {n}|November {n}|November {n}
décembre {n}|December {n}|Dezember {n}
Lu {n}|Mo {n}|Mo {n}
Ma {n}|Tu {n}|Di {n}
Me {n}|We {n}|Mi {n}
Je {n}|Th {n}|Do {n}
Ve {n}|Fr {n}|Fr {n}
Sa {n}|Sa {n}|Sa {n}
Di {n}|Su {n}|So {n}
lu {n}|Mo {n}|Mo {n}
ma {n}|Tu {n}|Di {n}
me {n}|We {n}|Mi {n}
je {n}|Th {n}|Do {n}
ve {n}|Fr {n}|Fr {n}
sa {n}|Sa {n}|Sa {n}
di {n}|Su {n}|So {n}
Ma|Tu|Di
Me|We|Mi
Je|Th|Do
Ve|Fr|Fr
Sa|Sa|Sa
Les relevés les plus anciens sont en haut.|The oldest readings are at the top.|Die ältesten Stände stehen oben.
Mois précédent|Previous month|Voriger Monat
Mois suivant|Next month|Nächster Monat
Plan, machine, technicien…|Plan, machine, technician…|Plan, Maschine, Techniker…
Plans|Plans|Pläne
Pour moi|For me|Für mich
Rien ce jour-là.|Nothing on that day.|An diesem Tag nichts.
Temps passé, {n} jours|Time spent, {n} days|Aufgewendete Zeit, {n} Tage
Voir|See|Ansehen
fait|done|erledigt
prévu|planned|geplant
À faire|To do|Zu tun
{a}, corrigé|{a}, corrected|{a}, korrigiert
Ajouter une pièce|Add a part|Teil hinzufügen
Autre action…|Other action…|Andere Maßnahme…
Cause probable|Likely cause|Wahrscheinliche Ursache
Début de la panne|Start of the breakdown|Beginn der Störung
Fin de la panne|End of the breakdown|Ende der Störung
Faites le test, puis cochez « Test de fonctionnement réussi »|Do the test, then tick “Functional test passed”|Führen Sie den Test durch und kreuzen Sie „Funktionstest bestanden“ an
Test de fonctionnement réussi|Functional test passed|Funktionstest bestanden
Pièces utilisées|Parts used|Verwendete Teile
Quelle est la panne ?|What is the breakdown?|Welche Störung ist es?
Qu’avez-vous fait ?|What did you do?|Was haben Sie gemacht?
État de la machine maintenant|State of the machine now|Zustand der Maschine jetzt
{n} déclaration, sur {m} jour du mois|{n} report, over {m} day of the month|{n} Meldung, an {m} Tag des Monats
{n} déclarations, sur {m} jour du mois|{n} reports, over {m} day of the month|{n} Meldungen, an {m} Tag des Monats
{n} déclarations, sur {m} jours du mois|{n} reports, over {m} days of the month|{n} Meldungen, an {m} Tagen des Monats
Arrêts|Downtime|Stillstände
Arrêts par machine|Downtime by machine|Stillstände je Maschine
Arrêts par type de panne|Downtime by type of breakdown|Stillstände je Störungsart
Attente avant réparation|Wait before repair|Wartezeit vor Reparatur
Aucun BT clôturé.|No WO closed.|Kein Auftrag abgeschlossen.
Aucun BT resté ouvert.|No WO left open.|Kein Auftrag offen geblieben.
Aucun.|None.|Keine.
Aucune passation ce jour.|No handover on this day.|Keine Übergabe an diesem Tag.
Aucune production déclarée ce mois.|No production reported this month.|Diesen Monat keine Produktion gemeldet.
Aucune production déclarée ce jour.|No production reported on this day.|An diesem Tag keine Produktion gemeldet.
Aucune production déclarée.|No production reported.|Keine Produktion gemeldet.
Causes d’écart citées|Reasons given for gaps|Genannte Gründe für Abweichungen
Ce mois n’a pas encore commencé.|This month has not started yet.|Dieser Monat hat noch nicht begonnen.
Ce poste n’a pas encore commencé.|This shift has not started yet.|Diese Schicht hat noch nicht begonnen.
Effectif prévu ce jour|Staff planned on this day|Geplantes Personal an diesem Tag
Effectif prévu|Planned staff|Geplantes Personal
Encore ouverts|Still open|Noch offen
Restés ouverts|Left open|Offen geblieben
Restés ouverts à la fin|Left open at the end|Am Ende offen geblieben
Indiquer les horaires|Enter the hours|Zeiten eingeben
La production est déclarée par jour et par équipe, pas par poste : c’est ici le total du jour. Choisissez l’équipe pour avoir la sienne.|Production is reported per day and per team, not per shift: this is the day’s total. Choose the team to see its own.|Die Produktion wird pro Tag und Team gemeldet, nicht pro Schicht: hier steht die Tagessumme. Wählen Sie das Team, um seine zu sehen.
Le filtre par équipe ne s’applique pas aux arrêts, aux préventifs ni aux BT restés ouverts : ils concernent les machines.|The team filter does not apply to downtime, preventive jobs or WOs left open: they concern the machines.|Der Teamfilter gilt nicht für Stillstände, Wartungen und offen gebliebene Aufträge: sie betreffen die Maschinen.
Le rapport parle des machines et des flux. Il ne compare pas les personnes. TRS non calculé : il manque la cadence, les horaires d’ouverture et une source de l’usine.|The report is about machines and flow. It does not compare people. OEE not calculated: the rate, the opening hours and a factory source are missing.|Der Bericht betrifft Maschinen und Abläufe. Er vergleicht keine Personen. OEE nicht berechnet: Taktrate, Betriebszeiten und eine Quelle aus dem Werk fehlen.
L’horaire du poste « {a} » n’est pas renseigné : le rapport couvre la journée entière.|The hours of the “{a}” shift are not set: the report covers the whole day.|Die Zeiten der Schicht „{a}“ sind nicht eingetragen: der Bericht umfasst den ganzen Tag.
MTTR, sur {n} réparation mesurée|MTTR, over {n} repair measured|MTTR, bei {n} gemessener Reparatur
MTTR, sur {n} réparations mesurées|MTTR, over {n} repairs measured|MTTR, bei {n} gemessenen Reparaturen
{a} ({n} fois)|{a} ({n} times)|{a} ({n}-mal)
Mois en cours : chiffres jusqu’à maintenant.|Current month: figures up to now.|Laufender Monat: Zahlen bis jetzt.
En cours : chiffres jusqu’à maintenant.|In progress: figures up to now.|Läuft noch: Zahlen bis jetzt.
Ouverts en fin de mois|Open at the end of the month|Am Monatsende offen
Pas de comparaison avec {a} : {b} n’est pas terminé.|No comparison with {a}: {b} is not finished.|Kein Vergleich mit {a}: {b} ist nicht zu Ende.
Pas de comparaison avec {a} : les données ne couvrent pas ce mois en entier.|No comparison with {a}: the data does not cover that whole month.|Kein Vergleich mit {a}: die Daten decken diesen Monat nicht ganz ab.
mois précédent : {a}|previous month: {a}|Vormonat: {a}
Préventifs avec défaut|Preventive jobs with a defect|Wartungen mit Mangel
Préventifs faits|Preventive jobs done|Erledigte Wartungen
Préventifs à faire|Preventive jobs to do|Zu erledigende Wartungen
Préventif fait à temps|Preventive done on time|Wartung rechtzeitig erledigt
Préventif fait à temps, sur {n}|Preventive done on time, out of {n}|Wartung rechtzeitig erledigt, von {n}
Préventif réalisé à temps|Preventive done on time|Wartung rechtzeitig erledigt
Pannes qui reviennent|Recurring breakdowns|Wiederkehrende Störungen
Pièces notées sur les interventions|Parts noted on the work|Bei den Arbeiten notierte Teile
Rapport de poste|Shift report|Schichtbericht
Rapport du mois|Monthly report|Monatsbericht
Toute la journée|Whole day|Ganzer Tag
journée entière|whole day|ganzer Tag
Efficace, terminée|Effective, finished|Wirksam, abgeschlossen
Pas efficace, à reprendre|Not effective, to be redone|Nicht wirksam, neu anzugehen
Fait le {a} par {b}|Done on {a} by {b}|Erledigt am {a} von {b}
prochaine : {a}|next: {a}|nächste: {a}
Aucune action|No action|Keine Maßnahme
La cause est supprimée ?|Is the cause removed?|Ist die Ursache beseitigt?
La panne revient toujours ?|Does the breakdown still come back?|Kommt die Störung immer noch wieder?
Le verdict sera possible quand la cause racine sera écrite et toutes les actions faites.|The verdict will be possible once the root cause is written and all actions are done.|Das Urteil ist möglich, wenn die Grundursache eingetragen und alle Maßnahmen erledigt sind.
Ouverte par|Opened by|Geöffnet von
Ouverte par {a}|Opened by {a}|Geöffnet von {a}
Pannes concernées|Breakdowns concerned|Betroffene Störungen
Pannes avant et après les actions|Breakdowns before and after the actions|Störungen vor und nach den Maßnahmen
{n} panne en {m} jours avant, {o} panne en {p} jours après|{n} breakdown in {m} days before, {o} breakdown in {p} days after|{n} Störung in {m} Tagen vorher, {o} Störung in {p} Tagen nachher
{n} pannes en {m} jours avant, {o} panne en {p} jours après|{n} breakdowns in {m} days before, {o} breakdown in {p} days after|{n} Störungen in {m} Tagen vorher, {o} Störung in {p} Tagen nachher
{n} panne en {m} jours avant, {o} pannes en {p} jours après|{n} breakdown in {m} days before, {o} breakdowns in {p} days after|{n} Störung in {m} Tagen vorher, {o} Störungen in {p} Tagen nachher
{n} pannes en {m} jours avant, {o} pannes en {p} jours après|{n} breakdowns in {m} days before, {o} breakdowns in {p} days after|{n} Störungen in {m} Tagen vorher, {o} Störungen in {p} Tagen nachher
{n} panne en {m} jour avant, {o} panne en {p} jour après|{n} breakdown in {m} day before, {o} breakdown in {p} day after|{n} Störung in {m} Tag vorher, {o} Störung in {p} Tag nachher
{n} pannes en {m} jour avant, {o} panne en {p} jour après|{n} breakdowns in {m} day before, {o} breakdown in {p} day after|{n} Störungen in {m} Tag vorher, {o} Störung in {p} Tag nachher
Qu’avez-vous constaté|What did you observe|Was haben Sie festgestellt
Verdict|Verdict|Urteil
Verdict enregistré|Verdict saved|Urteil gespeichert
À trouver|To be found|Zu finden
À vérifier|To be checked|Zu prüfen
Constat|Finding|Feststellung
Pas encore rempli.|Not filled in yet.|Noch nicht ausgefüllt.
Aucune panne de ce type enregistrée.|No breakdown of this type recorded.|Keine Störung dieser Art erfasst.
Cette analyse n’existe plus.|This analysis no longer exists.|Diese Analyse existiert nicht mehr.
Supprimer cette analyse ?|Delete this analysis?|Diese Analyse löschen?
{n} / {m} action|{n} / {m} action|{n} / {m} Maßnahme
{n} / {m} actions|{n} / {m} actions|{n} / {m} Maßnahmen
{n} fois en {m} jours, {a} d’arrêt|{n} times in {m} days, {a} of downtime|{n}-mal in {m} Tagen, {a} Stillstand
Aucune analyse en cours.|No analysis in progress.|Keine laufende Analyse.
Aucune analyse terminée.|No finished analysis.|Keine abgeschlossene Analyse.
Pannes répétitives sans analyse|Repeated breakdowns without an analysis|Wiederkehrende Störungen ohne Analyse
{n} case remplie|{n} box filled in|{n} Feld ausgefüllt
{n} cases remplies|{n} boxes filled in|{n} Felder ausgefüllt
{a}, {b} {n}/{m} : non renseigné|{a}, {b} {n}/{m}: not set|{a}, {b} {n}/{m}: nicht eingetragen
{a}, {b} {n}/{m} : {c}|{a}, {b} {n}/{m}: {c}|{a}, {b} {n}/{m}: {c}
Lundi|Monday|Montag
Mardi|Tuesday|Dienstag
Mercredi|Wednesday|Mittwoch
Jeudi|Thursday|Donnerstag
Vendredi|Friday|Freitag
Samedi|Saturday|Samstag
Dimanche|Sunday|Sonntag
{a}, lundi à vendredi|{a}, Monday to Friday|{a}, Montag bis Freitag
Après-midi, début|Afternoon, start|Spät, Beginn
Après-midi, fin|Afternoon, end|Spät, Ende
Journée, début|Day, start|Tagschicht, Beginn
Journée, fin|Day, end|Tagschicht, Ende
Matin, début|Morning, start|Früh, Beginn
Matin, fin|Morning, end|Früh, Ende
Nuit, début|Night, start|Nacht, Beginn
Nuit, fin|Night, end|Nacht, Ende
Cgé|Lve|Url
Mat|Mor|Frü
Apm|Aft|Spä
A-m|Aft|Spä
Nui|Ngt|Nac
Jou|Day|Tag
Rep|Off|Frei
For|Trn|Schu
Abs|Abs|Abw
à|to|bis
Copier|Copy|Kopieren
Copier {n} case de la semaine précédente ?|Copy {n} box from the previous week?|{n} Feld der Vorwoche kopieren?
Copier {n} cases de la semaine précédente ?|Copy {n} boxes from the previous week?|{n} Felder der Vorwoche kopieren?
Copier la semaine précédente|Copy the previous week|Vorwoche kopieren
Excel de la semaine|Excel of the week|Excel der Woche
PDF de la semaine|PDF of the week|PDF der Woche
Horaires des postes|Shift hours|Schichtzeiten
Horaires enregistrés|Hours saved|Zeiten gespeichert
Laissez vide si vous ne savez pas. Un poste de nuit finit le lendemain.|Leave empty if you do not know. A night shift ends the next day.|Leer lassen, wenn unbekannt. Eine Nachtschicht endet am nächsten Tag.
Les cases déjà remplies ne changent pas.|Boxes already filled in do not change.|Schon ausgefüllte Felder ändern sich nicht.
Outils|Tools|Werkzeuge
Poste pour {n} case vide|Shift for {n} empty box|Schicht für {n} leeres Feld
Poste pour {n} cases vides|Shift for {n} empty boxes|Schicht für {n} leere Felder
Semaine copiée|Week copied|Woche kopiert
Aucune case vide|No empty box|Kein leeres Feld
Rien à copier : semaine précédente vide, ou cases déjà remplies|Nothing to copy: previous week empty, or boxes already filled in|Nichts zu kopieren: Vorwoche leer oder Felder schon ausgefüllt
Touchez un poste, puis les jours.|Tap a shift, then the days.|Tippen Sie auf eine Schicht, dann auf die Tage.
Aucun compte ne correspond.|No account matches.|Kein passendes Konto.
Personne ne correspond.|Nobody matches.|Niemand gefunden.
{a} : indiquez le début et la fin|{a}: enter the start and the end|{a}: Beginn und Ende angeben
{a} · attendu : {b}|{a} · expected: {b}|{a} · erwartet: {b}
Enregistré avec {n} défaut|Saved with {n} defect|Gespeichert mit {n} Mangel
Enregistré avec {n} défauts|Saved with {n} defects|Gespeichert mit {n} Mängeln
Enregistré par|Recorded by|Erfasst von
Fait le|Done on|Erledigt am
Prévu le|Planned for|Geplant am
Préventif enregistré|Preventive job saved|Wartung gespeichert
Préventif réalisé|Preventive job done|Erledigte Wartung
Voir le plan|See the plan|Plan ansehen
Compteur à la fin, en {a}|Meter at the end, in {a}|Zählerstand am Ende, in {a}
{a} (prévu : {b})|{a} (planned: {b})|{a} (geplant: {b})
Échéances manquées|Missed due dates|Verpasste Termine
Suite donnée|Follow-up|Folgemaßnahme
Noter la suite donnée|Record the follow-up|Folgemaßnahme erfassen
Quelle suite a été donnée ?|What was the follow-up?|Was wurde unternommen?
Suite enregistrée|Follow-up saved|Folgemaßnahme gespeichert
Supprimer cet enregistrement ?|Delete this record?|Diesen Eintrag löschen?
Le contrôle redevient à faire et les pièces reviennent en stock.|The check has to be done again and the parts go back to stock.|Die Prüfung ist wieder offen und die Teile gehen zurück in den Bestand.
Enregistrement supprimé|Record deleted|Eintrag gelöscht
Écrivez d’abord le contrôle|Write the check first|Schreiben Sie zuerst den Prüfpunkt
Application|App|App
Ce numéro est déjà dépassé par une panne existante|An existing breakdown already has a higher number|Eine vorhandene Störung hat schon eine höhere Nummer
Ces pannes sont inventées. Supprimez-les avant l’utilisation réelle, sinon elles comptent dans les statistiques. Les équipements et les pièces restent.|These breakdowns are invented. Delete them before real use, otherwise they count in the statistics. Machines and parts stay.|Diese Störungen sind erfunden. Löschen Sie sie vor der echten Nutzung, sonst zählen sie in der Statistik. Maschinen und Teile bleiben.
Exemple inventé. Les champs vides l’étaient aussi sur la capture.|Invented example. The empty fields were empty on the screenshot too.|Erfundenes Beispiel. Die leeren Felder waren auch auf dem Bildschirmfoto leer.
Coût horaire de main-d’œuvre|Hourly labour cost|Stundensatz Arbeit
Coût horaire incorrect|Wrong hourly cost|Stundensatz falsch
Données d’exemple|Sample data|Beispieldaten
Déconnexion automatique après (heures)|Automatic logout after (hours)|Automatisch abmelden nach (Stunden)
Entreprise|Company|Firma
Heures de production par jour|Production hours per day|Produktionsstunden pro Tag
Heures de production : entre {n} et {m}|Production hours: between {n} and {m}|Produktionsstunden: zwischen {n} und {m}
Monnaie|Currency|Währung
Nom affiché|Displayed name|Angezeigter Name
Nouveau code de secours|New recovery code|Neuer Notfallcode
Prochain numéro de panne|Next breakdown number|Nächste Störungsnummer
Préfixe des formulaires du carnet|Prefix of the book’s forms|Präfix der Formulare
Préfixe des formulaires : lettres, chiffres et tirets seulement|Form prefix: letters, digits and dashes only|Formularpräfix: nur Buchstaben, Ziffern und Striche
Réglages enregistrés|Settings saved|Einstellungen gespeichert
Rôle|Role|Rolle
Supprimer les pannes d’exemple|Delete the sample breakdowns|Beispielstörungen löschen
Supprimer les pannes d’exemple ?|Delete the sample breakdowns?|Beispielstörungen löschen?
Celles où vous avez déjà ajouté une intervention sont gardées.|Those where you have already added work are kept.|Solche, bei denen Sie schon Arbeit erfasst haben, bleiben.
Pannes d’exemple supprimées|Sample breakdowns deleted|Beispielstörungen gelöscht
Sur une période de (jours)|Over a period of (days)|Zeitraum (Tage)
Panne répétitive à partir de (fois)|Repeated breakdown from (times)|Wiederkehrende Störung ab (Anzahl)
Une valeur est incorrecte|A value is wrong|Ein Wert ist falsch
+ Ajouter|+ Add|+ Hinzufügen
, plus précisément :|, more precisely:|, genauer:
Absence de détection|No detection|Keine Erkennung
Ajouter un article|Add an article|Artikel hinzufügen
Ajouter un site|Add a site|Standort hinzufügen
Ajouter une cause|Add a cause|Ursache hinzufügen
Ajouter une ligne|Add a line|Linie hinzufügen
Ajouter une réf. câble|Add a cable ref.|Kabel-Ref. hinzufügen
Ajouter une zone|Add a zone|Zone hinzufügen
Ajouter une équipe|Add a team|Team hinzufügen
Ajouter une résolution|Add a resolution|Lösung hinzufügen
Ajouter une compétence|Add a skill|Fähigkeit hinzufügen
Ajouter : {a}|Add: {a}|Hinzufügen: {a}
Capteur inductif|Inductive sensor|Induktiver Sensor
Capteur optique|Optical sensor|Optischer Sensor
{a} > {b}|{a} > {b}|{a} > {b}
Ce code existe déjà|This code already exists|Diesen Code gibt es schon
Le reste (marque, photo, numéro de série) se complète plus tard dans Machines.|The rest (make, photo, serial number) can be completed later in Machines.|Den Rest (Marke, Foto, Seriennummer) ergänzen Sie später unter Maschinen.
Machine ajoutée|Machine added|Maschine hinzugefügt
Nom de la machine|Machine name|Name der Maschine
Écrire « {a} »|Write “{a}”|„{a}“ schreiben
Écrivez d’abord le nom|Write the name first|Schreiben Sie zuerst den Namen
{a}, {n} panne|{a}, {n} breakdown|{a}, {n} Störung
{a}, {n} pannes|{a}, {n} breakdowns|{a}, {n} Störungen
{n} sur {m}|{n} of {m}|{n} von {m}
{n} an|{n} year|{n} Jahr
{n} jour|{n} day|{n} Tag
{n} % du temps de maintenance|{n} % of maintenance time|{n} % der Instandhaltungszeit
Arrêt moyen par panne|Average downtime per breakdown|Mittlerer Stillstand je Störung
Attente moyenne avant réparation|Average wait before repair|Mittlere Wartezeit vor Reparatur
Aucune donnée sur cette période.|No data for this period.|Keine Daten in diesem Zeitraum.
Aucune intervention sur cette période.|No work in this period.|Keine Arbeit in diesem Zeitraum.
Aucune panne répétée {n} fois.|No breakdown repeated {n} times.|Keine Störung {n}-mal aufgetreten.
Consommation des pièces|Parts consumption|Teileverbrauch
Coût des interventions|Cost of the work|Kosten der Arbeiten
Dates|Dates|Zeitraum
Poste horaire|Shift|Schicht
Durée moyenne|Average time|Mittlere Dauer
Durée|Time|Dauer
Interventions|Work|Arbeiten
MTBF, temps entre pannes|MTBF, time between breakdowns|MTBF, Zeit zwischen Störungen
MTTR, réparation moyenne|MTTR, average repair|MTTR, mittlere Reparatur
MTTR : temps couvert par les interventions, sans l’attente. Une clôture rapide au chrono donne seulement l’arrêt, elle n’y entre pas. MTBF : temps de fonctionnement de {n} machine ({m} h par jour) divisé par le nombre de pannes. L’arrêt compte seulement quand la machine est « Non disponible ».|MTTR: time covered by the work, without waiting. A quick timer closing gives only the downtime and is not included. MTBF: running time of {n} machine ({m} h per day) divided by the number of breakdowns. Downtime counts only when the machine is “Not available”.|MTTR: Zeit der Arbeiten, ohne Wartezeit. Ein Schnellabschluss per Zeitmessung ergibt nur den Stillstand und zählt nicht mit. MTBF: Laufzeit von {n} Maschine ({m} Std. pro Tag) geteilt durch die Zahl der Störungen. Stillstand zählt nur, wenn die Maschine „Nicht verfügbar“ ist.
MTTR : temps couvert par les interventions, sans l’attente. Une clôture rapide au chrono donne seulement l’arrêt, elle n’y entre pas. MTBF : temps de fonctionnement de {n} machines ({m} h par jour) divisé par le nombre de pannes. L’arrêt compte seulement quand la machine est « Non disponible ».|MTTR: time covered by the work, without waiting. A quick timer closing gives only the downtime and is not included. MTBF: running time of {n} machines ({m} h per day) divided by the number of breakdowns. Downtime counts only when the machine is “Not available”.|MTTR: Zeit der Arbeiten, ohne Wartezeit. Ein Schnellabschluss per Zeitmessung ergibt nur den Stillstand und zählt nicht mit. MTBF: Laufzeit von {n} Maschinen ({m} Std. pro Tag) geteilt durch die Zahl der Störungen. Stillstand zählt nur, wenn die Maschine „Nicht verfügbar“ ist.
Main-d’œuvre {n}, pièces {m}, externe {o}|Labour {n}, parts {m}, external {o}|Arbeit {n}, Teile {m}, extern {o}
Nombre de pannes|Number of breakdowns|Zahl der Störungen
Nombre de pannes par période|Breakdowns per period|Störungen je Zeitraum
Performance des techniciens|Technicians’ activity|Tätigkeit der Techniker
Rapport Excel|Excel report|Excel-Bericht
Rapport PDF|PDF report|PDF-Bericht
Reprises|Reworks|Nacharbeiten
Reprises : pannes dont un test ou une validation a échoué. Une panne difficile prend plus de temps : ne comparez pas les durées seules.|Reworks: breakdowns where a test or a validation failed. A difficult breakdown takes more time: do not compare the times alone.|Nacharbeiten: Störungen, bei denen ein Test oder eine Freigabe nicht bestanden wurde. Eine schwierige Störung dauert länger: vergleichen Sie nicht nur die Zeiten.
Temps de préventif|Preventive time|Wartungszeit
Temps d’arrêt par période|Downtime per period|Stillstand je Zeitraum
Temps d’arrêt par machine|Downtime by machine|Stillstand je Maschine
Temps d’arrêt par type de panne|Downtime by type of breakdown|Stillstand je Störungsart
Temps d’arrêt par usine|Downtime by plant|Stillstand je Werk
Temps total d’arrêt|Total downtime|Stillstand gesamt
mesuré sur {n} panne|measured on {n} breakdown|gemessen an {n} Störung
mesuré sur {n} pannes|measured on {n} breakdowns|gemessen an {n} Störungen
À traiter en premier :|To deal with first:|Zuerst angehen:
{a} représente {n} % du temps d’arrêt.|{a} accounts for {n} % of the downtime.|{a} macht {n} % des Stillstands aus.
Adresse du serveur|Server address|Serveradresse
Adresse du serveur incorrecte, exemple : {a}|Wrong server address, example: {a}|Serveradresse falsch, Beispiel: {a}
Identifiant sur le serveur|User name on the server|Benutzername auf dem Server
L’application marche entièrement seule sur cet appareil. Pour partager les pannes entre plusieurs téléphones et PC, reliez cet appareil au serveur avec un compte administrateur du serveur.|The app works fully by itself on this device. To share breakdowns between several phones and PCs, link this device to the server with a server administrator account.|Die App läuft auf diesem Gerät ganz allein. Um Störungen zwischen mehreren Telefonen und PCs zu teilen, verbinden Sie dieses Gerät mit einem Administratorkonto des Servers.
Pas de serveur|No server|Kein Server
Relier cet appareil|Link this device|Gerät verbinden
Demandez à l’administrateur de relier cet appareil.|Ask the administrator to link this device.|Bitten Sie den Administrator, dieses Gerät zu verbinden.
Synchronisation en cours…|Synchronising…|Abgleich läuft…
Synchronisation terminée|Synchronisation finished|Abgleich beendet
Synchroniser maintenant|Synchronise now|Jetzt abgleichen
Serveur|Server|Server
Cet appareil|This device|Dieses Gerät
Dernière synchro|Last sync|Letzter Abgleich
Jamais|Never|Nie
À envoyer|To send|Zu senden
Rien|Nothing|Nichts
{n} fiche|{n} record|{n} Eintrag
{n} fiches|{n} records|{n} Einträge
Adresse en http : les échanges ne sont pas chiffrés. À réserver au réseau interne de l’usine, ou passez en https (voir le guide).|http address: data is not encrypted. Keep it for the factory’s internal network, or switch to https (see the guide).|http-Adresse: die Übertragung ist nicht verschlüsselt. Nur im internen Werksnetz verwenden oder auf https wechseln (siehe Anleitung).
{n} fiche refusée par le serveur|{n} record refused by the server|{n} Eintrag vom Server abgelehnt
{n} fiches refusées par le serveur|{n} records refused by the server|{n} Einträge vom Server abgelehnt
Vos droits ne permettaient pas ces changements. Ils sont restés seulement sur cet appareil.|Your rights did not allow these changes. They stayed on this device only.|Ihre Rechte erlaubten diese Änderungen nicht. Sie blieben nur auf diesem Gerät.
Reprendre la version du serveur|Take the server version back|Serverversion übernehmen
Voir les conflits|See the conflicts|Konflikte ansehen
Conflits|Conflicts|Konflikte
Conflits de synchronisation|Synchronisation conflicts|Abgleichkonflikte
Ne plus utiliser le serveur|Stop using the server|Server nicht mehr benutzen
Ne plus utiliser le serveur ?|Stop using the server?|Server nicht mehr benutzen?
Les données restent sur cet appareil, mais ne seront plus partagées.|The data stays on this device, but is no longer shared.|Die Daten bleiben auf diesem Gerät, werden aber nicht mehr geteilt.
Le serveur ne répond pas à cette adresse|The server does not answer at this address|Der Server antwortet unter dieser Adresse nicht
Cette adresse n’est pas un serveur Pannes|This address is not a Pannes server|Diese Adresse ist kein Pannes-Server
Cet appareil contient déjà des données : reliez-le avec un compte administrateur du serveur|This device already holds data: link it with a server administrator account|Dieses Gerät enthält schon Daten: verbinden Sie es mit einem Administratorkonto des Servers
Ajouter les services courants|Add the usual departments|Übliche Abteilungen hinzufügen
Services ajoutés|Departments added|Abteilungen hinzugefügt
Vous voyez les conversations de tous les services. Les autres comptes voient celles de leur service.|You see the conversations of all departments. Other accounts see those of their own department.|Sie sehen die Unterhaltungen aller Abteilungen. Andere Konten sehen nur die ihrer Abteilung.
{n} BT en cours|{n} WO in progress|{n} laufende Aufträge
Chercher une personne|Search a person|Person suchen
Modifier la charte|Change the charter|Charta ändern
Texte affiché à toute l’équipe|Text shown to the whole team|Text für das ganze Team
Écrivez la charte|Write the charter|Schreiben Sie die Charta
Charte enregistrée|Charter saved|Charta gespeichert
Nom, fonction, compétence…|Name, job, skill…|Name, Funktion, Fähigkeit…
Ordre alphabétique. L’application ne classe pas les personnes et ne calcule pas de note.|Alphabetical order. The app does not rank people and gives no score.|Alphabetisch. Die App stellt keine Rangliste auf und vergibt keine Noten.
Planning de l’équipe|Team schedule|Dienstplan des Teams
Ajouter un utilisateur|Add a user|Benutzer hinzufügen
Chercher un utilisateur|Search a user|Benutzer suchen
Droits enregistrés|Rights saved|Rechte gespeichert
Enregistrer les droits|Save the rights|Rechte speichern
Les droits changent tout de suite pour tous les comptes de ce rôle. Une exception se règle sur le compte de la personne.|Rights change at once for all accounts with this role. An exception is set on the person’s account.|Die Rechte ändern sich sofort für alle Konten dieser Rolle. Eine Ausnahme stellen Sie im Konto der Person ein.
Nom, identifiant, matricule…|Name, user name, staff number…|Name, Benutzername, Personalnummer…
Production (consultation)|Production (view only)|Produktion (nur Ansicht)
Voir l’application comme|See the app as|App ansehen als
Voir l’application comme un agent|See the app as a staff member|App als Mitarbeiter ansehen
Décider d’un lot|Decide on a batch|Über eine Charge entscheiden
Valider un document|Validate a document|Dokument freigeben
Demander de l’aide|Ask for help|Hilfe anfragen
Rédiger et recevoir la passation|Write and receive the handover|Übergabe schreiben und annehmen
Cette panne est déjà clôturée.|This breakdown is already closed.|Diese Störung ist schon abgeschlossen.
Cette panne n’existe plus.|This breakdown no longer exists.|Diese Störung existiert nicht mehr.
Ce bon de travail n’existe plus.|This work order no longer exists.|Dieser Arbeitsauftrag existiert nicht mehr.
Ce BT est déjà clôturé.|This WO is already closed.|Dieser Auftrag ist schon abgeschlossen.
Cet équipement n’existe plus.|This machine no longer exists.|Diese Maschine existiert nicht mehr.
Cette pièce n’existe plus.|This part no longer exists.|Dieses Teil existiert nicht mehr.
Cette pièce n’existe plus|This part no longer exists|Dieses Teil existiert nicht mehr
Ce compte n’existe plus|This account no longer exists|Dieses Konto existiert nicht mehr
Indiquez les minutes d’arrêt|Enter the downtime minutes|Geben Sie die Stillstandsminuten an
Choisissez le technicien|Choose the technician|Wählen Sie den Techniker
Écrivez d’abord le commentaire|Write the comment first|Schreiben Sie zuerst den Kommentar
Indiquez le début|Enter the start|Geben Sie den Beginn an
Temps passé incorrect|Wrong time spent|Aufgewendete Zeit falsch
Ajoutez d’abord une intervention|Add the work first|Erfassen Sie zuerst die Arbeit
Expliquez ce qui ne marche pas|Explain what does not work|Erklären Sie, was nicht funktioniert
Choisissez d’abord la panne|Choose the breakdown first|Wählen Sie zuerst die Störung
Choisissez d’abord la machine|Choose the machine first|Wählen Sie zuerst die Maschine
L’arrêt se termine dans le futur : vérifiez le début et les minutes|The downtime ends in the future: check the start and the minutes|Der Stillstand endet in der Zukunft: prüfen Sie Beginn und Minuten
Terminez d’abord la panne|Finish the breakdown first|Beenden Sie zuerst die Störung
Retour d’archive|Back from archive|Aus dem Archiv
Un bon de travail ne se supprime pas : annulez-le avec un motif|A work order cannot be deleted: cancel it with a reason|Ein Arbeitsauftrag wird nicht gelöscht: stornieren Sie ihn mit Grund
Fiche inconnue|Unknown sheet|Unbekanntes Blatt
Signez la fiche|Sign the sheet|Unterschreiben Sie das Blatt
{a} : date incorrecte|{a}: wrong date|{a}: Datum falsch
{a} : nombre incorrect|{a}: wrong number|{a}: Zahl falsch
Indiquez la pièce manquante|Enter the missing part|Geben Sie das fehlende Teil an
Indiquez l’assistance nécessaire|Enter the help needed|Geben Sie die nötige Hilfe an
Ce BT n’a pas de motif de non-clôture en attente|This WO has no pending reason for not closing|Dieser Auftrag hat keinen offenen Grund für Nichtabschluss
Indiquez le nom de l’équipement|Enter the machine name|Geben Sie den Namen der Maschine an
Indiquez le code|Enter the code|Geben Sie den Code an
Ce code est déjà sur une étiquette de {a}|This code is already on a label of {a}|Dieser Code ist schon auf einem Etikett von {a}
Un plan préventif suit ce compteur : modifiez d’abord le plan|A preventive plan follows this meter: change the plan first|Ein Wartungsplan nutzt diesen Zähler: ändern Sie zuerst den Plan
Une panne est encore ouverte sur cet équipement|A breakdown is still open on this machine|An dieser Maschine ist noch eine Störung offen
5 000 lignes au plus|5,000 lines at most|Höchstens 5.000 Zeilen
2 000 lignes au plus à la fois|2,000 lines at most at a time|Höchstens 2.000 Zeilen auf einmal
Aucune machine à enregistrer|No machine to save|Keine Maschine zu speichern
Aucune pièce à enregistrer|No part to save|Kein Teil zu speichern
Code QR associé|QR code linked|QR-Code verknüpft
Code QR retiré|QR code removed|QR-Code entfernt
Retirer ce code QR ?|Remove this QR code?|Diesen QR-Code entfernen?
Code retiré|Code removed|Code entfernt
Indiquez la référence|Enter the reference|Geben Sie die Referenz an
Indiquez la désignation|Enter the description|Geben Sie die Bezeichnung an
Cette référence existe déjà|This reference already exists|Diese Referenz gibt es schon
Stock minimum incorrect|Wrong minimum stock|Mindestbestand falsch
Prix incorrect|Wrong price|Preis falsch
Stock minimum incorrect : {a}|Wrong minimum stock: {a}|Mindestbestand falsch: {a}
Prix incorrect : {a}|Wrong price: {a}|Preis falsch: {a}
Quantité incorrecte : {a}|Wrong quantity: {a}|Menge falsch: {a}
Indiquez le titre|Enter the title|Geben Sie den Titel an
Famille de cause incorrecte|Wrong cause family|Ursachengruppe falsch
Une action n’a pas de texte|An action has no text|Eine Maßnahme hat keinen Text
50 actions au plus|50 actions at most|Höchstens 50 Maßnahmen
Indiquez ce que vous avez constaté|Say what you observed|Geben Sie an, was Sie festgestellt haben
Écrivez d’abord la cause racine|Write the root cause first|Schreiben Sie zuerst die Grundursache
Écrivez d’abord l’action|Write the action first|Schreiben Sie zuerst die Maßnahme
Répondez d’abord au pourquoi {n}|Answer why {n} first|Beantworten Sie zuerst Warum {n}
Terminez d’abord toutes les actions|Finish all the actions first|Beenden Sie zuerst alle Maßnahmen
Terminez d’abord la saisie en cours|Finish the current entry first|Beenden Sie zuerst die laufende Eingabe
Cette pièce est réservée|This part is reserved|Dieses Teil ist reserviert
Choisissez la pièce|Choose the part|Wählen Sie das Teil
Indiquez le nom|Enter the name|Geben Sie den Namen an
Indiquez l’identifiant|Enter the user name|Geben Sie den Benutzernamen an
Choisissez le rôle|Choose the role|Wählen Sie die Rolle
Identifiant : {n} à {m} lettres sans accent, chiffres, point ou tiret|User name: {n} to {m} letters without accents, digits, dot or dash|Benutzername: {n} bis {m} Buchstaben ohne Akzent, Ziffern, Punkt oder Strich
Cet identifiant existe déjà|This user name already exists|Diesen Benutzernamen gibt es schon
Donnez un mot de passe provisoire|Give a temporary password|Geben Sie ein vorläufiges Passwort an
Au moins {n} caractères|At least {n} characters|Mindestens {n} Zeichen
Mettez au moins une lettre et un chiffre|Use at least one letter and one digit|Mindestens ein Buchstabe und eine Ziffer
Il faut garder au moins un administrateur|At least one administrator must remain|Mindestens ein Administrator muss bleiben
Rôle incorrect|Wrong role|Rolle falsch
Vous ne pouvez pas supprimer votre propre compte|You cannot delete your own account|Sie können Ihr eigenes Konto nicht löschen
Horaire incorrect|Wrong hours|Zeiten falsch
Gardez au moins un site|Keep at least one site|Behalten Sie mindestens einen Standort
Nom de site incorrect|Wrong site name|Name des Standorts falsch
Priorité incorrecte|Wrong priority|Priorität falsch
Liste inconnue|Unknown list|Unbekannte Liste
Cette valeur n’existe plus|This value no longer exists|Diesen Wert gibt es nicht mehr
Gardez au moins une valeur active|Keep at least one active value|Behalten Sie mindestens einen aktiven Wert
Périodicité incorrecte|Wrong frequency|Häufigkeit falsch
Indiquez la prochaine date|Enter the next date|Geben Sie den nächsten Termin an
Durée prévue incorrecte|Wrong planned time|Geplante Dauer falsch
Un contrôle n’a pas de texte|A check has no text|Ein Prüfpunkt hat keinen Text
Limite incorrecte : {a}|Wrong limit: {a}|Grenzwert falsch: {a}
Limite incorrecte|Wrong limit|Grenzwert falsch
Le minimum dépasse le maximum : {a}|The minimum is above the maximum: {a}|Das Minimum liegt über dem Maximum: {a}
80 contrôles au plus|80 checks at most|Höchstens 80 Prüfpunkte
Intervalle du compteur incorrect|Wrong meter interval|Zählerintervall falsch
Cette machine n’a pas de compteur|This machine has no meter|Diese Maschine hat keinen Zähler
Relevez d’abord le compteur de cette machine|Read this machine’s meter first|Lesen Sie zuerst den Zähler dieser Maschine ab
Le dernier entretien ne peut pas dépasser le compteur : {a}|The last service cannot be above the meter: {a}|Die letzte Wartung kann nicht über dem Zählerstand liegen: {a}
Pas de compteur en {a}|No meter in {a}|Kein Zähler in {a}
C’est déjà la date prévue|This is already the planned date|Das ist schon der geplante Termin
Ce plan est suspendu|This plan is suspended|Dieser Plan ist ausgesetzt
Ce préventif a déjà été fait ou reporté|This preventive job has already been done or postponed|Diese Wartung wurde schon erledigt oder verschoben
Indiquez la fin|Enter the end|Geben Sie das Ende an
Indiquez la suite donnée|Enter the follow-up|Geben Sie die Folgemaßnahme an
Compétences incorrectes|Wrong skills|Fähigkeiten falsch
Compétences enregistrées|Skills saved|Fähigkeiten gespeichert
Compétences de {a}|Skills of {a}|Fähigkeiten von {a}
État incorrect|Wrong status|Status falsch
Choisissez un autre collègue|Choose another colleague|Wählen Sie eine andere Person
Trop de jours à la fois|Too many days at once|Zu viele Tage auf einmal
Planning incorrect|Wrong schedule|Dienstplan falsch
Jour manquant|Missing day|Tag fehlt
Jour illisible : {a}|Day not readable: {a}|Tag nicht lesbar: {a}
Équipe manquante|Missing team|Team fehlt
Équipe inconnue : {a}. Demandez à l’administrateur de l’ajouter|Unknown team: {a}. Ask the administrator to add it|Unbekanntes Team: {a}. Bitten Sie den Administrator, es hinzuzufügen
Site inconnu : {a}|Unknown site: {a}|Unbekannter Standort: {a}
Plusieurs machines portent ce nom, mettez le code : {a}|Several machines have this name, use the code: {a}|Mehrere Maschinen heißen so, verwenden Sie den Code: {a}
Machine inconnue : {a}|Unknown machine: {a}|Unbekannte Maschine: {a}
Ligne inconnue : {a}|Unknown line: {a}|Unbekannte Linie: {a}
Ligne ou machine manquante|Missing line or machine|Linie oder Maschine fehlt
Unité inconnue : {a}|Unknown unit: {a}|Unbekannte Einheit: {a}
{a} : quantité incorrecte ({b})|{a}: wrong quantity ({b})|{a}: Menge falsch ({b})
Quantité bonne manquante|Missing good quantity|Gutmenge fehlt
Peut-être déjà déclaré par {a} ({b}) : vérifiez à la main|Maybe already reported by {a} ({b}): check by hand|Vielleicht schon von {a} gemeldet ({b}): bitte von Hand prüfen
Déclaré par {a} : cette personne ou l’administrateur peut corriger|Reported by {a}: this person or the administrator can correct it|Gemeldet von {a}: diese Person oder der Administrator kann korrigieren
Cette non-conformité est {a}|This non-conformity is {a}|Diese Abweichung ist {a}
Cette personne n’a plus de compte|This person no longer has an account|Diese Person hat kein Konto mehr
{a} n’a pas accès aux échanges|{a} has no access to messages|{a} hat keinen Zugang zu den Nachrichten
Le lot {a} est {b} : une personne autorisée doit d’abord décider|Batch {a} is {b}: an authorised person must decide first|Charge {a} ist {b}: zuerst muss eine befugte Person entscheiden
Décision incorrecte|Wrong decision|Entscheidung falsch
Le lot est déjà « {a} »|The batch is already “{a}”|Die Charge ist schon „{a}“
Choisissez le genre d’action|Choose the kind of action|Wählen Sie die Art der Maßnahme
Cette action n’existe plus|This action no longer exists|Diese Maßnahme existiert nicht mehr
Cette action ne peut plus être retirée|This action can no longer be removed|Diese Maßnahme kann nicht mehr entfernt werden
Un lot est concerné : une personne autorisée doit décider|A batch is concerned: an authorised person must decide|Eine Charge ist betroffen: eine befugte Person muss entscheiden
Décidez d’abord du lot {a}|Decide on batch {a} first|Entscheiden Sie zuerst über Charge {a}
Cette non-conformité est déjà ouverte|This non-conformity is already open|Diese Abweichung ist schon offen
Indiquez la mesure|Enter the measurement|Geben Sie die Messung an
Indiquez l’unité|Enter the unit|Geben Sie die Einheit an
Indiquez au moins une limite|Enter at least one limit|Geben Sie mindestens einen Grenzwert an
La limite basse dépasse la limite haute|The lower limit is above the upper limit|Der untere Grenzwert liegt über dem oberen
Indiquez le document de l’entreprise qui donne cette limite|Enter the company document that gives this limit|Geben Sie das Firmendokument an, das diesen Grenzwert nennt
Cette mesure existe déjà pour cet article|This measurement already exists for this article|Diese Messung gibt es für diesen Artikel schon
Cette limite n’existe plus|This limit no longer exists|Diesen Grenzwert gibt es nicht mehr
Ce document est archivé|This document is archived|Dieses Dokument ist archiviert
Ce document n’est pas à valider|This document is not waiting for validation|Dieses Dokument wartet nicht auf Freigabe
Votre service n’est pas renseigné : demandez à l’administrateur|Your department is not set: ask the administrator|Ihre Abteilung ist nicht eingetragen: fragen Sie den Administrator
Écrivez au nom de votre service|Write on behalf of your department|Schreiben Sie im Namen Ihrer Abteilung
La fiche liée n’existe plus|The linked record no longer exists|Der verknüpfte Eintrag existiert nicht mehr
Réponse incorrecte|Wrong answer|Antwort falsch
Seule la personne qui a ouvert la conversation, ou l’administrateur, peut la terminer|Only the person who opened the conversation, or the administrator, can end it|Nur wer die Unterhaltung geöffnet hat oder der Administrator kann sie beenden
Travaux repris|Work resumed|Arbeiten wieder aufgenommen
Machines importées|Machines imported|Maschinen importiert
Pièces importées|Parts imported|Teile importiert
Production importée|Production imported|Produktion importiert
Production annulée|Production cancelled|Produktion storniert
Correction par import|Corrected by import|Korrektur per Import
Import|Import|Import
Annulation|Cancellation|Stornierung
Analyse de cause modifiée|Cause analysis changed|Ursachenanalyse geändert
Analyse de cause ouverte|Cause analysis opened|Ursachenanalyse geöffnet
Analyse de cause supprimée|Cause analysis deleted|Ursachenanalyse gelöscht
Analyse terminée, efficace|Analysis finished, effective|Analyse abgeschlossen, wirksam
Analyse à reprendre|Analysis to be redone|Analyse neu anzugehen
Action corrective|Corrective action|Korrekturmaßnahme
Action préventive|Preventive action|Vorbeugungsmaßnahme
Action corrective faite|Corrective action done|Korrekturmaßnahme erledigt
Utilisateur modifié|User changed|Benutzer geändert
Utilisateur ajouté|User added|Benutzer hinzugefügt
Utilisateur supprimé|User deleted|Benutzer gelöscht
Droits du rôle modifiés|Role rights changed|Rechte der Rolle geändert
Service renommé|Department renamed|Abteilung umbenannt
Liste modifiée|List changed|Liste geändert
Conflit traité|Conflict settled|Konflikt geklärt
valeur de l’appareil gardée|device value kept|Gerätewert behalten
valeur du téléphone|phone value|Telefonwert
valeur du serveur|server value|Serverwert
Plan préventif modifié|Preventive plan changed|Wartungsplan geändert
Plan préventif ajouté|Preventive plan added|Wartungsplan hinzugefügt
Plan préventif copié|Preventive plan copied|Wartungsplan kopiert
Plan préventif repris|Preventive plan resumed|Wartungsplan fortgesetzt
Plan préventif suspendu|Preventive plan suspended|Wartungsplan ausgesetzt
Plan préventif supprimé|Preventive plan deleted|Wartungsplan gelöscht
Plan modifié|Plan changed|Plan geändert
Préventif reporté|Preventive job postponed|Wartung verschoben
Préventif réalisé supprimé|Preventive record deleted|Wartungseintrag gelöscht
Préventif non fait, passé|Preventive job not done, skipped|Wartung nicht erledigt, übersprungen
Préventif : {a}|Preventive: {a}|Wartung: {a}
Préventif supprimé : {a}|Preventive deleted: {a}|Wartung gelöscht: {a}
Défaut traité|Defect handled|Mangel bearbeitet
Compétences modifiées|Skills changed|Fähigkeiten geändert
Planning modifié|Schedule changed|Dienstplan geändert
BT laissé ouvert|WO left open|Auftrag offen gelassen
Chrono en cours|Timer running|Zeitmessung läuft
Non-conformité corrigée|Non-conformity corrected|Abweichung korrigiert
Non-conformité annulée|Non-conformity cancelled|Abweichung storniert
Non-conformité rouverte|Non-conformity reopened|Abweichung wieder geöffnet
Décision sur un lot|Decision on a batch|Entscheidung über eine Charge
Recherche de la cause|Search for the cause|Ursachensuche
Réouverture|Reopened|Wieder geöffnet
Ajout|Added|Hinzugefügt
Désactivée|Disabled|Deaktiviert
Réactivée|Enabled again|Wieder aktiviert
Limite modifiée|Limit changed|Grenzwert geändert
Limite ajoutée|Limit added|Grenzwert hinzugefügt
Limite désactivée|Limit disabled|Grenzwert deaktiviert
Limite réactivée|Limit enabled again|Grenzwert wieder aktiviert
Document modifié|Document changed|Dokument geändert
Document ajouté|Document added|Dokument hinzugefügt
Document refusé|Document refused|Dokument abgelehnt
Document remis à valider|Document sent back for validation|Dokument erneut zur Freigabe
Remis à valider|Sent back for validation|Erneut zur Freigabe
Conversation transmise au chef|Conversation passed to the manager|Unterhaltung an die Leitung weitergegeben
Réglages : {a}|Settings: {a}|Einstellungen: {a}
Panne {d} annulée|Breakdown {d} cancelled|Störung {d} storniert
Panne {d} supprimée|Breakdown {d} deleted|Störung {d} gelöscht
Pièce changée : {a}|Part replaced: {a}|Teil ersetzt: {a}
Défaut qualité : {a}|Quality defect: {a}|Qualitätsfehler: {a}
équipement|machine|Maschine
catégorie|category|Kategorie
résolution|resolution|Lösung
temps d’arrêt|downtime|Stillstand
référence|reference|Referenz
nouveau nom : {a}|new name: {a}|neuer Name: {a}
réactivé|enabled again|wieder aktiviert
rattaché à {a}|attached to {a}|zugeordnet zu {a}
moins de {n} %|less than {n} %|weniger als {n} %
Hors ligne.|Offline.|Offline.
machine arrêtée|machine stopped|Maschine steht
Machines en marche limitée|Machines running with limits|Eingeschränkt laufende Maschinen
Machines sans arrêt déclaré|Machines with no downtime reported|Maschinen ohne gemeldeten Stillstand
BT à attribuer|WOs to assign|Zuzuweisende Aufträge
BT urgents|Urgent WOs|Dringende Aufträge
BT ouverts|Open WOs|Offene Aufträge
Fournisseur ou réglage long|Supplier or long adjustment|Lieferant oder lange Einstellung
Réparés, à clôturer|Repaired, to be closed|Repariert, abzuschließen
Réparé, à clôturer|Repaired, to be closed|Repariert, abzuschließen
{n} machine sur {m} sans arrêt déclaré. Cela ne prouve pas qu’elles produisent : aucune machine n’est reliée à l’application.|{n} machine out of {m} with no downtime reported. This does not prove they are producing: no machine is connected to the app.|{n} Maschine von {m} ohne gemeldeten Stillstand. Das beweist nicht, dass sie produzieren: keine Maschine ist mit der App verbunden.
{n} machines sur {m} sans arrêt déclaré. Cela ne prouve pas qu’elles produisent : aucune machine n’est reliée à l’application.|{n} machines out of {m} with no downtime reported. This does not prove they are producing: no machine is connected to the app.|{n} Maschinen von {m} ohne gemeldeten Stillstand. Das beweist nicht, dass sie produzieren: keine Maschine ist mit der App verbunden.
Filtre : {a}|Filter: {a}|Filter: {a}
Filtre : {a} (l’équipe ne filtre que les BT)|Filter: {a} (the team filters only the WOs)|Filter: {a} (das Team filtert nur die Aufträge)
Importé d’un fichier par {a}|Imported from a file by {a}|Aus einer Datei importiert von {a}
Déclaré à la main par {a}|Reported by hand by {a}|Von Hand gemeldet von {a}
Déclaré à la main et importé|Reported by hand and imported|Von Hand gemeldet und importiert
En intervention|At work|Bei der Arbeit
Non renseignées|Not given|Nicht angegeben
Ce compte n’existe plus.|This account no longer exists.|Dieses Konto existiert nicht mehr.
Aucun BT ne lui est confié.|No WO is assigned to them.|Kein Auftrag ist dieser Person zugewiesen.
Aucune demande terminée.|No finished request.|Keine erledigte Anfrage.
Résumé fait à partir des fiches enregistrées, sans intelligence artificielle.|Summary made from the saved records, without artificial intelligence.|Zusammenfassung aus den gespeicherten Einträgen, ohne künstliche Intelligenz.
Situation le {a}. Résumé fait à partir des fiches enregistrées, sans intelligence artificielle.|Situation on {a}. Summary made from the saved records, without artificial intelligence.|Stand am {a}. Zusammenfassung aus den gespeicherten Einträgen, ohne künstliche Intelligenz.
Arrêts déclarés hier : aucun.|Downtime reported yesterday: none.|Gestern gemeldete Stillstände: keine.
Pannes qui reviennent, {n} jours|Recurring breakdowns, {n} days|Wiederkehrende Störungen, {n} Tage
Aucun compte ne peut intervenir en ce moment.|No account can do the work at the moment.|Zurzeit kann kein Konto die Arbeit übernehmen.
Non proposés : {a}|Not suggested: {a}|Nicht vorgeschlagen: {a}
Proposition calculée sur ce qui est déclaré. Vous décidez.|Suggestion calculated from what is reported. You decide.|Vorschlag auf Grundlage der Meldungen. Sie entscheiden.
{a}. Proposition calculée sur ce qui est déclaré. Vous décidez.|{a}. Suggestion calculated from what is reported. You decide.|{a}. Vorschlag auf Grundlage der Meldungen. Sie entscheiden.
BT confié à {a}|WO assigned to {a}|Auftrag übergeben an {a}
Demande confiée à {a}|Request assigned to {a}|Anfrage übergeben an {a}
Confiée à {a}|Assigned to {a}|Übergeben an {a}
Agent|Person|Person
Site inconnu|Unknown site|Unbekannter Standort
Historique de l’atelier|Workshop history|Werkstattverlauf
Pas assez d’informations. Précisez le type de panne ou décrivez ce que vous voyez, par exemple « capteur ne détecte plus » ou « fuite d’air ».|Not enough information. Give the type of breakdown or describe what you see, for example “sensor no longer detects” or “air leak”.|Zu wenig Angaben. Nennen Sie die Störungsart oder beschreiben Sie, was Sie sehen, zum Beispiel „Sensor erkennt nichts mehr“ oder „Luftleck“.
Choisissez une machine ou décrivez le problème|Choose a machine or describe the problem|Wählen Sie eine Maschine oder beschreiben Sie das Problem
Aucun équipement ne correspond.|No machine matches.|Keine passende Maschine.
Aucune pièce ne correspond.|No part matches.|Kein passendes Teil.
Pièces compatibles|Compatible parts|Passende Teile
Voir les {n} documents|See the {n} documents|Alle {n} Dokumente ansehen
Aucune machine|No machine|Keine Maschine
Utiliser|Use|Benutzen
Effacer cette saisie ?|Erase this entry?|Diese Eingabe löschen?
La panne vous est attribuée|The breakdown is assigned to you|Die Störung ist Ihnen zugewiesen
La machine repasse en « Non disponible ». Le BT reste ouvert.|The machine goes back to “Not available”. The WO stays open.|Die Maschine ist wieder „Nicht verfügbar“. Der Auftrag bleibt offen.
Supprimer définitivement cette panne ?|Delete this breakdown for good?|Diese Störung endgültig löschen?
Ses interventions sont supprimées et les pièces utilisées reviennent en stock.|Its work records are deleted and the used parts go back to stock.|Ihre Arbeiten werden gelöscht und verwendete Teile gehen zurück in den Bestand.
Aucune panne terminée dans les {n} dernières heures|No breakdown finished in the last {n} hours|Keine beendete Störung in den letzten {n} Stunden
{n} panne copiée|{n} breakdown copied|{n} Störung kopiert
{n} pannes copiées|{n} breakdowns copied|{n} Störungen kopiert
BT {d} ouvert, panne envoyée|WO {d} opened, breakdown sent|Auftrag {d} geöffnet, Störung gesendet
Indiquez depuis quand la machine est arrêtée|Say since when the machine has been stopped|Geben Sie an, seit wann die Maschine steht
L’application ne peut pas lire ses données|The app cannot read its data|Die App kann ihre Daten nicht lesen
Le scan QR ne marche pas sur ce téléphone. Mettez à jour Android System WebView|QR scanning does not work on this phone. Update Android System WebView|QR-Scan funktioniert auf diesem Telefon nicht. Aktualisieren Sie Android System WebView
La lampe ne marche pas|The light does not work|Das Licht funktioniert nicht
Code inconnu. Demandez à un technicien de le relier à une machine.|Unknown code. Ask a technician to link it to a machine.|Unbekannter Code. Bitten Sie einen Techniker, ihn mit einer Maschine zu verknüpfen.
Aucune panne ouverte sur cette machine. Votre compte est en consultation seulement|No open breakdown on this machine. Your account is view only|Keine offene Störung an dieser Maschine. Ihr Konto ist nur zum Ansehen
Reste ouvert : {a}|Stays open: {a}|Bleibt offen: {a}
Nouveau BT qualité|New quality WO|Neuer Qualitätsauftrag
Le bon de travail est créé avec cette déclaration.|The work order is created with this report.|Der Arbeitsauftrag wird mit dieser Meldung angelegt.
Machine arrêtée ou en marche ?|Machine stopped or running?|Steht die Maschine oder läuft sie?
Image pas sur cet appareil|Image not on this device|Bild nicht auf diesem Gerät
Ouvert : {a}|Opened: {a}|Geöffnet: {a}
Clôturé : {a}|Closed: {a}|Abgeschlossen: {a}
reprise le {a}|restart on {a}|Fortsetzung am {a}
Faite le {a} par {b}|Done on {a} by {b}|Erledigt am {a} von {b}
Clôturée le {a} par {b}|Closed on {a} by {b}|Abgeschlossen am {a} von {b}
Clôturée le {a} par {b}. À noter : {c}|Closed on {a} by {b}. Note: {c}|Abgeschlossen am {a} von {b}. Hinweis: {c}
Aucune limite enregistrée. Ajoutez-les dans « Limites de contrôle ». Le contrôle visuel reste possible.|No limit saved. Add them in “Control limits”. Visual inspection is still possible.|Kein Grenzwert gespeichert. Tragen Sie sie unter „Prüfgrenzen“ ein. Die Sichtprüfung bleibt möglich.
Aucune limite enregistrée pour cet article. Ajoutez-les dans « Limites de contrôle ». Le contrôle visuel reste possible.|No limit saved for this article. Add them in “Control limits”. Visual inspection is still possible.|Kein Grenzwert für diesen Artikel gespeichert. Tragen Sie sie unter „Prüfgrenzen“ ein. Die Sichtprüfung bleibt möglich.
Sera noté sur la fiche : {a}.|Will be noted on the record: {a}.|Wird im Eintrag vermerkt: {a}.
la cause n’est pas trouvée|the cause is not found|die Ursache ist nicht gefunden
l’efficacité n’est pas vérifiée|the effectiveness is not checked|die Wirksamkeit ist nicht geprüft
cause non trouvée|cause not found|Ursache nicht gefunden
efficacité non vérifiée|effectiveness not checked|Wirksamkeit nicht geprüft
Machine : {a}|Machine: {a}|Maschine: {a}
machine supprimée|machine deleted|Maschine gelöscht
Opération impossible sur ce fichier|This is not possible with this file|Mit dieser Datei nicht möglich
Fichier enregistré|File saved|Datei gespeichert
non renseigné|not given|nicht angegeben
{n} site|{n} site|{n} Standort
Signaler|Report|Melden
Signaler une panne|Report a breakdown|Störung melden
Supprimer|Delete|Löschen
Réussi, {a}|Passed, {a}|Bestanden, {a}
Échoué, {a}|Failed, {a}|Nicht bestanden, {a}
Validée, {a}|Validated, {a}|Freigegeben, {a}
Refusée, {a}|Refused, {a}|Abgelehnt, {a}
Efficace, {a}|Effective, {a}|Wirksam, {a}
Pas efficace, {a}|Not effective, {a}|Nicht wirksam, {a}
: Pièce manquante : {a}|: Missing part: {a}|: Teil fehlt: {a}
: Assistance externe : {a}|: External help: {a}|: Externe Hilfe: {a}
: équipe {a} : {b}|: team {a}: {b}|: Team {a}: {b}
{a}, équipe {b}|{a}, team {b}|{a}, Team {b}
: {n} → {m}|: {n} → {m}|: {n} → {m}
Le {a}, {b} d’intervention|On {a}, {b} of work|Am {a}, {b} Arbeit
Relais au poste suivant|Handed to the next shift|An die nächste Schicht übergeben
Lun|Mon|Mo
Mar|Tue|Di
Mer|Wed|Mi
Jeu|Thu|Do
Ven|Fri|Fr
Sam|Sat|Sa
Dim|Sun|So
(vide)|(empty)|(leer)
Par machine|By machine|Je Maschine
Par type de panne|By type of breakdown|Je Störungsart
Par usine|By plant|Je Werk
Par priorité|By priority|Je Priorität
Qui est prévu, à quel poste|Who is scheduled, on which shift|Wer ist eingeplant, in welcher Schicht
Plans, calendrier, contrôles à faire|Plans, calendar, checks to do|Pläne, Kalender, offene Prüfungen
Dans « Machines » : « Étiquettes QR » prépare une feuille A4 à imprimer pour les machines affichées, « Importer » ajoute une liste Excel ou CSV après contrôle.|In “Machines”: “QR labels” prepares an A4 sheet to print for the machines shown, “Import” adds an Excel or CSV list after checking.|Unter „Maschinen“: „QR-Etiketten“ bereitet ein A4-Blatt zum Drucken für die angezeigten Maschinen vor, „Importieren“ fügt nach Prüfung eine Excel- oder CSV-Liste hinzu.
Les noms, les messages, les valeurs ajoutées par l’usine, les fichiers PDF et Excel et les notifications ne sont pas traduits.|Names, messages, values added by the factory, PDF and Excel files and notifications are not translated.|Namen, Nachrichten, vom Werk ergänzte Werte, PDF- und Excel-Dateien und Benachrichtigungen werden nicht übersetzt.
Ouvrir un BT (signaler une panne)|Open a WO (report a breakdown)|Auftrag öffnen (Störung melden)
Annuler son propre BT|Cancel one’s own WO|Eigenen Auftrag stornieren
Modifier une panne|Change a breakdown|Störung ändern
Attribuer à un technicien|Assign to a technician|Einem Techniker zuweisen
Saisir une intervention|Record work|Arbeit erfassen
Tester le fonctionnement|Do the functional test|Funktionstest durchführen
Reprendre, rouvrir ou archiver un BT|Resume, reopen or archive a WO|Auftrag fortsetzen, wieder öffnen oder archivieren
Annuler une panne|Cancel a breakdown|Störung stornieren
Gérer les équipements|Manage machines|Maschinen verwalten
Gérer les pièces|Manage parts|Teile verwalten
Entrées et sorties de stock|Stock in and out|Lagerzugänge und -abgänge
Réserver une pièce|Reserve a part|Teil reservieren
Gérer la maintenance préventive|Manage preventive maintenance|Vorbeugende Wartung verwalten
Analyser les causes|Analyse causes|Ursachen analysieren
Remplir les fiches qualité|Fill in quality sheets|Qualitätsblätter ausfüllen
Remplir les fiches méthode|Fill in method sheets|Methodenblätter ausfüllen
Voir les statistiques|See statistics|Statistik ansehen
Voir les coûts et les prix|See costs and prices|Kosten und Preise ansehen
Exporter PDF et Excel|Export PDF and Excel|PDF und Excel exportieren
Utiliser l’assistant|Use the assistant|Assistent benutzen
Voir le journal|See the log|Protokoll ansehen
Sauvegarder les données|Back up the data|Daten sichern
Modifier les listes|Change the lists|Listen ändern
Gérer les utilisateurs|Manage users|Benutzer verwalten
Régler l’application|Change the app settings|App einstellen
Déclaration signée|Signed report|Unterschriebene Meldung
Description de la panne|Description of the breakdown|Beschreibung der Störung
Analyse technique|Technical analysis|Technische Analyse
Modification ou amélioration proposée|Proposed change or improvement|Vorgeschlagene Änderung oder Verbesserung
Essais et résultats|Tests and results|Tests und Ergebnisse
Décision technique|Technical decision|Technische Entscheidung
Reprise du BT|WO resumed|Auftrag fortgesetzt
Repris par|Resumed by|Fortgesetzt von
Ce qui est réglé|What is settled|Was erledigt ist
Clôture du BT|WO closing|Abschluss des Auftrags
Brouillon|Draft|Entwurf
équipe|team|Team
début|start|Beginn
État de la panne|Breakdown status|Status der Störung
Poinçon ou enclume usé|Worn punch or anvil|Stempel oder Amboss verschlissen
Hauteur de sertissage déréglée|Crimp height out of adjustment|Crimphöhe verstellt
Applicateur encrassé ou mal verrouillé|Applicator dirty or not locked properly|Applikator verschmutzt oder nicht richtig verriegelt
Avance de la bande de cosses décalée|Terminal strip feed out of step|Vorschub des Kontaktbands versetzt
Contrôler visuellement poinçon et enclume|Check punch and anvil visually|Stempel und Amboss per Sicht prüfen
Mesurer la hauteur de sertissage|Measure the crimp height|Crimphöhe messen
Vérifier le verrouillage de l’applicateur et l’avance de la bande|Check the applicator lock and the strip feed|Verriegelung des Applikators und Bandvorschub prüfen
Pin de test usé, tordu ou encrassé|Test pin worn, bent or dirty|Prüfstift verschlissen, verbogen oder verschmutzt
Connecteur mal positionné dans le posage|Connector badly placed in the fixture|Stecker sitzt falsch in der Aufnahme
Fil ou soudure coupé dans le câblage du banc|Broken wire or solder joint in the bench wiring|Draht oder Lötstelle in der Prüfstandverdrahtung unterbrochen
Tester avec un faisceau étalon (dummy) pour séparer banc et produit|Test with a reference harness (dummy) to tell bench from product|Mit Referenzkabelsatz (Dummy) testen, um Prüfstand und Produkt zu trennen
Contrôler l’enfoncement et le retour des pins|Check that the pins press in and spring back|Einfedern und Rückfedern der Stifte prüfen
Mesurer la continuité du point en défaut au multimètre|Measure the continuity of the faulty point with a multimeter|Durchgang des fehlerhaften Punkts mit dem Multimeter messen
Remplacer les pins selon le nombre de cycles|Replace the pins according to the number of cycles|Stifte nach Zyklenzahl ersetzen
Application ou PC bloqué|App or PC frozen|Anwendung oder PC hängt
Liaison réseau coupée|Network link down|Netzwerkverbindung unterbrochen
Paramètre ou référence mal chargé|Wrong parameter or reference loaded|Parameter oder Referenz falsch geladen
Écran ou câble vidéo en défaut|Faulty screen or video cable|Bildschirm oder Videokabel defekt
Noter le message d’erreur avant de redémarrer|Note the error message before restarting|Fehlermeldung vor dem Neustart notieren
Vérifier le câble réseau et la LED du port|Check the network cable and the port LED|Netzwerkkabel und Port-LED prüfen
Redémarrer l’application, puis le PC|Restart the application, then the PC|Anwendung neu starten, dann den PC
Contrôler la référence chargée|Check the loaded reference|Geladene Referenz prüfen
Sauvegarder les programmes et paramètres|Back up programs and parameters|Programme und Parameter sichern
Planifier un redémarrage régulier du PC|Plan regular PC restarts|Regelmäßigen Neustart des PCs einplanen
Tête d’impression encrassée ou usée|Print head dirty or worn|Druckkopf verschmutzt oder verschlissen
Ruban ou étiquettes mal placés|Ribbon or labels badly placed|Farbband oder Etiketten falsch eingelegt
Circuit d’encre bouché|Ink circuit blocked|Tintenkreislauf verstopft
Câble du scanner coupé|Scanner cable broken|Scannerkabel unterbrochen
Imprimer une étiquette de test|Print a test label|Testetikett drucken
Nettoyer la tête avec le stylo prévu|Clean the head with the cleaning pen|Druckkopf mit dem Reinigungsstift säubern
Essayer le scanner sur un autre poste|Try the scanner on another workstation|Scanner an einem anderen Arbeitsplatz testen
Corps étranger ou pièce coincée|Foreign object or jammed part|Fremdkörper oder verklemmtes Teil
Bande ou courroie détendue ou décalée|Belt slack or off track|Band oder Riemen locker oder verlaufen
Roulement ou galet usé|Worn bearing or roller|Lager oder Rolle verschlissen
Protection du moteur déclenchée|Motor protection tripped|Motorschutz ausgelöst
Consigner, puis retirer ce qui bloque|Lock out, then remove the blockage|Maschine sichern, dann die Blockade entfernen
Contrôler la tension et l’alignement|Check tension and alignment|Spannung und Ausrichtung prüfen
Contrôler tension et alignement chaque mois|Check tension and alignment every month|Spannung und Ausrichtung jeden Monat prüfen
Graisser selon la notice|Grease according to the manual|Nach Anleitung schmieren
Filtre encrassé|Dirty filter|Filter verschmutzt
Évacuation des condensats bouchée|Condensate drain blocked|Kondensatablauf verstopft
Manque de fluide frigorigène|Lack of refrigerant|Kältemittelmangel
Ventilateur ou condensateur en défaut|Faulty fan or capacitor|Lüfter oder Kondensator defekt
Contrôler et nettoyer les filtres|Check and clean the filters|Filter prüfen und reinigen
Mesurer la température de soufflage|Measure the outlet air temperature|Ausblastemperatur messen
Vérifier le groupe extérieur et l’écoulement|Check the outdoor unit and the drain|Außeneinheit und Ablauf prüfen
Nettoyer les filtres chaque mois en été|Clean the filters every month in summer|Filter im Sommer jeden Monat reinigen
Faire contrôler l’étanchéité par une entreprise habilitée|Have tightness checked by a qualified company|Dichtheit durch eine zugelassene Firma prüfen lassen
Batterie déchargée ou niveau d’électrolyte bas|Battery flat or low electrolyte|Batterie leer oder Elektrolytstand niedrig
Connecteur de batterie oxydé|Corroded battery connector|Batteriestecker oxidiert
Fuite hydraulique|Hydraulic leak|Hydraulikleckage
Contrôler la charge et le niveau d’électrolyte|Check charge and electrolyte level|Ladung und Elektrolytstand prüfen
Vérifier le connecteur et le chargeur|Check the connector and the charger|Stecker und Ladegerät prüfen
Chercher une trace d’huile sous le mât|Look for oil under the mast|Unter dem Mast nach Öl suchen
Contrôler le niveau d’électrolyte chaque semaine|Check the electrolyte level every week|Elektrolytstand jede Woche prüfen
Respecter les cycles de charge|Respect the charging cycles|Ladezyklen einhalten
Niveau d’huile bas|Low oil level|Ölstand niedrig
Joint ou flexible fuyant|Leaking seal or hose|Dichtung oder Schlauch undicht
Filtre hydraulique colmaté|Clogged hydraulic filter|Hydraulikfilter verstopft
Contrôler le niveau et chercher la fuite|Check the level and look for the leak|Ölstand prüfen und Leck suchen
Lire la pression hydraulique|Read the hydraulic pressure|Hydraulikdruck ablesen
Contrôler l’indicateur du filtre|Check the filter indicator|Filteranzeige prüfen
Analyser ou remplacer l’huile selon les heures|Analyse or replace the oil according to hours|Öl nach Betriebsstunden analysieren oder wechseln
Contrôler les flexibles chaque trimestre|Check the hoses every quarter|Schläuche jedes Quartal prüfen
Posage ou gabarit mal fixé|Fixture or jig badly fixed|Aufnahme oder Vorrichtung schlecht befestigt
Mauvais gabarit pour la référence|Wrong jig for the reference|Falsche Vorrichtung für die Referenz
Réglage décalé après un changement de série|Setting shifted after a changeover|Einstellung nach Serienwechsel verstellt
Vérifier la fixation et le repère du posage|Check the fixing and the mark of the fixture|Befestigung und Markierung der Aufnahme prüfen
Contrôler la première pièce|Check the first part|Erstes Teil prüfen
Marquer les positions de réglage|Mark the setting positions|Einstellpositionen markieren
Utiliser une check-liste de changement de série|Use a changeover checklist|Checkliste für Serienwechsel benutzen
Pièce d’usure en fin de vie|Wear part at end of life|Verschleißteil am Lebensende
Fixation desserrée|Loose fixing|Befestigung gelockert
Manque de graissage|Lack of grease|Schmierung fehlt
Désalignement|Misalignment|Fehlausrichtung
Consigner, puis contrôler jeu, usure et serrage|Lock out, then check play, wear and tightness|Maschine sichern, dann Spiel, Verschleiß und festen Sitz prüfen
Localiser le bruit ou la vibration|Locate the noise or vibration|Geräusch oder Vibration orten
Vérifier le graissage|Check the greasing|Schmierung prüfen
Fixer une périodicité de remplacement|Set a replacement interval|Austauschintervall festlegen
Ajouter le point au plan de graissage|Add the point to the greasing plan|Punkt in den Schmierplan aufnehmen
{a}, information ancienne|{a}, old information|{a}, alte Angabe
Urgents|Urgent|Dringend
Dernière note|Last note|Letzte Notiz
Liste|List|Liste
Listes|Lists|Listen
Utiliser la référence {a}|Use reference {a}|Referenz {a} benutzen
Le serveur refuse la connexion : {a}|The server refuses the connection: {a}|Der Server lehnt die Verbindung ab: {a}
Rien n’a été modifié. Redémarrez l’appareil et vérifiez qu’il reste de l’espace. Détail : {a}|Nothing was changed. Restart the device and check that there is free space. Detail: {a}|Nichts wurde geändert. Starten Sie das Gerät neu und prüfen Sie den freien Speicher. Einzelheit: {a}
Données de Pannes {c} reprises : {a}|Data from Pannes {c} taken over: {a}|Daten aus Pannes {c} übernommen: {a}
Les données de Pannes {a} n’ont pas pu être lues. Elles restent intactes sur le téléphone.|The data from Pannes {a} could not be read. It is untouched on the phone.|Die Daten aus Pannes {a} konnten nicht gelesen werden. Sie bleiben unverändert auf dem Telefon.
Panne terminée le {a}, avant la mise en service du carnet : pas de signature.|Breakdown finished on {a}, before the book was in use: no signature.|Störung beendet am {a}, vor Einführung des Auftragsbuchs: keine Unterschrift.
Semaines : {a}|Weeks: {a}|Wochen: {a}
libre|free|frei
Libre : {n}|Free: {n}|Frei: {n}
, objectif non renseigné|, target not given|, Ziel nicht angegeben
objectif non renseigné|target not given|Ziel nicht angegeben
Par poste et par mois|By shift and by month|Nach Schicht und Monat
BT sans personne désignée|WOs without anyone assigned|Aufträge ohne zugewiesene Person
Confier à un collègue|Give to a colleague|An eine andere Person übergeben
Remplir les cases vides, lundi à vendredi|Fill the empty boxes, Monday to Friday|Leere Felder ausfüllen, Montag bis Freitag
PDF à afficher|PDF to display|PDF zum Aushängen
Chaque agent voit seulement son planning. Le PDF à afficher montre les postes, sans dire pourquoi une personne n’est pas prévue. Ne notez jamais un motif médical.|Each person sees only their own schedule. The PDF to display shows the shifts, without saying why someone is not scheduled. Never write a medical reason.|Jede Person sieht nur ihren eigenen Dienstplan. Das PDF zum Aushängen zeigt die Schichten, ohne zu sagen, warum jemand nicht eingeplant ist. Notieren Sie nie einen medizinischen Grund.
refaire la vérification, l’action n’a pas été efficace|check again, the action was not effective|erneut prüfen, die Maßnahme war nicht wirksam
Avant de clôturer : décider du lot {d}, terminer une action.|Before closing: decide on batch {d}, finish one action.|Vor dem Abschluss: über Charge {d} entscheiden, eine Maßnahme abschließen.
Avant de clôturer : décider du lot {d}, terminer {n} actions.|Before closing: decide on batch {d}, finish {n} actions.|Vor dem Abschluss: über Charge {d} entscheiden, {n} Maßnahmen abschließen.
De la part du service|On behalf of department|Im Namen der Abteilung
Causes possibles, contrôles à faire et pièces, d’après votre historique et des règles générales. Un technicien doit valider.|Possible causes, checks to do and parts, based on your history and general rules. A technician must confirm.|Mögliche Ursachen, Prüfungen und Teile, nach Ihrem Verlauf und allgemeinen Regeln. Ein Techniker muss das bestätigen.
Suggestions, à valider par un technicien|Suggestions, to be confirmed by a technician|Vorschläge, von einem Techniker zu bestätigen
mots : {a}|words: {a}|Wörter: {a}
Proposé : même machine, mots : {a}|Suggested: same machine, words: {a}|Vorgeschlagen: gleiche Maschine, Wörter: {a}
BT reçu par|WO received by|Auftrag angenommen von
BT clôturés|WOs closed|Abgeschlossene Aufträge
Modification à réaliser avant reprise|Change to be made before restart|Änderung vor Wiederanlauf nötig
Machine à maintenir arrêtée|Machine must stay stopped|Maschine muss stehen bleiben
L’étiquette imprimée ici s’ouvre au scan. Vous pouvez aussi scanner un code déjà collé, depuis l’accueil, pour le relier à cette machine.|The label printed here opens when scanned. You can also scan a code already stuck on, from the home page, to link it to this machine.|Das hier gedruckte Etikett öffnet sich beim Scannen. Sie können auch einen schon aufgeklebten Code von der Startseite aus scannen und mit dieser Maschine verknüpfen.
Faits à temps, {n} jours|Done on time, {n} days|Rechtzeitig erledigt, {n} Tage
Répondez, puis demandez « pourquoi ? » à la réponse, jusqu’à la vraie cause.|Answer, then ask “why?” of the answer, until you reach the real cause.|Antworten Sie und fragen Sie dann bei der Antwort wieder „warum?“, bis zur echten Ursache.
La personne devra le changer à sa première connexion.|The person will have to change it at first login.|Die Person muss es bei der ersten Anmeldung ändern.
{a}, validé|{a}, validated|{a}, freigegeben
{a}, à valider|{a}, to validate|{a}, freizugeben
{n} % de l’objectif|{n}% of the target|{n} % des Ziels
{n} % de l’objectif sur {m} déclaration de {o}|{n}% of the target over {m} report of {o}|{n} % des Ziels bei {m} Meldung von {o}
{n} % de l’objectif sur {m} déclarations de {o}|{n}% of the target over {m} reports of {o}|{n} % des Ziels bei {m} Meldungen von {o}
{n} {b} ({a})|{n} {b} ({a})|{n} {b} ({a})
{a}, sur {n} BT|{a}, over {n} WO|{a}, bei {n} Aufträgen
types de panne|types of breakdown|Störungsarten
types d’intervention|types of work|Arten der Arbeit
causes de panne|breakdown causes|Störungsursachen
actions rapides|quick actions|schnelle Maßnahmen
résolutions|resolutions|Lösungen
lignes|lines|Linien
zones|zones|Zonen
articles|articles|Artikel
réf. câbles|cable refs|Kabel-Refs
compétences|skills|Fähigkeiten
défauts qualité|quality defects|Qualitätsfehler
services|departments|Abteilungen
équipes|teams|Teams
postes|workstations|Arbeitsplätze
familles|families|Familien
usines|plants|Werke
sites|sites|Standorte
{n}/{m}/{o}. Résumé fait à partir des fiches enregistrées, sans intelligence artificielle.|{n}/{m}/{o}. Summary made from the saved records, without artificial intelligence.|{n}/{m}/{o}. Zusammenfassung aus den gespeicherten Einträgen, ohne künstliche Intelligenz.
Dans « Préventif », « Compteurs » : relevez les heures ou les cycles. Un plan peut suivre le compteur : l’entretien devient à faire quand la limite est atteinte.|In “Preventive”, “Meters”: read the hours or cycles. A plan can follow the meter: maintenance becomes due when the limit is reached.|Unter „Wartung“, „Zähler“: Stunden oder Zyklen ablesen. Ein Plan kann dem Zähler folgen: die Wartung wird fällig, wenn die Grenze erreicht ist.
Dans « Causes » : répondez aux « pourquoi », écrivez la cause racine, donnez les actions à faire avec un responsable et une date. Chacun voit ses actions sur l’accueil. L’application compte les pannes avant et après.|In “Causes”: answer the “whys”, write the root cause, give the actions with a person in charge and a date. Each person sees their actions on the home page. The app counts breakdowns before and after.|Unter „Ursachen“: beantworten Sie die „Warum“-Fragen, schreiben Sie die Grundursache, geben Sie Maßnahmen mit Verantwortlichem und Datum an. Jede Person sieht ihre Maßnahmen auf der Startseite. Die App zählt die Störungen vorher und nachher.
Aucun BT clôturé ces {m} dernières heures|No WO closed in the last {m} hours|Kein Auftrag in den letzten {m} Stunden abgeschlossen
Poste {n}|Shift {n}|Schicht {n}
Échoué, à reprendre|Failed, to be redone|Nicht bestanden, neu anzugehen
Clôturé par {a}|Closed by {a}|Abgeschlossen von {a}
Laissé par {a}, le {b}|Left by {a}, on {b}|Hinterlassen von {a}, am {b}
en attente de pièces|waiting for parts|wartet auf Teile
Copier vers d’autres machines|Copy to other machines|Auf andere Maschinen kopieren
N° de série {a}|Serial no. {a}|Seriennr. {a}
N° de série|Serial no.|Seriennr.
Contrôle électrique|Electrical check|Elektrische Prüfung
sans code|no code|ohne Code
sans référence|no reference|ohne Referenz
Passations à recevoir|Handovers to receive|Anzunehmende Übergaben
Lun à ven|Mon to Fri|Mo bis Fr
Tri à {n} %|{n}% sorting|{n} % Sortierprüfung
Réalisé à temps, {n} jours|Done on time, {n} days|Rechtzeitig erledigt, {n} Tage
Conflits à trancher|Conflicts to settle|Zu klärende Konflikte
{n} BT en cours, {a}|{n} WO in progress, {a}|{n} laufende Aufträge, {a}
BT en cours|WO in progress|laufende Aufträge
Mesurer la hauteur de sertissage au micromètre sur plusieurs pièces et comparer à la fiche de la cosse|Measure the crimp height with a micrometer on several parts and compare with the terminal data sheet|Crimphöhe an mehreren Teilen mit der Messschraube messen und mit dem Datenblatt des Kontakts vergleichen
Faire le test dummy à chaque début d’équipe|Do the dummy test at every shift start|Dummy-Test zu jedem Schichtbeginn durchführen
Lire la pression au manomètre, machine à l’arrêt puis en cycle|Read the pressure on the gauge, machine stopped then cycling|Druck am Manometer ablesen, bei stehender Maschine und dann im Zyklus
Chercher la fuite au bruit ou à l’eau savonneuse|Look for the leak by ear or with soapy water|Leck nach Gehör oder mit Seifenwasser suchen
Commander l’électrovanne à la main, machine consignée|Operate the solenoid valve by hand, machine locked out|Magnetventil von Hand betätigen, Maschine gesichert
Contrôler les filtres à air|Check the air filters|Luftfilter prüfen
Nettoyer la tête à chaque changement de rouleau|Clean the head at every roll change|Druckkopf bei jedem Rollenwechsel reinigen
Tourner à la main pour sentir un point dur|Turn by hand to feel a tight spot|Von Hand drehen, um eine schwergängige Stelle zu spüren
Comparer le gabarit à la référence en cours|Compare the jig with the current reference|Vorrichtung mit der laufenden Referenz vergleichen
Idées générales pour cette machine, à valider :|General ideas for this machine, to be confirmed:|Allgemeine Ideen für diese Maschine, zu bestätigen:
BT encore ouverts|WOs still open|Noch offene Aufträge
`;
const LANGS=[['fr','Français'],['en','English'],['de','Deutsch']];
let LG='fr';
const lgOn=()=>LG;
const TR=(()=>{
 /* {n}, {m}, {o}… : nombres. {a}, {b}, {c} : textes. {d} : numéro de BT, un mot avec au moins un chiffre. */
 const rows=WORDS.trim().split('\n').map(l=>l.split('|')),X=new Map(),R=[],esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
 rows.forEach(r=>{if(r[0].indexOf('{')<0){X.set(r[0],r);return}const K=[];const re=esc(r[0]).replace(/\{(\w)\}/g,(z,k)=>{K.push(k);return k==='d'?'(\\S*\\d\\S*)':'abc'.indexOf(k)>=0?'([^]+?)':'([\\d.,\\s]+?)'});R.push({re:new RegExp('^'+re+'$'),K,r,p:r[0].slice(0,r[0].indexOf('{')),f:r[0].slice(r[0].lastIndexOf('}')+1),w:r[0].replace(/\{\w\}/g,'').length-('abc'.split('').filter(k=>r[0].indexOf('{'+k+'}')>=0).length)*2})});
 R.sort((a,b)=>b.w-a.w);
 const one=(s,l,deep)=>{const c=l==='en'?1:2,x=X.get(s);if(x)return x[c];if(deep>3)return null;
  for(const t of R){if(s.indexOf(t.p)!==0||t.f&&s.slice(-t.f.length)!==t.f)continue;const m=t.re.exec(s);if(!m||/^[:,]/.test(m[1]||''))continue;const v={};t.K.forEach((k,i)=>{const q=m[i+1];v[k]='abc'.indexOf(k)>=0?part(q,l,deep+1):q.trim()});return t.r[c].replace(/\{(\w)\}/g,(z,k)=>v[k])}
  const m=/^([^:]{2,60}?) : ([^]+)$/.exec(s),k=m&&X.get(m[1]);if(k)return k[c]+': '+part(m[2],l,deep+1);if(m&&lgOwn(m[1],1)){const y=one(m[2],l,deep+1);return y===null?null:m[1]+': '+y}if(/[^.]\.$/.test(s)){const y=one(s.slice(0,-1),l,deep+1);return y===null?null:y+'.'}return null};
 const part=(s,l,deep)=>{if(lgOwn(s,1))return s;const t=one(s,l,deep);if(t!==null)return t;if(/[^.]\.$/.test(s)&&s.indexOf('\n')<0&&deep<4){const y=part(s.slice(0,-1),l,deep+1);return y===s.slice(0,-1)?s:y+'.'}const j=/\n|, /.exec(s);if(j){const P=s.split(/\n|, /);const Q=P.map(x=>one(x,l,3));Q.forEach((x,i)=>{if(x===null&&(lgOwn(P[i])||lgOwn(P[i],1)))Q[i]=P[i]});if(Q.every(x=>x!==null))return Q.join(j[0])}if(s.indexOf('\n')>0)return s.split('\n').map(x=>lgOwn(x)&&!X.has(x.trim())?x:part(x,l,deep+1)).join('\n');for(const w of [' · ',' / '])if(s.indexOf(w)>0)return s.split(w).map(x=>part(x,l,deep+1)).join(w);return s};
 /* Rend null si rien n'est à traduire. */
 const F=(s,l)=>{const t=s.trim();if(!t||!/[A-Za-zÀ-ÿ]/.test(t))return null;let r=one(t,l,0);if(r===null&&/\n|, /.test(t)){const q=part(t,l,1);if(q!==t)r=q}if(r===null&&/[^.]\.$/.test(t)){const q=part(t.slice(0,-1),l,1);if(q!==t.slice(0,-1))r=q+'.'}if(r===null){const p=t.replace(/^· /,'');if(p.indexOf(' · ')>0||p!==t){const P=p.split(' · ').map(x=>part(x,l,1)).join(' · ');r=(p!==t?'· ':'')+P;if(r===t)r=null}}return r===null?null:s.replace(t,()=>r)};F.has=s=>X.has(s);return F})();
/* Textes écrits par les personnes : jamais traduits à moitié par une phrase à trous. Relus au plus toutes les 3 secondes, et après chaque enregistrement (appel sans texte). */
const lgOwn=(()=>{const K=['desc','text','report','note','notes','comment','title','subj','name','reason','remark','solution','cause','todo','risk','why','msg'];let S=null,N,at=0;
 const add=(o,n)=>{if(!o||n>4)return;if(Array.isArray(o))return o.forEach(x=>add(x,n+1));if(typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='string'){if(v.indexOf(' ')>0&&K.indexOf(k)>=0&&!/^(Panne \S*\d\S*( annulée| supprimée)?$|Préventif : )/.test(v))S.add(v.trim())}else add(v,n+1)}};
 return (s,n)=>{if(s===undefined){at=0;return}if(!S||Date.now()-at>3000){S=new Set();N=new Set();['e','u','p'].forEach(k=>{for(const i in D[k]||{})if(D[k][i].name&&D[k][i].name!=='Administrateur'){const x=D[k][i];N.add(x.name);if(x.shortName){N.add(x.shortName);N.add(x.name+' ('+x.shortName+')')}}});for(const k in D)if(k!=='c')for(const i in D[k])add(D[k][i],0);at=Date.now()}return n?N.has(s.trim()):S.has(s.trim())}})();
const lgText=s=>{const l=lgOn();return l==='fr'||lgOwn(s,1)||(lgOwn(s)&&!TR.has(s.trim()))?s:TR(s,l)||s};
(()=>{const done=new WeakMap(),AT=['placeholder','aria-label','title'];
 const text=(n,l)=>{const v=n.nodeValue;if(done.get(n)===v)return;const p=n.parentNode;if(!p||p.nodeType!==1||p.closest('.pre,textarea,script,style'))return;if(lgOwn(v,1)&&!p.closest('label,.lb,th,legend')||lgOwn(v)&&!TR.has(v.trim()))return;const t=TR(v,l);if(t===null||t===v)return;if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',v);done.set(n,t);n.nodeValue=t};
 const attr=(e,l)=>AT.forEach(a=>{const v=e.getAttribute(a);if(!v)return;const o=done.get(e)||{};if(o[a]===v)return;const t=TR(v,l);if(t===null||t===v)return;o[a]=t;done.set(e,o);e.setAttribute(a,t)});
 const walk=(n,l)=>{if(n.nodeType===3)return text(n,l);if(n.nodeType!==1)return;const w=document.createTreeWalker(n,5);let x=n;do{x.nodeType===3?text(x,l):attr(x,l)}while(x=w.nextNode())};
 new MutationObserver(L=>{const l=lgOn();if(l==='fr')return;L.forEach(m=>{if(m.type==='childList')m.addedNodes.forEach(n=>walk(n,l));else if(m.type==='characterData')text(m.target,l);else attr(m.target,l)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})})();
/* Langue de la page : appelé à chaque affichage. */
const lgPage=()=>{const l=lgOn(),r=document.documentElement;if(r.lang!==l)r.lang=l};
const setLang=l=>{LG=LANGS.some(x=>x[0]===l)?l:'fr';Store.setMeta('lang',LG)};
const lgPick=()=>'<div class="lgp" role="group" aria-label="Langue">'+LANGS.map(x=>'<button type="button" class="chip" data-act="lang" data-l="'+x[0]+'" lang="'+x[0]+'" aria-pressed="'+(LG===x[0])+'">'+x[1]+'</button>').join('')+'</div>';
const lgCard=()=>'<section class="card"><h2>Langue</h2>'+lgPick()+'<p class="mute sm mt">Les noms, les messages, les valeurs ajoutées par l’usine, les fichiers PDF et Excel et les notifications ne sont pas traduits.</p></section>';
