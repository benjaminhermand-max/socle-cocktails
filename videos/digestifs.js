// Digestifs : eaux-de-vie, liqueurs, crèmes
const vap='#eef6f7',ambre='#c8782a';
{const o={liq:'#c8782a',t:'WHISKY',u:'orge maltée',lab:'#5b2a14',cap:'#2a1a12'};
film({id:'whisky',nom:'Le whisky',g:'D',t:['Le','whisky'],sub:'Eau-de-vie de grains brune',c1:'#5b2a14',c2:'#f0a93c',obj:['orge','mais','seigle','ble','orge','mais'],bout:o,cap:'Le whisky : une eau-de-vie de céréales vieillie en fût de chêne.',scenes:[
famille(0,0,'Le whisky est une eau-de-vie de grains brune : sa couleur vient du fût.',1),
lieux('Dans le monde',[['montagnes','Écosse','single malt, blend','#2f5a7a'],['prairie','Irlande','malts et blends',C.vert],['grange','États-Unis','bourbon, rye',C.bord],['pagode','Japon','malts et blends','#7a2c4a'],['village','France','single malt','#1c5f78']],['On produit du whisky partout dans le monde : Écosse, Irlande, États-Unis, Japon et France.']),
fab([['Maltage','On trempe l’orge dans l’eau pour la faire germer : on obtient le malt.','malt',{obj:'orge'}],
['Touraillage','On sèche le malt au four. Avec un feu de tourbe, le whisky aura un goût fumé.','four',{obj:['orge','orge','orge'],fum:'#cfc6b8'}],
['Brassage','Le malt moulu est mélangé à de l’eau chaude, qui extrait le sucre.','cuve',{n0:.6,l0:'#e6cf9a',l1:'#d9a95a',garde:['orge','orge','orge'],vap:1}],
['Fermentation','Les levures transforment le sucre en alcool : de 6 à 8 % vol.','cuve',{n0:.6,l0:'#d9a95a',garde:['levure','levure','levure'],bul:1,j:[0,7]}],
['Distillation','On distille dans un alambic : l’alcool monte à 70 ou 80 % vol.','alambic',{liq:'#d9a95a',j:'70-80 %',noms:1}],
['Vieillissement','Le whisky vieillit en fût de chêne, au moins 3 ans. Il prend sa couleur ambrée et ses arômes.','fut',{l0:vap,l1:ambre,txt:'3 ans minimum'}],
['Assemblage','On assemble plusieurs fûts, on ajoute de l’eau, puis on met en bouteille.','bout',o]],'#4a2a1a'),
colonnes3('Les whiskies d’Écosse',[['Single malt','100 % orge maltée','orge',['Une seule distillerie']],['Blended malt','100 % orge maltée','orge',['Plusieurs distilleries']],['Blend','malt et grain','ble',['Mélange de whiskies','de malt et de grain']]],['Single malt : orge maltée d’une seule distillerie. Blended malt : de plusieurs distilleries.','Le blend mélange des whiskies de malt et des whiskies de grain.'],'#23455f'),
colonnes3('Les whiskies américains',[['Bourbon','','mais',['51 % de maïs minimum','Fût de chêne neuf']],['Rye','','seigle',['51 % de seigle minimum','Plus épicé']]],['Aux États-Unis, le bourbon contient au moins 51 % de maïs, et le rye au moins 51 % de seigle.'],'#7a2430'),
service({v:'tul',liq:'#c8782a',n:.36,cap:'En digestif, on sert 4 cl, dans un verre tulipe qui concentre les arômes.',l:[['4 cl','la dose'],['Tulipe','pour les arômes'],['Eau','à part, au choix']],k:{v:'of',ice:1,liq:'#c8782a',n:.36,nom:'« On the rocks »',cap:'Avec des glaçons, on le sert dans un verre Old Fashioned.',l:[['4 cl','de whisky'],['Glaçons',''],['Verre','Old Fashioned']]}})]})}

{const o={liq:'#e6f1f5',t:'VODKA',u:'37,5 % minimum',lab:'#1f5f9a',cap:'#1f5f9a'};
film({id:'vodka',nom:'La vodka',g:'D',t:['La','vodka'],sub:'Eau-de-vie de grains blanche',c1:'#1d4f86',c2:'#9fd6ea',obj:['ble','seigle','pdt','betterave','ble'],bout:o,cap:'La vodka : une eau-de-vie très pure, distillée puis filtrée plusieurs fois.',scenes:[
famille(0,1,'La vodka est une eau-de-vie de grains blanche : elle ne vieillit pas en fût.',1),
lieux('L’origine',[['bulbes','Russie','pays d’origine',C.bord],['village','Pologne','pays d’origine','#1f5f9a']],['La vodka est originaire de Russie et de Pologne.'],['#7fb4d8','#eaf4f8']),
dessins('Les matières premières',[['ble','Blé'],['seigle','Seigle'],['pdt','Pomme de terre'],['betterave','Betterave','mélasse']],['On la fait avec des céréales, comme le blé et le seigle, des pommes de terre ou de la mélasse de betterave.'],'#7a3b12',{n:'Ingrédients'}),
fab([['Maltage','On trempe les céréales dans l’eau pour les faire germer.','malt',{obj:'ble'}],
['Fermentation','Pendant environ 3 jours, les levures transforment le sucre en alcool.','cuve',{n0:.6,l0:'#ead9a0',garde:['levure','levure','levure'],bul:1,j:[0,8]}],
['Distillation','L’alcool passe dans trois colonnes successives. Il ressort très pur, à plus de 80 % vol.','colonnes',{j:'> 80 %'}],
['Filtration','On filtre sur du charbon de bois et du quartz pour enlever les impuretés.','filtre',{}],
['Ajout d’eau','On ajoute de l’eau distillée pour descendre à 37,5 % vol. au minimum.','cuve',{n0:.4,n1:.75,l0:'#e3eef2',verse:{liq:'#8fd0e8',t:'EAU',u:'distillée',lab:'#1f5f9a'},j:[80,38],jm:96}],
['Mise en bouteille','La vodka est mise en bouteille, sans vieillissement.','bout',o]],'#173a5e'),
service({v:'shot',liq:'#dceaf0',n:.8,bg:'#1d4f86',cap:'Pure, la vodka se sert glacée, dans un petit verre : 4 cl.',l:[['4 cl','la dose'],['Glacée','bouteille au froid'],['Petit verre','']],k:{v:'long',ice:1,liq:'#f6a23a',n:.82,deco:'tranche',nom:'En cocktail',cap:'Son goût neutre en fait une base idéale pour les cocktails.',l:[['Vodka orange','jus d’orange'],['Moscow Mule','ginger beer'],['Bloody Mary','jus de tomate']]}})]})}

{const o={liq:'#dff0ea',t:'GIN',u:'au genièvre',lab:'#2f6f5a',cap:'#34406e'};
film({id:'gin',nom:'Le gin',g:'D',t:['Le','gin'],sub:'Eau-de-vie de grains blanche',c1:'#2a3a6a',c2:'#8fd6b8',obj:['genievre','citron','reglisse','anis','genievre','orange'],bout:o,cap:'Le gin : un alcool blanc parfumé aux baies de genièvre.',scenes:[
famille(0,1,'Le gin est une eau-de-vie de grains blanche, comme la vodka, mais aromatisée.',1),
lieux('L’origine',[['moulin','Pays-Bas','le berceau','#c8641b'],['horloge','Angleterre','le London Dry Gin','#2a3a6a']],['Le gin est d’origine hollandaise. Ce sont ensuite les Anglais qui l’ont rendu célèbre.'],['#8fc0dc','#eef4e6']),
dessins('Les aromates',[['genievre','Genièvre','obligatoire'],['anis','Coriandre','graines'],['orange','Agrumes','écorces'],['fenouil','Fenouil'],['reglisse','Réglisse'],['racine','Angélique','racine']],['Le genièvre est obligatoire. On y ajoute de la coriandre, des agrumes, du fenouil, de la réglisse, de l’angélique…'],'#1f5a41'),
fab([['Alcool de base','On part d’un alcool de céréales, de mélasse ou de vin.','cuve',{n0:0,n1:.62,l0:'#e6f1f5',verse:{liq:'#e6f1f5',t:'ALCOOL',u:'de céréales',lab:'#3a6f86'}}],
['Aromatisation','Pour un London Dry, on place les aromates dans l’alambic et on distille avec l’alcool.','alambic',{liq:'#dbe8dc',tombe:['genievre','orange','fenouil','genievre'],j:'80 %',noms:1}],
['Ajout d’eau','On ajoute de l’eau pour descendre à 37,5 % vol. au minimum.','cuve',{n0:.4,n1:.74,l0:'#e3eee9',verse:{liq:'#8fd0e8',t:'EAU',u:'',lab:'#1f5f9a'},j:[80,38],jm:96}],
['Mise en bouteille','Le gin est mis en bouteille. Il reste incolore.','bout',o]],'#22325c'),
colonnes3('Deux méthodes',[['London Dry','par distillation','genievre',['Aromates dans l’alambic','Rien d’ajouté ensuite']],['Gin simple','par macération','orange',['Aromates ajoutés','directement à l’alcool']]],['London Dry Gin : l’alcool est aromatisé pendant la distillation.','Gin simple : les aromates macèrent directement dans l’alcool.'],'#7a2c4a'),
service({v:'long',ice:1,bul:1,liq:'#e6f3ee',n:.82,deco:'vert',bg:'#1f5a41',cap:'Le gin se boit surtout en long drink, comme le gin tonic : 4 cl de gin, du tonic et du citron.',l:[['4 cl','de gin'],['Tonic','bien frais'],['Glaçons',''],['Citron','une tranche']]})]})}

{const o={liq:'#a5521c',t:'RHUM',u:'canne à sucre',lab:'#1f6b52',cap:'#f29b2e'};
film({id:'rhum',nom:'Le rhum',g:'D',t:['Le','rhum'],sub:'Eau-de-vie de plantes',c1:'#12685f',c2:'#ffb53a',obj:['canne','citronV','canne','sucre','canne'],bout:o,cap:'Le rhum : une eau-de-vie de canne à sucre.',scenes:[
famille(0,2,'Le rhum est une eau-de-vie de plantes, comme la tequila.',1),
lieux('L’origine',[['tropiques','Martinique','rhum agricole AOC','#12685f'],['mer','Guadeloupe','rhum agricole','#1c5f78'],['volcan','La Réunion','traditionnel et agricole','#7a3b12'],['ville','Cuba','rhum traditionnel',C.bord]],['Le rhum vient des pays chauds où pousse la canne : Martinique, Guadeloupe, La Réunion, Cuba…'],['#58c0d0','#fdf0c4']),
colonnes3('Deux familles',[['Agricole','jus de canne frais','canne',['Fait avec le vesou','Goût végétal']],['Traditionnel','mélasse de canne','sucre',['Fait avec la mélasse','Résidu du sucre']]],['Le rhum agricole est fait avec le vesou, le jus frais de la canne.','Le rhum traditionnel est fait avec la mélasse, le sirop épais qui reste après la fabrication du sucre.'],'#7a3b12'),
fab([['Broyage','On broie la canne pour en extraire le jus : le vesou.','presse',{obj:['canne'],jus:'#c9d070'}],
['Fermentation','Les levures transforment le sucre en alcool : on obtient un vin de canne à 5 ou 6 % vol.','cuve',{n0:.6,l0:'#c9d070',l1:'#d8c46a',garde:['levure','levure','levure'],bul:1,j:[0,6]}],
['Distillation','On distille : l’eau-de-vie titre alors de 65 à 80 % vol.','alambic',{liq:'#d8c46a',j:'65-80 %'}],
['Vieillissement','Le rhum blanc ne vieillit pas en fût. Le rhum vieux y passe au moins 3 ans.','fut',{l0:vap,l1:'#a5521c',txt:'vieux : 3 ans minimum'}],
['Mise en bouteille','On ajoute de l’eau pour réduire le degré, puis on met en bouteille.','bout',o]],'#0f4f49'),
verres('Les couleurs',[['Blanc','sans fût','#eaf4f2','tul'],['Ambré','quelques mois en fût','#e0a040','tul'],['Vieux','3 ans et plus','#9a4a18','tul']],['Le rhum blanc est incolore. Le rhum ambré a passé quelques mois en fût, et le rhum vieux au moins 3 ans.'],{bg:'#7a2c22',bar:'#4a1a14',y:310}),
service({v:'tul',liq:'#a5521c',n:.36,bg:'#12685f',cap:'En digestif, on sert le rhum vieux pur : 4 cl, dans un verre tulipe.',l:[['4 cl','de rhum vieux'],['Tulipe','pour les arômes'],['Pur','à température ambiante']],k:{v:'of',liq:'#e9f0c8',n:.4,deco:'citronV',nom:'Le ti-punch',cap:'Aux Antilles, le rhum blanc agricole se boit en ti-punch, avec du citron vert et du sucre de canne.',l:[['Rhum blanc','agricole'],['Citron vert',''],['Sucre','de canne']]}})]})}

{const o={liq:'#e3a94a',t:'TEQUILA',u:'agave bleu',lab:'#2f7f78',cap:'#a5432f'};
film({id:'tequila',nom:'La tequila',g:'D',t:['La','tequila'],sub:'Eau-de-vie de plantes',c1:'#1f6b66',c2:'#ff9d5a',obj:['agave','pina','citronV','agave','pina'],bout:o,cap:'La tequila : une eau-de-vie du Mexique, faite avec le cœur de l’agave bleu.',scenes:[
famille(0,2,'La tequila est une eau-de-vie de plantes, comme le rhum.',1),
lieux('L’origine',[['desert','Mexique','le seul pays producteur',C.vert],['ville','Tequila','une ville du Jalisco',C.bord]],['La tequila est produite uniquement au Mexique, surtout dans l’État de Jalisco.'],['#ff9d5a','#ffe6b0']),
fab([['Récolte','On coupe les feuilles de l’agave, ou maguey, pour garder son cœur : la piña.','recolte',{bas:'pina',haut:'agave'}],
['Cuisson','On cuit les piñas au four : leur amidon se transforme en sucre.','four',{obj:['pina','pina','pina']}],
['Broyage','On broie les piñas cuites pour récupérer le jus sucré.','presse',{obj:['pina'],jus:'#d9b25a'}],
['Fermentation','Les levures transforment le sucre en alcool : de 6 à 8 % vol.','cuve',{n0:.6,l0:'#d9b25a',garde:['levure','levure','levure'],bul:1,j:[0,7]}],
['Distillation','On distille deux fois dans un alambic.','alambic',{liq:'#d9b25a',j:'2 fois'}],
['Vieillissement','La tequila peut vieillir en fût de chêne : c’est ce qui la rend ambrée.','fut',{l0:vap,l1:'#d08a34',txt:'ou pas !'}]],'#184f4c'),
verres('Les quatre âges',[['Blanco','moins de 2 mois','#edf5f2','shot'],['Reposado','2 mois à 1 an','#f0cf7a','shot'],['Añejo','1 à 3 ans','#d08a34','shot'],['Extra añejo','plus de 3 ans','#9a4a18','shot']],['Plus la tequila passe de temps en fût, plus elle est ambrée.','Blanco : pas ou peu de fût. Reposado : dès 2 mois. Añejo : dès 1 an. Extra añejo : plus de 3 ans.'],{bg:'#7a2c4a',bar:'#4d1a2e',y:430}),
service({v:'tul',liq:'#d08a34',n:.36,bg:'#a5432f',cap:'En digestif, on sert une añejo pure : 4 cl, dans un verre tulipe.',l:[['4 cl','de tequila añejo'],['Tulipe','pour les arômes'],['Pure','']],k:{v:'of',ice:1,liq:'#e6ecae',n:.7,deco:'vert',nom:'La Margarita',cap:'La blanco est idéale en cocktail, comme la Margarita : tequila, triple sec et citron vert.',l:[['Tequila','blanco'],['Triple sec',''],['Citron vert','jus frais'],['Sel','au bord du verre']]}})]})}

{const o={liq:'#b5591c',t:'COGNAC',u:'eau-de-vie de vin',lab:'#6b2f16',cap:'#6b2f16'};
film({id:'cognac-armagnac',nom:'Le cognac et l’armagnac',g:'D',t:['Cognac','et armagnac'],sub:'Eaux-de-vie de vin',c1:'#6b2a1a',c2:'#f0b04a',obj:['raisin','raisin','raisin','raisin','raisin'],bout:o,cap:'Le cognac et l’armagnac : deux eaux-de-vie de vin, deux terroirs, deux alambics.',scenes:[
famille(0,3,'Le cognac et l’armagnac sont des eaux-de-vie de vin.',1),
lieux('L’origine',[['chateau','Cognac','Charentes','#6b2f16'],['vigne','Armagnac','Gascogne',C.vert]],['Le cognac vient des Charentes, l’armagnac vient de Gascogne. Ce sont deux appellations contrôlées.']),
fab([['Vin blanc','On presse un raisin blanc, surtout l’ugni blanc, pour faire un vin blanc sec et acide.','presse',{obj:['raisin'],jus:'#dcd27a'}],
['Fermentation','Les levures transforment le sucre en alcool. Le vin obtenu est peu alcoolisé.','cuve',{n0:.6,l0:'#dcd27a',garde:['levure','levure','levure'],bul:1,j:[0,9]}],
['Distillation','On distille le vin dans un alambic pour concentrer l’alcool et les arômes.','alambic',{liq:'#dcd27a',noms:1}],
['Vieillissement','L’eau-de-vie, incolore, vieillit en fût de chêne. Elle y prend sa couleur ambrée.','fut',{l0:vap,l1:'#b5591c',txt:'fût de chêne'}],
['Assemblage','Le maître de chai assemble des eaux-de-vie d’âges différents, puis on met en bouteille.','bout',o]],'#4d2417'),
colonnes3('La grande différence',[['Cognac','double distillation','raisin',['Alambic charentais','1re chauffe : 30 % vol.','2e chauffe : 72 % vol.']],['Armagnac','une seule, le plus souvent','raisin',['Alambic à colonne','Goût plus rustique']]],['Le cognac est distillé deux fois : le brouillis à 30 % vol., puis la bonne chauffe à 72 % vol.','L’armagnac est distillé le plus souvent une seule fois, dans un alambic à colonne.'],'#1f5a41'),
verres('Lire l’étiquette du cognac',[['VS','2 ans minimum','#e0a24a','tul'],['VSOP','4 ans minimum','#c8782a','tul'],['XO','10 ans minimum','#8a3f14','tul']],['Les lettres indiquent l’âge de la plus jeune eau-de-vie : VS 2 ans, VSOP 4 ans, XO 10 ans.'],{bg:'#23455f',bar:'#142a3c',y:310}),
service({v:'tul',liq:'#b5591c',n:.34,cap:'On les sert en digestif, dans un verre tulipe ou ballon : 4 cl, à température ambiante.',l:[['4 cl','la dose'],['Tulipe','ou ballon'],['Ambiant','sans glaçons']]})]})}

{const o={liq:'#c97a24',t:'CALVADOS',u:'eau-de-vie de cidre',lab:'#8a2a22',cap:'#4d7a2f'};
film({id:'calvados',nom:'Le calvados',g:'D',t:['Le','calvados'],sub:'Eau-de-vie de cidre',c1:'#8a2a22',c2:'#c8d65a',obj:['pomme','pommeV','poire','pomme','pommeV','pomme'],bout:o,cap:'Le calvados : l’eau-de-vie de cidre de Normandie.',scenes:[
famille(0,3,'Le calvados est une eau-de-vie de cidre.',1),
lieux('L’origine',[['verger','Pays d’Auge','calvados pays d’Auge','#8a2a22'],['village','Normandie','calvados',C.vert],['prairie','Domfrontais','avec des poires','#7a5a12']],['Le calvados vient de Normandie. Il existe trois appellations contrôlées.','Le calvados, le calvados pays d’Auge et le calvados domfrontais, qui contient aussi des poires.'],['#8fc7e0','#eef5d8']),
fab([['Pressage','On récolte des pommes à cidre, puis on les broie et on les presse.','presse',{obj:['pomme','pommeV'],jus:'#e0b04a'}],
['Fermentation','Le jus fermente : les levures transforment le sucre en alcool. C’est du cidre.','cuve',{n0:.6,l0:'#e0b04a',garde:['levure','levure','levure'],bul:1,j:[0,6]}],
['Distillation','On distille le cidre, dans un alambic à repasse ou à colonne.','alambic',{liq:'#e0b04a',noms:1}],
['Vieillissement','Il vieillit en fût de chêne, au moins 2 ans.','fut',{l0:vap,l1:'#c97a24',txt:'2 ans minimum'}],
['Mise en bouteille','On assemble, on réduit avec de l’eau, puis on met en bouteille.','bout',o]],'#5e2018'),
service({v:'tul',liq:'#c97a24',n:.36,bg:'#2f6b3f',cap:'En digestif, on sert 4 cl dans un verre tulipe, à température ambiante.',l:[['4 cl','la dose'],['Tulipe','pour les arômes'],['Ambiant','sans glaçons']],k:{v:'vin',liq:'#e6e2a8',n:.4,deco:'pommeV',nom:'Le trou normand',cap:'Entre deux plats, le trou normand : un sorbet à la pomme arrosé de calvados.',l:[['Sorbet','à la pomme'],['Calvados','un trait'],['Entre deux','plats']]}})]})}

{const o={liq:'#eef4ec',t:'POIRE',u:'eau-de-vie de fruits',lab:'#c98a1c',cap:'#5b7a2c'};
film({id:'eaux-de-vie-de-fruits',nom:'Les eaux-de-vie de fruits',g:'D',t:['Les eaux-de-vie','de fruits'],sub:'Poire, mirabelle, framboise, cerise…',c1:'#8a2450',c2:'#ffd86a',obj:['poire','framboise','prune','cerise','poire','framboise'],bout:o,cap:'Les eaux-de-vie de fruits : tout le parfum du fruit frais dans un alcool blanc.',scenes:[
famille(0,4,'Les eaux-de-vie de fruits forment la cinquième sous-famille des eaux-de-vie.',1),
lieux('L’origine',[['village','Alsace','framboise, quetsche, kirsch',C.bord],['verger','Lorraine','mirabelle','#a5701c'],['prairie','Haute-Saône','kirsch de Fougerolles',C.vert]],['En France, elles viennent surtout de l’Est : Alsace, Lorraine et Haute-Saône.'],['#8fc7e0','#fdf0d0']),
dessins('Les fruits',[['poire','Poire','williams'],['prune','Mirabelle','prune jaune'],['framboise','Framboise'],['cerise','Cerise','kirsch']],['Les plus connues : la poire williams, la mirabelle, la framboise et le kirsch, à base de cerises.'],'#1f5a41'),
fab([['Broyage','On écrase des fruits bien mûrs.','presse',{obj:['poire','prune'],jus:'#e6d27a'}],
['Fermentation','Le sucre des fruits se transforme en alcool grâce aux levures.','cuve',{n0:.62,l0:'#e6d27a',garde:['poire','levure','prune','levure','poire'],bul:1,j:[0,6]}],
['Distillation','On distille pour récupérer l’alcool et le parfum du fruit.','alambic',{liq:'#e6d27a',tombe:['poire','prune']}],
['Repos','L’eau-de-vie se repose en cuve ou en verre, pas en fût : elle reste incolore.','cuve',{n0:.6,l0:'#eef4ec'}],
['Mise en bouteille','On ajoute de l’eau pour réduire le degré, puis on met en bouteille.','bout',o]],'#5e1a3a'),
colonnes3('À savoir',[['Blanche','','poire',['Pas de fût de chêne','Couleur transparente']],['Framboise','','framboise',['Fruit peu sucré','Macérée dans l’alcool','puis distillée']]],['Elles sont transparentes, car elles ne vieillissent pas en fût de chêne.','La framboise est peu sucrée : on la fait macérer dans l’alcool avant de distiller.'],'#23455f'),
service({v:'tul',liq:'#eef4ec',n:.36,bg:'#8a2450',cap:'On les sert pures et bien fraîches, dans un petit verre tulipe : 4 cl.',l:[['4 cl','la dose'],['Fraîche','le verre peut être givré'],['Pure','pour le parfum du fruit']]})]})}

{const o={liq:'#f0a43a',t:'LIQUEUR',u:'sucre et arômes',lab:'#c8541b',cap:'#1f5a41'};
film({id:'liqueurs',nom:'Les liqueurs',g:'D',t:['Les','liqueurs'],sub:'Deuxième catégorie de digestifs',c1:'#c8541b',c2:'#ffe07a',obj:['orange','menthe','cafe','anis','cerise','sucre'],bout:o,cap:'Les liqueurs : de l’alcool, des fruits ou des plantes, et du sucre.',scenes:[
famille(1,0,'Les liqueurs contiennent au moins 100 g de sucre par litre.',1),
dessins('Quatre grandes familles',[['orange','Fruits','Cointreau, Manzana'],['menthe','Plantes','Get 27, Izarra'],['anis','Graines','anisette Marie Brizard'],['cafe','Fèves','Kahlúa (café)']],['On les classe selon leur parfum : fruits, plantes, graines ou fèves.'],'#1f5a41',{n:'Les parfums'}),
fab([['Alcool','On part d’un alcool neutre ou d’une eau-de-vie.','cuve',{n0:0,n1:.55,l0:'#eef6f7',verse:{liq:'#eef6f7',t:'ALCOOL',u:'ou eau-de-vie',lab:'#3a6f86'}}],
['Aromatisation','On y fait macérer des fruits, des plantes ou des épices. On peut aussi distiller.','cuve',{n0:.55,l0:'#eef6f7',l1:'#f0bf6a',tombe:['orange','menthe','anis','cafe','cannelle']}],
['Sucre','On ajoute au moins 100 g de sucre par litre, souvent sous forme de sirop.','cuve',{n0:.55,n1:.68,l0:'#f0bf6a',l1:'#f0a43a',verse:{liq:'#fff6da',t:'SIROP',u:'de sucre',lab:C.ambre},sucre:1}],
['Filtration','On laisse reposer, puis on filtre.','filtre',{c:[['Filtre','#e9e4d6']],s0:'#e09a3a',s1:'#f0a43a'}],
['Mise en bouteille','La liqueur est mise en bouteille.','bout',o]],'#7a3012'),
barres('Le sucre : liqueur ou crème ?',[['Liqueur',100,'100 g/l','#ffb53a'],['Crème',250,'250 g/l','#e8808f'],['Crème de cassis',400,'400 g/l','#c9a0dc']],['Liqueur : au moins 100 g de sucre par litre. Crème : au moins 250 g. Crème de cassis : au moins 400 g.'],'#23455f',430),
lieux('En France',[['monastere','Voiron','Chartreuse, en Isère',C.vert],['chateau','Angers','Cointreau','#c8541b'],['ville','Bordeaux','Marie Brizard',C.bord],['montagnes','Pays basque','Izarra','#1c5f78']],['La France a de grandes liqueurs : Chartreuse, Cointreau, Marie Brizard, Izarra…']),
service({v:'shot',liq:'#f0a43a',n:.8,bg:'#7a2c4a',cap:'En digestif, on sert la liqueur pure, dans un petit verre : 4 cl.',l:[['4 cl','la dose'],['Petit verre',''],['Pure','et fraîche']],k:{v:'of',ice:1,liq:'#3fbf8a',n:.4,deco:'menthe',nom:'Sur glaçons',cap:'Certaines se servent sur glaçons, comme le Get 27, à la menthe.',l:[['4 cl','de Get 27'],['Glaçons',''],['Verre','Old Fashioned']]}})]})}

{const o={liq:'#4a1236',t:'CASSIS',u:'crème',lab:'#6b2350',cap:'#d6295a'};
film({id:'cremes',nom:'Les crèmes',g:'D',t:['Les','crèmes'],sub:'Troisième catégorie de digestifs',c1:'#5a1a48',c2:'#f0a0b8',obj:['cassis','framboise','cacao','menthe','cassis','sucre'],bout:o,cap:'Les crèmes : des liqueurs très sucrées, à la texture onctueuse.',scenes:[
famille(2,0,'Les crèmes contiennent au moins 250 g de sucre par litre.',1),
colonnes3('Attention au nom !',[['Crème de cassis','','cassis',['Pas de lait','« Crème » = très sucrée']],['Baileys','','cafe',['Whiskey et crème','de lait','C’est une liqueur']]],['Une crème ne contient pas de lait : le mot veut dire qu’elle est très sucrée et onctueuse.','Le Baileys, lui, est une liqueur faite avec du whiskey et de la vraie crème de lait.'],'#23455f'),
dessins('Les parfums',[['cassis','Cassis','la plus connue'],['framboise','Framboise'],['menthe','Menthe'],['cacao','Cacao']],['La plus connue est la crème de cassis. Il en existe à la framboise, à la menthe, au cacao…'],'#1f5a41'),
fab([['Macération','Les baies de cassis macèrent dans l’alcool, qui prend leur couleur et leur parfum.','cuve',{n0:.6,l0:'#eadfe8',l1:'#6b2350',tombe:['cassis','cassis','cassis','cassis','cassis']}],
['Pressage','On presse les fruits pour récupérer tout le jus.','presse',{obj:['cassis'],jus:'#5a1a44'}],
['Sucre','On ajoute beaucoup de sucre : au moins 400 g par litre pour le cassis.','cuve',{n0:.55,n1:.68,l0:'#5a1a44',l1:'#4a1236',sucre:1}],
['Filtration','On filtre pour obtenir une crème bien limpide.','filtre',{c:[['Filtre','#e9e4d6']],s0:'#6b2350',s1:'#4a1236'}],
['Mise en bouteille','Une fois ouverte, la crème de cassis se garde au frais.','bout',o]],'#43163a'),
barres('Le sucre',[['Liqueur',100,'100 g/l','#ffb53a'],['Crème',250,'250 g/l','#e8808f'],['Crème de cassis',400,'400 g/l','#c9a0dc']],['La crème de cassis est la plus sucrée : au moins 400 g de sucre par litre.'],'#7a2430',430),
service({v:'shot',liq:'#4a1236',n:.8,bg:'#1c5f78',cap:'Pure, la crème se sert fraîche, dans un petit verre : 4 cl.',l:[['4 cl','la dose'],['Petit verre',''],['Fraîche','']],k:{v:'vin',liq:'#c23a62',n:.62,nom:'Le kir',cap:'À l’apéritif, la crème de cassis sert à faire le kir, avec du vin blanc : la spécialité de la Bourgogne.',l:[['Cassis','d’abord'],['Vin blanc','bourgogne aligoté'],['Kir royal','avec du champagne']]}})]})}
