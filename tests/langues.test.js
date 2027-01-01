'use strict';
/* Table des langues : trois colonnes, mêmes nombres et textes à trous, aucun doublon, et les règles de traduction. */
const test=require('node:test'),A=require('node:assert'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/langues.js'),'utf8'),W=src.split('`')[1].trim().split('\n').map(l=>l.split('|'));
const own=new Set(),TR=new Function('lgOwn','me','agentOn',src.slice(0,src.indexOf('/* Textes écrits par les personnes'))+';return TR')(s=>own.has(s),null,()=>true);
const par=s=>(s.match(/\{\w\}/g)||[]).sort().join('');
test('trois langues par ligne, rien de vide',()=>{A.ok(W.length>3200);W.forEach(r=>{A.equal(r.length,3,r[0]);r.forEach(x=>A.ok(x.trim(),r[0]))})});
test('aucune phrase en double',()=>{const S=new Set();W.forEach(r=>{A.ok(!S.has(r[0]),r[0]);S.add(r[0])})});
test('mêmes trous dans les trois langues',()=>W.forEach(r=>{A.equal(par(r[1]),par(r[0]),r[0]);A.equal(par(r[2]),par(r[0]),r[0])}));
test('aucun texte arabe ni sens de lecture inversé dans l’application',()=>{const d=path.join(__dirname,'../app/src/main/assets');for(const f of fs.readdirSync(d))if(/\.(js|css|html)$/.test(f)&&f!=='zxing.js')A.ok(!/[\u0600-\u06ff]|dir=.?rtl/.test(fs.readFileSync(path.join(d,f),'utf8')),f)});
test('les espaces autour sont gardés, les nombres et les codes aussi',()=>{A.equal(TR(' Fait ','en'),' Done ');A.equal(TR('BT 76070-A : 1 sur 3','en'),'WO 76070-A: 1 of 3');A.equal(TR('BT 76070-A : 1 sur 3','de'),'Auftrag 76070-A: 1 von 3');});
test('une phrase inconnue n’est pas devinée',()=>{A.equal(TR('Cosse mal fermée côté gauche','en'),null);A.equal(TR('EQ-020','en'),null);A.equal(TR('12:30','en'),null)});
test('un texte écrit par une personne reste entier dans une phrase',()=>{own.add('Terminer');A.equal(TR('Pris en charge par Terminer. Vous pouvez ajouter votre intervention.','en'),'Taken by Terminer. You can add your own work.');own.clear()});
test('types de panne, travaux et causes de départ traduits',()=>{const S=require('../app/src/main/assets/seed.js'),t=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/seed.js'),'utf8');A.ok(S&&t);['Capteur en panne','Remplacé','Fuite d’air','Lubrification','Matière'].forEach(x=>{A.ok(TR(x,'en'),x);A.ok(TR(x,'de'),x)});A.equal(TR('Remplacé, Réglé','en'),'Replaced, Adjusted');A.equal(TR('Remplacé, Réglé','de'),'Ersetzt, Eingestellt')});
test('numéros de BT : un numéro est traduit, une phrase qui commence pareil ne l’est pas à moitié',()=>{A.equal(TR('Panne 76070-E','de'),'Störung 76070-E');A.equal(TR('Panne cachée au fond','en'),null);A.equal(TR('BT sans rien','en'),null);A.equal(TR('1 nuit, 1 sans planning.','en'),'1 night, 1 not scheduled.')});
test('droits, rôles, états et conseils de l’assistant traduits',()=>{const C=require('../app/src/main/assets/core.js'),L=[].concat(C.RIGHTS.map(r=>r[1]),Object.values(C.ROLES),Object.values(C.STATUS),Object.values(C.AVAIL),Object.values(C.CAUSES));A.ok(L.length>40);L.forEach(x=>['en','de'].forEach(l=>A.ok(TR(x,l)!==null,l+' '+x)))});
