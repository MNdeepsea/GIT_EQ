var wms_layers = [];


        var lyr_TectonicPlates_0 = new ol.layer.Tile({
            'title': 'Tectonic Plates',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://earthquake.usgs.gov/basemap/tiles/plates/{z}/{x}/{y}.png'
            })
        });
var format_ne_10m_admin_0_countries_1 = new ol.format.GeoJSON();
var features_ne_10m_admin_0_countries_1 = format_ne_10m_admin_0_countries_1.readFeatures(json_ne_10m_admin_0_countries_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ne_10m_admin_0_countries_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ne_10m_admin_0_countries_1.addFeatures(features_ne_10m_admin_0_countries_1);
var lyr_ne_10m_admin_0_countries_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ne_10m_admin_0_countries_1, 
                style: style_ne_10m_admin_0_countries_1,
                popuplayertitle: 'ne_10m_admin_0_countries',
                interactive: true,
                title: '<img src="styles/legend/ne_10m_admin_0_countries_1.png" /> ne_10m_admin_0_countries'
            });
var format_earthquakes_20250915_to_20250921_2 = new ol.format.GeoJSON();
var features_earthquakes_20250915_to_20250921_2 = format_earthquakes_20250915_to_20250921_2.readFeatures(json_earthquakes_20250915_to_20250921_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_earthquakes_20250915_to_20250921_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_earthquakes_20250915_to_20250921_2.addFeatures(features_earthquakes_20250915_to_20250921_2);
var lyr_earthquakes_20250915_to_20250921_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_earthquakes_20250915_to_20250921_2, 
                style: style_earthquakes_20250915_to_20250921_2,
                popuplayertitle: 'earthquakes_20250915_to_20250921',
                interactive: true,
    title: 'earthquakes_20250915_to_20250921<br />\
    <img src="styles/legend/earthquakes_20250915_to_20250921_2_0.png" /> 2.5-3.0<br />\
    <img src="styles/legend/earthquakes_20250915_to_20250921_2_1.png" /> 3.0-4.0<br />\
    <img src="styles/legend/earthquakes_20250915_to_20250921_2_2.png" /> 4.0-5.0<br />\
    <img src="styles/legend/earthquakes_20250915_to_20250921_2_3.png" /> 5.0-6.0<br />\
    <img src="styles/legend/earthquakes_20250915_to_20250921_2_4.png" /> 6.0+<br />' });

lyr_TectonicPlates_0.setVisible(true);lyr_ne_10m_admin_0_countries_1.setVisible(true);lyr_earthquakes_20250915_to_20250921_2.setVisible(true);
var layersList = [lyr_TectonicPlates_0,lyr_ne_10m_admin_0_countries_1,lyr_earthquakes_20250915_to_20250921_2];
lyr_ne_10m_admin_0_countries_1.set('fieldAliases', {'fid': 'fid', 'featurecla': 'featurecla', 'scalerank': 'scalerank', 'LABELRANK': 'LABELRANK', 'SOVEREIGNT': 'SOVEREIGNT', 'SOV_A3': 'SOV_A3', 'ADM0_DIF': 'ADM0_DIF', 'LEVEL': 'LEVEL', 'TYPE': 'TYPE', 'ADMIN': 'ADMIN', 'ADM0_A3': 'ADM0_A3', 'GEOU_DIF': 'GEOU_DIF', 'GEOUNIT': 'GEOUNIT', 'GU_A3': 'GU_A3', 'SU_DIF': 'SU_DIF', 'SUBUNIT': 'SUBUNIT', 'SU_A3': 'SU_A3', 'BRK_DIFF': 'BRK_DIFF', 'NAME': 'NAME', 'NAME_LONG': 'NAME_LONG', 'BRK_A3': 'BRK_A3', 'BRK_NAME': 'BRK_NAME', 'BRK_GROUP': 'BRK_GROUP', 'ABBREV': 'ABBREV', 'POSTAL': 'POSTAL', 'FORMAL_EN': 'FORMAL_EN', 'FORMAL_FR': 'FORMAL_FR', 'NAME_CIAWF': 'NAME_CIAWF', 'NOTE_ADM0': 'NOTE_ADM0', 'NOTE_BRK': 'NOTE_BRK', 'NAME_SORT': 'NAME_SORT', 'NAME_ALT': 'NAME_ALT', 'MAPCOLOR7': 'MAPCOLOR7', 'MAPCOLOR8': 'MAPCOLOR8', 'MAPCOLOR9': 'MAPCOLOR9', 'MAPCOLOR13': 'MAPCOLOR13', 'POP_EST': 'POP_EST', 'POP_RANK': 'POP_RANK', 'GDP_MD_EST': 'GDP_MD_EST', 'POP_YEAR': 'POP_YEAR', 'LASTCENSUS': 'LASTCENSUS', 'GDP_YEAR': 'GDP_YEAR', 'ECONOMY': 'ECONOMY', 'INCOME_GRP': 'INCOME_GRP', 'WIKIPEDIA': 'WIKIPEDIA', 'FIPS_10_': 'FIPS_10_', 'ISO_A2': 'ISO_A2', 'ISO_A3': 'ISO_A3', 'ISO_A3_EH': 'ISO_A3_EH', 'ISO_N3': 'ISO_N3', 'UN_A3': 'UN_A3', 'WB_A2': 'WB_A2', 'WB_A3': 'WB_A3', 'WOE_ID': 'WOE_ID', 'WOE_ID_EH': 'WOE_ID_EH', 'WOE_NOTE': 'WOE_NOTE', 'ADM0_A3_IS': 'ADM0_A3_IS', 'ADM0_A3_US': 'ADM0_A3_US', 'ADM0_A3_UN': 'ADM0_A3_UN', 'ADM0_A3_WB': 'ADM0_A3_WB', 'CONTINENT': 'CONTINENT', 'REGION_UN': 'REGION_UN', 'SUBREGION': 'SUBREGION', 'REGION_WB': 'REGION_WB', 'NAME_LEN': 'NAME_LEN', 'LONG_LEN': 'LONG_LEN', 'ABBREV_LEN': 'ABBREV_LEN', 'TINY': 'TINY', 'HOMEPART': 'HOMEPART', 'MIN_ZOOM': 'MIN_ZOOM', 'MIN_LABEL': 'MIN_LABEL', 'MAX_LABEL': 'MAX_LABEL', 'NE_ID': 'NE_ID', 'WIKIDATAID': 'WIKIDATAID', 'NAME_AR': 'NAME_AR', 'NAME_BN': 'NAME_BN', 'NAME_DE': 'NAME_DE', 'NAME_EN': 'NAME_EN', 'NAME_ES': 'NAME_ES', 'NAME_FR': 'NAME_FR', 'NAME_EL': 'NAME_EL', 'NAME_HI': 'NAME_HI', 'NAME_HU': 'NAME_HU', 'NAME_ID': 'NAME_ID', 'NAME_IT': 'NAME_IT', 'NAME_JA': 'NAME_JA', 'NAME_KO': 'NAME_KO', 'NAME_NL': 'NAME_NL', 'NAME_PL': 'NAME_PL', 'NAME_PT': 'NAME_PT', 'NAME_RU': 'NAME_RU', 'NAME_SV': 'NAME_SV', 'NAME_TR': 'NAME_TR', 'NAME_VI': 'NAME_VI', 'NAME_ZH': 'NAME_ZH', });
lyr_earthquakes_20250915_to_20250921_2.set('fieldAliases', {'mag': 'mag', 'place': 'place', 'time': 'time', 'alert': 'alert', 'status': 'status', 'tsunami': 'tsunami', 'depth': 'depth', 'longitude': 'longitude', 'latitude': 'latitude', 'detail_url': 'detail_url', 'event_id': 'event_id', 'time_str': 'time_str', 'date': 'date', 'datetime': 'datetime', 'time_iso': 'time_iso', 'date_only': 'date_only', 'time_only': 'time_only', 'unix_time': 'unix_time', 'year': 'year', 'month': 'month', 'day': 'day', 'hour': 'hour', 'day_of_week': 'day_of_week', 'day_name': 'day_name', });
lyr_ne_10m_admin_0_countries_1.set('fieldImages', {'fid': '', 'featurecla': '', 'scalerank': '', 'LABELRANK': '', 'SOVEREIGNT': '', 'SOV_A3': '', 'ADM0_DIF': '', 'LEVEL': '', 'TYPE': '', 'ADMIN': '', 'ADM0_A3': '', 'GEOU_DIF': '', 'GEOUNIT': '', 'GU_A3': '', 'SU_DIF': '', 'SUBUNIT': '', 'SU_A3': '', 'BRK_DIFF': '', 'NAME': '', 'NAME_LONG': '', 'BRK_A3': '', 'BRK_NAME': '', 'BRK_GROUP': '', 'ABBREV': '', 'POSTAL': '', 'FORMAL_EN': '', 'FORMAL_FR': '', 'NAME_CIAWF': '', 'NOTE_ADM0': '', 'NOTE_BRK': '', 'NAME_SORT': '', 'NAME_ALT': '', 'MAPCOLOR7': '', 'MAPCOLOR8': '', 'MAPCOLOR9': '', 'MAPCOLOR13': '', 'POP_EST': '', 'POP_RANK': '', 'GDP_MD_EST': '', 'POP_YEAR': '', 'LASTCENSUS': '', 'GDP_YEAR': '', 'ECONOMY': '', 'INCOME_GRP': '', 'WIKIPEDIA': '', 'FIPS_10_': '', 'ISO_A2': '', 'ISO_A3': '', 'ISO_A3_EH': '', 'ISO_N3': '', 'UN_A3': '', 'WB_A2': '', 'WB_A3': '', 'WOE_ID': '', 'WOE_ID_EH': '', 'WOE_NOTE': '', 'ADM0_A3_IS': '', 'ADM0_A3_US': '', 'ADM0_A3_UN': '', 'ADM0_A3_WB': '', 'CONTINENT': '', 'REGION_UN': '', 'SUBREGION': '', 'REGION_WB': '', 'NAME_LEN': '', 'LONG_LEN': '', 'ABBREV_LEN': '', 'TINY': '', 'HOMEPART': '', 'MIN_ZOOM': '', 'MIN_LABEL': '', 'MAX_LABEL': '', 'NE_ID': '', 'WIKIDATAID': '', 'NAME_AR': '', 'NAME_BN': '', 'NAME_DE': '', 'NAME_EN': '', 'NAME_ES': '', 'NAME_FR': '', 'NAME_EL': '', 'NAME_HI': '', 'NAME_HU': '', 'NAME_ID': '', 'NAME_IT': '', 'NAME_JA': '', 'NAME_KO': '', 'NAME_NL': '', 'NAME_PL': '', 'NAME_PT': '', 'NAME_RU': '', 'NAME_SV': '', 'NAME_TR': '', 'NAME_VI': '', 'NAME_ZH': '', });
lyr_earthquakes_20250915_to_20250921_2.set('fieldImages', {'mag': 'TextEdit', 'place': 'TextEdit', 'time': 'TextEdit', 'alert': 'TextEdit', 'status': 'TextEdit', 'tsunami': 'CheckBox', 'depth': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'detail_url': 'TextEdit', 'event_id': 'TextEdit', 'time_str': 'DateTime', 'date': 'DateTime', 'datetime': 'DateTime', 'time_iso': 'DateTime', 'date_only': 'DateTime', 'time_only': 'DateTime', 'unix_time': 'Range', 'year': 'Range', 'month': 'Range', 'day': 'Range', 'hour': 'Range', 'day_of_week': 'Range', 'day_name': 'TextEdit', });
lyr_ne_10m_admin_0_countries_1.set('fieldLabels', {'fid': 'no label', 'featurecla': 'no label', 'scalerank': 'no label', 'LABELRANK': 'no label', 'SOVEREIGNT': 'no label', 'SOV_A3': 'no label', 'ADM0_DIF': 'no label', 'LEVEL': 'no label', 'TYPE': 'no label', 'ADMIN': 'no label', 'ADM0_A3': 'no label', 'GEOU_DIF': 'no label', 'GEOUNIT': 'no label', 'GU_A3': 'no label', 'SU_DIF': 'no label', 'SUBUNIT': 'no label', 'SU_A3': 'no label', 'BRK_DIFF': 'no label', 'NAME': 'no label', 'NAME_LONG': 'no label', 'BRK_A3': 'no label', 'BRK_NAME': 'no label', 'BRK_GROUP': 'no label', 'ABBREV': 'no label', 'POSTAL': 'no label', 'FORMAL_EN': 'no label', 'FORMAL_FR': 'no label', 'NAME_CIAWF': 'no label', 'NOTE_ADM0': 'no label', 'NOTE_BRK': 'no label', 'NAME_SORT': 'no label', 'NAME_ALT': 'no label', 'MAPCOLOR7': 'no label', 'MAPCOLOR8': 'no label', 'MAPCOLOR9': 'no label', 'MAPCOLOR13': 'no label', 'POP_EST': 'no label', 'POP_RANK': 'no label', 'GDP_MD_EST': 'no label', 'POP_YEAR': 'no label', 'LASTCENSUS': 'no label', 'GDP_YEAR': 'no label', 'ECONOMY': 'no label', 'INCOME_GRP': 'no label', 'WIKIPEDIA': 'no label', 'FIPS_10_': 'no label', 'ISO_A2': 'no label', 'ISO_A3': 'no label', 'ISO_A3_EH': 'no label', 'ISO_N3': 'no label', 'UN_A3': 'no label', 'WB_A2': 'no label', 'WB_A3': 'no label', 'WOE_ID': 'no label', 'WOE_ID_EH': 'no label', 'WOE_NOTE': 'no label', 'ADM0_A3_IS': 'no label', 'ADM0_A3_US': 'no label', 'ADM0_A3_UN': 'no label', 'ADM0_A3_WB': 'no label', 'CONTINENT': 'no label', 'REGION_UN': 'no label', 'SUBREGION': 'no label', 'REGION_WB': 'no label', 'NAME_LEN': 'no label', 'LONG_LEN': 'no label', 'ABBREV_LEN': 'no label', 'TINY': 'no label', 'HOMEPART': 'no label', 'MIN_ZOOM': 'no label', 'MIN_LABEL': 'no label', 'MAX_LABEL': 'no label', 'NE_ID': 'no label', 'WIKIDATAID': 'no label', 'NAME_AR': 'no label', 'NAME_BN': 'no label', 'NAME_DE': 'no label', 'NAME_EN': 'no label', 'NAME_ES': 'no label', 'NAME_FR': 'no label', 'NAME_EL': 'no label', 'NAME_HI': 'no label', 'NAME_HU': 'no label', 'NAME_ID': 'no label', 'NAME_IT': 'no label', 'NAME_JA': 'no label', 'NAME_KO': 'no label', 'NAME_NL': 'no label', 'NAME_PL': 'no label', 'NAME_PT': 'no label', 'NAME_RU': 'no label', 'NAME_SV': 'no label', 'NAME_TR': 'no label', 'NAME_VI': 'no label', 'NAME_ZH': 'no label', });
lyr_earthquakes_20250915_to_20250921_2.set('fieldLabels', {'mag': 'no label', 'place': 'no label', 'time': 'no label', 'alert': 'no label', 'status': 'no label', 'tsunami': 'no label', 'depth': 'no label', 'longitude': 'no label', 'latitude': 'no label', 'detail_url': 'no label', 'event_id': 'no label', 'time_str': 'no label', 'date': 'no label', 'datetime': 'no label', 'time_iso': 'no label', 'date_only': 'no label', 'time_only': 'no label', 'unix_time': 'no label', 'year': 'no label', 'month': 'no label', 'day': 'no label', 'hour': 'no label', 'day_of_week': 'no label', 'day_name': 'no label', });
lyr_earthquakes_20250915_to_20250921_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});