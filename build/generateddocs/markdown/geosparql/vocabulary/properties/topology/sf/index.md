
# GeoSPARQL Topology: Simple Feature Properties (Model)

`ogc.geosparql.vocabulary.properties.topology.sf` *v0.1*

Properties which can be used to describe the topology of geometries using Simple Features relations

[*Status*](http://www.opengis.net/def/status): Under development

## Examples

### sfEquals relation example
A feature is related to itself using the geo:sfEquals relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:sfEquals ex:MyPlace .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.2 34.3, -83.0 34.3, -83.0 34.5, -83.2 34.5, -83.2 34.3))"^^geo:wktLiteral .
```

#### geojson
```geojson
{
  "type": "FeatureCollection",
  "features":[
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.2, 34.3], 
                    [-83.0, 34.3], [-83.0, 34.5], 
                    [-83.2, 34.5], [-83.2, 34.3]]]
        },
       "properties":{"rdfs:label":"MyPlace",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2 
                    }
    }
  ]
}
```

#### jsonld
```jsonld
{
  "@context": [
    {
      "mynamespace": "https://example.com/dataset/geo-demo/"
    },
    {}
  ],
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.2,
              34.3
            ],
            [
              -83.0,
              34.3
            ],
            [
              -83.0,
              34.5
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.2,
              34.3
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "MyPlace",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    }
  ]
}
```


### sfDisjoint relation example
A feature is related to another feature using the geo:sfDisjoint relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:sfDisjoint ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.2 34.3, -83.0 34.3, -83.0 34.5, -83.2 34.5, -83.2 34.3))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlace2Geom ;
  geo:sfDisjoint ex:MyPlace .

ex:MyPlace2Geom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.4 34.1, -83.4 34.3, -83.6 34.3, -83.6 34.1))"^^geo:wktLiteral  .
```

#### geojson
```geojson
{
  "type": "FeatureCollection",
  "features":[
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.4, 34.1], [-83.4, 34.3], 
                    [-83.6, 34.3], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"BExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2 
                    }
    },
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.2, 34.3], 
                    [-83.0, 34.3], [-83.0, 34.5], 
                    [-83.2, 34.5], [-83.2, 34.3]]]
        },
       "properties":{"rdfs:label":"CExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2 
                    }
    }
  ]
}
```

#### jsonld
```jsonld
{
  "@context": [
    {
      "mynamespace": "https://example.com/dataset/geo-demo/"
    },
    {}
  ],
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.4,
              34.1
            ],
            [
              -83.4,
              34.3
            ],
            [
              -83.6,
              34.3
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "BExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.2,
              34.3
            ],
            [
              -83.0,
              34.3
            ],
            [
              -83.0,
              34.5
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.2,
              34.3
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "CExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    }
  ]
}
```


### sfWithin and sfContains relation example
A feature is related to another feature using the geo:sfWithin and geo:sfContains relations.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .


ex:MyPlace
  a <http://example.org/ApplicationSchema#PlaceOfInterest>, <http://www.opengis.net/ont/geosparql#Feature>, <http://www.opengis.net/ont/geosparql#SpatialObject> ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:sfContains ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlace2Geom ;
  geo:sfWithin ex:MyPlace .

ex:MyPlace2Geom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.4 34.1, -83.4 34.3, -83.6 34.3, -83.6 34.1))"^^geo:wktLiteral  .
```

#### geojson
```geojson
{
  "type": "FeatureCollection",
  "features": [
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.2, 34.1], [-83.2, 34.5], 
                    [-83.6, 34.5], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"AExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false,
                     "geo:isSimple": true,
                     "geo:spatialDimension": 2 
                    }
    },    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.4, 34.1], [-83.4, 34.3], 
                    [-83.6, 34.3], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"BExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2 
                    }
    }, 
    { "type": "Feature",
      "geometry": { "type": "Point",
      "coordinates": [-83.5, 34.2]
        },
       "properties":{"rdfs:label":"BPointGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:isEmpty": false,
                     "geo:isSimple": true,
                     "geo:spatialDimension": 2 
                    }
    }  
  ]
}
```

#### jsonld
```jsonld
{
  "@context": [
    {
      "mynamespace": "https://example.com/dataset/geo-demo/"
    },
    {}
  ],
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.2,
              34.1
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.6,
              34.5
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "AExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.4,
              34.1
            ],
            [
              -83.4,
              34.3
            ],
            [
              -83.6,
              34.3
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "BExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -83.5,
          34.2
        ]
      },
      "properties": {
        "rdfs:label": "BPointGeom",
        "geo:coordinateDimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    }
  ]
}
```


### sfIntersects and sfOverlaps relation example
A feature is related to another feature using the geo:sfIntersects and geo:sfOverlaps relations.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .


ex:MyPlace
  a <http://example.org/ApplicationSchema#PlaceOfInterest>, <http://www.opengis.net/ont/geosparql#Feature>, <http://www.opengis.net/ont/geosparql#SpatialObject> ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:sfContains ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlace2Geom ;
  geo:sfWithin ex:MyPlace .

ex:MyPlace2Geom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.4 34.1, -83.4 34.3, -83.6 34.3, -83.6 34.1))"^^geo:wktLiteral  .
```

#### geojson
```geojson
{
  "type": "FeatureCollection",
  "features": [
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.2, 34.1], [-83.2, 34.5], 
                    [-83.6, 34.5], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"AExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false,
                     "geo:isSimple": true,
                     "geo:spatialDimension": 2 
                    }
    },    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.4, 34.1], [-83.4, 34.3], 
                    [-83.6, 34.3], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"BExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2 
                    }
    }, 
    { "type": "Feature",
      "geometry": { "type": "Point",
      "coordinates": [-83.5, 34.2]
        },
       "properties":{"rdfs:label":"BPointGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:isEmpty": false,
                     "geo:isSimple": true,
                     "geo:spatialDimension": 2 
                    }
    }  
  ]
}
```

#### jsonld
```jsonld
{
  "@context": [
    {
      "mynamespace": "https://example.com/dataset/geo-demo/"
    },
    {}
  ],
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.2,
              34.1
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.6,
              34.5
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "AExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.4,
              34.1
            ],
            [
              -83.4,
              34.3
            ],
            [
              -83.6,
              34.3
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "BExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -83.5,
          34.2
        ]
      },
      "properties": {
        "rdfs:label": "BPointGeom",
        "geo:coordinateDimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    }
  ]
}
```


### sfTouches relation example
A feature is related to another feature using the geo:sfTouches relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a <http://example.org/ApplicationSchema#PlaceOfInterest>, <http://www.opengis.net/ont/geosparql#Feature>, <http://www.opengis.net/ont/geosparql#SpatialObject> ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:sfTouches ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlace2Geom .

ex:MyPlace2Geom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.2 34.3, -83.0 34.3, -83.0 34.5, -83.2 34.5, -83.2 34.3))"^^geo:wktLiteral .
```

#### geojson
```geojson
{
  "type": "FeatureCollection",
  "features": [
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.2, 34.1], [-83.2, 34.5], 
                    [-83.6, 34.5], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"AExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false,
                     "geo:isSimple": true,
                     "geo:spatialDimension": 2 
                    }
    }, 
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.2, 34.3], 
                    [-83.0, 34.3], [-83.0, 34.5], 
                    [-83.2, 34.5], [-83.2, 34.3]]]
        },
       "properties":{"rdfs:label":"CExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2 
                    }
    }
  ]
}
```

#### jsonld
```jsonld
{
  "@context": [
    {
      "mynamespace": "https://example.com/dataset/geo-demo/"
    },
    {}
  ],
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.2,
              34.1
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.6,
              34.5
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "AExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.2,
              34.3
            ],
            [
              -83.0,
              34.3
            ],
            [
              -83.0,
              34.5
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.2,
              34.3
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "CExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    }
  ]
}
```


### sfCrosses relation example
A feature is related to another feature using the geo:sfCrosses relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix sf: <http://www.opengis.net/ont/sf#> .

ex:MyPlace rdf:type geo:Feature ;
     geo:hasGeometry ex:MyPlaceGeom ; .

ex:MyPlaceGeom rdf:type sf:Polygon ;
              geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2 rdf:type geo:Feature ;
     geo:hasGeometry ex:MyPlace2Geom ;
     geo:sfCrosses ex:MyPlace .

ex:MyPlace2Geom rdf:type sf:LineString ;
              geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> LineString(-83.4 34.0, -83.3 34.3)"^^geo:wktLiteral .
```

#### geojson
```geojson
{
  "type": "FeatureCollection",
  "features":[
    { "type": "Feature",
      "geometry": { "type": "Polygon",
      "coordinates": [[[-83.6,34.1], 
                    [-83.2, 34.1], [-83.2, 34.5], 
                    [-83.6, 34.5], [-83.6, 34.1]]]
        },
       "properties":{"rdfs:label":"AExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false,
                     "geo:isSimple": true,
                     "geo:spatialDimension": 2 
                    }
    },  
    { "type": "Feature",
      "geometry": { "type": "LineString",
      "coordinates": [[-83.4, 34.0], 
                    [-83.3, 34.3]]
        },
       "properties":{"rdfs:label":"EExactGeom",
                     "geo:coordinateDimension": 2 ,
                     "geo:dimension": 2 ,
                     "geo:isEmpty": false ,
                     "geo:isSimple": true ,
                     "geo:spatialDimension": 2                
                    }
    }
  ]
}
```

#### jsonld
```jsonld
{
  "@context": [
    {
      "mynamespace": "https://example.com/dataset/geo-demo/"
    },
    {}
  ],
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [
              -83.6,
              34.1
            ],
            [
              -83.2,
              34.1
            ],
            [
              -83.2,
              34.5
            ],
            [
              -83.6,
              34.5
            ],
            [
              -83.6,
              34.1
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "AExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "LineString",
        "coordinates": [
          [
            -83.4,
            34.0
          ],
          [
            -83.3,
            34.3
          ]
        ]
      },
      "properties": {
        "rdfs:label": "EExactGeom",
        "geo:coordinateDimension": 2,
        "geo:dimension": 2,
        "geo:isEmpty": false,
        "geo:isSimple": true,
        "geo:spatialDimension": 2
      }
    }
  ]
}
```

## Sources

* [Spec section](https://opengeospatial.github.io/ogc-geosparql/geosparql11/document.html)

# For developers

The source code for this Building Block can be found in the following repository:

* URL: [https://github.com/opengeospatial/ogc-geosparql](https://github.com/opengeospatial/ogc-geosparql)
* Path: `_sources/vocabulary/properties/topology/sf`

