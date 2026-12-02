var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            source: new ol.source.XYZ({
                attributions: '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap contributors</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                crossOrigin: 'anonymous'
            })
        });
var format_BatasAdministrasiKecamatan_1 = new ol.format.GeoJSON();
var features_BatasAdministrasiKecamatan_1 = format_BatasAdministrasiKecamatan_1.readFeatures(json_BatasAdministrasiKecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKecamatan_1.addFeatures(features_BatasAdministrasiKecamatan_1);
var lyr_BatasAdministrasiKecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKecamatan_1, 
                style: style_BatasAdministrasiKecamatan_1,
                popuplayertitle: 'Batas Administrasi Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKecamatan_1.png" /> Batas Administrasi Kecamatan'
            });
var format_Sungai_2 = new ol.format.GeoJSON();
var features_Sungai_2 = format_Sungai_2.readFeatures(json_Sungai_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_2.addFeatures(features_Sungai_2);
var lyr_Sungai_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_2, 
                style: style_Sungai_2,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_2.png" /> Sungai'
            });
var format_PasarTradisional_3 = new ol.format.GeoJSON();
var features_PasarTradisional_3 = format_PasarTradisional_3.readFeatures(json_PasarTradisional_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PasarTradisional_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PasarTradisional_3.addFeatures(features_PasarTradisional_3);
var lyr_PasarTradisional_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PasarTradisional_3, 
                style: style_PasarTradisional_3,
                popuplayertitle: 'Pasar Tradisional',
                interactive: true,
                title: '<img src="styles/legend/PasarTradisional_3.png" /> Pasar Tradisional'
            });

lyr_GoogleRoad_0.setVisible(true);lyr_BatasAdministrasiKecamatan_1.setVisible(true);lyr_Sungai_2.setVisible(true);lyr_PasarTradisional_3.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_BatasAdministrasiKecamatan_1,lyr_Sungai_2,lyr_PasarTradisional_3];
lyr_BatasAdministrasiKecamatan_1.set('fieldAliases', {'qc_id': 'qc_id', 'ogc_fid': 'ogc_fid', 'objectid_1': 'objectid_1', 'objectid': 'objectid', 'fcode': 'fcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'kdbbps': 'kdbbps', 'kdcbps': 'kdcbps', 'kdcpum': 'kdcpum', 'kdpbps': 'kdpbps', 'kdpkab': 'kdpkab', 'kdppum': 'kdppum', 'luaswh': 'luaswh', 'tipadm': 'tipadm', 'wadmkc': 'wadmkc', 'wadmkk': 'wadmkk', 'wadmpr': 'wadmpr', 'wiadkd': 'wiadkd', 'shape_leng': 'shape_leng', 'shape_le_1': 'shape_le_1', 'shape_area': 'shape_area', 'namobj': 'namobj', });
lyr_Sungai_2.set('fieldAliases', {'qc_id': 'qc_id', 'namobj': 'namobj', 'tipsng': 'tipsng', 'klssng': 'klssng', 'fcode': 'fcode', 'remark': 'remark', 'srs_id': 'srs_id', 'lcode': 'lcode', 'metadata': 'metadata', 'namws': 'namws', 'namdas': 'namdas', 'status': 'status', 'wmax': 'wmax', 'dbtmax': 'dbtmax', 'slprt': 'slprt', 'shape_leng': 'shape_leng', });
lyr_PasarTradisional_3.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'no': 'no', 'nama_pasar': 'nama_pasar', 'alamat': 'alamat', 'longitude': 'longitude', 'latitude (': 'latitude (', });
lyr_BatasAdministrasiKecamatan_1.set('fieldImages', {'qc_id': '', 'ogc_fid': 'Range', 'objectid_1': 'TextEdit', 'objectid': 'TextEdit', 'fcode': 'TextEdit', 'remark': 'TextEdit', 'metadata': 'TextEdit', 'srs_id': 'TextEdit', 'kdbbps': 'TextEdit', 'kdcbps': 'TextEdit', 'kdcpum': 'TextEdit', 'kdpbps': 'TextEdit', 'kdpkab': 'TextEdit', 'kdppum': 'TextEdit', 'luaswh': 'TextEdit', 'tipadm': 'TextEdit', 'wadmkc': 'TextEdit', 'wadmkk': 'TextEdit', 'wadmpr': 'TextEdit', 'wiadkd': 'Range', 'shape_leng': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_area': 'TextEdit', 'namobj': 'TextEdit', });
lyr_Sungai_2.set('fieldImages', {'qc_id': '', 'namobj': '', 'tipsng': '', 'klssng': '', 'fcode': '', 'remark': '', 'srs_id': '', 'lcode': '', 'metadata': '', 'namws': '', 'namdas': '', 'status': '', 'wmax': '', 'dbtmax': '', 'slprt': '', 'shape_leng': '', });
lyr_PasarTradisional_3.set('fieldImages', {'ogc_fid': 'Range', 'no': 'TextEdit', 'nama_pasar': 'TextEdit', 'alamat': 'TextEdit', 'longitude': 'TextEdit', 'latitude (': 'TextEdit', });
lyr_BatasAdministrasiKecamatan_1.set('fieldLabels', {'qc_id': 'no label', 'ogc_fid': 'no label', 'objectid_1': 'no label', 'objectid': 'no label', 'fcode': 'no label', 'remark': 'no label', 'metadata': 'no label', 'srs_id': 'no label', 'kdbbps': 'no label', 'kdcbps': 'no label', 'kdcpum': 'no label', 'kdpbps': 'no label', 'kdpkab': 'no label', 'kdppum': 'no label', 'luaswh': 'inline label - always visible', 'tipadm': 'no label', 'wadmkc': 'inline label - always visible', 'wadmkk': 'inline label - always visible', 'wadmpr': 'no label', 'wiadkd': 'no label', 'shape_leng': 'no label', 'shape_le_1': 'no label', 'shape_area': 'no label', 'namobj': 'no label', });
lyr_Sungai_2.set('fieldLabels', {'qc_id': 'no label', 'namobj': 'inline label - always visible', 'tipsng': 'no label', 'klssng': 'no label', 'fcode': 'no label', 'remark': 'inline label - always visible', 'srs_id': 'no label', 'lcode': 'no label', 'metadata': 'no label', 'namws': 'no label', 'namdas': 'no label', 'status': 'no label', 'wmax': 'no label', 'dbtmax': 'no label', 'slprt': 'no label', 'shape_leng': 'no label', });
lyr_PasarTradisional_3.set('fieldLabels', {'ogc_fid': 'no label', 'no': 'no label', 'nama_pasar': 'inline label - always visible', 'alamat': 'inline label - always visible', 'longitude': 'inline label - always visible', 'latitude (': 'inline label - always visible', });
lyr_PasarTradisional_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});