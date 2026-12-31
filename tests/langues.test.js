'use strict';
/* Table des langues : trois colonnes, mêmes nombres et textes à trous, aucun doublon, et les règles de traduction. */
const test=require('node:test'),A=require('node:assert'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/langues.js'),'utf8'),W=src.split('`')[1].trim().split('\n').map(l=>l.split('|'));
const own=new Set(),TR=new Function('lgOwn','me','agentOn',src.slice(0,src.indexOf('/* Textes écrits par les personnes'))+';return TR')(s=>own.has(s),null,()=>true);
const par=s=>(s.match(/\{\w\}/g)||[]).sort().join(''),clean=s=>s===null?null:s.replace(/[\u2066-\u2069]/g,'');
test('trois langues par ligne, rien de vide',()=>{A.ok(W.length>1100);W.forEach(r=>{A.equal(r.length,3,r[0]);r.forEach(x=>A.ok(x.trim(),r[0]))})});
test('aucune phrase en double',()=>{const S=new Set();W.forEach(r=>{A.ok(!S.has(r[0]),r[0]);S.add(r[0])})});
test('mêmes trous dans les trois langues',()=>W.forEach(r=>{A.equal(par(r[1]),par(r[0]),r[0]);A.equal(par(r[2]),par(r[0]),r[0])}));
test('colonne arabe en arabe, colonne anglaise sans arabe',()=>W.forEach(r=>{A.ok(!/[\u0600-\u06ff]/.test(r[0]+r[1]),r[0]);if(!/^(Excel|PDF|TGBT)$/.test(r[0])&&/[a-zà-ÿ]{4}/.test(r[2].replace(/\{\w\}/g,'')))A.ok(/[\u0600-\u06ff]/.test(r[2]),r[0])}));
test('les espaces autour sont gardés, les nombres et les codes aussi',()=>{A.equal(TR(' Fait ','en'),' Done ');A.equal(TR('BT 76070-A : 1 sur 3','en'),'WO 76070-A: 1 of 3');A.match(clean(TR('BT 76070-A : 1 sur 3','ar')),/76070-A.*1.*3/)});
test('une phrase inconnue n’est pas devinée',()=>{A.equal(TR('Cosse mal fermée côté gauche','en'),null);A.equal(TR('EQ-020','ar'),null);A.equal(TR('12:30','ar'),null)});
test('un texte écrit par une personne reste entier dans une phrase',()=>{own.add('Terminer');A.equal(TR('Pris en charge par Terminer. Vous pouvez ajouter votre intervention.','en'),'Taken by Terminer. You can add your own work.');own.clear()});
test('types de panne, travaux et causes de départ traduits',()=>{const S=require('../app/src/main/assets/seed.js'),t=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/seed.js'),'utf8');A.ok(S&&t);['Capteur en panne','Remplacé','Fuite d’air','Lubrification','Matière'].forEach(x=>{A.ok(TR(x,'en'),x);A.match(TR(x,'ar'),/[\u0600-\u06ff]/)});A.equal(TR('Remplacé, Réglé','en'),'Replaced, Adjusted')});
