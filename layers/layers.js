var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_hekVarch_1 = new ol.format.GeoJSON();
var features_hekVarch_1 = format_hekVarch_1.readFeatures(json_hekVarch_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hekVarch_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hekVarch_1.addFeatures(features_hekVarch_1);
var lyr_hekVarch_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hekVarch_1, 
                style: style_hekVarch_1,
                popuplayertitle: 'hekVarch',
                interactive: true,
    title: 'hekVarch<br />\
    <img src="styles/legend/hekVarch_1_0.png" /> -100 - -80<br />\
    <img src="styles/legend/hekVarch_1_1.png" /> -80 - -60<br />\
    <img src="styles/legend/hekVarch_1_2.png" /> -60 - -40<br />\
    <img src="styles/legend/hekVarch_1_3.png" /> -40 - -20<br />\
    <img src="styles/legend/hekVarch_1_4.png" /> -20 - 0<br />\
    <img src="styles/legend/hekVarch_1_5.png" /> 0 - 0<br />\
    <img src="styles/legend/hekVarch_1_6.png" /> 0 - 20<br />\
    <img src="styles/legend/hekVarch_1_7.png" /> 20 - 40<br />\
    <img src="styles/legend/hekVarch_1_8.png" /> 40 - 60<br />\
    <img src="styles/legend/hekVarch_1_9.png" /> 60 - 80<br />\
    <img src="styles/legend/hekVarch_1_10.png" /> 80 - 100<br />' });
var format_hekVsenti_2 = new ol.format.GeoJSON();
var features_hekVsenti_2 = format_hekVsenti_2.readFeatures(json_hekVsenti_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hekVsenti_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hekVsenti_2.addFeatures(features_hekVsenti_2);
var lyr_hekVsenti_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hekVsenti_2, 
                style: style_hekVsenti_2,
                popuplayertitle: 'hekVsenti',
                interactive: true,
    title: 'hekVsenti<br />\
    <img src="styles/legend/hekVsenti_2_0.png" /> -100 - -80<br />\
    <img src="styles/legend/hekVsenti_2_1.png" /> -80 - -60<br />\
    <img src="styles/legend/hekVsenti_2_2.png" /> -60 - -40<br />\
    <img src="styles/legend/hekVsenti_2_3.png" /> -40 - -20<br />\
    <img src="styles/legend/hekVsenti_2_4.png" /> -20 - 0<br />\
    <img src="styles/legend/hekVsenti_2_5.png" /> 0 - 0<br />\
    <img src="styles/legend/hekVsenti_2_6.png" /> 0 - 20<br />\
    <img src="styles/legend/hekVsenti_2_7.png" /> 20 - 40<br />\
    <img src="styles/legend/hekVsenti_2_8.png" /> 40 - 60<br />\
    <img src="styles/legend/hekVsenti_2_9.png" /> 60 - 80<br />\
    <img src="styles/legend/hekVsenti_2_10.png" /> 80 - 100<br />' });
var format_arch_3 = new ol.format.GeoJSON();
var features_arch_3 = format_arch_3.readFeatures(json_arch_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_arch_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_arch_3.addFeatures(features_arch_3);
var lyr_arch_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_arch_3, 
                style: style_arch_3,
                popuplayertitle: 'arch',
                interactive: true,
                title: '<img src="styles/legend/arch_3.png" /> arch'
            });
var format_vmap_4 = new ol.format.GeoJSON();
var features_vmap_4 = format_vmap_4.readFeatures(json_vmap_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vmap_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vmap_4.addFeatures(features_vmap_4);
var lyr_vmap_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vmap_4, 
                style: style_vmap_4,
                popuplayertitle: 'vmap',
                interactive: true,
                title: '<img src="styles/legend/vmap_4.png" /> vmap'
            });
var format_senti_5 = new ol.format.GeoJSON();
var features_senti_5 = format_senti_5.readFeatures(json_senti_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_senti_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_senti_5.addFeatures(features_senti_5);
var lyr_senti_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_senti_5, 
                style: style_senti_5,
                popuplayertitle: 'senti',
                interactive: true,
                title: '<img src="styles/legend/senti_5.png" /> senti'
            });
var format_bugUnion_6 = new ol.format.GeoJSON();
var features_bugUnion_6 = format_bugUnion_6.readFeatures(json_bugUnion_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bugUnion_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bugUnion_6.addFeatures(features_bugUnion_6);
var lyr_bugUnion_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bugUnion_6, 
                style: style_bugUnion_6,
                popuplayertitle: 'bugUnion',
                interactive: true,
                title: '<img src="styles/legend/bugUnion_6.png" /> bugUnion'
            });
var format_bugintersect_7 = new ol.format.GeoJSON();
var features_bugintersect_7 = format_bugintersect_7.readFeatures(json_bugintersect_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bugintersect_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bugintersect_7.addFeatures(features_bugintersect_7);
var lyr_bugintersect_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bugintersect_7, 
                style: style_bugintersect_7,
                popuplayertitle: 'bugintersect',
                interactive: true,
                title: '<img src="styles/legend/bugintersect_7.png" /> bugintersect'
            });

lyr_OSMStandard_0.setVisible(true);lyr_hekVarch_1.setVisible(true);lyr_hekVsenti_2.setVisible(true);lyr_arch_3.setVisible(true);lyr_vmap_4.setVisible(true);lyr_senti_5.setVisible(true);lyr_bugUnion_6.setVisible(true);lyr_bugintersect_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_hekVarch_1,lyr_hekVsenti_2,lyr_arch_3,lyr_vmap_4,lyr_senti_5,lyr_bugUnion_6,lyr_bugintersect_7];
lyr_hekVarch_1.set('fieldAliases', {'mojeid': 'mojeid', 'GRID_ID': 'GRID_ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Arch': 'Arch', 'Vmap': 'Vmap', 'Senti': 'Senti', 'VArch': 'VArch', 'VSenti': 'VSenti', });
lyr_hekVsenti_2.set('fieldAliases', {'mojeid': 'mojeid', 'GRID_ID': 'GRID_ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Arch': 'Arch', 'Vmap': 'Vmap', 'Senti': 'Senti', 'VArch': 'VArch', 'VSenti': 'VSenti', });
lyr_arch_3.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_vmap_4.set('fieldAliases', {'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'F_': 'F_', 'ob': 'ob', 'pow': 'pow', });
lyr_senti_5.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_bugUnion_6.set('fieldAliases', {'FID_sentin': 'FID_sentin', 'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'FID_bugArc': 'FID_bugArc', 'Id_1': 'Id_1', 'Shape_Le_1': 'Shape_Le_1', 'FID_bugVma': 'FID_bugVma', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_12': 'ID_12', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_bugintersect_7.set('fieldAliases', {'FID_sentin': 'FID_sentin', 'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'FID_bugVma': 'FID_bugVma', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_bugArc': 'FID_bugArc', 'Id_12': 'Id_12', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_hekVarch_1.set('fieldImages', {'mojeid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Arch': 'TextEdit', 'Vmap': 'TextEdit', 'Senti': 'TextEdit', 'VArch': 'TextEdit', 'VSenti': 'TextEdit', });
lyr_hekVsenti_2.set('fieldImages', {'mojeid': 'TextEdit', 'GRID_ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Arch': 'TextEdit', 'Vmap': 'TextEdit', 'Senti': 'TextEdit', 'VArch': 'TextEdit', 'VSenti': 'TextEdit', });
lyr_arch_3.set('fieldImages', {'Id': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_vmap_4.set('fieldImages', {'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'TextEdit', 'F_': 'TextEdit', 'ob': 'TextEdit', 'pow': 'TextEdit', });
lyr_senti_5.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_bugUnion_6.set('fieldImages', {'FID_sentin': 'TextEdit', 'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'FID_bugArc': 'TextEdit', 'Id_1': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'FID_bugVma': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_12': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_bugintersect_7.set('fieldImages', {'FID_sentin': 'TextEdit', 'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'FID_bugVma': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_1': 'TextEdit', 'FID_bugArc': 'TextEdit', 'Id_12': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_hekVarch_1.set('fieldLabels', {'mojeid': 'no label', 'GRID_ID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Arch': 'no label', 'Vmap': 'no label', 'Senti': 'no label', 'VArch': 'no label', 'VSenti': 'no label', });
lyr_hekVsenti_2.set('fieldLabels', {'mojeid': 'no label', 'GRID_ID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Arch': 'no label', 'Vmap': 'no label', 'Senti': 'no label', 'VArch': 'no label', 'VSenti': 'no label', });
lyr_arch_3.set('fieldLabels', {'Id': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_vmap_4.set('fieldLabels', {'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'F_': 'no label', 'ob': 'no label', 'pow': 'no label', });
lyr_senti_5.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_bugUnion_6.set('fieldLabels', {'FID_sentin': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'FID_bugArc': 'no label', 'Id_1': 'no label', 'Shape_Le_1': 'no label', 'FID_bugVma': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_12': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', });
lyr_bugintersect_7.set('fieldLabels', {'FID_sentin': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'FID_bugVma': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_1': 'no label', 'FID_bugArc': 'no label', 'Id_12': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', 'Shape_Area': 'no label', });
lyr_bugintersect_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});