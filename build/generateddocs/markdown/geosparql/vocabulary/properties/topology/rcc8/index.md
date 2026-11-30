
# GeoSPARQL Topology: RCC8 Properties (Model)

`ogc.geosparql.vocabulary.properties.topology.rcc8` *v0.1*

Properties which can be used to describe the topology of geometries using RCC8 relations

[*Status*](http://www.opengis.net/def/status): Under development

## Examples

### rcc8eq relation example
A feature is related to itself using the geo:rcc8eq relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:rcc8eq ex:MyPlace .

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


### rcc8dc relation example
A feature is related to another feature using the geo:rcc8dc relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:rcc8dc ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.2 34.3, -83.0 34.3, -83.0 34.5, -83.2 34.5, -83.2 34.3))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlace2Geom ;
  geo:rcc8dc ex:MyPlace .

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


### rcc8ec relation example
A feature is related to another feature using the geo:rcc8ec relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:rcc8ec ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature, geo:SpatialObject ;
  geo:hasGeometry ex:MyPlace2Geom .

ex:MyPlace2Geom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.2 34.3, -83.0 34.3, -83.0 34.5, -83.2 34.5, -83.2 34.3))"^^geo:wktLiteral  .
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


### rcc8po relation example
A feature is related to another feature using the geo:rcc8po relation.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .
@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix sf: <http://www.opengis.net/ont/sf#> .

ex:MyPlace rdf:type geo:Feature ;
     geo:hasGeometry ex:MyPlaceGeom ;
     geo:rcc8po ex:MyPlace2 .

ex:MyPlaceGeom rdf:type sf:Polygon ;
    geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2 rdf:type geo:Feature ;
     geo:hasGeometry ex:MyPlace2Geom  .

ex:MyPlace2Geom rdf:type sf:Polygon ;
    geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.3 34.0, -83.1 34.0, -83.1 34.2, -83.3 34.2, -83.3 34.0))"^^geo:wktLiteral .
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
        "coordinates": [[[-83.3, 34.0], 
                        [-83.1, 34.0], [-83.1, 34.2], 
                        [-83.3, 34.2], [-83.3, 34.0]]]
            },
        "properties":{"rdfs:label":"DExactGeom",
                        "geo:coordinateDimension": 2,
                        "geo:dimension": 2,
                        "geo:isEmpty": false,
                        "geo:isSimple": true,
                        "geo:spatialDimension":2      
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
              -83.3,
              34.0
            ],
            [
              -83.1,
              34.0
            ],
            [
              -83.1,
              34.2
            ],
            [
              -83.3,
              34.2
            ],
            [
              -83.3,
              34.0
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "DExactGeom",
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


### rcc8ntppi and rcc8ntpp relation example
A feature is related to another feature using the geo:rcc8ntppi relation. The inverse relation rccntpp is documented as well.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:rcc8ntppi ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature ;
  geo:hasGeometry ex:MyPlace2Geom ;
  geo:rcc8ntpp ex:MyPlace .

ex:MyPlace2Geom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.5 34.2, -83.3 34.2, -83.3 34.4, -83.5 34.4, -83.5 34.2))"^^geo:wktLiteral  .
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
        "coordinates": [[[-83.5, 34.2], [-83.3, 34.2], [-83.3, 34.4], [-83.5, 34.4], [-83.5, 34.2]]]
            },
        "properties":{"rdfs:label":"GExactGeom",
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
              -83.5,
              34.2
            ],
            [
              -83.3,
              34.2
            ],
            [
              -83.3,
              34.4
            ],
            [
              -83.5,
              34.4
            ],
            [
              -83.5,
              34.2
            ]
          ]
        ]
      },
      "properties": {
        "rdfs:label": "GExactGeom",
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


### rcc8tppi and rcc8tpp relation example
A feature is related to another feature using the geo:rcc8tppi relation. The inverse relation rcctpp is documented as well.
#### ttl
```ttl
@prefix ex: <http://example.org/ApplicationSchema#> .
@prefix geo: <http://www.opengis.net/ont/geosparql#> .

ex:MyPlace
  a ex:PlaceOfInterest, geo:Feature ;
  geo:hasGeometry ex:MyPlaceGeom ;
  geo:rcc8tppi ex:MyPlace2 .

ex:MyPlaceGeom
  a <http://www.opengis.net/ont/sf#Polygon>, geo:Geometry, <http://www.opengis.net/ont/gml#Polygon> ;
  geo:asWKT "<http://www.opengis.net/def/crs/OGC/1.3/CRS84> Polygon((-83.6 34.1, -83.2 34.1, -83.2 34.5, -83.6 34.5, -83.6 34.1))"^^geo:wktLiteral .

ex:MyPlace2
  a ex:PlaceOfInterest, geo:Feature ;
  geo:hasGeometry ex:MyPlace2Geom ;
  geo:rcc8tpp ex:MyPlace .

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
    }
  ]
}
```

## Sources

* [Spec section](https://opengeospatial.github.io/ogc-geosparql/geosparql11/document.html)

# For developers

The source code for this Building Block can be found in the following repository:

* URL: [https://github.com/opengeospatial/ogc-geosparql](https://github.com/opengeospatial/ogc-geosparql)
* Path: `_sources/vocabulary/properties/topology/rcc8`

