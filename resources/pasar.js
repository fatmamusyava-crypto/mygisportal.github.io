(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.from(document.querySelectorAll(s))};
var tc=function(s){return String(s||'').toLowerCase().replace(/\b\w/g,function(c){return c.toUpperCase()})};
var P=lyr_PasarTradisional_3,K=lyr_BatasAdministrasiKecamatan_1,S=lyr_Sungai_2;
var pf=features_PasarTradisional_3,kf=features_BatasAdministrasiKecamatan_1,view=map.getView();
var home=[12280548.524605,-876398.131065,12298421.061587,-867242.759669];
doHighlight=false;

// --- data: kecamatan tiap pasar & jumlah pasar per kecamatan
var kn=function(f){return tc(f.get('wadmkc'))},cnt={};
pf.forEach(function(f){
  var c=f.getGeometry().getCoordinates(),k=kf.find(function(x){return x.getGeometry().intersectsCoordinate(c)});
  if(!k){var d=1e12;kf.forEach(function(x){var p=x.getGeometry().getClosestPoint(c),e=Math.hypot(p[0]-c[0],p[1]-c[1]);if(e<d){d=e;k=x}})}
  f.set('kec',kn(k));cnt[kn(k)]=(cnt[kn(k)]||0)+1;
});
kf.forEach(function(f){f.set('pasar',cnt[kn(f)]||0)});

// --- isi popup yang rapi
function fields(l,alias){
  var o={};Object.keys(l.get('fieldLabels')).forEach(function(k){o[k]='hidden field'});
  Object.keys(alias).forEach(function(k){o[k]='inline label - always visible'});
  l.set('fieldLabels',o);l.set('fieldAliases',Object.assign({},l.get('fieldAliases'),alias));
}
fields(P,{nama_pasar:'Pasar',alamat:'Alamat',kec:'Kecamatan'});
fields(K,{wadmkc:'Kecamatan',luaswh:'Luas (ha)',pasar:'Jumlah pasar'});
fields(S,{namobj:'Nama',remark:'Keterangan'});

// --- gaya peta
var st={q:'',kec:''};
var vis=function(f){return(!st.kec||f.get('kec')===st.kec)&&(!st.q||f.get('nama_pasar').toLowerCase().indexOf(st.q)>-1)};
var txt=function(t,o){return new ol.style.Text(Object.assign({text:t,font:'600 12px Figtree,system-ui,sans-serif',fill:new ol.style.Fill({color:'#22302A'}),stroke:new ol.style.Stroke({color:'#fff',width:3})},o))};
var ramp=['rgba(238,243,236,.55)','rgba(207,227,210,.7)','rgba(156,199,170,.7)','rgba(95,163,130,.7)','rgba(47,122,92,.75)'];
K.setStyle(function(f){return[new ol.style.Style({fill:new ol.style.Fill({color:ramp[Math.min(f.get('pasar'),4)]}),stroke:new ol.style.Stroke({color:'#fff',width:1.5}),text:txt(kn(f),{font:'700 11px Figtree,system-ui,sans-serif',fill:new ol.style.Fill({color:'#2c4a3d'})})})]});
var riv=new ol.style.Style({stroke:new ol.style.Stroke({color:'#2F86C4',width:1.6,lineCap:'round'})});
S.setStyle(function(){return[riv]});
P.setStyle(function(f,res){return vis(f)?[new ol.style.Style({image:new ol.style.Circle({radius:8,fill:new ol.style.Fill({color:'#D2392B'}),stroke:new ol.style.Stroke({color:'#fff',width:2.5})}),text:res<4?txt(f.get('nama_pasar'),{offsetY:-17,font:'700 12px Figtree,system-ui,sans-serif'}):undefined})]:[]});

// --- peta dasar
var mk=function(t,u,a){return new ol.layer.Tile({title:t,type:'base',visible:false,source:new ol.source.XYZ({url:u,attributions:a,maxZoom:19})})};
var bases={Jalan:lyr_GoogleRoad_0,
 OSM:mk('OpenStreetMap','https://tile.openstreetmap.org/{z}/{x}/{y}.png','© OpenStreetMap contributors'),
 Satelit:mk('Satelit','https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}','Esri')};
map.getLayers().insertAt(0,bases.OSM);map.getLayers().insertAt(0,bases.Satelit);
function mark(){Object.keys(bases).forEach(function(k){if(bases[k].getVisible())$$('#base button').forEach(function(b){b.classList.toggle('on',b.dataset.b===k)})})}
function setBase(n){Object.keys(bases).forEach(function(k){bases[k].setVisible(k===n)})}
Object.keys(bases).forEach(function(k){bases[k].on('change:visible',mark)});
setBase('OSM');
$$('#base button').forEach(function(b){b.onclick=function(){setBase(b.dataset.b)}});
try{layerSwitcher.renderPanel()}catch(e){}

// --- daftar, pencarian, filter
function open(f){
  var c=f.getGeometry().getCoordinates();
  popupContent='<ul><li><table><a><b>Pasar Tradisional</b></a>'+createPopupField(f,f.getKeys(),P)+'</table></li></ul>';
  popupCoord=c;
  view.animate({center:c,zoom:17,duration:500},updatePopup);
}
function render(){
  var it=pf.filter(vis).sort(function(a,b){return a.get('nama_pasar').localeCompare(b.get('nama_pasar'),'id')});
  $('#list').innerHTML=it.map(function(f){return'<li><button data-i="'+pf.indexOf(f)+'"><b>'+f.get('nama_pasar')+'</b><span>'+f.get('kec')+'</span></button></li>'}).join('')||'<li class="empty">Tidak ada pasar yang cocok. Ubah kata kunci atau pilih semua kecamatan.</li>';
  $('#count').textContent=it.length+' dari '+pf.length+' pasar';
  P.changed();
}
$('#list').onclick=$('#nearlist').onclick=function(e){var b=e.target.closest('button');if(b)open(pf[b.dataset.i])};
$('#summary').textContent=pf.length+' pasar tersebar di '+Object.keys(cnt).length+' dari '+kf.length+' kecamatan';
kf.map(kn).sort().forEach(function(n){var o=document.createElement('option');o.value=o.textContent=n;$('#kec').appendChild(o)});
function setKec(n){
  st.kec=n;$('#kec').value=n;render();
  var k=kf.find(function(f){return kn(f)===n});
  view.fit(k?k.getGeometry().getExtent():home,{duration:600,padding:[40,40,40,40]});
}
$('#kec').onchange=function(){setKec(this.value)};
$('#q').oninput=function(){st.q=this.value.trim().toLowerCase();render()};

// --- statistik
var rows=Object.keys(cnt).map(function(k){return[k,cnt[k]]}).sort(function(a,b){return b[1]-a[1]||a[0].localeCompare(b[0])});
$('#bars').innerHTML=rows.map(function(r){return'<li><button data-k="'+r[0]+'"><span>'+r[0]+'</span><i style="--w:'+r[1]/rows[0][1]*100+'%"></i><b>'+r[1]+'</b></button></li>'}).join('');
$('#bars').onclick=function(e){var b=e.target.closest('button');if(b){setKec(b.dataset.k);tab('pasar')}};
var zero=kf.map(kn).filter(function(n){return!cnt[n]});
$('#zero').textContent=zero.length?'Belum ada pasar tercatat di: '+zero.join(', ')+'.':'';

// --- pasar terdekat dari lokasi pengguna
var me=new ol.source.Vector();
map.addLayer(new ol.layer.Vector({source:me,displayInLayerSwitcher:false,style:new ol.style.Style({image:new ol.style.Circle({radius:7,fill:new ol.style.Fill({color:'#2F86C4'}),stroke:new ol.style.Stroke({color:'#fff',width:3})})})}));
var say=function(t){$('#nearmsg').hidden=!t;$('#nearmsg').textContent=t||''};
$('#near').onclick=function(){
  if(!navigator.geolocation){say('Peramban ini tidak mendukung lokasi.');return}
  say('Mencari lokasi Anda…');
  navigator.geolocation.getCurrentPosition(function(p){
    var ll=[p.coords.longitude,p.coords.latitude],xy=ol.proj.fromLonLat(ll);
    me.clear();me.addFeature(new ol.Feature(new ol.geom.Point(xy)));
    var d=pf.map(function(f){return{f:f,d:ol.sphere.getDistance(ll,ol.proj.toLonLat(f.getGeometry().getCoordinates()))}}).sort(function(a,b){return a.d-b.d}).slice(0,3);
    var km=function(m){return m<1000?Math.round(m)+' m':(m/1000).toFixed(m<10000?1:0)+' km'};
    $('#nearlist').innerHTML=d.map(function(x){return'<li><button data-i="'+pf.indexOf(x.f)+'"><b>'+x.f.get('nama_pasar')+'</b><span>'+km(x.d)+' dari Anda · '+x.f.get('kec')+'</span></button></li>'}).join('');
    if(d[0].d>30000){say('Anda berada di luar Kota Yogyakarta. Pasar terdekat berjarak '+km(d[0].d)+'.')}
    else{say('3 pasar terdekat dari lokasi Anda:');var e=ol.extent.boundingExtent([xy].concat(d.map(function(x){return x.f.getGeometry().getCoordinates()})));view.fit(e,{duration:600,padding:[60,60,60,60],maxZoom:17})}
  },function(){say('Lokasi tidak dapat diakses. Izinkan akses lokasi di peramban, lalu coba lagi.')},{timeout:10000});
};

// --- tab
function tab(n){$$('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.tab===n)});$$('.pane').forEach(function(p){p.hidden=p.dataset.pane!==n})}
$$('.tabs button').forEach(function(b){b.onclick=function(){tab(b.dataset.tab)}});

render();map.updateSize();view.fit(home,{size:map.getSize()});
window.addEventListener('resize',function(){map.updateSize()});
window.addEventListener('load',function(){map.updateSize();view.fit(home,{size:map.getSize()})});
})();
