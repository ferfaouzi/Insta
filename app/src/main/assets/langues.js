'use strict';
/* Langues de l'interface des agents : français, arabe, anglais.
   Les écrans restent écrits en français. Le texte affiché est traduit juste avant d'apparaître, à partir du tableau ci-dessous.
   Ce que les personnes ont écrit (pannes, messages, noms, listes de l'usine) n'est pas traduit. Les fichiers PDF et Excel restent en français.
   Une phrase absente du tableau reste en français : elle n'est jamais devinée. */
const WORDS=`
Se connecter|Log in|تسجيل الدخول
Identifiant|User name|اسم المستخدم
Mot de passe|Password|كلمة المرور
Changer|Change|تغيير
Choisissez votre mot de passe|Choose your password|اختر كلمة المرور
Mot de passe actuel|Current password|كلمة المرور الحالية
Nouveau mot de passe|New password|كلمة المرور الجديدة
Encore une fois|Once more|مرة أخرى
Mot de passe changé|Password changed|تم تغيير كلمة المرور
Vous choisirez ensuite votre propre mot de passe.|You will then choose your own password.|بعد ذلك تختار كلمة المرور الخاصة بك.
{n} caractères ou plus, avec une lettre et un chiffre.|{n} characters or more, with a letter and a digit.|{n} أحرف أو أكثر، مع حرف ورقم.
Première ouverture|First opening|أول فتح
Version {a}|Version {a}|الإصدار {a}
connexion sécurisée|secure connection|اتصال آمن
Entrez l’identifiant et le mot de passe|Enter the user name and the password|أدخل اسم المستخدم وكلمة المرور
Identifiant ou mot de passe incorrect|Wrong user name or password|اسم المستخدم أو كلمة المرور غير صحيحة
Serveur injoignable, et ce compte ne s’est jamais connecté sur cet appareil.|Server unreachable, and this account has never logged in on this device.|الخادم غير متاح، وهذا الحساب لم يتصل من هذا الجهاز من قبل.
Ce compte est désactivé|This account is disabled|هذا الحساب معطّل
Ce compte a été désactivé|This account has been disabled|تم تعطيل هذا الحساب
Ce compte a été désactivé par l’administrateur|This account has been disabled by the administrator|عطّل المسؤول هذا الحساب
Les deux mots de passe sont différents|The two passwords are different|كلمتا المرور مختلفتان
Mot de passe actuel incorrect|Current password is wrong|كلمة المرور الحالية غير صحيحة
Choisissez un mot de passe différent|Choose a different password|اختر كلمة مرور مختلفة
Trop d’essais. Attendez {a}|Too many attempts. Wait {a}|محاولات كثيرة. انتظر {a}
Trop d’essais. Attendez un moment|Too many attempts. Wait a moment|محاولات كثيرة. انتظر قليلا
Session terminée, reconnectez-vous|Session ended, log in again|انتهت الجلسة، سجّل الدخول من جديد
Session du serveur expirée : déconnectez-vous puis reconnectez-vous|Server session expired: log out, then log in again|انتهت جلسة الخادم: سجّل الخروج ثم الدخول من جديد
Connectez-vous avec le serveur joignable pour synchroniser|Log in with the server reachable to synchronise|سجّل الدخول والخادم متاح لتتم المزامنة
Serveur injoignable. Tout reste enregistré sur cet appareil.|Server unreachable. Everything stays saved on this device.|الخادم غير متاح. كل شيء محفوظ على هذا الجهاز.
Vérification…|Checking…|جارٍ التحقق…
Préparation…|Preparing…|جارٍ التحضير…
Ouverture du PDF…|Opening the PDF…|جارٍ فتح الملف…
Nouveau BT|New WO|أمر جديد
Mes BT|My WOs|أوامري
À traiter|To do|للإنجاز
À traiter ({n})|To do ({n})|للإنجاز ({n})
Actualiser|Refresh|تحديث
Profil|Profile|حسابي
Équipe|Team|الفريق
Équipe ({n})|Team ({n})|الفريق ({n})
Messages|Messages|الرسائل
Messages ({n})|Messages ({n})|الرسائل ({n})
Production|Production|الإنتاج
Passation|Handover|تسليم الوردية
Qualité|Quality|الجودة
Documents|Documents|الوثائق
Document|Document|وثيقة
Commandes|Commands|الأوامر
Retour|Back|رجوع
Fermer|Close|إغلاق
Valider|Confirm|تأكيد
Chercher|Search|بحث
Aucun résultat|No result|لا توجد نتيجة
Quitter|Leave|خروج
Quitter sans enregistrer ?|Leave without saving?|الخروج دون حفظ؟
Effacer|Clear|مسح
Annuler|Cancel|إلغاء
Enregistrer|Save|حفظ
Modifier|Edit|تعديل
Corriger|Correct|تصحيح
Ajouter|Add|إضافة
Retirer|Remove|إزالة
Envoyer|Send|إرسال
Ouvrir|Open|فتح
Confirmer|Confirm|تأكيد
Choisir|Choose|اختيار
Afficher plus|Show more|عرض المزيد
Suivi|Follow-up|المتابعة
Historique|History|السجل
(facultatif)|(optional)|(اختياري)
En direct|Live|مباشر
Connecté|Connected|متصل
Hors ligne|Offline|غير متصل
À jour|Up to date|محدّث
Cet appareil seul|This device only|هذا الجهاز فقط
{n} à envoyer|{n} to send|{n} للإرسال
Droits insuffisants|Not allowed|ليست لديك الصلاحية
Votre rôle ne permet pas cette opération|Your role does not allow this|دورك لا يسمح بهذه العملية
Refusé par le serveur : {a}|Refused by the server: {a}|رفضه الخادم: {a}
Message plus récent|Newer message|رسالة أحدث
Provisoire|Provisional|مؤقت
Erreur inattendue : {a}|Unexpected error: {a}|خطأ غير متوقع: {a}
Cette fiche n’existe plus|This record no longer exists|هذه البطاقة لم تعد موجودة
Cette fiche n’est pas disponible.|This record is not available.|هذه البطاقة غير متاحة.
Non enregistré ! Libérez de l’espace sur l’appareil|Not saved! Free some space on the device|لم يتم الحفظ! حرّر مساحة على الجهاز
Photo non enregistrée ! Libérez de l’espace sur l’appareil|Photo not saved! Free some space on the device|لم تُحفظ الصورة! حرّر مساحة على الجهاز
Fichier non enregistré ! Libérez de l’espace sur l’appareil|File not saved! Free some space on the device|لم يُحفظ الملف! حرّر مساحة على الجهاز
{a} : à remplir|{a}: required|{a}: مطلوب
Fonction|Role|الوظيفة
Matricule|Staff number|الرقم المهني
Service|Department|القسم
Poste|Position|المركز
Site|Site|الموقع
Zone|Zone|المنطقة
Ligne|Line|الخط
Machine|Machine|الآلة
Machines|Machines|الآلات
Article|Item|المنتج
Changer mon mot de passe|Change my password|تغيير كلمة المرور
Se déconnecter|Log out|تسجيل الخروج
Actualiser les données|Refresh the data|تحديث البيانات
Affichage|Display|العرض
Auto|Auto|تلقائي
Clair|Light|فاتح
Sombre|Dark|داكن
Langue|Language|اللغة
Administrateur|Administrator|المسؤول
Chef de ligne|Line leader|رئيس الخط
Chef d’équipe|Team leader|رئيس الفريق
Chef de service|Department head|رئيس القسم
Maintenancier|Maintenance technician|فني الصيانة
Technicien méthode|Methods technician|فني الطرق
Ingénieur|Engineer|مهندس
Magasinier|Storekeeper|أمين المخزن
Opérateur (consultation)|Operator (view only)|عامل (اطلاع فقط)
{a}, version {b}. Dernière synchronisation : {c}|{a}, version {b}. Last synchronisation: {c}|{a}، الإصدار {b}. آخر مزامنة: {c}
{a}, version {b}|{a}, version {b}|{a}، الإصدار {b}
Aujourd’hui|Today|اليوم
Hier|Yesterday|أمس
Matin|Morning|صباحا
Après-midi|Afternoon|بعد الظهر
Nuit|Night|ليلا
Journée|Day|نهارا
Repos|Day off|راحة
Congé|Leave|عطلة
Absent|Absent|غائب
En formation|In training|في تكوين
Formation|Training|تكوين
Mon planning|My schedule|جدولي
Semaine du {a}|Week of {a}|أسبوع {a}
Lundi {a}|Monday {a}|الاثنين {a}
Mardi {a}|Tuesday {a}|الثلاثاء {a}
Mercredi {a}|Wednesday {a}|الأربعاء {a}
Jeudi {a}|Thursday {a}|الخميس {a}
Vendredi {a}|Friday {a}|الجمعة {a}
Samedi {a}|Saturday {a}|السبت {a}
Dimanche {a}|Sunday {a}|الأحد {a}
{n}:{m} à {o}:{p}|{n}:{m} to {o}:{p}|من {n}:{m} إلى {o}:{p}
Pas encore renseignée.|Not filled in yet.|غير محددة بعد.
Équipe A|Team A|الفريق A
Équipe B|Team B|الفريق B
Équipe C|Team C|الفريق C
Équipe D|Team D|الفريق D
Équipe centrale|Central team|الفريق المركزي
Équipe {a}|Team {a}|الفريق {a}
Centrale|Central|مركزي
{n} BT ouvert|{n} open WO|{n} أمر مفتوح
{n} BT ouverts|{n} open WOs|{n} أوامر مفتوحة
AUCUN BT À TRAITER|NO WORK ORDER TO DO|لا يوجد أمر عمل للإنجاز
Un nouveau BT apparaîtra ici dès qu’il sera déclaré.|A new work order will appear here as soon as it is opened.|سيظهر هنا كل أمر عمل جديد فور فتحه.
Vous n’avez aucun BT en cours.|You have no work order in progress.|ليس لديك أمر عمل جارٍ.
Vous n’avez aucun BT terminé.|You have no finished work order.|ليس لديك أمر عمل منتهٍ.
En cours|In progress|جارية
Terminés|Finished|منتهية
Terminées|Finished|منتهية
Terminée|Finished|منتهية
Ouvert|Open|مفتوح
Ouverte|Open|مفتوحة
Ouvertes|Open|مفتوحة
Clôturé|Closed|مغلق
Clôturée|Closed|مغلقة
clôturé|closed|مغلق
annulé|cancelled|ملغى
Annulé|Cancelled|ملغى
Annulée|Cancelled|ملغاة
Nouvelle|New|جديدة
Prise en charge|Taken|تم التكفل
Pris en charge|Taken|تم التكفل
En attente|Waiting|في الانتظار
Attente pièce|Waiting for part|في انتظار قطعة
Attribuée|Assigned|مسندة
Annulé par le déclarant|Cancelled by the opener|ألغاه من فتحه
BT {a}|WO {a}|أمر العمل {a}
BT {a}, {b}|WO {a}, {b}|أمر العمل {a}، {b}
BT {a} : {b} sur {c}|WO {a}: {b} of {c}|أمر العمل {a}: {b} من {c}
N° {a}|No. {a}|رقم {a}
BT N°|WO No.|أمر العمل رقم
BT|WO|أمر عمل
BT à traiter|Work orders to do|أوامر للإنجاز
BT ouvert|Work order open|تم فتح أمر العمل
BT clôturé|Work order closed|تم إغلاق أمر العمل
BT annulé|Work order cancelled|تم إلغاء أمر العمل
BT annulé par le déclarant|Work order cancelled by the opener|ألغى من فتح أمر العمل طلبه
BT pris en charge|Work order taken|تم التكفل بأمر العمل
Bon de travail|Work order|أمر عمل
BON DE TRAVAIL|WORK ORDER|أمر عمل
Maintenance industrielle|Industrial maintenance|الصيانة الصناعية
Ce bon de travail n’est pas disponible.|This work order is not available.|أمر العمل هذا غير متاح.
Ouvert le {a} par {b}|Opened on {a} by {b}|فُتح في {a} من طرف {b}
Ouvert le {a}|Opened on {a}|فُتح في {a}
Ouvert par|Opened by|فتحه
Clôturé par|Closed by|أغلقه
Par {a}, le {b}|By {a}, on {b}|من طرف {a}، في {b}
Par {a}|By {a}|من طرف {a}
Laissé par {a}|Left by {a}|تركه {a}
Le {a}, {n} min d’intervention|On {a}, {n} min of work|في {a}، {n} دقيقة عمل
Le {a}, par {b}. Motif : {c}|On {a}, by {b}. Reason: {c}|في {a}، من طرف {b}. السبب: {c}
Le {a}, par {b}|On {a}, by {b}|في {a}، من طرف {b}
Numéro provisoire {a}. Le serveur donne le numéro définitif dès que le réseau revient.|Provisional number {a}. The server gives the final number when the network is back.|رقم مؤقت {a}. يعطي الخادم الرقم النهائي عند عودة الشبكة.
Numéro attribué|Number given|تم إعطاء الرقم
: {a} (provisoire : {b})|: {a} (provisional: {b})|: {a} (المؤقت: {b})
Pris en charge par {a}. Vous pouvez ajouter votre intervention.|Taken by {a}. You can add your own work.|تكفّل به {a}. يمكنك إضافة تدخلك.
Pris en charge par {a}|Taken by {a}|تكفّل به {a}
Suivi par|Followed by|يتابعه
Vous avez ouvert ce BT : un autre agent doit le clôturer.|You opened this work order: another person must close it.|أنت من فتح أمر العمل: يجب أن يغلقه شخص آخر.
Vous avez ouvert ce BT : un autre agent doit le clôturer|You opened this work order: another person must close it|أنت من فتح أمر العمل: يجب أن يغلقه شخص آخر
Vous avez ouvert ce BT. Un autre agent doit le clôturer.|You opened this work order. Another person must close it.|أنت من فتح أمر العمل. يجب أن يغلقه شخص آخر.
Le BT reste ouvert jusqu’à sa clôture par un autre agent.|The work order stays open until another person closes it.|يبقى أمر العمل مفتوحا حتى يغلقه شخص آخر.
Un autre agent doit clôturer ce BT.|Another person must close this work order.|يجب أن يغلق شخص آخر أمر العمل هذا.
Prendre en charge|Take it|أتكفل به
Remplir ce BT|Fill in this work order|املأ أمر العمل
Télécharger le BT|Download the work order|تنزيل أمر العمل
Annuler mon BT|Cancel my work order|إلغاء أمري
Demander l’annulation|Ask to cancel|طلب الإلغاء
Demander l’annulation ?|Ask to cancel?|طلب الإلغاء؟
Annulation demandée|Cancellation asked|طُلب الإلغاء
Annulation demandée le {a}. Un responsable doit répondre.|Cancellation asked on {a}. A manager must answer.|طُلب الإلغاء في {a}. يجب أن يرد مسؤول.
Annulation du bon de travail|Cancel the work order|إلغاء أمر العمل
Confirmer l’annulation|Confirm the cancellation|تأكيد الإلغاء
Ce BT est déjà pris en charge. L’annulation nécessite une autorisation.|This work order is already taken. Cancelling it needs an authorisation.|تم التكفل بأمر العمل هذا. الإلغاء يحتاج إلى إذن.
Ce BT est déjà pris en charge par {a}|This work order is already taken by {a}|تكفّل {a} بأمر العمل هذا
Ce BT est déjà pris en charge|This work order is already taken|تم التكفل بأمر العمل هذا
Ce BT vient d’être {a} par un autre agent|This work order has just been {a} by another person|أمر العمل هذا {a} الآن من طرف شخص آخر
Ce BT est clôturé ou annulé|This work order is closed or cancelled|أمر العمل هذا مغلق أو ملغى
Ce BT est clôturé ou n’existe plus.|This work order is closed or no longer exists.|أمر العمل هذا مغلق أو لم يعد موجودا.
Cette panne est clôturée|This breakdown is closed|هذا العطل مغلق
Seul l’agent qui a ouvert ce BT peut l’annuler|Only the person who opened this work order can cancel it|وحده من فتح أمر العمل يمكنه إلغاؤه
Motif|Reason|السبب
Motif obligatoire|Reason required|السبب إجباري
Choisissez le motif|Choose the reason|اختر السبب
Précisez le motif|Give the reason|وضّح السبب
Indiquez le motif|Give the reason|اذكر السبب
Erreur de déclaration|Opened by mistake|خطأ في التصريح
Panne disparue|Breakdown gone|اختفى العطل
Redémarrage spontané|Restarted by itself|عادت للعمل وحدها
Double déclaration de panne|Breakdown reported twice|تصريح مكرر
Mauvaise machine|Wrong machine|آلة خاطئة
Autre motif|Other reason|سبب آخر
Autres informations|Other information|معلومات أخرى
La machine a-t-elle repris son fonctionnement normal sans intervention ?|Is the machine working normally again without any repair?|هل عادت الآلة للعمل العادي دون تدخل؟
Temps|Times|الأوقات
Suivi du BT|Work order history|متابعة أمر العمل
Temps d’arrêt|Downtime|مدة التوقف
Avant la prise en charge|Before it was taken|قبل التكفل
Interventions ({n}), total|Work done ({n}), total|التدخلات ({n})، المجموع
Sans arrêt|No stop|دون توقف
Réalisé|Done|أُنجز
Prévu|Planned|مبرمج
Reste ouvert|Stays open|يبقى مفتوحا
Déclaration|Report|التصريح
Clôture|Closing|الإغلاق
Attribution|Assignment|الإسناد
Modification|Change|تعديل
Création|Creation|إنشاء
Correction|Correction|تصحيح
Fiche de déclaration signée|Signed report|تصريح موقّع
Demande d’aide|Help request|طلب مساعدة
Fiche de clôture signée|Signed closing|إغلاق موقّع
Pourquoi le BT reste-t-il ouvert ?|Why does the work order stay open?|لماذا يبقى أمر العمل مفتوحا؟
Suite par un autre agent|Another person continues|يواصل شخص آخر
En attente de pièces|Waiting for parts|في انتظار قطع
En attente de fournisseur|Waiting for the supplier|في انتظار المزود
Réglage long|Long adjustment|ضبط طويل
Le BT reste ouvert|The work order stays open|يبقى أمر العمل مفتوحا
Le BT reste ouvert, {a}|The work order stays open, {a}|يبقى أمر العمل مفتوحا، {a}
Votre saisie a été retrouvée|Your entry was recovered|تم استرجاع ما كتبته
Notification|Notification|إشعار
Notifications sur cet appareil|Notifications on this device|الإشعارات على هذا الجهاز
Réponse du serveur incorrecte|Wrong answer from the server|رد غير صحيح من الخادم
L’application n’est pas encore prête : rechargez la page|The app is not ready yet: reload the page|التطبيق غير جاهز بعد: أعد تحميل الصفحة
Notifications bloquées par le navigateur|Notifications blocked by the browser|المتصفح يحظر الإشعارات
Activation impossible sur cet appareil|Cannot be turned on on this device|لا يمكن التفعيل على هذا الجهاز
Terminez d’abord votre saisie, puis ouvrez la fiche|Finish your entry first, then open the record|أكمل ما تكتبه أولا، ثم افتح البطاقة
Être prévenu sur ce téléphone ?|Get alerts on this phone?|هل تريد التنبيه على هذا الهاتف؟
Pannes urgentes et travail qui vous est confié, même quand l’application est fermée.|Urgent breakdowns and work given to you, even when the app is closed.|الأعطال العاجلة والعمل المسند إليك، حتى والتطبيق مغلق.
Activer|Turn on|تفعيل
Non merci|No thanks|لا شكرا
Pas disponibles ici. Ouvrez la page Web de l’application avec Chrome, ou sur iPhone ajoutez-la d’abord à l’écran d’accueil.|Not available here. Open the web page of the app with Chrome, or on iPhone add it to the home screen first.|غير متاحة هنا. افتح صفحة التطبيق في Chrome، أو أضفها أولا إلى الشاشة الرئيسية في iPhone.
Elles sont bloquées. Dans Chrome, touchez l’icône à gauche de l’adresse, puis « Autorisations », et autorisez les notifications.|They are blocked. In Chrome, tap the icon left of the address, then “Permissions”, and allow notifications.|هي محظورة. في Chrome، المس الرمز بجانب العنوان، ثم « الأذونات »، واسمح بالإشعارات.
L’important|Important only|المهم فقط
Toutes les pannes|All breakdowns|كل الأعطال
« L’important » : pannes urgentes et ce qui vous est confié.|“Important only”: urgent breakdowns and what is given to you.|« المهم فقط »: الأعطال العاجلة وما أُسند إليك.
Envoyer un essai|Send a test|إرسال تجربة
Désactiver|Turn off|تعطيل
Recevez les pannes même quand l’application est fermée. Elles s’arrêtent quand vous vous déconnectez.|Receive breakdowns even when the app is closed. They stop when you log out.|تصلك الأعطال حتى والتطبيق مغلق. وتتوقف عند تسجيل الخروج.
Notifications non activées|Notifications not turned on|لم تُفعّل الإشعارات
Notifications activées|Notifications turned on|تم تفعيل الإشعارات
Notifications désactivées|Notifications turned off|تم تعطيل الإشعارات
Essai envoyé|Test sent|أُرسلت التجربة
Panne urgente {a} : {b}|Urgent breakdown {a}: {b}|عطل عاجل {a}: {b}
Panne urgente {a} : {b} et {n} de plus|Urgent breakdown {a}: {b} and {n} more|عطل عاجل {a}: {b} و{n} أخرى
1. OUVERTURE DU BT|1. OPENING|1. فتح أمر العمل
2. INTERVENTIONS|2. WORK DONE|2. التدخلات
3. CLÔTURE DU BT|3. CLOSING|3. إغلاق أمر العمل
2. CLÔTURE DU BT|2. CLOSING|2. إغلاق أمر العمل
3. INTERVENTIONS|3. WORK DONE|3. التدخلات
: agent qui ouvre le BT|: the person who opens|: من يفتح أمر العمل
: agent qui intervient et clôture|: the person who repairs and closes|: من يصلح ويغلق
Ouverture et clôture|Opening and closing|الفتح والإغلاق
Formulaire|Form|النموذج
Date|Date|التاريخ
Page|Page|صفحة
Code machine|Machine code|رمز الآلة
Réf. câble|Cable ref.|مرجع الكابل
Date et heure de début|Start date and time|تاريخ ووقت البداية
Date et heure de fin|End date and time|تاريخ ووقت النهاية
Priorité|Priority|الأولوية
A = Urgent|A = Urgent|A = عاجل
B = Court terme|B = Short term|B = قريب
C = Normal / jour|C = Normal / day|C = عادي / اليوم
Urgent|Urgent|عاجل
Court terme|Short term|قريب
Normal / jour|Normal / day|عادي / اليوم
Panne|Breakdown|العطل
Précision|Details|توضيح
Signature de l’ouverture|Signature, opening|توقيع الفتح
Signature de la clôture|Signature, closing|توقيع الإغلاق
Toucher pour signer|Touch to sign|المس للتوقيع
Début de l’intervention|Start of the work|بداية التدخل
Fin de l’intervention|End of the work|نهاية التدخل
Travaux réalisés|Work done|الأشغال المنجزة
Travaux|Work|الأشغال
Résumé des travaux|Summary of the work|ملخص الأشغال
Résumé écrit sur la feuille|Summary written on the sheet|الملخص المكتوب على الورقة
Pièce changée|Part changed|القطعة المبدلة
Pièce changée (réf.)|Part changed (ref.)|القطعة المبدلة (المرجع)
Cause de la panne|Cause of the breakdown|سبب العطل
Cause|Cause|السبب
État de la machine|State of the machine|حالة الآلة
État final de la machine|Final state of the machine|الحالة النهائية للآلة
En fonctionnement|Running|تعمل
En marche limitée|Running with limits|تعمل بحدود
Arrêtée|Stopped|متوقفة
Non disponible|Not available|غير متاحة
Disponible|Available|متاح
Avec limitations|With limits|بحدود
Avec limites|With limits|بحدود
Visa : ouvert par|Signed: opened by|تأشيرة: فتحه
Visa : clôturé par|Signed: closed by|تأشيرة: أغلقه
Équipe qui clôture|Team that closes|الفريق الذي يغلق
Votre équipe|Your team|فريقك
Intervenant|Technician|المتدخل
Intervention|Work|التدخل
Intervention en cours|Work in progress|تدخل جارٍ
Intervention commencée|Work started|بدأ التدخل
Ajouter une intervention|Add my work|إضافة تدخل
Ajoute votre ligne au tableau. Le BT reste ouvert pour le poste suivant.|Adds your line to the table. The work order stays open for the next shift.|يضيف سطرك إلى الجدول. ويبقى أمر العمل مفتوحا للوردية التالية.
Intervention ajoutée, le BT reste ouvert|Work added, the work order stays open|أضيف التدخل، ويبقى أمر العمل مفتوحا
Touchez une case pour la remplir.|Touch a box to fill it in.|المس خانة لملئها.
{a} : vide, toucher pour remplir|{a}: empty, touch to fill in|{a}: فارغة، المس للملء
signé|signed|موقّع
Signez la feuille|Sign the sheet|وقّع الورقة
Signez pour clôturer|Sign to close|وقّع للإغلاق
Signez dans le cadre|Sign in the box|وقّع داخل الإطار
Signez dans le cadre avant d’enregistrer|Sign in the box before saving|وقّع داخل الإطار قبل الحفظ
{a}, signez dans le cadre. C’est une signature simple : elle montre qui a signé et quand.|{a}, sign in the box. It is a simple signature: it shows who signed and when.|{a}، وقّع داخل الإطار. هو توقيع بسيط: يبيّن من وقّع ومتى.
Zone de signature|Signature area|مكان التوقيع
Feuille modifiée : signez à nouveau|Sheet changed: sign again|تغيّرت الورقة: وقّع من جديد
Feuille : {a} sur {b}|Sheet: {a} of {b}|الورقة: {a} من {b}
BT précédent|Previous work order|أمر العمل السابق
BT suivant|Next work order|أمر العمل التالي
Zoom avant|Zoom in|تكبير
Zoom arrière|Zoom out|تصغير
Taille de la feuille|Sheet size|حجم الورقة
Largeur|Width|العرض
Plein écran|Full screen|ملء الشاشة
Quitter le plein écran|Leave full screen|الخروج من ملء الشاشة
Lecture|Reading|قراءة
Déclarer|Report|التصريح
Déclarer la panne|Report the breakdown|التصريح بالعطل
Clôturer|Close|إغلاق
Clôturer le BT|Close the work order|إغلاق أمر العمل
Ouvrir un BT|Open a work order|فتح أمر عمل
Ouvrir le BT|Open the work order|فتح أمر العمل
Ouvrir ce BT|Open this work order|فتح أمر العمل هذا
Déjà signalée : BT {a}|Already reported: WO {a}|تم التصريح به: أمر العمل {a}
Formulaire rapide|Quick form|نموذج سريع
Lancer seulement le chrono|Only start the timer|تشغيل المؤقت فقط
Quelle machine ?|Which machine?|أي آلة؟
Quelle panne ?|Which breakdown?|أي عطل؟
Choisir la machine|Choose the machine|اختر الآلة
Choisir la ligne|Choose the line|اختر الخط
Choisissez la machine|Choose the machine|اختر الآلة
Choisissez l’équipement|Choose the machine|اختر الآلة
Choisissez le site|Choose the site|اختر الموقع
Cochez le site|Tick the site|حدد الموقع
Cochez votre équipe|Tick your team|حدد فريقك
Choisissez votre équipe|Choose your team|اختر فريقك
Cochez l’état de la machine|Tick the state of the machine|حدد حالة الآلة
Cochez l’état final de la machine|Tick the final state of the machine|حدد الحالة النهائية للآلة
Indiquez l’état de la machine|Give the state of the machine|اذكر حالة الآلة
Indiquez la disponibilité de la machine|Give the state of the machine|اذكر حالة الآلة
Choisissez la priorité|Choose the priority|اختر الأولوية
Indiquez la panne|Describe the breakdown|اذكر العطل
Choisissez le type de panne ou décrivez-la|Choose the type of breakdown or describe it|اختر نوع العطل أو صفه
Indiquez les travaux réalisés|Write the work done|اذكر الأشغال المنجزة
Indiquez ce qui a été fait|Write what was done|اذكر ما تم إنجازه
Indiquez le début de l’intervention|Give the start of the work|اذكر بداية التدخل
Indiquez la date et l’heure|Give the date and time|اذكر التاريخ والوقت
Indiquez la date et l’heure de début|Give the start date and time|اذكر تاريخ ووقت البداية
Indiquez la date et l’heure de fin|Give the end date and time|اذكر تاريخ ووقت النهاية
Indiquez le déclarant|Give the name of the person who reports|اذكر المصرّح
Cette heure n’est pas encore passée|This time has not come yet|هذا الوقت لم يحن بعد
La fin est avant le début|The end is before the start|النهاية قبل البداية
La fin est avant une intervention déjà saisie|The end is before work already entered|النهاية قبل تدخل مسجل
L’intervention est avant le début de la panne|The work is before the start of the breakdown|التدخل قبل بداية العطل
Votre intervention n’est pas terminée : indiquez sa fin|Your work is not finished: give its end|تدخلك لم ينته: اذكر نهايته
Une intervention n’est pas terminée : indiquez sa fin|Some work is not finished: give its end|هناك تدخل لم ينته: اذكر نهايته
Changement d’état impossible|This change of state is not possible|لا يمكن تغيير الحالة
Terminer maintenant|Finish now|الإنهاء الآن
Commencer maintenant|Start now|البدء الآن
Maintenant|Now|الآن
Début|Start|البداية
Fin|End|النهاية
Ou choisir la date et l’heure|Or choose the date and time|أو اختر التاريخ والوقت
Ou écrire la cause|Or write the cause|أو اكتب السبب
Écrire|Write|كتابة
Écrire le travail fait|Write the work done|اكتب العمل المنجز
Décrire avec vos mots|Describe in your own words|صف بكلماتك
Vider la case|Empty the box|إفراغ الخانة
Pas dans la liste : écrivez-le dessous.|Not in the list: write it below.|غير موجود في القائمة: اكتبه أسفله.
Afficher toutes les machines ({n})|Show all machines ({n})|عرض كل الآلات ({n})
Machine pas dans la liste :|Machine not in the list:|آلة غير موجودة في القائمة:
Machine pas dans la liste : {a}|Machine not in the list: {a}|آلة غير موجودة في القائمة: {a}
Utiliser la référence « {a} »|Use the reference “{a}”|استعمال المرجع « {a} »
Utiliser « {a} »|Use “{a}”|استعمال « {a} »
en stock : {a}|in stock: {a}|في المخزن: {a}
en stock : à compter|in stock: to be counted|في المخزن: يجب العد
à compter|to be counted|يجب العد
Photos|Photos|الصور
Photo de la panne|Photo of the breakdown|صورة العطل
Photos du défaut|Photos of the defect|صور العيب
Prendre une photo|Take a photo|التقاط صورة
Choisir une image|Choose a picture|اختيار صورة
Photo indisponible|Photo not available|الصورة غير متاحة
Agrandir la photo|Enlarge the photo|تكبير الصورة
Retirer la photo|Remove the photo|إزالة الصورة
Prendre la photo|Take the photo|التقاط الصورة
Aucune caméra trouvée|No camera found|لا توجد كاميرا
Autorisez la caméra dans les réglages du téléphone|Allow the camera in the phone settings|اسمح بالكاميرا في إعدادات الهاتف
La caméra ne s’ouvre pas. Fermez les applications qui l’utilisent et réessayez|The camera does not open. Close the apps that use it and try again|لا تفتح الكاميرا. أغلق التطبيقات التي تستعملها وأعد المحاولة
Aucune application ne peut ouvrir une image|No app can open a picture|لا يوجد تطبيق يفتح الصور
Fichier enregistré : {a}|File saved: {a}|حُفظ الملف: {a}
Export impossible : pas assez de place|Export not possible: not enough space|لا يمكن التصدير: المساحة غير كافية
Équipement non précisé|Machine not given|الآلة غير محددة
Type non précisé|Type not given|النوع غير محدد
Non précisé|Not given|غير محدد
Non précisée|Not given|غير محددة
Non renseigné|Not filled in|غير مذكور
Non renseignée|Not filled in|غير مذكورة
Autre|Other|أخرى
Ce fichier est illisible|This file cannot be read|لا يمكن قراءة هذا الملف
J’ai besoin d’aide|I need help|أحتاج إلى مساعدة
De quoi avez-vous besoin ?|What do you need?|ماذا تحتاج؟
Besoin d’un collègue|Need a colleague|أحتاج زميلا
Pièce manquante|Missing part|قطعة ناقصة
Outillage manquant|Missing tools|أدوات ناقصة
Documentation ou schéma|Documentation or diagram|وثائق أو مخطط
Besoin de formation|Need training|أحتاج تكوينا
Situation à risque|Risk situation|وضعية خطرة
Trop de travail en même temps|Too much work at once|عمل كثير في نفس الوقت
Autre besoin|Other need|حاجة أخرى
Expliquez en quelques mots|Explain in a few words|اشرح في بضع كلمات
Décrivez en quelques mots|Describe in a few words|صف في بضع كلمات
Envoyer au chef|Send to the manager|إرسال إلى الرئيس
Envoyer la demande|Send the request|إرسال الطلب
Demande envoyée au chef|Request sent to the manager|أُرسل الطلب إلى الرئيس
Demande envoyée|Request sent|أُرسل الطلب
Cette demande est déjà envoyée|This request has already been sent|هذا الطلب أُرسل من قبل
Cette demande est déjà terminée|This request is already finished|هذا الطلب منتهٍ
Choisissez ce dont vous avez besoin|Choose what you need|اختر ما تحتاج إليه
Si le danger est immédiat, mettez-vous en sécurité et prévenez quelqu’un de vive voix.|If the danger is immediate, get to safety and tell someone in person.|إذا كان الخطر فوريا، ابتعد إلى مكان آمن وأخبر شخصا مباشرة.
Le message peut arriver plus tard s’il n’y a pas de réseau.|The message may arrive later if there is no network.|قد تصل الرسالة لاحقا إذا لم تكن هناك شبكة.
Visible par vous et par le chef.|Visible to you and the manager.|يراه أنت والرئيس.
Visible seulement par la personne, le chef et le collègue choisi.|Visible only to the person, the manager and the chosen colleague.|يراه فقط الشخص والرئيس والزميل المختار.
Demandes d’aide|Help requests|طلبات المساعدة
Demandé par|Asked by|طلبه
Aide un collègue|Helping a colleague|يساعد زميلا
: Confiée à {a}|: Given to {a}|: أُسندت إلى {a}
Je n’en ai plus besoin|I no longer need it|لم أعد بحاجة إليها
Je m’en occupe|I will handle it|أنا أتكفل
Terminer la demande|Finish the request|إنهاء الطلب
Demande terminée|Request finished|انتهى الطلب
Demande prise en charge|Request taken|تم التكفل بالطلب
Cette demande n’est pas disponible.|This request is not available.|هذا الطلب غير متاح.
Réponse ou résultat|Answer or result|الرد أو النتيجة
Reçue|Received|مستلمة
Le chef est prévenu|The manager has been told|تم إعلام الرئيس
Ma disponibilité|My availability|توفري
Disponibilité|Availability|التوفر
Disponibilité enregistrée|Availability saved|حُفظ التوفر
En pause|On a break|في استراحة
Choisissez votre disponibilité|Choose your availability|اختر توفرك
Vu seulement par le chef, pour mieux répartir le travail. Aucune position, aucun chrono. Se périme après {n} heures.|Seen only by the manager, to share the work better. No location, no timer. Expires after {n} hours.|يراه الرئيس فقط، لتوزيع العمل بشكل أفضل. دون موقع ولا مؤقت. ينتهي بعد {n} ساعة.
depuis le {a}|since {a}|منذ {a}
Charte de l’équipe|Team charter|ميثاق الفريق
Nous surveillons les problèmes pour aider les personnes, et non les personnes pour créer des problèmes.|We watch problems to help people, not people to create problems.|نحن نراقب المشاكل لمساعدة الناس، ولا نراقب الناس لخلق المشاكل.
Message du chef, {a}|Message from the manager, {a}|رسالة الرئيس، {a}
J’ai compris|I understand|فهمت
Prévisualisation :|Preview:|معاينة:
Déclarer la production|Report the production|التصريح بالإنتاج
Corriger la production|Correct the production|تصحيح الإنتاج
Production déclarée|Production reported|تم التصريح بالإنتاج
Production corrigée|Production corrected|تم تصحيح الإنتاج
Production du {a}|Production of {a}|إنتاج {a}
Importer un fichier|Import a file|استيراد ملف
Importer la production|Import the production|استيراد الإنتاج
Importer|Import|استيراد
Filtrer|Filter|تصفية
Tous|All|الكل
Toutes|All|الكل
Tous les sites|All sites|كل المواقع
Aucune|None|لا شيء
Aucune ligne|No line|دون خط
Jour|Day|اليوم
Jour (équipe de nuit : jour du début)|Day (night shift: day it starts)|اليوم (فريق الليل: يوم البداية)
Jour, équipe, site|Day, team, site|اليوم، الفريق، الموقع
Quantité|Quantity|الكمية
Quantité bonne|Good quantity|الكمية الجيدة
Quantité prévue|Planned quantity|الكمية المبرمجة
Qté bonne|Good qty|الجيدة
Bonnes|Good|الجيدة
Prévues|Planned|المبرمجة
Objectif|Target|الهدف
Rebut|Scrap|المرفوض
Retouches|Rework|إعادة العمل
Unité|Unit|الوحدة
Unité de tout le fichier|Unit for the whole file|وحدة كل الملف
pièces|pieces|قطع
faisceaux|harnesses|ضفائر
câbles|cables|كابلات
mètres|metres|أمتار
Ordre|Order|الأمر
Ordre de fabrication|Production order|أمر الإنتاج
Référence|Reference|المرجع
Référence produit|Product reference|مرجع المنتج
Remarque|Remark|ملاحظة
Cause de l’écart|Reason for the gap|سبب الفارق
Article, poste, cause de l’écart|Item, position, reason for the gap|المنتج، المركز، سبب الفارق
Panne, matière, réglage, attente…|Breakdown, material, adjustment, waiting…|عطل، مادة، ضبط، انتظار…
Laissez vide ce que vous ne savez pas : vide ne veut pas dire zéro.|Leave empty what you do not know: empty does not mean zero.|اترك فارغا ما لا تعرفه: الفراغ لا يعني صفرا.
Non calculé, objectif absent|Not calculated, no target|غير محسوب، لا يوجد هدف
Objectif non renseigné, taux non calculé|No target given, rate not calculated|لا يوجد هدف، النسبة غير محسوبة
Rebut non renseigné|Scrap not filled in|المرفوض غير مذكور
Aucune production déclarée sur cette période.|No production reported for this period.|لا يوجد إنتاج مصرح به في هذه الفترة.
Aucune déclaration sur cette période.|No report for this period.|لا يوجد تصريح في هذه الفترة.
Déclarations|Reports|التصريحات
Arrêts déclarés sur la même période|Stops reported in the same period|التوقفات المصرح بها في نفس الفترة
Aucun arrêt déclaré.|No stop reported.|لا يوجد توقف مصرح به.
Par ligne ou machine|By line or machine|حسب الخط أو الآلة
Par équipe|By team|حسب الفريق
Par poste|By position|حسب المركز
Par article|By item|حسب المنتج
Dernière déclaration ou correction le {a}. Taux : bonnes ÷ prévues, sur les déclarations qui ont un objectif.|Last report or correction on {a}. Rate: good ÷ planned, on reports that have a target.|آخر تصريح أو تصحيح في {a}. النسبة: الجيدة ÷ المبرمجة، في التصريحات التي لها هدف.
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut non renseigné.|{p}% of the target, target known for {n} report of {m}. Scrap not filled in.|{p}% من الهدف، الهدف معروف في {n} تصريح من {m}. المرفوض غير مذكور.
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut non renseigné.|{p}% of the target, target known for {n} reports of {m}. Scrap not filled in.|{p}% من الهدف، الهدف معروف في {n} تصريحات من {m}. المرفوض غير مذكور.
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut {q}, soit {r} %.|{p}% of the target, target known for {n} report of {m}. Scrap {q}, or {r}%.|{p}% من الهدف، الهدف معروف في {n} تصريح من {m}. المرفوض {q}، أي {r}%.
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut {q}, soit {r} %.|{p}% of the target, target known for {n} reports of {m}. Scrap {q}, or {r}%.|{p}% من الهدف، الهدف معروف في {n} تصريحات من {m}. المرفوض {q}، أي {r}%.
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut {q}, soit {r} % ({s} déclaration sur {t}).|{p}% of the target, target known for {n} report of {m}. Scrap {q}, or {r}% ({s} report of {t}).|{p}% من الهدف، الهدف معروف في {n} تصريح من {m}. المرفوض {q}، أي {r}% ({s} تصريح من {t}).
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut {q}, soit {r} % ({s} déclaration sur {t}).|{p}% of the target, target known for {n} reports of {m}. Scrap {q}, or {r}% ({s} report of {t}).|{p}% من الهدف، الهدف معروف في {n} تصريحات من {m}. المرفوض {q}، أي {r}% ({s} تصريح من {t}).
{p} % de l’objectif, objectif connu sur {n} déclarations sur {m}. Rebut {q}, soit {r} % ({s} déclarations sur {t}).|{p}% of the target, target known for {n} reports of {m}. Scrap {q}, or {r}% ({s} reports of {t}).|{p}% من الهدف، الهدف معروف في {n} تصريحات من {m}. المرفوض {q}، أي {r}% ({s} تصريحات من {t}).
{p} % de l’objectif, objectif connu sur {n} déclaration sur {m}. Rebut {q}, soit {r} % ({s} déclarations sur {t}).|{p}% of the target, target known for {n} report of {m}. Scrap {q}, or {r}% ({s} reports of {t}).|{p}% من الهدف، الهدف معروف في {n} تصريح من {m}. المرفوض {q}، أي {r}% ({s} تصريحات من {t}).
{p} % de l’objectif. Rebut {q}, soit {r} % ({s} déclaration sur {t}).|{p}% of the target. Scrap {q}, or {r}% ({s} report of {t}).|{p}% من الهدف. المرفوض {q}، أي {r}% ({s} تصريح من {t}).
{p} % de l’objectif. Rebut {q}, soit {r} % ({s} déclarations sur {t}).|{p}% of the target. Scrap {q}, or {r}% ({s} reports of {t}).|{p}% من الهدف. المرفوض {q}، أي {r}% ({s} تصريحات من {t}).
{p} % de l’objectif. Rebut {q}, soit {r} %.|{p}% of the target. Scrap {q}, or {r}%.|{p}% من الهدف. المرفوض {q}، أي {r}%.
{p} % de l’objectif. Rebut non renseigné.|{p}% of the target. Scrap not filled in.|{p}% من الهدف. المرفوض غير مذكور.
Objectif non renseigné, taux non calculé. Rebut non renseigné.|No target given, rate not calculated. Scrap not filled in.|لا يوجد هدف، النسبة غير محسوبة. المرفوض غير مذكور.
Objectif non renseigné, taux non calculé. Rebut {q}, soit {r} %.|No target given, rate not calculated. Scrap {q}, or {r}%.|لا يوجد هدف، النسبة غير محسوبة. المرفوض {q}، أي {r}%.
{n} min, sur {m} BT : {a}|{n} min, on {m} WO: {a}|{n} دقيقة، في {m} أمر عمل: {a}
Déclaré par|Reported by|صرّح به
Déclaré à la main|Entered by hand|مُدخل يدويا
Déclaré à la main par {a}, {b}|Entered by hand by {a}, {b}|أدخله يدويا {a}، {b}
Importé d’un fichier|Imported from a file|مستورد من ملف
Importé d’un fichier par {a}, {b}|Imported from a file by {a}, {b}|استورده من ملف {a}، {b}
Source|Source|المصدر
Production du {a}, {b}|Production of {a}, {b}|إنتاج {a}، {b}
Annuler la déclaration|Cancel the report|إلغاء التصريح
Annuler cette déclaration ?|Cancel this report?|إلغاء هذا التصريح؟
Déclaration annulée|Report cancelled|أُلغي التصريح
Déclaration annulée. Elle ne compte plus dans les totaux.|Report cancelled. It no longer counts in the totals.|أُلغي التصريح. لم يعد يحسب في المجاميع.
Choisissez la ligne ou la machine|Choose the line or the machine|اختر الخط أو الآلة
Aucune machine précise|No particular machine|دون آلة محددة
Aucune ligne enregistrée. Choisissez une machine, ou demandez à l’administrateur d’ajouter les lignes|No line saved. Choose a machine, or ask the administrator to add the lines|لا يوجد خط مسجل. اختر آلة، أو اطلب من المسؤول إضافة الخطوط
Indiquez la quantité bonne|Give the good quantity|اذكر الكمية الجيدة
Indiquez le jour|Give the day|اذكر اليوم
Choisissez l’équipe|Choose the team|اختر الفريق
Ce jour n’est pas encore arrivé|This day has not come yet|هذا اليوم لم يحن بعد
Unité incorrecte|Wrong unit|وحدة غير صحيحة
Cette machine n’existe plus|This machine no longer exists|هذه الآلة لم تعد موجودة
Cette déclaration est annulée|This report is cancelled|هذا التصريح ملغى
Prévu : laissez vide si l’objectif n’est pas connu|Planned: leave empty if the target is not known|المبرمج: اتركه فارغا إذا كان الهدف غير معروف
{a} : quantité incorrecte|{a}: wrong quantity|{a}: كمية غير صحيحة
Quantité incorrecte|Wrong quantity|كمية غير صحيحة
Déjà déclaré par {a} pour ce jour, cette équipe et cette ligne : corrigez cette déclaration|Already reported by {a} for this day, team and line: correct that report|صرّح به {a} لهذا اليوم والفريق والخط: صحّح ذلك التصريح
Seule la personne qui a déclaré, ou l’administrateur, peut corriger|Only the person who reported, or the administrator, can correct it|وحده من صرّح، أو المسؤول، يمكنه التصحيح
Seule la personne qui a déclaré, ou l’administrateur, peut annuler|Only the person who reported, or the administrator, can cancel it|وحده من صرّح، أو المسؤول، يمكنه الإلغاء
Préparez une liste Excel (.xlsx) ou CSV : une ligne par jour, équipe et ligne (ou machine), les titres des colonnes en haut. Le jour, l’équipe, la ligne ou la machine et la quantité bonne sont obligatoires.|Prepare an Excel (.xlsx) or CSV list: one row per day, team and line (or machine), column titles at the top. The day, the team, the line or machine and the good quantity are required.|حضّر قائمة Excel (.xlsx) أو CSV: سطر لكل يوم وفريق وخط (أو آلة)، وعناوين الأعمدة في الأعلى. اليوم والفريق والخط أو الآلة والكمية الجيدة إجبارية.
Rien n’est enregistré avant votre accord : vous voyez d’abord le résultat.|Nothing is saved before you agree: you see the result first.|لا يُحفظ شيء قبل موافقتك: ترى النتيجة أولا.
Choisir le fichier|Choose the file|اختيار الملف
Choisir un autre fichier|Choose another file|اختيار ملف آخر
Télécharger un modèle|Download a template|تنزيل نموذج
Excel|Excel|Excel
PDF|PDF|PDF
Nouvelles|New|جديدة
À corriger|To correct|للتصحيح
Déjà là, inchangées|Already there, unchanged|موجودة، دون تغيير
Refusées|Refused|مرفوضة
Refusée|Refused|مرفوضة
Colonnes reconnues : {n} sur {m}|Columns recognised: {n} of {m}|الأعمدة المعروفة: {n} من {m}
Pas dans le fichier|Not in the file|غير موجود في الملف
Corriger aussi les déclarations qui existent déjà. L’ancienne valeur reste dans l’historique. Une case vide n’efface rien.|Also correct reports that already exist. The old value stays in the history. An empty cell erases nothing.|صحّح أيضا التصريحات الموجودة. تبقى القيمة القديمة في السجل. الخانة الفارغة لا تمسح شيئا.
Les lignes refusées ne seront pas ajoutées. Corrigez-les dans le fichier, puis recommencez : les autres ne seront pas doublées.|Refused rows will not be added. Correct them in the file, then start again: the others will not be doubled.|لن تضاف الأسطر المرفوضة. صحّحها في الملف ثم أعد: لن تتكرر الأسطر الأخرى.
Ligne {n} du fichier|File row {n}|السطر {n} من الملف
Ligne inconnue : {a}. Demandez à l’administrateur de l’ajouter|Unknown line: {a}. Ask the administrator to add it|خط غير معروف: {a}. اطلب من المسؤول إضافته
Équipe inconnue : {a}|Unknown team: {a}|فريق غير معروف: {a}
Peut-être la même production que la ligne {n} du fichier : même jour, équipe et ligne|Maybe the same production as file row {n}: same day, team and line|ربما نفس إنتاج السطر {n} من الملف: نفس اليوم والفريق والخط
Enregistrer {n} déclarations|Save {n} reports|حفظ {n} تصريحات
Enregistrer {n} déclaration|Save {n} report|حفظ {n} تصريح
Enregistrer {n} déclarations ?|Save {n} reports?|حفظ {n} تصريحات؟
Enregistrer {n} déclaration ?|Save {n} report?|حفظ {n} تصريح؟
{n} déclarations ajoutées, {m} corrigée|{n} reports added, {m} corrected|أضيفت {n} تصريحات، وصُحّح {m}
{n} déclarations ajoutées, {m} corrigées|{n} reports added, {m} corrected|أضيفت {n} تصريحات، وصُحّح {m}
{n} déclarations ajoutées|{n} reports added|أضيفت {n} تصريحات
{n} déclaration ajoutée|{n} report added|أضيف {n} تصريح
{n} déclarations corrigées|{n} reports corrected|صُحّحت {n} تصريحات
{n} déclaration corrigée|{n} report corrected|صُحّح {n} تصريح
Résultat du {a} au {b}|Result from {a} to {b}|النتيجة من {a} إلى {b}
Résultat le {a}|Result on {a}|النتيجة في {a}
Fichier trop grand|File too large|الملف كبير جدا
Fichier abîmé|Damaged file|الملف تالف
Ce fichier est vide|This file is empty|هذا الملف فارغ
Ce fichier ne peut pas être lu|This file cannot be read|لا يمكن قراءة هذا الملف
Choisissez un fichier Excel (.xlsx) ou CSV|Choose an Excel (.xlsx) or CSV file|اختر ملف Excel (.xlsx) أو CSV
Ancien format .xls : dans Excel, enregistrez le fichier en .xlsx|Old .xls format: in Excel, save the file as .xlsx|صيغة .xls قديمة: احفظ الملف في Excel بصيغة .xlsx
Aucune production à enregistrer|No production to save|لا يوجد إنتاج للحفظ
Rien à enregistrer|Nothing to save|لا شيء للحفظ
Faire la passation|Hand over|تسليم الوردية
Transmettre et recevoir|Give and receive|التسليم والاستلام
Nouvelle passation|New handover|تسليم جديد
Équipe qui part|Team leaving|الفريق المغادر
Équipe qui arrive|Team arriving|الفريق القادم
Équipe {a} vers équipe {b}|Team {a} to team {b}|من الفريق {a} إلى الفريق {b}
Rempli automatiquement|Filled in automatically|مملوء تلقائيا
À terminer par l’équipe suivante|To finish by the next team|يكمله الفريق التالي
À terminer|To finish|للإكمال
Sécurité et consignes|Safety and instructions|السلامة والتعليمات
Sécurité|Safety|السلامة
Après l’enregistrement, la passation ne change plus. L’équipe qui arrive la reçoit avec son nom.|After saving, the handover no longer changes. The arriving team receives it with their name.|بعد الحفظ، لا يتغير التسليم. ويستلمه الفريق القادم باسمه.
Enregistrer la passation|Save the handover|حفظ التسليم
Passation enregistrée|Handover saved|حُفظ التسليم
Recevoir la passation|Receive the handover|استلام الوردية
J’ai reçu la passation|I received the handover|استلمت الوردية
J’ai reçu|I received it|استلمت
Passation reçue|Handover received|تم الاستلام
Pas encore reçue|Not received yet|لم تُستلم بعد
À recevoir|To receive|للاستلام
Reçue par|Received by|استلمها
Reçue par {a}|Received by {a}|استلمها {a}
Un agent de l’équipe qui arrive doit la recevoir.|Someone from the arriving team must receive it.|يجب أن يستلمها شخص من الفريق القادم.
Un autre agent doit recevoir cette passation|Another person must receive this handover|يجب أن يستلم شخص آخر هذه الوردية
Déjà reçue par {a}|Already received by {a}|استلمها {a} من قبل
Choisissez l’équipe qui part|Choose the team leaving|اختر الفريق المغادر
Choisissez l’équipe qui arrive|Choose the team arriving|اختر الفريق القادم
L’équipe qui arrive doit être différente|The arriving team must be different|يجب أن يكون الفريق القادم مختلفا
Aucune passation enregistrée.|No handover saved.|لا يوجد تسليم مسجل.
Passation du {a}|Handover of {a}|تسليم {a}
Passation du {a}, {b}|Handover of {a}, {b}|تسليم {a}، {b}
Situation le {a}|Situation on {a}|الوضعية في {a}
Rédigée par|Written by|كتبها
{n} BT ouvert, {m} machine arrêtée|{n} open WO, {m} machine stopped|{n} أمر مفتوح، {m} آلة متوقفة
{n} BT ouverts, {m} machine arrêtée|{n} open WOs, {m} machine stopped|{n} أوامر مفتوحة، {m} آلة متوقفة
{n} BT ouvert, {m} machines arrêtées|{n} open WO, {m} machines stopped|{n} أمر مفتوح، {m} آلات متوقفة
{n} BT ouverts, {m} machines arrêtées|{n} open WOs, {m} machines stopped|{n} أوامر مفتوحة، {m} آلات متوقفة
{n} machine arrêtée, {m} en marche limitée|{n} machine stopped, {m} running with limits|{n} آلة متوقفة، {m} تعمل بحدود
{n} machines arrêtées, {m} en marche limitée|{n} machines stopped, {m} running with limits|{n} آلات متوقفة، {m} تعمل بحدود
{n} machine arrêtée|{n} machine stopped|{n} آلة متوقفة
{n} machines arrêtées|{n} machines stopped|{n} آلات متوقفة
{n} en marche limitée|{n} running with limits|{n} تعمل بحدود
Aucune machine arrêtée ou limitée|No machine stopped or limited|لا توجد آلة متوقفة أو محدودة
Aucun BT ouvert|No open work order|لا يوجد أمر عمل مفتوح
Aucun BT clôturé ces {n} dernières heures|No work order closed in the last {n} hours|لم يُغلق أي أمر عمل في آخر {n} ساعة
{n} BT clôturés ces {m} dernières heures|{n} WOs closed in the last {m} hours|أُغلقت {n} أوامر عمل في آخر {m} ساعة
{n} BT clôturé ces {m} dernières heures|{n} WO closed in the last {m} hours|أُغلق {n} أمر عمل في آخر {m} ساعة
Aucun préventif à faire|No preventive work to do|لا توجد صيانة وقائية
{n} préventifs à faire|{n} preventive jobs to do|{n} أعمال وقائية للإنجاز
{n} préventif à faire|{n} preventive job to do|{n} عمل وقائي للإنجاز
Aucune production déclarée pour cette équipe aujourd’hui|No production reported for this team today|لا يوجد إنتاج مصرح به لهذا الفريق اليوم
Production déclarée de l’équipe : {a}|Production reported by the team: {a}|إنتاج الفريق المصرح به: {a}
priorité {a}|priority {a}|الأولوية {a}
personne désignée|no one assigned|لا أحد معين
Déclarer une non-conformité|Report a non-conformity|التصريح بعدم مطابقة
Non-conformité|Non-conformity|عدم مطابقة
Non-conformités et contrôles|Non-conformities and checks|عدم المطابقة والمراقبة
Non-conformités de ce BT|Non-conformities of this work order|حالات عدم المطابقة لهذا الأمر
Non-conformité déclarée|Non-conformity reported|تم التصريح بعدم المطابقة
Faire un contrôle|Do a check|إجراء مراقبة
Contrôles|Checks|المراقبات
Contrôle|Check|المراقبة
Contrôle qualité|Quality check|مراقبة الجودة
Contrôle visuel|Visual check|مراقبة بصرية
Contrôle enregistré|Check saved|حُفظت المراقبة
Enregistrer le contrôle|Save the check|حفظ المراقبة
Autre contrôle|Other check|مراقبة أخرى
Validation première pièce|First piece approval|المصادقة على أول قطعة
Contrôle après intervention|Check after repair|مراقبة بعد التدخل
Échantillonnage|Sampling|أخذ عينات
Lots bloqués|Blocked batches|دفعات محجوزة
Lots suspects|Suspect batches|دفعات مشكوك فيها
Actions en retard|Late actions|إجراءات متأخرة
Action en retard|Late action|إجراء متأخر
Numéro, lot, article, ligne…|Number, batch, item, line…|الرقم، الدفعة، المنتج، الخط…
Aucune non-conformité ouverte.|No open non-conformity.|لا توجد حالة عدم مطابقة مفتوحة.
Aucune non-conformité terminée.|No finished non-conformity.|لا توجد حالة عدم مطابقة منتهية.
Aucun contrôle enregistré.|No check saved.|لا توجد مراقبة مسجلة.
Défauts les plus déclarés|Most reported defects|العيوب الأكثر تصريحا
Compté sur les non-conformités déclarées. Le nombre de pièces contrôlées n’est pas connu : aucun taux n’est calculé.|Counted on reported non-conformities. The number of pieces checked is not known: no rate is calculated.|محسوب على حالات عدم المطابقة المصرح بها. عدد القطع المراقبة غير معروف: لا تُحسب أي نسبة.
Liée au BT {a}|Linked to WO {a}|مرتبطة بأمر العمل {a}
Lié au BT {a}|Linked to WO {a}|مرتبط بأمر العمل {a}
Défaut|Defect|العيب
Que constate-t-on ?|What do you see?|ماذا تلاحظ؟
Choisir l’article|Choose the item|اختر المنتج
Aucun article précis|No particular item|دون منتج محدد
Lot|Batch|الدفعة
Numéro de lot|Batch number|رقم الدفعة
Lot {a}|Batch {a}|الدفعة {a}
Lot bloqué|Batch blocked|دفعة محجوزة
Lot suspect|Batch suspect|دفعة مشكوك فيها
Lot libéré|Batch released|دفعة محررة
Lot à retoucher|Batch to rework|دفعة لإعادة العمل
Lot rebuté|Batch scrapped|دفعة مرفوضة
Suspect|Suspect|مشكوك فيها
Bloqué|Blocked|محجوزة
Libéré|Released|محررة
À retoucher|To rework|لإعادة العمل
Rebuté|Scrapped|مرفوضة
Lot {a} bloqué.|Batch {a} blocked.|الدفعة {a} محجوزة.
Lot {a} suspect.|Batch {a} suspect.|الدفعة {a} مشكوك فيها.
: Lot {a} : bloqué|: Batch {a}: blocked|: الدفعة {a}: محجوزة
: Lot {a} : suspect|: Batch {a}: suspect|: الدفعة {a}: مشكوك فيها
Ne pas utiliser ni livrer avant la décision.|Do not use or deliver before the decision.|لا تستعمل ولا تسلّم قبل القرار.
À isoler en attendant la décision.|Keep apart until the decision.|تُعزل في انتظار القرار.
Bloquer ce lot tout de suite|Block this batch now|حجز هذه الدفعة الآن
Sans cette case, le lot est noté « suspect ». Seule une personne autorisée peut le libérer.|Without this box, the batch is marked “suspect”. Only an authorised person can release it.|دون هذه الخانة، تُسجل الدفعة « مشكوك فيها ». وحده شخص مخوّل يمكنه تحريرها.
Seule une personne autorisée peut libérer le lot.|Only an authorised person can release the batch.|وحده شخص مخوّل يمكنه تحرير الدفعة.
Quantité concernée|Quantity concerned|الكمية المعنية
Fait tout de suite|Done right away|ما أُنجز فورا
Action immédiate|Immediate action|إجراء فوري
Actions|Actions|الإجراءات
Aucune action.|No action.|لا يوجد إجراء.
Mes actions qualité|My quality actions|إجراءاتي في الجودة
Chercher la cause|Look for the cause|البحث عن السبب
Pas encore trouvée|Not found yet|لم يُعثر عليه بعد
Avant de clôturer : {a}|Before closing: {a}|قبل الإغلاق: {a}
Décider du lot|Decide on the batch|القرار بشأن الدفعة
Bloquer le lot|Block the batch|حجز الدفعة
Bloquer|Block|حجز
Libérer|Release|تحرير
Envoyer en retouche|Send to rework|إرسال لإعادة العمل
Mettre au rebut|Scrap|رفض نهائي
Raison de la décision|Reason for the decision|سبب القرار
Indiquez la raison de la décision|Give the reason for the decision|اذكر سبب القرار
Décision enregistrée|Decision saved|حُفظ القرار
On cherche ce qui, dans la méthode, la machine ou la matière, a permis le défaut. Pas un coupable.|We look for what, in the method, the machine or the material, allowed the defect. Not for someone to blame.|نبحث عما سمح بالعيب في الطريقة أو الآلة أو المادة. لا نبحث عن مذنب.
Pourquoi {n} ?|Why {n}?|لماذا {n}؟
Pourquoi ?|Why?|لماذا؟
Cause retenue|Cause kept|السبب المعتمد
Ajouter une action|Add an action|إضافة إجراء
Corrective|Corrective|تصحيحي
Préventive|Preventive|وقائي
Corrective : supprimer la cause|Corrective: remove the cause|تصحيحي: إزالة السبب
Préventive : éviter ailleurs|Preventive: avoid it elsewhere|وقائي: تجنبه في مكان آخر
Action|Action|الإجراء
Responsable|Person in charge|المسؤول عن التنفيذ
Choisir une personne|Choose a person|اختر شخصا
Pour le|Due on|قبل
pour le {a}|due on {a}|قبل {a}
en retard|late|متأخر
Faite le {a}|Done on {a}|أُنجز في {a}
Fait|Done|تم
Action ajoutée|Action added|أضيف الإجراء
Action faite|Action done|أُنجز الإجراء
Action retirée|Action removed|أُزيل الإجراء
Retirer cette action ?|Remove this action?|إزالة هذا الإجراء؟
Vérifier l’efficacité|Check that it worked|التحقق من الفعالية
Les actions ont-elles réglé le problème ?|Did the actions solve the problem?|هل حلت الإجراءات المشكلة؟
Oui, efficace|Yes, it worked|نعم، فعّالة
Non, à reprendre|No, start again|لا، يجب الإعادة
Efficace|It worked|فعّالة
Pas efficace|Did not work|غير فعّالة
Efficacité vérifiée|Checked, it worked|تم التحقق من الفعالية
Action pas efficace|The action did not work|الإجراء غير فعّال
Ce qui a été vérifié|What was checked|ما تم التحقق منه
Indiquez ce qui a été vérifié|Write what was checked|اذكر ما تم التحقق منه
Vérification enregistrée|Check saved|حُفظ التحقق
Conclusion|Conclusion|الخلاصة
Écrivez une conclusion|Write a conclusion|اكتب خلاصة
Clôturée le {a}|Closed on {a}|أُغلقت في {a}
Non-conformité clôturée|Non-conformity closed|أُغلقت حالة عدم المطابقة
Annuler cette fiche|Cancel this record|إلغاء هذه البطاقة
Annuler cette fiche ?|Cancel this record?|إلغاء هذه البطاقة؟
Annuler la fiche|Cancel the record|إلغاء البطاقة
Fiche annulée|Record cancelled|أُلغيت البطاقة
Rouvrir|Reopen|إعادة فتح
Rouvrir cette fiche ?|Reopen this record?|إعادة فتح هذه البطاقة؟
Fiche rouverte|Record reopened|أُعيد فتح البطاقة
Fiche corrigée|Record corrected|صُحّحت البطاقة
Cette fiche ne peut plus être corrigée.|This record can no longer be corrected.|لا يمكن تصحيح هذه البطاقة.
Sera noté sur la fiche : {a}|Will be written on the record: {a}|سيُكتب في البطاقة: {a}
Conforme|Conforming|مطابق
Non conforme|Not conforming|غير مطابق
Visuel|Visual|بصري
Mesures|Measurements|القياسات
Mesure|Measurement|القياس
Aucune mesure.|No measurement.|لا يوجد قياس.
Dans les limites|Within limits|ضمن الحدود
Hors limites|Out of limits|خارج الحدود
Non mesuré : {a}|Not measured: {a}|لم يُقس: {a}
Une mesure laissée vide est notée « non mesurée ».|A measurement left empty is marked “not measured”.|القياس المتروك فارغا يُسجل « لم يُقس ».
Après l’enregistrement, un contrôle ne change plus.|After saving, a check no longer changes.|بعد الحفظ، لا تتغير المراقبة.
Aucune limite enregistrée. L’administrateur les ajoute à partir des documents de l’entreprise. Le contrôle visuel reste possible.|No limit saved. The administrator adds them from company documents. The visual check is still possible.|لا توجد حدود مسجلة. يضيفها المسؤول من وثائق المؤسسة. تبقى المراقبة البصرية ممكنة.
Aucune limite enregistrée pour cet article. L’administrateur les ajoute à partir des documents de l’entreprise. Le contrôle visuel reste possible.|No limit saved for this item. The administrator adds them from company documents. The visual check is still possible.|لا توجد حدود مسجلة لهذا المنتج. يضيفها المسؤول من وثائق المؤسسة. تبقى المراقبة البصرية ممكنة.
Déclarer la non-conformité|Report the non-conformity|التصريح بعدم المطابقة
Contrôle d’origine|Original check|المراقبة الأصلية
Fait par|Done by|أنجزه
Choisissez le défaut|Choose the defect|اختر العيب
Décrivez le défaut|Describe the defect|صف العيب
Indiquez la ligne, la machine ou l’article|Give the line, the machine or the item|اذكر الخط أو الآلة أو المنتج
Quantité concernée : laissez vide si elle n’est pas connue|Quantity concerned: leave empty if not known|الكمية المعنية: اتركها فارغة إذا كانت غير معروفة
Indiquez le lot à bloquer|Give the batch to block|اذكر الدفعة المراد حجزها
Contrôle visuel : conforme ou non conforme ?|Visual check: conforming or not?|المراقبة البصرية: مطابق أم غير مطابق؟
Décrivez ce qui n’est pas conforme|Describe what is not conforming|صف ما هو غير مطابق
Choisissez le contrôle|Choose the check|اختر المراقبة
Mesure incorrecte : {a}|Wrong measurement: {a}|قياس غير صحيح: {a}
Décrivez l’action|Describe the action|صف الإجراء
Choisissez le responsable de l’action|Choose the person in charge of the action|اختر المسؤول عن الإجراء
Indiquez la date de l’action|Give the date of the action|اذكر تاريخ الإجراء
Terminez d’abord les actions|Finish the actions first|أكمل الإجراءات أولا
Aucune action à vérifier|No action to check|لا يوجد إجراء للتحقق
Cette action est déjà faite|This action is already done|هذا الإجراء منجز
Indiquez d’abord le numéro du lot|Give the batch number first|اذكر رقم الدفعة أولا
Seule la personne qui a déclaré, ou la personne qui décide des lots, peut corriger|Only the person who reported, or the person who decides on batches, can correct it|وحده من صرّح، أو من يقرر بشأن الدفعات، يمكنه التصحيح
Seule la personne qui a déclaré, ou la personne qui décide des lots, peut annuler|Only the person who reported, or the person who decides on batches, can cancel it|وحده من صرّح، أو من يقرر بشأن الدفعات، يمكنه الإلغاء
Procédures, schémas, solutions|Procedures, diagrams, solutions|إجراءات، مخططات، حلول
Procédures, schémas et solutions validées.|Approved procedures, diagrams and solutions.|إجراءات ومخططات وحلول مصادق عليها.
Chercher un document|Search for a document|البحث عن وثيقة
Machine, panne, code erreur, mot-clé…|Machine, breakdown, error code, keyword…|آلة، عطل، رمز خطأ، كلمة…
Proposer un document|Suggest a document|اقتراح وثيقة
Ajouter un document|Add a document|إضافة وثيقة
Nouveau document|New document|وثيقة جديدة
Modifier le document|Edit the document|تعديل الوثيقة
Garder la solution|Keep the solution|حفظ الحل
Documents utiles|Useful documents|وثائق مفيدة
Proposé : {a}|Suggested: {a}|مقترح: {a}
Genre|Kind|النوع
Aucun document pour le moment.|No document yet.|لا توجد وثائق بعد.
Aucun document ne correspond.|No document matches.|لا توجد وثيقة مطابقة.
Rien dans cette liste.|Nothing in this list.|لا شيء في هذه القائمة.
La recherche lit le titre, les mots-clés, les machines et le texte des fiches. Elle ne lit pas l’intérieur des PDF.|The search reads the title, the keywords, the machines and the text of the records. It does not read inside PDFs.|يشمل البحث العنوان والكلمات والآلات ونص البطاقات. ولا يقرأ داخل ملفات PDF.
Ce document n’est pas disponible.|This document is not available.|هذه الوثيقة غير متاحة.
Ce document ne peut pas être modifié.|This document cannot be edited.|لا يمكن تعديل هذه الوثيقة.
Validé|Approved|مصادق عليه
Validés|Approved|مصادق عليها
À valider|To approve|للمصادقة
À valider ({n})|To approve ({n})|للمصادقة ({n})
À valider.|To approve.|للمصادقة.
À corriger.|To correct.|للتصحيح.
Archivé|Archived|مؤرشف
Archivé.|Archived.|مؤرشف.
Archivés|Archived|مؤرشفة
: À valider|: To approve|: للمصادقة
: Validé|: Approved|: مصادق عليه
Les autres ne voient pas encore cette fiche.|The others do not see this record yet.|لا يرى الآخرون هذه البطاقة بعد.
Cette fiche n’est plus utilisée.|This record is no longer used.|لم تعد هذه البطاقة مستعملة.
Validé par|Approved by|صادق عليه
Ajouté par|Added by|أضافه
Version|Version|الإصدار
Famille|Family|العائلة
Famille de machines|Machine family|عائلة الآلات
Pannes|Breakdowns|الأعطال
Mots-clés|Keywords|كلمات البحث
Mots-clés, codes erreur|Keywords, error codes|كلمات البحث، رموز الخطأ
Accès|Access|الوصول
Accès réservé|Restricted access|وصول محدود
Accès réservé à|Access restricted to|الوصول محدود لـ
Réservé : {a}|Restricted: {a}|محدود: {a}
Tous les comptes|All accounts|كل الحسابات
Avec un accès réservé, seuls ces services, l’auteur et les personnes qui valident voient la fiche et ses PDF.|With restricted access, only these departments, the author and the people who approve see the record and its PDFs.|عند تحديد الوصول، لا يرى البطاقة وملفاتها إلا هذه الأقسام وصاحبها ومن يصادق عليها.
Service, famille, accès|Department, family, access|القسم، العائلة، الوصول
Titre|Title|العنوان
Texte|Text|النص
Fichiers PDF|PDF files|ملفات PDF
Choisir un PDF|Choose a PDF|اختيار ملف PDF
{n} Mo au plus par fichier. Ajoutez seulement des documents que l’usine autorise.|{n} MB at most per file. Only add documents the factory allows.|{n} ميغابايت كحد أقصى لكل ملف. أضف فقط الوثائق التي يسمح بها المصنع.
{n} Ko|{n} KB|{n} ك.ب
{n} Mo|{n} MB|{n} م.ب
PDF, {a}|PDF, {a}|PDF، {a}
Choisir les machines|Choose the machines|اختر الآلات
Choisir les pannes|Choose the breakdowns|اختر الأعطال
Types de panne|Types of breakdown|أنواع الأعطال
Envoyer pour validation|Send for approval|إرسال للمصادقة
Envoyé pour validation|Sent for approval|أُرسل للمصادقة
Enregistrer et valider|Save and approve|حفظ ومصادقة
Document enregistré|Document saved|حُفظت الوثيقة
Document validé|Document approved|تمت المصادقة على الوثيقة
Ce qu’il faut corriger|What must be corrected|ما يجب تصحيحه
Dites ce qu’il faut corriger|Say what must be corrected|اذكر ما يجب تصحيحه
Envoyé à l’auteur|Sent to the author|أُرسل إلى صاحب الوثيقة
Archiver|Archive|أرشفة
Archiver ce document ?|Archive this document?|أرشفة هذه الوثيقة؟
Document archivé|Document archived|أُرشفت الوثيقة
Remettre à valider|Send back for approval|إعادة للمصادقة
Document à valider|Document to approve|وثيقة للمصادقة
Préparé à partir du BT {a}. Relisez et corrigez avant d’enregistrer.|Prepared from WO {a}. Read and correct before saving.|أُعدّت من أمر العمل {a}. راجع وصحّح قبل الحفظ.
Ce PDF dépasse 5 Mo|This PDF is over 5 MB|يتجاوز هذا الملف 5 ميغابايت
Ce fichier n’est pas un PDF|This file is not a PDF|هذا الملف ليس PDF
PDF pas encore sur cet appareil : ouvrez-le une fois avec le réseau|PDF not on this device yet: open it once with the network|الملف غير موجود على هذا الجهاز: افتحه مرة مع الشبكة
PDF pas encore disponible : la personne qui l’a ajouté doit être en ligne|PDF not available yet: the person who added it must be online|الملف غير متاح بعد: يجب أن يكون من أضافه متصلا
Donnez un titre|Give a title|ضع عنوانا
Choisissez le genre de document|Choose the kind of document|اختر نوع الوثيقة
Ajoutez un texte, une photo ou un fichier|Add a text, a photo or a file|أضف نصا أو صورة أو ملفا
Texte trop long|Text too long|النص طويل جدا
Un document validé est corrigé par une personne autorisée|An approved document is corrected by an authorised person|الوثيقة المصادق عليها يصححها شخص مخوّل
Procédure|Procedure|إجراء عمل
Instruction|Instruction|تعليمات
Gamme|Work routing|مسار العمل
Fiche de réglage|Setting sheet|بطاقة ضبط
Fiche de sécurité|Safety sheet|بطاقة سلامة
Manuel machine|Machine manual|دليل الآلة
Notice|Leaflet|نشرة
Schéma électrique|Electrical diagram|مخطط كهربائي
Schéma pneumatique|Pneumatic diagram|مخطط هوائي
Schéma mécanique|Mechanical diagram|مخطط ميكانيكي
Documentation fabricant|Manufacturer documentation|وثائق الصانع
Solution|Solution|حل
Leçon apprise|Lesson learned|درس مستفاد
Écrire à un service|Write to a department|مراسلة قسم
Écrire à un autre service|Write to another department|مراسلة قسم آخر
Répondre|Reply|رد
Votre réponse|Your reply|ردك
Message|Message|الرسالة
Message envoyé|Message sent|أُرسلت الرسالة
Réponse envoyée|Reply sent|أُرسل الرد
À lire|To read|للقراءة
{n} à lire|{n} to read|{n} للقراءة
Transmise au chef|Passed to the manager|أُحيلت إلى الرئيس
Transmettre au chef|Pass to the manager|إحالة إلى الرئيس
Transmettre|Pass on|إحالة
Transmise au chef par {a} : {b}|Passed to the manager by {a}: {b}|أحالها إلى الرئيس {a}: {b}
Conversation|Conversation|محادثة
Terminer la conversation|End the conversation|إنهاء المحادثة
Conversation terminée|Conversation ended|انتهت المحادثة
Conversation rouverte|Conversation reopened|أُعيد فتح المحادثة
Cette conversation est terminée|This conversation is over|انتهت هذه المحادثة
Cette conversation n’est pas disponible|This conversation is not available|هذه المحادثة غير متاحة
Cette conversation n’est pas disponible.|This conversation is not available.|هذه المحادثة غير متاحة.
Cette conversation est terminée ou n’est pas disponible.|This conversation is over or not available.|هذه المحادثة منتهية أو غير متاحة.
Aucune conversation en cours.|No conversation in progress.|لا توجد محادثة جارية.
Aucune conversation terminée.|No finished conversation.|لا توجد محادثة منتهية.
Chercher une conversation|Search for a conversation|البحث عن محادثة
Sujet, service, BT…|Subject, department, WO…|الموضوع، القسم، أمر العمل…
Sujet|Subject|الموضوع
De la part du service {a}|From the {a} department|من قسم {a}
À quel service ?|To which department?|إلى أي قسم؟
{a} vers {b}|{a} to {b}|من {a} إلى {b}
Demande d’information|Request for information|طلب معلومات
Demande d’assistance|Request for assistance|طلب دعم
Demande de réunion technique|Request for a technical meeting|طلب اجتماع تقني
Demande de validation|Request for approval|طلب مصادقة
Information à transmettre|Information to pass on|معلومة للإبلاغ
Date proposée|Proposed date|التاريخ المقترح
Réunion proposée le {a}|Meeting proposed on {a}|اجتماع مقترح في {a}
Lié à|Linked to|مرتبط بـ
Un BT ou une machine|A work order or a machine|أمر عمل أو آلة
Rien de précis|Nothing in particular|لا شيء محدد
Prévenir quelqu’un|Tell someone|إعلام شخص
Prévenir|Tell|إعلام
J’ai vu|Seen|اطلعت
Noté|Noted|سُجّل
« J’ai vu » : {a}|Seen by: {a}|اطلع عليها: {a}
Accepter|Accept|قبول
Accepté|Accepted|مقبول
Accepté.|Accepted.|مقبول.
Refuser|Refuse|رفض
Refusé|Refused|مرفوض
Accepté par {a}|Accepted by {a}|قبله {a}
Refusé par {a}|Refused by {a}|رفضه {a}
Raison|Reason|السبب
Dites pourquoi|Say why|اذكر السبب
Votre compte n’a pas de service. L’administrateur doit l’indiquer pour que vous puissiez écrire.|Your account has no department. The administrator must set it so that you can write.|حسابك دون قسم. يجب أن يحدده المسؤول لتتمكن من الكتابة.
Votre compte n’a pas de service. Demandez à l’administrateur de l’indiquer.|Your account has no department. Ask the administrator to set it.|حسابك دون قسم. اطلب من المسؤول تحديده.
Services de l’usine|Departments of the factory|أقسام المصنع
Demandez à l’administrateur d’ajouter les services.|Ask the administrator to add the departments.|اطلب من المسؤول إضافة الأقسام.
Choisissez le service|Choose the department|اختر القسم
Choisissez le genre de demande|Choose the kind of request|اختر نوع الطلب
Indiquez le sujet|Give the subject|اذكر الموضوع
Écrivez votre message|Write your message|اكتب رسالتك
La date proposée est passée|The proposed date is past|التاريخ المقترح مضى
Une autre personne doit valider|Another person must approve|يجب أن يصادق شخص آخر
Le chef est déjà prévenu|The manager has already been told|تم إعلام الرئيس من قبل
Maintenance|Maintenance|الصيانة
Méthode|Methods|الطرق
Logistique|Logistics|اللوجستيك
Magasin|Store|المخزن
Industrialisation|Industrialisation|التصنيع
HSE|HSE|الصحة والسلامة والبيئة
Ressources humaines|Human resources|الموارد البشرية
Direction|Management|الإدارة
Informatique industrielle|Industrial IT|الإعلامية الصناعية
ligne {a}|line {a}|الخط {a}
Ligne {a}|Line {a}|الخط {a}
article {a}|item {a}|المنتج {a}
par {a}|by {a}|من طرف {a}
même machine|same machine|نفس الآلة
même famille|same family|نفس العائلة
même type de panne|same type of breakdown|نفس نوع العطل
{a} à {b}|{a} to {b}|من {a} إلى {b}
min {a}, max {b}|min {a}, max {b}|الأدنى {a}، الأقصى {b}
Aperçu : données d’essai, pas la production|Preview: test data, not production|معاينة: بيانات تجربة، ليست الإنتاج
{n} min|{n} min|{n} دقيقة
{n} h {m}|{n} h {m}|{n} س {m}
{n} j {m} h|{n} d {m} h|{n} ي {m} س
{n} jours|{n} days|{n} أيام
{n} pièces|{n} pieces|{n} قطع
{n} pièce|{n} piece|{n} قطعة
: oui|: yes|: نعم
: zone|: zone|: المنطقة
: fausse alerte|: false alert|: إنذار خاطئ
Prévisualisation : rien n’est enregistré|Preview: nothing is saved|معاينة: لا يُحفظ شيء
Désactiver ({a})|Turn off ({a})|تعطيل ({a})
Erreur|Error|خطأ
Hauteur de sertissage hors tolérance|Crimp height out of tolerance|ارتفاع الكبس خارج الحدود
Poinçon usé|Worn punch|سنبك متآكل
Applicateur encrassé|Dirty applicator|أداة الكبس متسخة
Couteaux de dénudage usés|Worn stripping blades|سكاكين التعرية متآكلة
Capteur en panne|Faulty sensor|مستشعر معطل
Câble coincé|Cable stuck|كابل عالق
Fuite d’air|Air leak|تسرب هواء
Pièce cassée|Broken part|قطعة مكسورة
Panne électrique|Electrical breakdown|عطل كهربائي
Erreur logiciel|Software error|خطأ في البرنامج
Réglage|Adjustment|ضبط
Défaut électrique|Electrical fault|خلل كهربائي
Changement gabarit|Template change|تغيير القالب
Problème réseau|Network problem|مشكل في الشبكة
Problème afficheur|Display problem|مشكل في الشاشة
Problème continuité|Continuity problem|مشكل في الاستمرارية
Problème étiquette|Label problem|مشكل في الملصق
Problème vissage|Screwing problem|مشكل في الشد
Coupure courant|Power cut|انقطاع التيار
Coupure d’air (compresseur)|Air cut (compressor)|انقطاع الهواء (الضاغط)
Défaut de contact|Contact fault|خلل في التماس
Défaut de sertissage (coupe câble)|Crimping fault (cable cut)|خلل في الكبس (قطع الكابل)
Remplacé|Replaced|تم الاستبدال
Réglé|Adjusted|تم الضبط
Nettoyé|Cleaned|تم التنظيف
Graissé|Greased|تم التشحيم
Réparé|Repaired|تم الإصلاح
Débloqué|Unblocked|تم تحريره
Redémarré|Restarted|أُعيد التشغيل
Changement vérin|Cylinder change|تغيير الأسطوانة
Calibrage pistolet|Gun calibration|معايرة المسدس
Changement bobine|Coil change|تغيير البكرة
Changement capteur|Sensor change|تغيير المستشعر
Changement de pièce défectueuse|Faulty part changed|تغيير قطعة معيبة
Changement de référence|Reference change|تغيير المرجع
Changement des plateaux|Plates change|تغيير الصواني
Changement guide|Guide change|تغيير الموجه
Changement lame|Blade change|تغيير الشفرة
Changement lovage|Coiling change|تغيير اللف
Changement pin|Pin change|تغيير الإبرة
Changement planchette|Board change|تغيير اللوحة
Changement Poka yoké|Poka-yoke change|تغيير Poka yoké
Changement posage|Fixture change|تغيير المثبت
Changement résistance|Resistor change|تغيير المقاومة
Changement sonotrode|Sonotrode change|تغيير Sonotrode
Changement tapis|Belt change|تغيير السير
Contrôle de l’état des lames de coupe|Check of the cutting blades|مراقبة حالة شفرات القطع
Déblocage soft|Software unlock|تحرير البرنامج
Déblocage mécanisme|Mechanism unblocked|تحرير الآلية
Demande électrolyte|Electrolyte request|طلب إلكتروليت
Démarrage du cycle d’apprentissage|Learning cycle started|بدء دورة التعلم
Entretien : nettoyage|Maintenance: cleaning|صيانة: تنظيف
Entretien complet : changement filtres et ajustement paramètres|Full maintenance: filters changed and settings adjusted|صيانة كاملة: تغيير المرشحات وضبط الإعدادات
Entretien mensuel|Monthly maintenance|صيانة شهرية
Fixation posage|Fixture fastened|تثبيت المثبت
Lubrification|Lubrication|تزييت
Manque capteur|Sensor missing|مستشعر ناقص
Mise à jour PC|PC update|تحديث الحاسوب
Nettoyage circuit encre|Ink circuit cleaned|تنظيف دائرة الحبر
Paramétrage|Settings|إعداد
Paramétrage SLE|SLE settings|إعداد SLE
Positionnement du pin|Pin positioning|ضبط موضع الإبرة
Positionnement de lame|Blade positioning|ضبط موضع الشفرة
Positionnement du capteur|Sensor positioning|ضبط موضع المستشعر
Positionnement du Poka yoké|Poka-yoke positioning|ضبط موضع Poka yoké
Positionnement du posage|Fixture positioning|ضبط موضع المثبت
Redémarrage machine|Machine restart|إعادة تشغيل الآلة
Redémarrage PC|PC restart|إعادة تشغيل الحاسوب
Réglage électrique|Electrical adjustment|ضبط كهربائي
Réglage électromécanique|Electromechanical adjustment|ضبط كهروميكانيكي
Réglage hydraulique|Hydraulic adjustment|ضبط هيدروليكي
Réglage mécanique|Mechanical adjustment|ضبط ميكانيكي
Réglage pneumatique|Pneumatic adjustment|ضبط هوائي
Réglage Poka yoké|Poka-yoke adjustment|ضبط Poka yoké
Réglage pression|Pressure adjustment|ضبط الضغط
Réparation électrique|Electrical repair|إصلاح كهربائي
Réparation électronique|Electronic repair|إصلاح إلكتروني
Réparation hydraulique|Hydraulic repair|إصلاح هيدروليكي
Réparation mécanique|Mechanical repair|إصلاح ميكانيكي
Réparation pneumatique|Pneumatic repair|إصلاح هوائي
Soft|Software|البرنامج
Validation vissage|Screwing approved|المصادقة على الشد
Test électrique|Electrical test|اختبار كهربائي
Presses de sertissage|Crimping presses|مكابس الكبس
Enrubannage|Taping|لف الشريط
Convoyeurs|Conveyors|الناقلات
Postes et planches|Stations and boards|المراكز والألواح
Impression et marquage|Printing and marking|الطباعة والوسم
Armoires électriques|Electrical cabinets|الخزائن الكهربائية
Air comprimé|Compressed air|الهواء المضغوط
Climatisation|Air conditioning|التكييف
Chariots élévateurs|Forklifts|الرافعات الشوكية
Usure|Wear|التآكل
Sertissage|Crimping|الكبس
Hauteur de sertissage|Crimp height|ارتفاع الكبس
Largeur de sertissage|Crimp width|عرض الكبس
Force de traction|Pull force|قوة الشد
Câble|Cable|الكابل
Cosse|Terminal|الطرفية
Coupe|Cutting|القطع
Dénudage|Stripping|التعرية
Soudure ultrasonique|Ultrasonic welding|اللحام بالموجات فوق الصوتية
Positionnement|Positioning|الموضع
Connecteur|Connector|الموصل
Dimension|Dimension|الأبعاد
Électrique|Electrical|كهربائي
Vision|Vision|الرؤية
Traçabilité|Traceability|التتبع
Matière|Material|المادة
Personnel et formation|People and training|الأشخاص والتكوين
Environnement|Environment|البيئة
Mesure et réglage|Measurement and adjustment|القياس والضبط
Lieu|Place|المكان
Arrêt de la machine|Machine stop|توقف الآلة
passage numéro {n}|entry number {n}|المرة رقم {n}
Terminer|Finish|إنهاء
Terminer ?|Finish?|إنهاء؟
Danger pour les personnes (priorité A)|Danger for people (priority A)|خطر على الأشخاص (الأولوية A)
Identifiant :|User name:|اسم المستخدم:
Mot de passe :|Password:|كلمة المرور:
Déclarer et corriger|Report and correct|التصريح والتصحيح
Enregistré|Saved|تم الحفظ
Connexion…|Connecting…|جارٍ الاتصال…
Équipements|Machines|الآلات
Site {n}|Site {n}|الموقع {n}
Les noms, les messages, les valeurs ajoutées par l’usine et les fichiers PDF ne sont pas traduits.|Names, messages, values added by the factory and PDF files are not translated.|لا تُترجم الأسماء والرسائل والقيم التي يضيفها المصنع وملفات PDF.
Essais non terminés|Unfinished tests|اختبارات غير منتهية
décider du lot {a}|decide on batch {a}|البت في الدفعة {a}
terminer {n} actions|finish {n} actions|إنهاء {n} إجراءات
terminer une action|finish one action|إنهاء إجراء
refaire la vérification|do the check again|إعادة التحقق
l’action n’a pas été efficace|the action did not work|لم يكن الإجراء فعالا
`;
const LANGS=[['fr','Français'],['ar','العربية'],['en','English']];
let LG='fr';
const lgOn=()=>LG!=='fr'&&(!me||agentOn())?LG:'fr';
const TR=(()=>{
 /* {n}, {m}, {o}… : nombres. {a}, {b}, {c} : textes. */
 const rows=WORDS.trim().split('\n').map(l=>l.split('|')),X=new Map(),R=[],esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
 rows.forEach(r=>{if(r[0].indexOf('{')<0){X.set(r[0],r);return}const K=[];const re=esc(r[0]).replace(/\{(\w)\}/g,(z,k)=>{K.push(k);return 'abc'.indexOf(k)>=0?'([^]+?)':'([\\d.,\\s]+?)'});R.push({re:new RegExp('^'+re+'$'),K,r,w:r[0].replace(/\{\w\}/g,'').length-('abc'.split('').filter(k=>r[0].indexOf('{'+k+'}')>=0).length)*2})});
 R.sort((a,b)=>b.w-a.w);
 const iso=(s,l)=>l==='ar'&&/[A-Za-zÀ-ÿ\d]/.test(s)?'\u2068'+s+'\u2069':s;
 const one=(s,l,deep)=>{const c=l==='en'?1:2,x=X.get(s);if(x)return x[c];if(deep>3)return null;
  for(const t of R){const m=t.re.exec(s);if(!m||/^[:,]/.test(m[1]||''))continue;const v={};t.K.forEach((k,i)=>{const q=m[i+1];v[k]='abc'.indexOf(k)>=0?part(q,l,deep+1):q.trim()});return t.r[c].replace(/\{(\w)\}/g,(z,k)=>v[k])}
  const m=/^([^:]{2,60}?) : ([^]+)$/.exec(s),k=m&&X.get(m[1]);if(k)return k[c]+': '+part(m[2],l,deep+1);if(/[^.]\.$/.test(s)){const y=one(s.slice(0,-1),l,deep+1);return y===null?null:y+'.'}return null};
 const part=(s,l,deep)=>{if(lgOwn(s,1))return iso(s,l);const t=one(s,l,deep);if(t!==null)return t;const j=/\n|, /.exec(s);if(j){const P=s.split(/\n|, /);const Q=P.map(x=>one(x,l,3));if(Q.every(x=>x!==null))return Q.join(j[0]===', '&&l==='ar'?'، ':j[0])}if(s.indexOf('\n')>0)return s.split('\n').map(x=>lgOwn(x)&&!X.has(x.trim())?iso(x,l):part(x,l,deep+1)).join('\n');if(s.indexOf(' · ')>0)return s.split(' · ').map(x=>part(x,l,deep+1)).join(' · ');return iso(s,l)};
 /* Rend null si rien n'est à traduire. */
 const F=(s,l)=>{const t=s.trim();if(!t||!/[A-Za-zÀ-ÿ]/.test(t))return null;let r=one(t,l,0);if(r===null&&/\n|, /.test(t)){const q=part(t,l,1);if(q!==t&&q.replace(/[\u2068\u2069]/g,'')!==t)r=q}if(r===null){const p=t.replace(/^· /,'');if(p.indexOf(' · ')>0||p!==t){const P=p.split(' · ').map(x=>part(x,l,1)).join(' · ');r=(p!==t?'· ':'')+P;if(r===t)r=null}}return r===null?null:s.replace(t,()=>r)};F.has=s=>X.has(s);return F})();
/* Textes écrits par les personnes : jamais traduits à moitié par une phrase à trous. Relus au plus toutes les 3 secondes. */
const lgOwn=(()=>{const K=['desc','text','report','note','notes','comment','title','subj','name','reason','remark','solution','cause','todo','risk','why','msg'];let S=null,N,at=0;
 const add=(o,n)=>{if(!o||n>4)return;if(Array.isArray(o))return o.forEach(x=>add(x,n+1));if(typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='string'){if(v.indexOf(' ')>0&&K.indexOf(k)>=0)S.add(v.trim())}else add(v,n+1)}};
 return (s,n)=>{if(!S||Date.now()-at>3000){S=new Set();N=new Set();['e','u'].forEach(k=>{for(const i in D[k]||{})if(D[k][i].name)N.add(D[k][i].name)});for(const k in D)if(k!=='c')for(const i in D[k])add(D[k][i],0);at=Date.now()}return n?N.has(s.trim()):S.has(s.trim())}})();
const lgText=s=>{const l=lgOn();return l==='fr'||lgOwn(s,1)||(lgOwn(s)&&!TR.has(s.trim()))?s:TR(s,l)||s};
(()=>{const done=new WeakMap(),AT=['placeholder','aria-label','title'];
 const text=(n,l)=>{const v=n.nodeValue;if(done.get(n)===v)return;const p=n.parentNode;if(!p||p.nodeType!==1||p.closest('.pre,textarea,script,style'))return;if(lgOwn(v,1)&&!p.closest('label,.lb,th,legend')||lgOwn(v)&&!TR.has(v.trim()))return;
  /* Dates, numéros et codes : gardés dans leur ordre au milieu de l’arabe. */
  let t=TR(v,l);if(t===null&&l==='ar'&&/\d/.test(v)&&/[\s\-\/:.,]\S/.test(v.trim())&&!/[\u0600-\u06ff\u2066-\u2069]/.test(v))t='\u2066'+v+'\u2069';if(t===null||t===v)return;if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',v);done.set(n,t);n.nodeValue=t};
 const attr=(e,l)=>AT.forEach(a=>{const v=e.getAttribute(a);if(!v)return;const o=done.get(e)||{};if(o[a]===v)return;const t=TR(v,l);if(t===null||t===v)return;o[a]=t;done.set(e,o);e.setAttribute(a,t)});
 const walk=(n,l)=>{if(n.nodeType===3)return text(n,l);if(n.nodeType!==1)return;const w=document.createTreeWalker(n,5);let x=n;do{x.nodeType===3?text(x,l):attr(x,l)}while(x=w.nextNode())};
 new MutationObserver(L=>{const l=lgOn();if(l==='fr')return;L.forEach(m=>{if(m.type==='childList')m.addedNodes.forEach(n=>walk(n,l));else if(m.type==='characterData')text(m.target,l);else attr(m.target,l)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT})})();
/* Sens de lecture : appelé à chaque affichage, car l'administrateur garde l'écran français. */
const lgPage=()=>{const l=lgOn(),r=document.documentElement;if(r.lang!==l){r.lang=l;r.dir=l==='ar'?'rtl':'ltr'}};
const setLang=l=>{LG=LANGS.some(x=>x[0]===l)?l:'fr';Store.setMeta('lang',LG)};
const lgPick=()=>'<div class="lgp" role="group" aria-label="Langue">'+LANGS.map(x=>'<button type="button" class="chip" data-act="lang" data-l="'+x[0]+'" lang="'+x[0]+'" aria-pressed="'+(LG===x[0])+'">'+x[1]+'</button>').join('')+'</div>';
