import { useEffect } from 'react'
import { Chapter, CodeBlock, TabWrap, Callout, CompareTable, Accordion, PageHero } from '../components'
import { useMarkRead } from '../hooks/useMarkRead'

export default function Fiori() {
  const { getMarkReadProps } = useMarkRead('fiori')

  useEffect(() => {
    document.documentElement.style.setProperty('--module-color', 'var(--purple)')
    return () => {
      document.documentElement.style.removeProperty('--module-color')
    }
  }, [])

  /* ── Chapter 3 code strings ─────────────────────────────────── */
  const ch3LineReport = `<span class="ann">@UI.selectionField</span>: [{ position: 10 }]  <span class="cmt">// Show in filter bar, first field</span>
<span class="var">SalesOrder</span>,

<span class="ann">@UI.selectionField</span>: [{ position: 20 }]
<span class="var">SoldToParty</span>,

<span class="ann">@UI.selectionField</span>: [{ position: 30 }]
<span class="var">OverallStatus</span>,

<span class="ann">@UI.lineItem</span>: [
  { position: 10, label: <span class="str">'Sales Order'</span>, importance: #HIGH },
  { type: #FOR_ACTION, dataAction: <span class="str">'confirm'</span>,  <span class="cmt">// Toolbar action button</span>
    label: <span class="str">'Confirm'</span>, position: 100 }
]
<span class="var">SalesOrder</span>,

<span class="ann">@UI.lineItem</span>: [{ position: 20, label: <span class="str">'Customer'</span>, importance: #MEDIUM }]
<span class="var">SoldToPartyName</span>,

<span class="ann">@UI.lineItem</span>: [{ position: 30, label: <span class="str">'Net Amount'</span> }]
<span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'Currency'</span>
<span class="var">NetAmount</span>,

<span class="ann">@UI.lineItem</span>: [
  { position: 40, label: <span class="str">'Status'</span>,
    criticality: <span class="str">'OverallStatusCriticality'</span>,  <span class="cmt">// field providing color</span>
    criticalityRepresentation: #WITH_ICON }
]
<span class="var">OverallStatus</span>,

<span class="ann">@UI.lineItem</span>: [{ position: 50, label: <span class="str">'Order Date'</span> }]
<span class="var">OrderDate</span>`

  const ch3ObjectPage = `<span class="cmt">-- Header identification (drives the Object Page title bar)</span>
<span class="ann">@UI.headerInfo</span>: {
  typeName:       <span class="str">'Sales Order'</span>,
  typeNamePlural: <span class="str">'Sales Orders'</span>,
  title:   { type: #FIELD_GROUP_REFERENCE, value: <span class="str">'Title'</span> },
  description: { value: <span class="str">'SoldToPartyName'</span> }
}

<span class="cmt">-- Facets: sections on the Object Page</span>
<span class="ann">@UI.facets</span>: [
  { id: <span class="str">'GeneralInfo'</span>, type: #COLLECTION_FACET,
    label: <span class="str">'General Information'</span>, position: 10 },
  { id: <span class="str">'GI_Header'</span>, type: #REFERENCE_FACET,
    parentId: <span class="str">'GeneralInfo'</span>,
    label: <span class="str">'Order Header'</span>,  position: 10,
    targetQualifier: <span class="str">'OrderHeader'</span>,
    targetElement: <span class="str">'@UI.fieldGroup'</span> },
  { id: <span class="str">'Items'</span>, type: #REFERENCE_FACET,
    label: <span class="str">'Order Items'</span>,  position: 20,
    targetQualifier: <span class="str">'OrderItems'</span>,
    targetElement: <span class="str">'@UI.lineItem'</span> }
]

<span class="cmt">-- FieldGroup: columns within a facet section</span>
<span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'OrderHeader'</span>, position: 10 }]
<span class="var">SalesOrder</span>,

<span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'OrderHeader'</span>, position: 20 }]
<span class="var">OrderDate</span>,

<span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'OrderHeader'</span>, position: 30 }]
<span class="var">NetAmount</span>`

  const ch3Criticality = `<span class="cmt">-- Criticality values: 0=Neutral, 1=Red, 2=Orange, 3=Green</span>
<span class="cmt">-- Define a virtual or calculated field for criticality</span>
<span class="ann">@UI.hidden</span>: true
<span class="var">OverallStatusCriticality</span>  <span class="kw">as</span> OverallStatusCriticality,

<span class="cmt">-- OR use @UI.criticality with a fixed mapping</span>
<span class="ann">@UI.lineItem</span>: [{
  position: 40,
  criticality: <span class="str">'OverallStatusCriticality'</span>,
  criticalityRepresentation: <span class="str">'#WITH_ICON'</span>
}]
<span class="var">OverallStatus</span>

<span class="cmt">-- Criticality calculation in CDS using CASE</span>
<span class="kw">case</span> OverallStatus
  <span class="kw">when</span> <span class="str">'A'</span> <span class="kw">then</span> <span class="num">3</span>   <span class="cmt">-- A = Accepted → green</span>
  <span class="kw">when</span> <span class="str">'E'</span> <span class="kw">then</span> <span class="num">1</span>   <span class="cmt">-- E = Error → red</span>
  <span class="kw">when</span> <span class="str">'P'</span> <span class="kw">then</span> <span class="num">2</span>   <span class="cmt">-- P = Pending → orange</span>
  <span class="kw">else</span> <span class="num">0</span>
<span class="kw">end</span> <span class="kw">as</span> OverallStatusCriticality`

  const ch3HiddenMandatory = `<span class="cmt">-- Hidden: field in OData but not rendered (use for technical fields)</span>
<span class="ann">@UI.hidden</span>: true
<span class="var">IsActiveEntity</span>,

<span class="cmt">-- Mandatory based on a condition (dynamic)</span>
<span class="ann">@UI.fieldMandatoryExpression</span>: <span class="str">'IS_MANDATORY'</span>
<span class="var">DeliveryDate</span>,

<span class="cmt">-- Importance: affects responsive hiding on small screens</span>
<span class="cmt">-- #HIGH: always visible  #MEDIUM: tablet+  #LOW: desktop only</span>
<span class="ann">@UI.lineItem</span>: [{ position: 10, importance: #HIGH  }] <span class="var">SalesOrder</span>,
<span class="ann">@UI.lineItem</span>: [{ position: 20, importance: #MEDIUM }] <span class="var">CustomerName</span>,
<span class="ann">@UI.lineItem</span>: [{ position: 30, importance: #LOW   }] <span class="var">PurchaseOrder</span>,

<span class="cmt">-- textArrangement: control how text/code shown together</span>
<span class="ann">@UI.textArrangement</span>: #TEXT_FIRST
<span class="ann">@ObjectModel.text.element</span>: [<span class="str">'OverallStatusText'</span>]
<span class="var">OverallStatus</span>`

  /* ── Chapter 4 code strings ─────────────────────────────────── */
  const ch4Manifest = `{
  <span class="str">"sap.app"</span>: {
    <span class="str">"id"</span>: <span class="str">"com.myco.salesorders"</span>,
    <span class="str">"type"</span>: <span class="str">"application"</span>,
    <span class="str">"dataSources"</span>: {
      <span class="str">"mainService"</span>: {
        <span class="str">"uri"</span>: <span class="str">"/sap/opu/odata4/sap/z_sales_order_srv/srvd/sap/z_sales_order/0001/"</span>,
        <span class="str">"type"</span>: <span class="str">"OData"</span>,
        <span class="str">"settings"</span>: { <span class="str">"odataVersion"</span>: <span class="str">"4.0"</span> }
      }
    }
  },
  <span class="str">"sap.ui5"</span>: {
    <span class="str">"dependencies"</span>: {
      <span class="str">"libs"</span>: {
        <span class="str">"sap.fe.templates"</span>: {}
      }
    },
    <span class="str">"routing"</span>: {
      <span class="str">"routes"</span>: [
        { <span class="str">"name"</span>: <span class="str">"SalesOrderList"</span>,  <span class="str">"pattern"</span>: <span class="str">""</span>,
          <span class="str">"target"</span>: <span class="str">"SalesOrderList"</span> },
        { <span class="str">"name"</span>: <span class="str">"SalesOrderDetails"</span>, <span class="str">"pattern"</span>: <span class="str">"SalesOrderSet({key})"</span>,
          <span class="str">"target"</span>: <span class="str">"SalesOrderDetails"</span> }
      ],
      <span class="str">"targets"</span>: {
        <span class="str">"SalesOrderList"</span>: {
          <span class="str">"type"</span>: <span class="str">"Component"</span>,
          <span class="str">"id"</span>: <span class="str">"SalesOrderList"</span>,
          <span class="str">"name"</span>: <span class="str">"sap.fe.templates.ListReport"</span>,
          <span class="str">"options"</span>: {
            <span class="str">"settings"</span>: {
              <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
              <span class="str">"initialLoad"</span>: <span class="str">"Enabled"</span>
            }
          }
        },
        <span class="str">"SalesOrderDetails"</span>: {
          <span class="str">"type"</span>: <span class="str">"Component"</span>,
          <span class="str">"id"</span>: <span class="str">"SalesOrderDetails"</span>,
          <span class="str">"name"</span>: <span class="str">"sap.fe.templates.ObjectPage"</span>,
          <span class="str">"options"</span>: {
            <span class="str">"settings"</span>: {
              <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>
            }
          }
        }
      }
    }
  }
}`

  const ch4CDS = `<span class="ann">@UI.headerInfo</span>: {
  typeName: <span class="str">'Sales Order'</span>, typeNamePlural: <span class="str">'Sales Orders'</span>,
  title: { type: #STANDARD, value: <span class="str">'SalesOrder'</span> },
  description: { value: <span class="str">'SoldToPartyName'</span> }
}

<span class="ann">@UI.presentationVariant</span>: [{
  sortOrder: [{ by: <span class="str">'OrderDate'</span>, direction: #DESC }],
  visualizations: [{ type: #AS_LINEITEM }]
}]

<span class="kw">define</span> <span class="kw">root</span> view <span class="kw">entity</span> <span class="cls">ZI_SALES_ORDER</span> ... {
  <span class="ann">@UI.selectionField</span>: [{ position: 10 }]
  <span class="ann">@UI.lineItem</span>: [{ position: 10, label: <span class="str">'Order'</span>, importance: #HIGH }]
  <span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'Header'</span>, position: 10 }]
  key SalesOrder,

  <span class="ann">@UI.selectionField</span>: [{ position: 20 }]
  <span class="ann">@UI.lineItem</span>: [{ position: 20, label: <span class="str">'Customer'</span> }]
  <span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'Header'</span>, position: 20 }]
  SoldToPartyName,

  <span class="ann">@UI.lineItem</span>: [{ position: 30, label: <span class="str">'Amount'</span> }]
  <span class="ann">@UI.fieldGroup</span>: [{ qualifier: <span class="str">'Header'</span>, position: 30 }]
  <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'Currency'</span>
  NetAmount,

  <span class="ann">@UI.selectionField</span>: [{ position: 30 }]
  <span class="ann">@UI.lineItem</span>: [{ position: 40, criticality: <span class="str">'StatusCriticality'</span> }]
  OverallStatus

  <span class="ann">@UI.facets</span>: [{
    id: <span class="str">'GeneralInfo'</span>, type: #COLLECTION_FACET, label: <span class="str">'General'</span>, position: 10
  },{
    id: <span class="str">'GI_Header'</span>, parentId: <span class="str">'GeneralInfo'</span>,
    type: #REFERENCE_FACET, targetQualifier: <span class="str">'Header'</span>,
    label: <span class="str">'Order Details'</span>, position: 10
  }]
}`

  const ch4FCL = `<span class="cmt">// Add to sap.ui5 → routing → config</span>
{
  <span class="str">"routerClass"</span>: <span class="str">"sap.f.routing.Router"</span>,
  <span class="str">"controlId"</span>: <span class="str">"appControl"</span>,
  <span class="str">"controlAggregation"</span>: <span class="str">"beginColumnPages"</span>
}

<span class="cmt">// SalesOrderList target: add layoutData</span>
<span class="str">"SalesOrderList"</span>: {
  <span class="str">"controlAggregation"</span>: <span class="str">"beginColumnPages"</span>,
  <span class="str">"options"</span>: {
    <span class="str">"settings"</span>: {
      <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
      <span class="str">"defaultLayoutType"</span>: <span class="str">"OneColumn"</span>,
      <span class="str">"maxColumnsCount"</span>: <span class="str">"2"</span>
    }
  }
}

<span class="cmt">// SalesOrderDetails target: mid column</span>
<span class="str">"SalesOrderDetails"</span>: {
  <span class="str">"controlAggregation"</span>: <span class="str">"midColumnPages"</span>,
  <span class="str">"options"</span>: {
    <span class="str">"settings"</span>: {
      <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>
    }
  }
}`

  /* ── Chapter 5 code string ──────────────────────────────────── */
  const ch5ALP = `<span class="ann">@Analytics.query</span>: true           <span class="cmt">-- Enables analytical query protocol</span>

<span class="ann">@UI.chart</span>: [{
  qualifier: <span class="str">'SalesChart'</span>,
  title: <span class="str">'Revenue by Sales Org'</span>,
  chartType: <span class="str">'#COLUMN'</span>,
  dimensions: [{ value: <span class="str">'SalesOrganization'</span> }],
  measures: [{ value: <span class="str">'TotalRevenue'</span> }]
}]

<span class="ann">@UI.presentationVariant</span>: [{
  qualifier: <span class="str">'Default'</span>,
  sortOrder: [{ by: <span class="str">'TotalRevenue'</span>, direction: #DESC }],
  visualizations: [
    { type: #AS_CHART, qualifier: <span class="str">'SalesChart'</span> },
    { type: #AS_LINEITEM }                        <span class="cmt">-- Shows table below chart</span>
  ]
}]

<span class="ann">@UI.KPI</span>: [{
  qualifier: <span class="str">'TotalRevKPI'</span>,
  dataPoint: { title: <span class="str">'Total Revenue'</span>, value: <span class="str">'TotalRevenue'</span> },
  detail: {
    chart: { qualifier: <span class="str">'SalesChart'</span> }
  }
}]

<span class="cmt">-- Dimension: grouping dimension for chart</span>
<span class="ann">@Analytics.dimension</span>: true
SalesOrganization,

<span class="cmt">-- Measure: aggregated numeric value</span>
<span class="ann">@Analytics.measure</span>: true
<span class="ann">@Aggregation.default</span>: #SUM
<span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'Currency'</span>
TotalRevenue`

  /* ── Chapter 6 code strings ─────────────────────────────────── */
  const ch6OVP = `<span class="str">"sap.ovp"</span>: {
  <span class="str">"globalFilterModel"</span>: <span class="str">"mainService"</span>,
  <span class="str">"globalFilterEntityType"</span>: <span class="str">"SalesOrderType"</span>,
  <span class="str">"cards"</span>: {
    <span class="str">"card001"</span>: {
      <span class="str">"model"</span>: <span class="str">"mainService"</span>,
      <span class="str">"template"</span>: <span class="str">"sap.ovp.cards.list"</span>,
      <span class="str">"settings"</span>: {
        <span class="str">"title"</span>: <span class="str">"Open Sales Orders"</span>,
        <span class="str">"subTitle"</span>: <span class="str">"Highest Value First"</span>,
        <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
        <span class="str">"sortBy"</span>: <span class="str">"NetAmount"</span>,
        <span class="str">"sortOrder"</span>: <span class="str">"descending"</span>,
        <span class="str">"annotationPath"</span>: <span class="str">"com.sap.vocabularies.UI.v1.LineItem"</span>,
        <span class="str">"listFlavor"</span>: <span class="str">"bar"</span>
      }
    },
    <span class="str">"card002"</span>: {
      <span class="str">"model"</span>: <span class="str">"mainService"</span>,
      <span class="str">"template"</span>: <span class="str">"sap.ovp.cards.charts.analytical"</span>,
      <span class="str">"settings"</span>: {
        <span class="str">"title"</span>: <span class="str">"Revenue by Month"</span>,
        <span class="str">"entitySet"</span>: <span class="str">"SalesKPISet"</span>,
        <span class="str">"chartAnnotationPath"</span>:
          <span class="str">"com.sap.vocabularies.UI.v1.Chart#RevenueChart"</span>
      }
    }
  }
}`

  const ch6Worklist = `<span class="str">"targets"</span>: {
  <span class="str">"ApprovalWorklist"</span>: {
    <span class="str">"type"</span>: <span class="str">"Component"</span>,
    <span class="str">"id"</span>: <span class="str">"ApprovalWorklist"</span>,
    <span class="str">"name"</span>: <span class="str">"sap.fe.templates.ListReport"</span>,
    <span class="str">"options"</span>: {
      <span class="str">"settings"</span>: {
        <span class="str">"entitySet"</span>: <span class="str">"ApprovalItemSet"</span>,
        <span class="str">"isWorklist"</span>: <span class="str">"true"</span>,
        <span class="str">"initialLoad"</span>: <span class="str">"Enabled"</span>,
        <span class="str">"liveMode"</span>: <span class="str">"true"</span>
      }
    }
  }
}

<span class="cmt">// Worklist CDS: @UI.lineItem only (no @UI.selectionField — no filter bar)</span>`

  /* ── Chapter 7 code strings ─────────────────────────────────── */
  const ch7CustomSection = `<span class="cmt">&lt;!-- ext/CustomSection.fragment.xml --&gt;</span>
&lt;<span class="kw">core:FragmentDefinition</span>
  xmlns:core=<span class="str">"sap.ui.core"</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:macros=<span class="str">"sap.fe.macros"</span>&gt;

  &lt;<span class="kw">VBox</span> class=<span class="str">"sapUiSmallMargin"</span>&gt;
    &lt;<span class="kw">Title</span> text=<span class="str">"Delivery Information"</span> /&gt;

    <span class="cmt">&lt;!-- macros:Field: renders a CDS field with full annotation support --&gt;</span>
    &lt;<span class="kw">macros:Field</span>
      metaPath=<span class="str">"DeliveryDate"</span>
      id=<span class="str">"deliveryDateField"</span> /&gt;

    &lt;<span class="kw">Button</span>
      text=<span class="str">"Check Stock"</span>
      press=<span class="str">".extension.com.myco.salesorders.CustomSectionController.onCheckStock"</span> /&gt;
  &lt;/<span class="kw">VBox</span>&gt;
&lt;/<span class="kw">core:FragmentDefinition</span>&gt;`

  const ch7Controller = `<span class="cmt">// ext/CustomSectionController.controller.js</span>
<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/core/mvc/ControllerExtension"</span>,
  <span class="str">"sap/ui/core/mvc/OverrideExecution"</span>
], <span class="kw">function</span>(ControllerExtension, OverrideExecution) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> ControllerExtension.extend(
    <span class="str">"com.myco.salesorders.CustomSectionController"</span>, {
    metadata: {
      methods: {
        onCheckStock: { public: <span class="kw">true</span>, final: <span class="kw">false</span> }
      }
    },

    onCheckStock: <span class="kw">function</span>(oEvent) {
      <span class="kw">const</span> oContext = <span class="kw">this</span>.base.getExtensionAPI().getSelectedContexts()[<span class="num">0</span>];
      <span class="kw">const</span> sSalesOrder = oContext.getProperty(<span class="str">"SalesOrder"</span>);
      <span class="cmt">// Call backend action or navigate</span>
      <span class="kw">this</span>.base.getExtensionAPI().invokeAction(
        <span class="str">"com.sap.namespace.SalesOrderService.checkStock"</span>,
        { contexts: oContext }
      );
    }
  });
});`

  const ch7CustomColumn = `<span class="str">"SalesOrderList"</span>: {
  <span class="str">"options"</span>: {
    <span class="str">"settings"</span>: {
      <span class="str">"entitySet"</span>: <span class="str">"SalesOrderSet"</span>,
      <span class="str">"controlConfiguration"</span>: {
        <span class="str">"@com.sap.vocabularies.UI.v1.LineItem"</span>: {
          <span class="str">"columns"</span>: {
            <span class="str">"CustomStatusColumn"</span>: {
              <span class="str">"header"</span>: <span class="str">"Custom Status"</span>,
              <span class="str">"width"</span>: <span class="str">"12rem"</span>,
              <span class="str">"position"</span>: {
                <span class="str">"placement"</span>: <span class="str">"After"</span>,
                <span class="str">"anchor"</span>: <span class="str">"DataField::OverallStatus"</span>
              },
              <span class="str">"template"</span>:
                <span class="str">"com.myco.salesorders.ext.fragment.CustomStatusCell"</span>
            }
          }
        }
      }
    }
  }
}`

  /* ── Chapter 8 code strings ─────────────────────────────────── */
  const ch8Tile = `<span class="cmt">Launchpad tile setup — on-premise S/4HANA:</span>

<span class="num">1</span>. Register app in SICF:
   - ICF path: /sap/bc/ui5_ui5/sap/&lt;app_id&gt;/
   - Activate the service node

<span class="num">2</span>. Create Catalog in /UI2/FLPD_CONF (Fiori Launchpad Designer):
   - Catalog ID: Z_SALES_CATALOG
   - Add App → Select app from ABAP repo

<span class="num">3</span>. Create Tile in the catalog:
   - Type: SAP Fiori app (URL pattern)
   - Semantic Object: SalesOrder
   - Action: manage
   - Title / Subtitle / Icon (SAP-icon://sales-order)

<span class="num">4</span>. Create Target Mapping:
   - Semantic Object: SalesOrder
   - Action: manage
   - Application Type: SAPUI5
   - Application ID: com.myco.salesorders

<span class="num">5</span>. Assign catalog to role via PFCG:
   - Role: Z_SALES_ROLE
   - Launchpad tab → Add catalog → Z_SALES_CATALOG
   - Assign group (Home page section)

<span class="num">6</span>. Transport:
   - Export via workbench request
   - /UI2/FLPD_CONF tiles use content transport`

  const ch8Intent = `<span class="kw">sap.ui.define</span>([<span class="str">"sap/ushell/Container"</span>], <span class="kw">function</span>() {
  <span class="str">"use strict"</span>;

  <span class="cmt">// Navigate to app by semantic object + action</span>
  <span class="kw">sap.ushell.Container</span>.getServiceAsync(<span class="str">"CrossApplicationNavigation"</span>)
    .then(<span class="kw">function</span>(oCrossNav) {

      <span class="cmt">// 1. Navigate to another app</span>
      oCrossNav.toExternal({
        target: {
          semanticObject: <span class="str">"SalesOrder"</span>,
          action: <span class="str">"manage"</span>
        },
        params: {
          <span class="str">"SalesOrder"</span>: <span class="str">"0000000100"</span>
        }
      });

      <span class="cmt">// 2. Check if intent is supported before navigating</span>
      oCrossNav.isIntentSupported([<span class="str">"#SalesOrder-manage"</span>])
        .then(<span class="kw">function</span>(oResult) {
          <span class="kw">if</span> (oResult[<span class="str">"#SalesOrder-manage"</span>].supported) {
            oCrossNav.toExternal({ target: {
              semanticObject: <span class="str">"SalesOrder"</span>, action: <span class="str">"manage"</span>
            }});
          }
        });

      <span class="cmt">// 3. Back navigation to Launchpad</span>
      oCrossNav.toExternal({ target: { shellHash: <span class="str">"#Shell-home"</span> } });
    });
});`

  const ch8Tcodes = `<span class="str">/UI2/FLPD_CONF</span>    — Fiori Launchpad Designer (on-premise)
<span class="str">/UI2/FLP</span>           — Open Fiori Launchpad directly
<span class="str">/UI5/APP_INDEX_CALC</span> — Rebuild app index (ABAP Front-End Server)
<span class="str">/UI5/UI5_REPOSITORY_LOAD</span> — Deploy UI5 app from file system
<span class="str">SICF</span>               — Configure and activate HTTP services
<span class="str">SU01</span>               — User maintenance (roles/authorizations)
<span class="str">PFCG</span>               — Role maintenance (Fiori catalogs/groups)
<span class="str">SPRO</span>               — Configuration (Fiori Launchpad settings)
<span class="str">/IWFND/MAINT_SERVICE</span> — OData service maintenance (activate SAP services)
<span class="str">/IWFND/GW_CLIENT</span>   — OData test client (debug requests/responses)
<span class="str">/IWFND/ERROR_LOG</span>   — OData Gateway error log
<span class="str">STRUST</span>             — SSL trust manager (for HTTPS destinations)
<span class="str">SMICM</span>             — ICM monitoring (HTTP/S configuration)`

  /* ── Chapter 10 code strings ─────────────────────────────────── */
  const ch10MTA = `ID: com.myco.salesorders
_schema-version: <span class="str">"3.1"</span>
version: 1.0.0

modules:
  - name: com.myco.salesorders-app
    type: html5
    path: .
    build-parameters:
      build-result: dist
      builder: custom
      commands:
        - npm install
        - npm run build:cf
      supported-platforms: []

  - name: com.myco.salesorders-dest-content
    type: com.sap.application.content
    requires:
      - name: com.myco.salesorders-dest-srv
        parameters:
          content-target: true
    parameters:
      content:
        instance:
          destinations:
            - Name: S4HANA_System
              Authentication: OAuth2SAMLBearerAssertion
              tokenServiceURL: https://&lt;tenant&gt;.authentication.eu10.hana.ondemand.com/oauth/token
              URL: https://&lt;s4hana-host&gt;.hana.ondemand.com

resources:
  - name: com.myco.salesorders-dest-srv
    type: org.cloudfoundry.managed-service
    parameters:
      service: destination
      service-plan: lite
  - name: com.myco.salesorders-html5-host
    type: org.cloudfoundry.managed-service
    parameters:
      service: html5-apps-repo
      service-plan: app-host`

  const ch10Dest = `<span class="cmt">BTP Destination for S/4HANA On-Premise (via Cloud Connector):</span>

Name:             S4HANA_DEV
Type:             HTTP
URL:              http://s4hana-backend:8000
ProxyType:        OnPremise            <span class="cmt">← routes through Cloud Connector</span>
Authentication:   PrincipalPropagation  <span class="cmt">← passes logged-in BTP user to S/4</span>
WebIDEEnabled:    true
WebIDEUsage:      odata_gen,odata_abap,dev_abap

<span class="cmt">Additional properties:</span>
sap-client:       100
sap-language:     EN

<span class="cmt">For S/4HANA Cloud Public Edition (direct, no Cloud Connector):</span>
Type:             HTTP
URL:              https://&lt;tenant&gt;.s4hana.cloud.sap
Authentication:   OAuth2SAMLBearerAssertion
tokenServiceURL:  https://&lt;tenant&gt;.authentication.eu10.hana.ondemand.com/oauth/token
clientId:         &lt;from BTP XSUAA instance&gt;`

  const ch10XsApp = `{
  <span class="str">"welcomeFile"</span>: <span class="str">"/index.html"</span>,
  <span class="str">"authenticationMethod"</span>: <span class="str">"route"</span>,
  <span class="str">"routes"</span>: [
    {
      <span class="str">"source"</span>: <span class="str">"^/sap/opu/odata/(.*)"</span>,
      <span class="str">"target"</span>: <span class="str">"/sap/opu/odata/$1"</span>,
      <span class="str">"destination"</span>: <span class="str">"S4HANA_DEV"</span>,
      <span class="str">"authenticationType"</span>: <span class="str">"xsuaa"</span>
    },
    {
      <span class="str">"source"</span>: <span class="str">"^/sap/bc/lrep/(.*)"</span>,
      <span class="str">"target"</span>: <span class="str">"/sap/bc/lrep/$1"</span>,
      <span class="str">"destination"</span>: <span class="str">"S4HANA_DEV"</span>
    },
    {
      <span class="str">"source"</span>: <span class="str">"^(.*)$"</span>,
      <span class="str">"target"</span>: <span class="str">"$1"</span>,
      <span class="str">"service"</span>: <span class="str">"html5-apps-repo-rt"</span>,
      <span class="str">"authenticationType"</span>: <span class="str">"xsuaa"</span>
    }
  ]
}`

  /* ── Accordion items for Chapter 9 ─────────────────────────── */
  const ch9AccordionItems = [
    {
      title: 'How to find the right app',
      content: (
        <ol>
          <li>Open <strong>fiori.sap.com</strong> (SAP Fiori Apps Reference Library)</li>
          <li>Filter by: <em>Line of Business</em> (e.g. Sales), <em>Business Role</em> (e.g. Internal Sales Representative), or <em>SAP Product</em> (S/4HANA Cloud)</li>
          <li>Click the app tile → <em>Implementation Information</em> tab</li>
          <li>Note the <strong>App ID</strong> (e.g. F0716), <strong>OData Service</strong> (e.g. API_SALES_ORDER_SRV), and <strong>Backend Component</strong> (SAP_APPL)</li>
          <li>The <em>Feature / Enhancement</em> tab shows release-specific new features</li>
        </ol>
      ),
    },
    {
      title: 'App types in the library',
      content: (
        <CompareTable
          headers={['Type', 'Description', 'Extensible?']}
          rows={[
            ['Fiori Elements', 'Annotation-driven, generated from CDS', '<span class="col-yes">Yes (extension points)</span>'],
            ['SAPUI5 (Freestyle)', 'Hand-coded XML views + controllers', '<span class="col-yes">Yes (SAP Extensibility Framework)</span>'],
            ['Web Dynpro ABAP', 'Legacy — rendered in iFrame within FLP', '<span class="col-no">Limited</span>'],
            ['SAP GUI for HTML', 'Classic transactions wrapped in FLP tile', '<span class="col-no">No</span>'],
          ]}
        />
      ),
    },
    {
      title: 'SAP Build Apps / Build Work Zone',
      content: (
        <p><strong>SAP Build Apps</strong> (formerly AppGyver) is a no-code/low-code tool for building mobile and web apps on BTP. It generates SAPUI5 artifacts and can consume OData services. <strong>SAP Build Work Zone</strong> is the BTP-based Fiori Launchpad service — it replaces on-premise FLP configuration with a guided site-builder UI and supports both SAP Fiori apps and third-party content cards.</p>
      ),
    },
  ]

  return (
    <>
      <PageHero
        eyebrow="Module 05"
        title="SAP Fiori"
        description="End-to-end guide to SAP Fiori: design principles, Fiori Elements floorplans, @UI annotations for annotation-driven UIs, extensibility, Fiori Launchpad administration, and BTP vs on-premise deployment."
        tags={[
          { label: 'Fiori Elements', type: 'fiori' },
          { label: 'S/4HANA 2023', type: 'new' },
          { label: 'Fiori 2024', type: 'perf' },
        ]}
      />

      {/* ── CH 1 — Design Principles ─────────────────────────── */}
      <Chapter
        id="ch-1"
        eyebrow="Chapter 01 · Fiori"
        title="SAP Fiori Design Principles"
        readTime="10 min read"
        {...getMarkReadProps('ch-1')}
      >
        <p>SAP Fiori is a design system and application framework built on five core principles: <strong>role-based</strong> (show only what's relevant per role), <strong>responsive</strong> (adapts to phone/tablet/desktop), <strong>simple</strong> (minimize clicks for key tasks), <strong>coherent</strong> (consistent UX across all SAP products), and <strong>delightful</strong> (add value, reduce friction). These principles guide both pre-built SAP apps and custom development.</p>
        <p>SAP Fiori 3 (the current design language) introduced the SAP Quartz theme and expanded to enterprise-scale layouts. Fiori 2024 guidelines extend horizon theming and dark mode support. All design assets live in the SAP Fiori Design Guidelines and the Fiori Design Stencils.</p>

        <CompareTable
          headers={['Generation', 'Theme', 'Key Feature', 'SAPUI5 Version']}
          rows={[
            ['Fiori 1', 'Blue Crystal', 'Original 3-tier tile launchpad', '1.26+'],
            ['Fiori 2', 'Belize', 'Shell bar, side navigation', '1.44+'],
            ['Fiori 3', 'Quartz (Horizon)', 'Unified shell, dark mode, BTP', '1.76+'],
          ]}
        />

        <Callout type="tip" title="Fiori for iOS / Android">
          <p>SAP Fiori for iOS and Android provide native guidelines and pre-built components aligned with SAP Fiori principles. Custom mobile apps using MDK (Mobile Development Kit) follow these guidelines automatically. Web apps must implement them explicitly through SAPUI5 responsive controls.</p>
        </Callout>
      </Chapter>

      {/* ── CH 2 — Fiori Floorplans ──────────────────────────── */}
      <Chapter
        id="ch-2"
        eyebrow="Chapter 02 · Fiori"
        title="Fiori Floorplans"
        readTime="14 min read"
        {...getMarkReadProps('ch-2')}
      >
        <p>A <strong>floorplan</strong> is an established layout template for a specific type of user interaction. Choosing the right floorplan before annotating your CDS views is critical — the floorplan determines which annotations are required and how the generated UI is structured. Fiori Elements reads the annotations and instantiates the matching floorplan pattern automatically.</p>

        <CompareTable
          headers={['Floorplan', 'Use Case', 'Key Annotations', 'Typical Entity']}
          rows={[
            ['List Report (LR)', 'Search + list navigation to detail', '@UI.selectionField, @UI.lineItem', 'Root entity with key'],
            ['Object Page (OP)', 'Detail view / edit of single record', '@UI.facets, @UI.fieldGroup', 'Root or child entity'],
            ['Analytical List Page (ALP)', 'KPI + list hybrid analysis', '@UI.chart, @UI.presentationVariant', 'Aggregate/cube entity'],
            ['Overview Page (OVP)', 'Role-based dashboard with cards', 'Card manifest config', 'Multiple entities'],
            ['Worklist', 'Process queue (no filter bar)', '@UI.lineItem', 'Work items (task, alert)'],
            ['Flexible Column Layout (FCL)', 'LR + OP side-by-side', 'Manifest routing config', 'LR+OP combined'],
          ]}
        />

        <Callout type="info" title="Fiori Elements vs custom SAPUI5">
          <p>Fiori Elements generates the entire UI from annotations — zero custom XML views or controllers needed for standard scenarios. Custom SAPUI5 gives full control but requires maintaining all UI code manually. SAP recommends Fiori Elements for all transactional and analytical apps and custom SAPUI5 only for highly specialized interactions not covered by any floorplan.</p>
        </Callout>
      </Chapter>

      {/* ── CH 3 — @UI Annotations ───────────────────────────── */}
      <Chapter
        id="ch-3"
        eyebrow="Chapter 03 · Fiori"
        title="@UI Annotations"
        readTime="20 min read"
        {...getMarkReadProps('ch-3')}
      >
        <p>@UI annotations instruct Fiori Elements on how to render fields. They are defined in CDS views and propagated through the OData metadata to the frontend. The key distinction: <code>@UI.lineItem</code> controls the list/table column, <code>@UI.selectionField</code> controls filter bar fields, <code>@UI.facets</code> and <code>@UI.fieldGroup</code> control the Object Page layout.</p>

        <TabWrap tabs={['List Report', 'Object Page', 'Criticality', 'Hidden / Mandatory']}>
          <CodeBlock lang="CDS" title="List Report annotations — filter bar + table columns">
            {ch3LineReport}
          </CodeBlock>
          <CodeBlock lang="CDS" title="Object Page — headerInfo, facets, fieldGroups">
            {ch3ObjectPage}
          </CodeBlock>
          <CodeBlock lang="CDS" title="Criticality — driving color coding">
            {ch3Criticality}
          </CodeBlock>
          <CodeBlock lang="CDS" title="@UI.hidden, @UI.fieldMandatoryExpression, @UI.importance">
            {ch3HiddenMandatory}
          </CodeBlock>
        </TabWrap>

        <Callout type="warn" title="Position gaps for future fields">
          <p>Always use position gaps (10, 20, 30) not consecutive integers (1, 2, 3). When you later add a field at position 15, you can insert it without renumbering all existing positions. Renumbering positions in production breaks upgrade delta comparisons.</p>
        </Callout>
      </Chapter>

      {/* ── CH 4 — List Report & Object Page ─────────────────── */}
      <Chapter
        id="ch-4"
        eyebrow="Chapter 04 · Fiori"
        title="List Report &amp; Object Page (LROP)"
        readTime="18 min read"
        {...getMarkReadProps('ch-4')}
      >
        <p>The List Report + Object Page (LROP) floorplan is the most widely used Fiori Elements pattern for transactional business data. The List Report provides a search and filter interface; the Object Page shows the full record with editable sections. Together they implement the standard enterprise "list navigation" UX pattern in under 100 lines of CDS annotations.</p>

        <TabWrap tabs={['app manifest', 'CDS annotations', 'Flexible Column']}>
          <CodeBlock lang="JSON" title="manifest.json — LROP routing configuration">
            {ch4Manifest}
          </CodeBlock>
          <CodeBlock lang="CDS" title="Minimal LROP annotation set">
            {ch4CDS}
          </CodeBlock>
          <CodeBlock lang="JSON" title="Flexible Column Layout manifest changes">
            {ch4FCL}
          </CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 5 — Analytical List Page ──────────────────────── */}
      <Chapter
        id="ch-5"
        eyebrow="Chapter 05 · Fiori"
        title="Analytical List Page (ALP)"
        readTime="14 min read"
        {...getMarkReadProps('ch-5')}
      >
        <p>The Analytical List Page (ALP) combines a KPI header, an interactive chart, and a table into a single view. The chart and table are synchronized — filtering in the chart updates the table and vice versa. ALP requires the underlying OData service to expose analytical capabilities (typically via a CDS Consumption View with <code>@Analytics.query: true</code>).</p>

        <CodeBlock lang="CDS" title="ALP annotations — chart + KPI + presentation variant" tags={['ALP']}>
          {ch5ALP}
        </CodeBlock>

        <Callout type="info" title="ALP requires an analytical service">
          <p>ALP does not work with standard transactional entities. The underlying CDS view must be annotated with <code>@Analytics.query: true</code>, and the OData service must be exposed via the SADL analytics framework (Analytical Engine). Standard CRUD services will silently omit the chart and KPI sections.</p>
        </Callout>
      </Chapter>

      {/* ── CH 6 — Overview Page & Worklist ──────────────────── */}
      <Chapter
        id="ch-6"
        eyebrow="Chapter 06 · Fiori"
        title="Overview Page &amp; Worklist"
        readTime="12 min read"
        {...getMarkReadProps('ch-6')}
      >
        <p>The <strong>Overview Page (OVP)</strong> is a role-specific dashboard composed of multiple heterogeneous cards — each card connects to a different data source and can show lists, KPIs, charts, or tables. Cards are configured entirely in the manifest. The <strong>Worklist</strong> floorplan is similar to a List Report but without a filter bar, designed for users who process a predefined list of items (approvals, alerts, work items).</p>

        <TabWrap tabs={['OVP Cards', 'Worklist']}>
          <CodeBlock lang="JSON" title="Overview Page — card configuration in manifest.json">
            {ch6OVP}
          </CodeBlock>
          <CodeBlock lang="JSON" title="Worklist manifest routing">
            {ch6Worklist}
          </CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 7 — FE Extensibility ──────────────────────────── */}
      <Chapter
        id="ch-7"
        eyebrow="Chapter 07 · Fiori"
        title="Fiori Elements Extensibility"
        readTime="16 min read"
        {...getMarkReadProps('ch-7')}
      >
        <p>Fiori Elements V4 (OData V4, sap.fe.templates) provides <strong>Extension Points</strong> for adding custom sections, columns, actions, and header facets without modifying standard template code. Extensibility is key/code-clean: custom code lives in extension files referenced from the manifest and does not touch the SAP template components.</p>

        <TabWrap tabs={['Custom Section', 'Custom Controller', 'Custom Column']}>
          <CodeBlock lang="XML" title="Custom Section fragment (ObjectPage)">
            {ch7CustomSection}
          </CodeBlock>
          <CodeBlock lang="JavaScript" title="Extension controller">
            {ch7Controller}
          </CodeBlock>
          <CodeBlock lang="JSON" title="Custom Column in manifest.json">
            {ch7CustomColumn}
          </CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 8 — Launchpad Administration ──────────────────── */}
      <Chapter
        id="ch-8"
        eyebrow="Chapter 08 · Fiori"
        title="Launchpad Administration"
        readTime="14 min read"
        {...getMarkReadProps('ch-8')}
      >
        <p>The SAP Fiori Launchpad (FLP) is the entry point for all Fiori apps. Launchpad configuration involves: registering apps in SICF, creating tiles and catalogs, assigning them to groups and roles via PFCG, and configuring target mappings (intent navigation). On BTP, FLP configuration happens via the Site Service in the HTML5 Repository.</p>

        <TabWrap tabs={['Tile Configuration', 'Intent Navigation', 'Key Transactions']}>
          <CodeBlock lang="Text" title="Fiori Launchpad tile setup checklist">
            {ch8Tile}
          </CodeBlock>
          <CodeBlock lang="JavaScript" title="Intent-based navigation in SAPUI5">
            {ch8Intent}
          </CodeBlock>
          <CodeBlock lang="Text" title="Key transactions for Fiori administration">
            {ch8Tcodes}
          </CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 9 — Fiori Apps Library ─────────────────────────── */}
      <Chapter
        id="ch-9"
        eyebrow="Chapter 09 · Fiori"
        title="SAP Fiori Apps Library"
        readTime="10 min read"
        {...getMarkReadProps('ch-9')}
      >
        <p>The SAP Fiori Apps Library (apps.sap.com/fiori-apps-library) is the catalog of all delivered SAP Fiori apps. Each app entry contains: business role, OData service name, required backend component, SAPUI5 version, activation steps, and the implementation type (Fiori Elements, SAPUI5, Web Dynpro). Consultants use it to check app availability before custom development.</p>

        <Accordion items={ch9AccordionItems} />
      </Chapter>

      {/* ── CH 10 — BTP vs On-Premise ─────────────────────────── */}
      <Chapter
        id="ch-10"
        eyebrow="Chapter 10 · Fiori"
        title="BTP vs On-Premise Deployment"
        readTime="16 min read"
        {...getMarkReadProps('ch-10')}
      >
        <p>Custom Fiori apps can be deployed to the ABAP Front-End Server (on-premise) or to SAP BTP Cloud Foundry (via HTML5 Application Repository). The deployment target affects where SICF services are hosted, how OData connections are configured (destinations vs ABAP gateway), and which transport mechanism is used (workbench vs MTA).</p>

        <CompareTable
          headers={['Aspect', 'On-Premise (ABAP FES)', 'BTP (HTML5 Repo / CF)']}
          rows={[
            ['App Storage', 'ABAP BSP repository (MIME Objects)', 'HTML5 Application Repository service'],
            ['OData Access', 'Direct via ABAP Gateway (/sap/opu/odata)', 'Destination service → Cloud Connector'],
            ['Launchpad', '/UI2/FLPD_CONF + PFCG', 'SAP Build Work Zone (Site Service)'],
            ['Transport', 'ABAP workbench transport requests', 'CI/CD pipeline, MTA, cf deploy'],
            ['Authentication', 'SAP NetWeaver SSO / X.509', 'XSUAA (OAuth2), SAP IAS'],
            ['URL pattern', '/sap/bc/ui5_ui5/sap/&lt;app_id&gt;', 'https://&lt;subdomain&gt;.launchpad.cfapps....'],
          ]}
        />

        <TabWrap tabs={['BTP Deployment', 'Destination Config', 'xs-app.json']}>
          <CodeBlock lang="YAML" title="mta.yaml — BTP Fiori app deployment descriptor">
            {ch10MTA}
          </CodeBlock>
          <CodeBlock lang="Text" title="BTP Destination configuration">
            {ch10Dest}
          </CodeBlock>
          <CodeBlock lang="JSON" title="xs-app.json — route mapping for BTP app">
            {ch10XsApp}
          </CodeBlock>
        </TabWrap>

        <Callout type="info" title="Cloud Connector for on-premise connectivity">
          <p>The SAP Cloud Connector (SCC) is a local agent installed in the on-premise network that creates a secure tunnel to BTP. BTP apps access on-premise systems only via SCC. The SCC manages access control lists (ACLs) per system. Both systems must have matching NTP time and the SCC must be registered in the BTP subaccount under Connectivity → Cloud Connectors.</p>
        </Callout>
      </Chapter>
    </>
  )
}
