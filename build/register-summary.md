# GeoSPARQL

Building blocks for implementation of OGC GeoSPARQL using the OGC GeoSPARQL ontology and query language

Each building block defines a reusable JSON schema that is mapped to the equivalent GeoSPARQL concept.

Each fragment allows for transparent and validatable use of JSON-LD contexts to map schema elements to equivalent terms from the GeoSPARQL ontology. 

 _These components are under review by the GeoSPARQL SWG as candidate canonical implementations._ 

 Each building block allows for examples transformed to RDF, which in turn allows for the use of SHACL rules to enforce the semantics of the GeoSPARQL specifications.


## Building Blocks

### `ogc.geosparql.geof` — GeoSPARQL Functions

**Type:** model

The geof:is3D function tests if a given GeoSPARQL geometry contains a third dimension

### `ogc.geosparql.geof.nontopo` — GeoSPARQL Non SF Functions

**Type:** model

The geof:is3D function tests if a given GeoSPARQL geometry contains a third dimension

### `ogc.geosparql.geof.nontopo.is3D` — GeoSPARQL is3D Function

**Type:** model

The is3D function tests if a given GeoSPARQL goemetry contains a third dimension

### `ogc.geosparql.geof.topo.sf` — GeoSPARQL Topological Query Functions: Simple Features

**Type:** model

Simple Feature Topological Query Functions

### `ogc.geosparql.rif` — GeoSPARQL RIF Rules

**Type:** model

GeoSPARQL RIF Rules

### `ogc.geosparql.simplefeatures` — Simple Features Vocabulary

**Type:** model

The Simple Features vocabulary defines additional geometry types connected to the GeoSPARQL type hierarchy

### `ogc.geosparql.vocabulary` — GeoSPARQL Vocabulary

**Type:** model

The GeoSPARQL vocabulary allows to model geospatial features and geometries

### `ogc.geosparql.vocabulary.classes.feature` — GeoSPARQL Feature

**Type:** model

A building block defining a GeoSPARQL Feature

### `ogc.geosparql.vocabulary.classes.featurecollection` — GeoSPARQL FeatureCollection

**Type:** model

A building block defining a GeoSPARQL FeatureCollection

### `ogc.geosparql.vocabulary.classes.geometry` — GeoSPARQL Geometry

**Type:** model

A building block defining a GeoSPARQL Geometry

### `ogc.geosparql.vocabulary.classes.geometrycollection` — GeoSPARQL GeometryCollection

**Type:** model

A building block defining a GeoSPARQL GeometryCollection

### `ogc.geosparql.vocabulary.properties.feature` — GeoSPARQL Feature Properties

**Type:** model

Properties which can be used to describe a feature's attributes

### `ogc.geosparql.vocabulary.properties.geometry` — GeoSPARQL Geometry Properties

**Type:** model

Properties which can be used to describe a geometry's attributes

### `ogc.geosparql.vocabulary.properties.geometry.dimension` — GeoSPARQL Geometry Dimension Properties

**Type:** model

Properties which can be used to describe a geometry's dimensionality

### `ogc.geosparql.vocabulary.properties.serializations` — GeoSPARQL Ontology: Serializations

**Type:** model

Serializations of geometry formats supported by GeoSPARQL

### `ogc.geosparql.vocabulary.properties.spatialobject` — GeoSPARQL SpatialObject Properties

**Type:** model

The properties defined for a geo:SpatialObject

### `ogc.geosparql.vocabulary.properties.topology.egenhofer` — GeoSPARQL Topology: Egenhofer Properties

**Type:** model

Properties which can be used to describe the topology of geometries using RCC8 relations

### `ogc.geosparql.vocabulary.properties.topology.rcc8` — GeoSPARQL Topology: RCC8 Properties

**Type:** model

Properties which can be used to describe the topology of geometries using RCC8 relations

### `ogc.geosparql.vocabulary.properties.topology.sf` — GeoSPARQL Topology: Simple Feature Properties

**Type:** model

Properties which can be used to describe the topology of geometries using Simple Features relations

