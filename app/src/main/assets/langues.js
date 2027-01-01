'use strict';
/* Langues de l'interface des agents : français, anglais, allemand.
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
Nouveau BT|New WO|Neuer Auftrag
Mes BT|My WOs|Meine Aufträge
À traiter|To do|Zu tun
À traiter ({n})|To do ({n})|Zu tun ({n})
Actualiser|Refresh|Aktualisieren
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
BT {a}|WO {a}|Auftrag {a}
BT {a}, {b}|WO {a}, {b}|Auftrag {a}, {b}
BT {a} : {b} sur {c}|WO {a}: {b} of {c}|Auftrag {a}: {b} von {c}
N° {a}|No. {a}|Nr. {a}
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
Ligne {a}|Line {a}|Linie {a}
article {a}|item {a}|Artikel {a}
par {a}|by {a}|von {a}
même machine|same machine|gleiche Maschine
même famille|same family|gleiche Familie
même type de panne|same type of breakdown|gleiche Störungsart
{a} à {b}|{a} to {b}|{a} bis {b}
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
Les noms, les messages, les valeurs ajoutées par l’usine et les fichiers PDF ne sont pas traduits.|Names, messages, values added by the factory and PDF files are not translated.|Namen, Nachrichten, vom Werk hinzugefügte Werte und PDF-Dateien werden nicht übersetzt.
Essais non terminés|Unfinished tests|Nicht beendete Versuche
décider du lot {a}|decide on batch {a}|über Charge {a} entscheiden
terminer {n} actions|finish {n} actions|{n} Maßnahmen beenden
terminer une action|finish one action|eine Maßnahme beenden
refaire la vérification|do the check again|Prüfung wiederholen
l’action n’a pas été efficace|the action did not work|die Maßnahme war nicht wirksam
`;
const LANGS=[['fr','Français'],['en','English'],['de','Deutsch']];
let LG='fr';
const lgOn=()=>LG!=='fr'&&(!me||agentOn())?LG:'fr';
const TR=(()=>{
 /* {n}, {m}, {o}… : nombres. {a}, {b}, {c} : textes. */
 const rows=WORDS.trim().split('\n').map(l=>l.split('|')),X=new Map(),R=[],esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
 rows.forEach(r=>{if(r[0].indexOf('{')<0){X.set(r[0],r);return}const K=[];const re=esc(r[0]).replace(/\{(\w)\}/g,(z,k)=>{K.push(k);return 'abc'.indexOf(k)>=0?'([^]+?)':'([\\d.,\\s]+?)'});R.push({re:new RegExp('^'+re+'$'),K,r,w:r[0].replace(/\{\w\}/g,'').length-('abc'.split('').filter(k=>r[0].indexOf('{'+k+'}')>=0).length)*2})});
 R.sort((a,b)=>b.w-a.w);
 const one=(s,l,deep)=>{const c=l==='en'?1:2,x=X.get(s);if(x)return x[c];if(deep>3)return null;
  for(const t of R){const m=t.re.exec(s);if(!m||/^[:,]/.test(m[1]||''))continue;const v={};t.K.forEach((k,i)=>{const q=m[i+1];v[k]='abc'.indexOf(k)>=0?part(q,l,deep+1):q.trim()});return t.r[c].replace(/\{(\w)\}/g,(z,k)=>v[k])}
  const m=/^([^:]{2,60}?) : ([^]+)$/.exec(s),k=m&&X.get(m[1]);if(k)return k[c]+': '+part(m[2],l,deep+1);if(/[^.]\.$/.test(s)){const y=one(s.slice(0,-1),l,deep+1);return y===null?null:y+'.'}return null};
 const part=(s,l,deep)=>{if(lgOwn(s,1))return s;const t=one(s,l,deep);if(t!==null)return t;const j=/\n|, /.exec(s);if(j){const P=s.split(/\n|, /);const Q=P.map(x=>one(x,l,3));if(Q.every(x=>x!==null))return Q.join(j[0])}if(s.indexOf('\n')>0)return s.split('\n').map(x=>lgOwn(x)&&!X.has(x.trim())?x:part(x,l,deep+1)).join('\n');if(s.indexOf(' · ')>0)return s.split(' · ').map(x=>part(x,l,deep+1)).join(' · ');return s};
 /* Rend null si rien n'est à traduire. */
 const F=(s,l)=>{const t=s.trim();if(!t||!/[A-Za-zÀ-ÿ]/.test(t))return null;let r=one(t,l,0);if(r===null&&/\n|, /.test(t)){const q=part(t,l,1);if(q!==t)r=q}if(r===null){const p=t.replace(/^· /,'');if(p.indexOf(' · ')>0||p!==t){const P=p.split(' · ').map(x=>part(x,l,1)).join(' · ');r=(p!==t?'· ':'')+P;if(r===t)r=null}}return r===null?null:s.replace(t,()=>r)};F.has=s=>X.has(s);return F})();
/* Textes écrits par les personnes : jamais traduits à moitié par une phrase à trous. Relus au plus toutes les 3 secondes. */
const lgOwn=(()=>{const K=['desc','text','report','note','notes','comment','title','subj','name','reason','remark','solution','cause','todo','risk','why','msg'];let S=null,N,at=0;
 const add=(o,n)=>{if(!o||n>4)return;if(Array.isArray(o))return o.forEach(x=>add(x,n+1));if(typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='string'){if(v.indexOf(' ')>0&&K.indexOf(k)>=0)S.add(v.trim())}else add(v,n+1)}};
 return (s,n)=>{if(!S||Date.now()-at>3000){S=new Set();N=new Set();['e','u'].forEach(k=>{for(const i in D[k]||{})if(D[k][i].name)N.add(D[k][i].name)});for(const k in D)if(k!=='c')for(const i in D[k])add(D[k][i],0);at=Date.now()}return n?N.has(s.trim()):S.has(s.trim())}})();
const lgText=s=>{const l=lgOn();return l==='fr'||lgOwn(s,1)||(lgOwn(s)&&!TR.has(s.trim()))?s:TR(s,l)||s};
(()=>{const done=new WeakMap(),AT=['placeholder','aria-label','title'];
 const text=(n,l)=>{const v=n.nodeValue;if(done.get(n)===v)return;const p=n.parentNode;if(!p||p.nodeType!==1||p.closest('.pre,textarea,script,style'))return;if(lgOwn(v,1)&&!p.closest('label,.lb,th,legend')||lgOwn(v)&&!TR.has(v.trim()))return;const t=TR(v,l);if(t===null||t===v)return;if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',v);done.set(n,t);n.nodeValue=t};
 const attr=(e,l)=>AT.forEach(a=>{const v=e.getAttribute(a);if(!v)return;const o=done.get(e)||{};if(o[a]===v)return;const t=TR(v,l);if(t===null||t===v)return;o[a]=t;done.set(e,o);e.setAttribute(a,t)});
 const walk=(n,l)=>{if(n.nodeType===3)return text(n,l);if(n.nodeType!==1)return;const w=document.createTreeWalker(n,5);let x=n;do{x.nodeType===3?text(x,l):attr(x,l)}while(x=w.nextNode())};
 new MutationObserver(L=>{const l=lgOn();if(l==='fr')return;L.forEach(m=>{if(m.type==='childList')m.addedNodes.forEach(n=>walk(n,l));else if(m.type==='characterData')text(m.target,l);else attr(m.target,l)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})})();
/* Langue de la page : appelé à chaque affichage, car l'administrateur garde l'écran français. */
const lgPage=()=>{const l=lgOn(),r=document.documentElement;if(r.lang!==l)r.lang=l};
const setLang=l=>{LG=LANGS.some(x=>x[0]===l)?l:'fr';Store.setMeta('lang',LG)};
const lgPick=()=>'<div class="lgp" role="group" aria-label="Langue">'+LANGS.map(x=>'<button type="button" class="chip" data-act="lang" data-l="'+x[0]+'" lang="'+x[0]+'" aria-pressed="'+(LG===x[0])+'">'+x[1]+'</button>').join('')+'</div>';
