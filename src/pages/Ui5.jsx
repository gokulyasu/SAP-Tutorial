import { useEffect } from 'react'
import { Chapter, CodeBlock, TabWrap, Callout, CompareTable, PageHero } from '../components'
import { useMarkRead } from '../hooks/useMarkRead'

export default function Ui5() {
  const { getMarkReadProps } = useMarkRead('ui5')

  useEffect(() => {
    document.documentElement.style.setProperty('--module-color', 'var(--sap-blue)')
    return () => {
      document.documentElement.style.removeProperty('--module-color')
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Module 06"
        title="SAPUI5 / OpenUI5"
        description="Complete SAPUI5 development guide: MVC architecture, XML views, OData V4 model, client-side routing, custom control development, fragments, data types, i18n, and automated testing with QUnit and OPA5."
        tags={[
          { label: 'SAPUI5 1.120+', type: 'ui5' },
          { label: 'OData V4',      type: 'new' },
          { label: 'OPA5 Testing',  type: 'perf' },
        ]}
      />

      {/* ── CH 1 — Architecture Overview ── */}
      <Chapter
        id="ch-1"
        eyebrow="Chapter 01 · UI5"
        title="Architecture Overview"
        readTime="10 min read"
        {...getMarkReadProps('ch-1')}
      >
        <p>SAPUI5 is SAP's enterprise JavaScript framework. It shares its core with the open-source <strong>OpenUI5</strong> project but adds SAP-specific controls, themes, and OData tooling. The framework follows an AMD (Asynchronous Module Definition) module system via its own loader, with the programming model based on <code>sap.ui.define</code> and <code>sap.ui.require</code>.</p>
        <p>The core layers are: <strong>sap.ui.core</strong> (MVC, data binding, types), <strong>sap.m</strong> (mobile-first controls — the primary library), <strong>sap.ui.table</strong> (analytical tables), <strong>sap.ui.unified</strong>, and <strong>sap.fe</strong> (Fiori Elements building blocks, V4 only). Applications load only the libraries they need — unused libraries are not bundled.</p>

        <CompareTable
          headers={['Layer', 'Library', 'Key Controls']}
          rows={[
            ['Core',        'sap.ui.core',   'MVC, Models, Formatters, Types, i18n'],
            ['Mobile-first','sap.m',          'Button, List, Table, Input, Dialog, Page, App'],
            ['Layout',      'sap.f',          'FlexibleColumnLayout, DynamicPage, Avatar'],
            ['Analytical',  'sap.ui.table',   'Table, TreeTable, AnalyticalTable'],
            ['Charts',      'sap.viz',        'VizFrame, FlattenedDataset'],
            ['FE macros',   'sap.fe.macros',  'Field, Table, FilterBar (V4 only)'],
          ]}
        />

        <CodeBlock lang="HTML" title="index.html — bootstrap configuration">{`&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta charset=<span class="str">"UTF-8"</span>&gt;
  &lt;title&gt;My SAPUI5 App&lt;/title&gt;
  &lt;script id=<span class="str">"sap-ui-bootstrap"</span>
    src=<span class="str">"resources/sap-ui-core.js"</span>
    data-sap-ui-theme=<span class="str">"sap_horizon"</span>
    data-sap-ui-libs=<span class="str">"sap.m,sap.ui.core"</span>
    data-sap-ui-resourceroots=<span class="str">'{"com.myco.salesorders": "./"}'</span>
    data-sap-ui-compatVersion=<span class="str">"edge"</span>
    data-sap-ui-async=<span class="str">"true"</span>
    data-sap-ui-oninit=<span class="str">"module:sap/ui/core/ComponentSupport"</span>&gt;
  &lt;/script&gt;
&lt;/head&gt;
&lt;body class=<span class="str">"sapUiBody"</span>&gt;
  &lt;div data-sap-ui-component
    data-name=<span class="str">"com.myco.salesorders"</span>
    data-id=<span class="str">"container"</span>
    data-settings=<span class="str">'{"id": "salesorders"}'</span>&gt;
  &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;`}</CodeBlock>
      </Chapter>

      {/* ── CH 2 — MVC Pattern ── */}
      <Chapter
        id="ch-2"
        eyebrow="Chapter 02 · UI5"
        title="MVC Pattern"
        readTime="12 min read"
        {...getMarkReadProps('ch-2')}
      >
        <p>SAPUI5 uses Model-View-Controller (MVC) strictly. <strong>Models</strong> hold data (ODataModel, JSONModel, ResourceModel). <strong>Views</strong> declare the UI structure (XML preferred). <strong>Controllers</strong> contain event handlers and business logic. The component (Component.js) is the application root — it initializes models and the router.</p>

        <CodeBlock lang="JavaScript" title="Component.js — app root">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/core/UIComponent"</span>,
  <span class="str">"sap/ui/model/json/JSONModel"</span>
], <span class="kw">function</span>(UIComponent, JSONModel) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> UIComponent.extend(<span class="str">"com.myco.salesorders.Component"</span>, {
    metadata: {
      manifest: <span class="str">"json"</span>
    },
    init: <span class="kw">function</span>() {
      UIComponent.prototype.init.apply(<span class="kw">this</span>, arguments);
      <span class="kw">var</span> oAppModel = <span class="kw">new</span> JSONModel({ busy: <span class="kw">false</span>, delay: <span class="num">0</span> });
      <span class="kw">this</span>.setModel(oAppModel, <span class="str">"appView"</span>);
      <span class="kw">this</span>.getRouter().initialize();
    }
  });
});`}</CodeBlock>

        <Callout type="tip" title="manifest.json is the single source of truth">
          <p>All app metadata (data sources, models, routing, dependencies) should be in manifest.json. The Component.js should only contain runtime initialization logic. Keeping metadata in manifest.json enables tools like the SAP Fiori Tools extension to inspect and modify app configuration without parsing JavaScript.</p>
        </Callout>
      </Chapter>

      {/* ── CH 3 — XML Views ── */}
      <Chapter
        id="ch-3"
        eyebrow="Chapter 03 · UI5"
        title="XML Views"
        readTime="14 min read"
        {...getMarkReadProps('ch-3')}
      >
        <p>XML views are the recommended view format in SAPUI5. Each control is an XML element in a library namespace. Properties are XML attributes. Aggregations can be expressed as child elements. Event handlers are strings referencing controller methods. The XML view file name must match the route target name and be placed in the <code>view/</code> folder.</p>

        <TabWrap tabs={['List View', 'Form / Object', 'Responsive Table']}>
          <CodeBlock lang="XML" title="SalesOrderList.view.xml">{`&lt;<span class="kw">mvc:View</span>
  controllerName=<span class="str">"com.myco.salesorders.controller.SalesOrderList"</span>
  xmlns:mvc=<span class="str">"sap.ui.core.mvc"</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:f=<span class="str">"sap.f"</span>
  displayBlock=<span class="str">"true"</span>&gt;
  &lt;<span class="kw">f:DynamicPage</span> id=<span class="str">"dynamicPage"</span>&gt;
    &lt;<span class="kw">f:title</span>&gt;
      &lt;<span class="kw">f:DynamicPageTitle</span>&gt;
        &lt;<span class="kw">f:heading</span>&gt;&lt;<span class="kw">Title</span> text=<span class="str">"Sales Orders"</span>/&gt;&lt;/<span class="kw">f:heading</span>&gt;
        &lt;<span class="kw">f:actions</span>&gt;
          &lt;<span class="kw">Button</span> text=<span class="str">"Create"</span> type=<span class="str">"Emphasized"</span> press=<span class="str">".onCreateOrder"</span>/&gt;
        &lt;/<span class="kw">f:actions</span>&gt;
      &lt;/<span class="kw">f:DynamicPageTitle</span>&gt;
    &lt;/<span class="kw">f:title</span>&gt;
    &lt;<span class="kw">f:content</span>&gt;
      &lt;<span class="kw">List</span> id=<span class="str">"orderList"</span>
        items=<span class="str">"{/SalesOrderSet}"</span>
        mode=<span class="str">"SingleSelectMaster"</span>
        selectionChange=<span class="str">".onOrderSelected"</span>
        growing=<span class="str">"true"</span> growingThreshold=<span class="str">"20"</span>&gt;
        &lt;<span class="kw">items</span>&gt;
          &lt;<span class="kw">ObjectListItem</span>
            title=<span class="str">"{SalesOrder}"</span>
            number=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
              type:'sap.ui.model.type.Currency'}"</span>
            intro=<span class="str">"{SoldToPartyName}"</span>
            icon=<span class="str">"sap-icon://sales-order"</span>&gt;
            &lt;<span class="kw">attributes</span>&gt;
              &lt;<span class="kw">ObjectAttribute</span> title=<span class="str">"Order Date"</span>
                text=<span class="str">"{path:'OrderDate',type:'sap.ui.model.type.Date',
                  formatOptions:{style:'medium'}}"</span>/&gt;
            &lt;/<span class="kw">attributes</span>&gt;
          &lt;/<span class="kw">ObjectListItem</span>&gt;
        &lt;/<span class="kw">items</span>&gt;
      &lt;/<span class="kw">List</span>&gt;
    &lt;/<span class="kw">f:content</span>&gt;
  &lt;/<span class="kw">f:DynamicPage</span>&gt;
&lt;/<span class="kw">mvc:View</span>&gt;`}</CodeBlock>

          <CodeBlock lang="XML" title="SalesOrderDetail.view.xml — form layout">{`&lt;<span class="kw">mvc:View</span>
  controllerName=<span class="str">"com.myco.salesorders.controller.SalesOrderDetail"</span>
  xmlns:mvc=<span class="str">"sap.ui.core.mvc"</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:f=<span class="str">"sap.ui.layout.form"</span>&gt;
  &lt;<span class="kw">Page</span> title=<span class="str">"{SalesOrder}"</span>
    showNavButton=<span class="str">"true"</span> navButtonPress=<span class="str">".onNavBack"</span>&gt;
    &lt;<span class="kw">content</span>&gt;
      &lt;<span class="kw">f:SimpleForm</span>
        layout=<span class="str">"ResponsiveGridLayout"</span>
        editable=<span class="str">"true"</span>
        labelSpanXL=<span class="str">"3"</span> labelSpanL=<span class="str">"3"</span>
        columnsXL=<span class="str">"2"</span> columnsL=<span class="str">"2"</span>&gt;
        &lt;<span class="kw">f:title</span>&gt;
          &lt;<span class="kw">core:Title</span> xmlns:core=<span class="str">"sap.ui.core"</span> text=<span class="str">"Order Header"</span>/&gt;
        &lt;/<span class="kw">f:title</span>&gt;
        &lt;<span class="kw">f:content</span>&gt;
          &lt;<span class="kw">Label</span> text=<span class="str">"Sales Order"</span>/&gt;
          &lt;<span class="kw">Input</span> value=<span class="str">"{SalesOrder}"</span> editable=<span class="str">"false"</span>/&gt;
          &lt;<span class="kw">Label</span> text=<span class="str">"Customer"</span>/&gt;
          &lt;<span class="kw">Input</span> value=<span class="str">"{SoldToPartyName}"</span>/&gt;
          &lt;<span class="kw">Label</span> text=<span class="str">"Net Amount"</span>/&gt;
          &lt;<span class="kw">Input</span> value=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
            type:'sap.ui.model.type.Currency'}"</span>/&gt;
        &lt;/<span class="kw">f:content</span>&gt;
      &lt;/<span class="kw">f:SimpleForm</span>&gt;
    &lt;/<span class="kw">content</span>&gt;
  &lt;/<span class="kw">Page</span>&gt;
&lt;/<span class="kw">mvc:View</span>&gt;`}</CodeBlock>

          <CodeBlock lang="XML" title="sap.m.Table — responsive table">{`&lt;<span class="kw">Table</span> id=<span class="str">"itemTable"</span>
  items=<span class="str">"{path:'Items', parameters:{$$ownRequest:true}}"</span>
  mode=<span class="str">"MultiSelect"</span>
  growing=<span class="str">"true"</span> growingThreshold=<span class="str">"30"</span>
  sticky=<span class="str">"HeaderToolbar,ColumnHeaders"</span>&gt;
  &lt;<span class="kw">headerToolbar</span>&gt;
    &lt;<span class="kw">OverflowToolbar</span>&gt;
      &lt;<span class="kw">Title</span> text=<span class="str">"Items ({headerContext&gt;$count})"</span>/&gt;
      &lt;<span class="kw">ToolbarSpacer</span>/&gt;
      &lt;<span class="kw">SearchField</span> search=<span class="str">".onSearchItems"</span> width=<span class="str">"20rem"</span>/&gt;
    &lt;/<span class="kw">OverflowToolbar</span>&gt;
  &lt;/<span class="kw">headerToolbar</span>&gt;
  &lt;<span class="kw">columns</span>&gt;
    &lt;<span class="kw">Column</span> width=<span class="str">"8rem"</span>&gt;&lt;<span class="kw">Text</span> text=<span class="str">"Item"</span>/&gt;&lt;/<span class="kw">Column</span>&gt;
    &lt;<span class="kw">Column</span> minScreenWidth=<span class="str">"Tablet"</span>&gt;&lt;<span class="kw">Text</span> text=<span class="str">"Material"</span>/&gt;&lt;/<span class="kw">Column</span>&gt;
    &lt;<span class="kw">Column</span> hAlign=<span class="str">"End"</span>&gt;&lt;<span class="kw">Text</span> text=<span class="str">"Amount"</span>/&gt;&lt;/<span class="kw">Column</span>&gt;
  &lt;/<span class="kw">columns</span>&gt;
  &lt;<span class="kw">items</span>&gt;
    &lt;<span class="kw">ColumnListItem</span> type=<span class="str">"Navigation"</span> press=<span class="str">".onItemPress"</span>&gt;
      &lt;<span class="kw">cells</span>&gt;
        &lt;<span class="kw">Text</span> text=<span class="str">"{SalesOrderItem}"</span>/&gt;
        &lt;<span class="kw">Text</span> text=<span class="str">"{Material}"</span>/&gt;
        &lt;<span class="kw">ObjectNumber</span> number=<span class="str">"{NetAmount}"</span> unit=<span class="str">"{Currency}"</span>/&gt;
      &lt;/<span class="kw">cells</span>&gt;
    &lt;/<span class="kw">ColumnListItem</span>&gt;
  &lt;/<span class="kw">items</span>&gt;
&lt;/<span class="kw">Table</span>&gt;`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 4 — Controllers ── */}
      <Chapter
        id="ch-4"
        eyebrow="Chapter 04 · UI5"
        title="Controllers"
        readTime="14 min read"
        {...getMarkReadProps('ch-4')}
      >
        <p>Each view has a corresponding controller. Controllers extend <code>sap.ui.core.mvc.Controller</code> and provide lifecycle hooks: <code>onInit</code> (after view creation), <code>onBeforeRendering</code>, <code>onAfterRendering</code>, <code>onExit</code> (before destruction). Use a BaseController for shared functionality (navigation, model access) that all controllers inherit.</p>

        <TabWrap tabs={['BaseController', 'List Controller']}>
          <CodeBlock lang="JavaScript" title="controller/BaseController.js">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/core/mvc/Controller"</span>,
  <span class="str">"sap/ui/core/routing/History"</span>
], <span class="kw">function</span>(Controller, History) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> Controller.extend(
    <span class="str">"com.myco.salesorders.controller.BaseController"</span>, {

    getRouter: <span class="kw">function</span>() {
      <span class="kw">return</span> <span class="kw">this</span>.getOwnerComponent().getRouter();
    },
    getModel: <span class="kw">function</span>(sName) {
      <span class="kw">return</span> <span class="kw">this</span>.getView().getModel(sName);
    },
    setModel: <span class="kw">function</span>(oModel, sName) {
      <span class="kw">return</span> <span class="kw">this</span>.getView().setModel(oModel, sName);
    },
    getResourceBundle: <span class="kw">function</span>() {
      <span class="kw">return</span> <span class="kw">this</span>.getOwnerComponent()
        .getModel(<span class="str">"i18n"</span>).getResourceBundle();
    },
    onNavBack: <span class="kw">function</span>() {
      <span class="kw">var</span> sPrev = History.getInstance().getPreviousHash();
      <span class="kw">if</span> (sPrev !== undefined) {
        window.history.go(-<span class="num">1</span>);
      } <span class="kw">else</span> {
        <span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderList"</span>, {}, <span class="kw">true</span>);
      }
    }
  });
});`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="controller/SalesOrderList.controller.js">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"./BaseController"</span>,
  <span class="str">"sap/ui/model/Filter"</span>,
  <span class="str">"sap/ui/model/FilterOperator"</span>
], <span class="kw">function</span>(BaseController, Filter, FilterOperator) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> BaseController.extend(
    <span class="str">"com.myco.salesorders.controller.SalesOrderList"</span>, {

    onInit: <span class="kw">function</span>() {
      <span class="kw">this</span>.getRouter()
        .getRoute(<span class="str">"SalesOrderList"</span>)
        .attachPatternMatched(<span class="kw">this</span>._onRouteMatched, <span class="kw">this</span>);
    },

    _onRouteMatched: <span class="kw">function</span>() {
      <span class="kw">this</span>.getView().bindElement({ path: <span class="str">"/"</span> });
    },

    onOrderSelected: <span class="kw">function</span>(oEvent) {
      <span class="kw">var</span> oCtx = oEvent.getParameter(<span class="str">"listItem"</span>).getBindingContext();
      <span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderDetail"</span>, {
        salesOrderId: oCtx.getProperty(<span class="str">"SalesOrder"</span>)
      });
    },

    onSearchOrders: <span class="kw">function</span>(oEvent) {
      <span class="kw">var</span> sQuery   = oEvent.getParameter(<span class="str">"query"</span>);
      <span class="kw">var</span> oBinding = <span class="kw">this</span>.byId(<span class="str">"orderList"</span>).getBinding(<span class="str">"items"</span>);
      <span class="kw">var</span> aFilters = sQuery ? [<span class="kw">new</span> Filter({
        filters: [
          <span class="kw">new</span> Filter(<span class="str">"SalesOrder"</span>,     FilterOperator.Contains, sQuery),
          <span class="kw">new</span> Filter(<span class="str">"SoldToPartyName"</span>, FilterOperator.Contains, sQuery)
        ],
        and: <span class="kw">false</span>
      })] : [];
      oBinding.filter(aFilters);
    }
  });
});`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 5 — Data Binding ── */}
      <Chapter
        id="ch-5"
        eyebrow="Chapter 05 · UI5"
        title="Data Binding"
        readTime="16 min read"
        {...getMarkReadProps('ch-5')}
      >
        <p>SAPUI5 supports four binding modes: <strong>Property binding</strong> (single value), <strong>Aggregation binding</strong> (list of items), <strong>Element binding</strong> (bind a control to an object), and <strong>Expression binding</strong> (inline JavaScript-like expression). The binding mode (OneWay, TwoWay, OneTime) determines how model changes propagate to the view and back.</p>

        <TabWrap tabs={['Property Binding', 'Expression Binding', 'Element Binding']}>
          <CodeBlock lang="XML" title="Property binding syntax variants">{`<span class="cmt">&lt;!-- Simple binding --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{SalesOrder}"</span>/&gt;

<span class="cmt">&lt;!-- With type (two-way date binding) --&gt;</span>
&lt;<span class="kw">DatePicker</span>
  value=<span class="str">"{path:'OrderDate', type:'sap.ui.model.type.Date',
    formatOptions:{style:'medium',strictParsing:true}}"</span>/&gt;

<span class="cmt">&lt;!-- Composite binding: two model paths merged --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
  type:'sap.ui.model.type.Currency',
  formatOptions:{showMeasure:true}}"</span>/&gt;

<span class="cmt">&lt;!-- Named model binding (model prefix) --&gt;</span>
&lt;<span class="kw">Button</span>
  text=<span class="str">"{i18n&gt;createOrder}"</span>
  enabled=<span class="str">"{appView&gt;/editMode}"</span>/&gt;`}</CodeBlock>

          <CodeBlock lang="XML" title="Expression binding">{`<span class="cmt">&lt;!-- Expression binding: inline condition --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{= \${OverallStatus} === 'A' ? 'Accepted' : 'Pending' }"</span>/&gt;

<span class="cmt">&lt;!-- Visibility based on model value --&gt;</span>
&lt;<span class="kw">Button</span> text=<span class="str">"Delete"</span>
  visible=<span class="str">"{= \${IsActiveEntity} === true }"</span>/&gt;

<span class="cmt">&lt;!-- Concatenation without formatter --&gt;</span>
&lt;<span class="kw">Title</span>
  text=<span class="str">"{= 'Order: ' + \${SalesOrder} + ' — ' + \${SoldToPartyName} }"</span>/&gt;

<span class="cmt">&lt;!-- Compare with named model --&gt;</span>
&lt;<span class="kw">Input</span>
  editable=<span class="str">"{= \${appView&gt;/editMode} === true }"</span>
  value=<span class="str">"{SoldToParty}"</span>/&gt;`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="Element binding (bindElement)">{`<span class="cmt">// Bind entire view to a single entity</span>
<span class="kw">var</span> sPath = <span class="kw">this</span>.getModel().createKey(<span class="str">"SalesOrderSet"</span>, {
  SalesOrder: sSalesOrderId
});

<span class="kw">this</span>.getView().bindElement({
  path: <span class="str">"/"</span> + sPath,
  events: {
    dataRequested: <span class="kw">function</span>() {
      <span class="kw">this</span>.getModel(<span class="str">"appView"</span>).setProperty(<span class="str">"/busy"</span>, <span class="kw">true</span>);
    }.bind(<span class="kw">this</span>),
    dataReceived: <span class="kw">function</span>() {
      <span class="kw">this</span>.getModel(<span class="str">"appView"</span>).setProperty(<span class="str">"/busy"</span>, <span class="kw">false</span>);
    }.bind(<span class="kw">this</span>),
    change: <span class="kw">this</span>._onBindingChange.bind(<span class="kw">this</span>)
  }
});

_onBindingChange: <span class="kw">function</span>() {
  <span class="kw">if</span> (!<span class="kw">this</span>.getView().getBindingContext()) {
    <span class="kw">this</span>.getRouter().getTargets().display(<span class="str">"notFound"</span>);
  }
}`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 6 — OData V4 Model ── */}
      <Chapter
        id="ch-6"
        eyebrow="Chapter 06 · UI5"
        title="OData V4 Model"
        readTime="18 min read"
        {...getMarkReadProps('ch-6')}
      >
        <p>The <code>sap.ui.model.odata.v4.ODataModel</code> is the modern OData model for SAPUI5. All operations are asynchronous, batch mode is the default, and contexts are the primary interaction objects. The V4 model supports server-driven paging, <code>$apply</code> queries, and deep entity operations. Unlike V2, the V4 model does not have a separate RequestQueue — it uses group IDs for batching.</p>

        <TabWrap tabs={['Model in manifest', 'Context API', 'Actions']}>
          <CodeBlock lang="JSON" title="OData V4 model in manifest.json">{`{
  <span class="str">"sap.app"</span>: {
    <span class="str">"dataSources"</span>: {
      <span class="str">"mainService"</span>: {
        <span class="str">"uri"</span>: <span class="str">"/sap/opu/odata4/sap/z_sales_srv/srvd/sap/z_sales/0001/"</span>,
        <span class="str">"type"</span>: <span class="str">"OData"</span>,
        <span class="str">"settings"</span>: { <span class="str">"odataVersion"</span>: <span class="str">"4.0"</span> }
      }
    }
  },
  <span class="str">"sap.ui5"</span>: {
    <span class="str">"models"</span>: {
      <span class="str">""</span>: {
        <span class="str">"dataSource"</span>: <span class="str">"mainService"</span>,
        <span class="str">"preload"</span>: <span class="kw">true</span>,
        <span class="str">"settings"</span>: {
          <span class="str">"synchronizationMode"</span>: <span class="str">"None"</span>,
          <span class="str">"operationMode"</span>: <span class="str">"Server"</span>,
          <span class="str">"autoExpandSelect"</span>: <span class="kw">true</span>,
          <span class="str">"earlyRequests"</span>: <span class="kw">true</span>,
          <span class="str">"groupId"</span>: <span class="str">"$auto"</span>
        }
      }
    }
  }
}`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="V4 Context API — create, update, delete">{`<span class="cmt">// Get list binding from a table</span>
<span class="kw">var</span> oListBinding = <span class="kw">this</span>.byId(<span class="str">"orderTable"</span>).getBinding(<span class="str">"rows"</span>);

<span class="cmt">// Create new entity (local until submitBatch)</span>
<span class="kw">var</span> oCtx = oListBinding.create({
  SoldToParty: <span class="str">"0000001000"</span>,
  SalesOrganization: <span class="str">"1000"</span>
}, <span class="kw">true</span>);  <span class="cmt">// bAtEnd = true</span>

<span class="cmt">// Submit batch — sends CREATE request to server</span>
<span class="kw">this</span>.getModel().submitBatch(<span class="str">"$auto"</span>).then(<span class="kw">function</span>() {
  console.log(<span class="str">"Created:"</span>, oCtx.getProperty(<span class="str">"SalesOrder"</span>));
});

<span class="cmt">// Delete entity</span>
oCtx.delete(<span class="str">"$auto"</span>).catch(<span class="kw">function</span>(oError) {
  sap.m.MessageBox.error(oError.message);
});

<span class="cmt">// Modify property (batched automatically)</span>
oCtx.setProperty(<span class="str">"SoldToParty"</span>, <span class="str">"0000002000"</span>);
<span class="kw">this</span>.getModel().submitBatch(<span class="str">"$auto"</span>);`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="Bound action execution (V4)">{`<span class="kw">onConfirmOrder</span>: <span class="kw">function</span>(oEvent) {
  <span class="kw">var</span> oCtx = oEvent.getSource().getBindingContext();

  <span class="kw">var</span> oAction = <span class="kw">this</span>.getModel()
    .bindContext(<span class="str">"com.sap.ns.SalesOrderService.SalesOrder_Confirm(...)"</span>,
      oCtx, { $$inheritExpandSelect: <span class="kw">true</span> });

  oAction.execute().then(<span class="kw">function</span>() {
    <span class="kw">var</span> sStatus = oAction.getBoundContext()
      .getProperty(<span class="str">"OverallStatus"</span>);
    sap.m.MessageToast.show(<span class="str">"Confirmed: "</span> + sStatus);
  }).catch(<span class="kw">function</span>(oError) {
    sap.m.MessageBox.error(oError.message);
  });
}`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 7 — Routing & Navigation ── */}
      <Chapter
        id="ch-7"
        eyebrow="Chapter 07 · UI5"
        title="Routing &amp; Navigation"
        readTime="14 min read"
        {...getMarkReadProps('ch-7')}
      >
        <p>SAPUI5 routing is configuration-driven via manifest.json. Routes define URL patterns with parameters; targets define which view to display. The router matches the browser hash to a route, instantiates the target view, and fires pattern-matched events. Navigation passes parameters via the URL hash — never via global state or controller references.</p>

        <TabWrap tabs={['Routing Config', 'Navigation Code']}>
          <CodeBlock lang="JSON" title="manifest.json — routing section">{`<span class="str">"routing"</span>: {
  <span class="str">"config"</span>: {
    <span class="str">"routerClass"</span>: <span class="str">"sap.m.routing.Router"</span>,
    <span class="str">"viewType"</span>: <span class="str">"XML"</span>,
    <span class="str">"viewPath"</span>: <span class="str">"com.myco.salesorders.view"</span>,
    <span class="str">"controlId"</span>: <span class="str">"app"</span>,
    <span class="str">"controlAggregation"</span>: <span class="str">"pages"</span>,
    <span class="str">"bypassed"</span>: { <span class="str">"target"</span>: <span class="str">"notFound"</span> }
  },
  <span class="str">"routes"</span>: [
    { <span class="str">"name"</span>: <span class="str">"SalesOrderList"</span>,
      <span class="str">"pattern"</span>: <span class="str">""</span>,
      <span class="str">"target"</span>: <span class="str">"SalesOrderList"</span> },
    { <span class="str">"name"</span>: <span class="str">"SalesOrderDetail"</span>,
      <span class="str">"pattern"</span>: <span class="str">"SalesOrderSet({salesOrderId})"</span>,
      <span class="str">"target"</span>: <span class="str">"SalesOrderDetail"</span> }
  ],
  <span class="str">"targets"</span>: {
    <span class="str">"SalesOrderList"</span>: {
      <span class="str">"viewName"</span>: <span class="str">"SalesOrderList"</span>, <span class="str">"viewLevel"</span>: <span class="num">1</span>
    },
    <span class="str">"SalesOrderDetail"</span>: {
      <span class="str">"viewName"</span>: <span class="str">"SalesOrderDetail"</span>, <span class="str">"viewLevel"</span>: <span class="num">2</span>
    },
    <span class="str">"notFound"</span>: { <span class="str">"viewName"</span>: <span class="str">"NotFound"</span> }
  }
}`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="Navigation patterns in controllers">{`<span class="cmt">// Navigate forward (pushes to browser history)</span>
<span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderDetail"</span>, {
  salesOrderId: encodeURIComponent(
    <span class="str">"SalesOrderSet(SalesOrder='0000000100',IsActiveEntity=true)"</span>)
});

<span class="cmt">// Navigate, replacing current history entry</span>
<span class="kw">this</span>.getRouter().navTo(<span class="str">"SalesOrderList"</span>, {}, <span class="kw">true</span>);

<span class="cmt">// Receive parameters in target controller</span>
onInit: <span class="kw">function</span>() {
  <span class="kw">this</span>.getRouter()
    .getRoute(<span class="str">"SalesOrderDetail"</span>)
    .attachPatternMatched(<span class="kw">this</span>._onRouteMatched, <span class="kw">this</span>);
},

_onRouteMatched: <span class="kw">function</span>(oEvent) {
  <span class="kw">var</span> sOrderId = decodeURIComponent(
    oEvent.getParameter(<span class="str">"arguments"</span>).salesOrderId);
  <span class="kw">this</span>.getView().bindElement({
    path: <span class="str">"/"</span> + sOrderId,
    parameters: {
      <span class="str">$expand</span>: { Items: { <span class="str">$select</span>: [<span class="str">"SalesOrderItem"</span>,<span class="str">"Material"</span>] } },
      <span class="str">$select</span>: [<span class="str">"SalesOrder"</span>,<span class="str">"SoldToPartyName"</span>,<span class="str">"NetAmount"</span>]
    }
  });
}`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 8 — Custom Controls ── */}
      <Chapter
        id="ch-8"
        eyebrow="Chapter 08 · UI5"
        title="Custom Controls"
        readTime="16 min read"
        {...getMarkReadProps('ch-8')}
      >
        <p>Custom controls extend <code>sap.ui.core.Control</code> and define their own properties, aggregations, events, and a <code>renderer</code> function that writes HTML. Custom controls integrate with SAPUI5's rendering lifecycle, data binding, and theme system. Use the RenderManager API (apiVersion: 2) for DOM output — never write to <code>document</code> directly from a renderer.</p>

        <CodeBlock lang="JavaScript" title="control/StatusBadge.js — minimal custom control" tags={['Custom Control']}>{`<span class="kw">sap.ui.define</span>([<span class="str">"sap/ui/core/Control"</span>], <span class="kw">function</span>(Control) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> Control.extend(
    <span class="str">"com.myco.salesorders.control.StatusBadge"</span>, {
    metadata: {
      properties: {
        text:        { type: <span class="str">"string"</span>,  defaultValue: <span class="str">""</span> },
        status:      { type: <span class="str">"string"</span>,  defaultValue: <span class="str">"None"</span> },
        interactive: { type: <span class="str">"boolean"</span>, defaultValue: <span class="kw">false</span> }
      },
      events: { press: {} }
    },

    renderer: {
      apiVersion: <span class="num">2</span>,
      render: <span class="kw">function</span>(oRm, oCtrl) {
        oRm.openStart(<span class="str">"span"</span>, oCtrl);
        oRm.class(<span class="str">"statusBadge"</span>);
        oRm.class(<span class="str">"statusBadge--"</span> + oCtrl.getStatus().toLowerCase());
        <span class="kw">if</span> (oCtrl.getInteractive()) {
          oRm.attr(<span class="str">"tabindex"</span>, <span class="str">"0"</span>);
          oRm.attr(<span class="str">"role"</span>, <span class="str">"button"</span>);
        }
        oRm.openEnd();
        oRm.text(oCtrl.getText());
        oRm.close(<span class="str">"span"</span>);
      }
    },

    ontap: <span class="kw">function</span>() {
      <span class="kw">if</span> (<span class="kw">this</span>.getInteractive()) { <span class="kw">this</span>.firePress(); }
    }
  });
});`}</CodeBlock>

        <Callout type="tip" title="Use apiVersion: 2 in all new controls">
          <p>The <code>apiVersion: 2</code> flag on the renderer enables incremental DOM updates (re-rendering only changed parts). It also enables the semantic rendering API (<code>oRm.openStart</code>, <code>oRm.attr</code>, <code>oRm.class</code>) which is safer than the legacy string-concatenation approach and required for the SAPUI5 evolution towards virtual DOM rendering.</p>
        </Callout>
      </Chapter>

      {/* ── CH 9 — Fragments & Dialogs ── */}
      <Chapter
        id="ch-9"
        eyebrow="Chapter 09 · UI5"
        title="Fragments &amp; Dialogs"
        readTime="12 min read"
        {...getMarkReadProps('ch-9')}
      >
        <p>Fragments are reusable UI snippets — like views but without their own controller. They are used for dialogs, popovers, and shared UI structures. Dialogs must be loaded lazily (not at startup) and the fragment must be added as a dependent of the view to participate in the view's model and lifecycle. The modern <code>Fragment.load()</code> API returns a Promise.</p>

        <TabWrap tabs={['Fragment XML', 'Load Fragment']}>
          <CodeBlock lang="XML" title="fragment/ConfirmDialog.fragment.xml">{`&lt;<span class="kw">core:FragmentDefinition</span>
  xmlns=<span class="str">"sap.m"</span>
  xmlns:core=<span class="str">"sap.ui.core"</span>&gt;
  &lt;<span class="kw">Dialog</span>
    id=<span class="str">"confirmDialog"</span>
    title=<span class="str">"Confirm Order"</span>
    type=<span class="str">"Message"</span>
    state=<span class="str">"Warning"</span>&gt;
    &lt;<span class="kw">content</span>&gt;
      &lt;<span class="kw">Text</span>
        text=<span class="str">"{= 'Confirm order ' + \${SalesOrder} + '?' }"</span>/&gt;
    &lt;/<span class="kw">content</span>&gt;
    &lt;<span class="kw">beginButton</span>&gt;
      &lt;<span class="kw">Button</span> text=<span class="str">"Confirm"</span> type=<span class="str">"Emphasized"</span>
        press=<span class="str">".onConfirmPress"</span>/&gt;
    &lt;/<span class="kw">beginButton</span>&gt;
    &lt;<span class="kw">endButton</span>&gt;
      &lt;<span class="kw">Button</span> text=<span class="str">"Cancel"</span> press=<span class="str">".onCancelPress"</span>/&gt;
    &lt;/<span class="kw">endButton</span>&gt;
  &lt;/<span class="kw">Dialog</span>&gt;
&lt;/<span class="kw">core:FragmentDefinition</span>&gt;`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="Loading fragment lazily in controller">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"./BaseController"</span>,
  <span class="str">"sap/ui/core/Fragment"</span>
], <span class="kw">function</span>(BaseController, Fragment) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> BaseController.extend(<span class="str">"...SalesOrderDetail"</span>, {

    onOpenConfirmDialog: <span class="kw">function</span>(oEvent) {
      <span class="kw">var</span> oCtx = oEvent.getSource().getBindingContext();
      <span class="kw">var</span> oView = <span class="kw">this</span>.getView();

      <span class="kw">if</span> (!<span class="kw">this</span>._oDialog) {
        Fragment.load({
          id: oView.getId(),
          name: <span class="str">"com.myco.salesorders.fragment.ConfirmDialog"</span>,
          controller: <span class="kw">this</span>
        }).then(<span class="kw">function</span>(oDialog) {
          <span class="kw">this</span>._oDialog = oDialog;
          oView.addDependent(oDialog);
          oDialog.setBindingContext(oCtx);
          oDialog.open();
        }.bind(<span class="kw">this</span>));
      } <span class="kw">else</span> {
        <span class="kw">this</span>._oDialog.setBindingContext(oCtx);
        <span class="kw">this</span>._oDialog.open();
      }
    },

    onConfirmPress: <span class="kw">function</span>() { <span class="kw">this</span>._oDialog.close(); },
    onCancelPress: <span class="kw">function</span>() { <span class="kw">this</span>._oDialog.close(); },

    onExit: <span class="kw">function</span>() {
      <span class="kw">if</span> (<span class="kw">this</span>._oDialog) { <span class="kw">this</span>._oDialog.destroy(); }
    }
  });
});`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 10 — Formatters & Types ── */}
      <Chapter
        id="ch-10"
        eyebrow="Chapter 10 · UI5"
        title="Formatters &amp; Data Types"
        readTime="14 min read"
        {...getMarkReadProps('ch-10')}
      >
        <p><strong>Formatters</strong> are functions that transform model values for display (one-way). <strong>Data Types</strong> extend <code>sap.ui.model.SimpleType</code> to provide two-way transformation with validation — format for display AND parse back to model format. Use types for editable fields; use formatters for read-only display.</p>

        <TabWrap tabs={['Formatter', 'Custom Type', 'Usage in View']}>
          <CodeBlock lang="JavaScript" title="model/formatter.js">{`<span class="kw">sap.ui.define</span>([], <span class="kw">function</span>() {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> {
    <span class="cmt">// Status code → localized text</span>
    statusText: <span class="kw">function</span>(sStatus) {
      <span class="kw">var</span> oBundle = <span class="kw">this</span>.getOwnerComponent()
        .getModel(<span class="str">"i18n"</span>).getResourceBundle();
      <span class="kw">switch</span> (sStatus) {
        <span class="kw">case</span> <span class="str">"A"</span>: <span class="kw">return</span> oBundle.getText(<span class="str">"statusAccepted"</span>);
        <span class="kw">case</span> <span class="str">"E"</span>: <span class="kw">return</span> oBundle.getText(<span class="str">"statusError"</span>);
        <span class="kw">default</span>:  <span class="kw">return</span> sStatus;
      }
    },

    <span class="cmt">// Criticality integer → ValueState string</span>
    criticalityToState: <span class="kw">function</span>(n) {
      <span class="kw">return</span> { <span class="num">1</span>:<span class="str">"Error"</span>, <span class="num">2</span>:<span class="str">"Warning"</span>, <span class="num">3</span>:<span class="str">"Success"</span> }[n] || <span class="str">"None"</span>;
    },

    <span class="cmt">// Byte size → human readable</span>
    fileSize: <span class="kw">function</span>(n) {
      <span class="kw">if</span> (!n) <span class="kw">return</span> <span class="str">"0 B"</span>;
      <span class="kw">var</span> u = [<span class="str">"B"</span>,<span class="str">"KB"</span>,<span class="str">"MB"</span>,<span class="str">"GB"</span>];
      <span class="kw">var</span> i = Math.floor(Math.log(n) / Math.log(<span class="num">1024</span>));
      <span class="kw">return</span> (n / Math.pow(<span class="num">1024</span>, i)).toFixed(<span class="num">2</span>) + <span class="str">" "</span> + u[i];
    }
  };
});`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="type/SalesOrderNumber.js — custom SimpleType">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/model/SimpleType"</span>,
  <span class="str">"sap/ui/model/ValidateException"</span>
], <span class="kw">function</span>(SimpleType, ValidateException) {
  <span class="str">"use strict"</span>;
  <span class="kw">return</span> SimpleType.extend(
    <span class="str">"com.myco.salesorders.type.SalesOrderNumber"</span>, {

    <span class="cmt">// Model value → display (strip leading zeros)</span>
    formatValue: <span class="kw">function</span>(s) {
      <span class="kw">return</span> s ? s.replace(<span class="str">/^0+/</span>, <span class="str">""</span>) : <span class="str">""</span>;
    },

    <span class="cmt">// Display → model (re-add leading zeros)</span>
    parseValue: <span class="kw">function</span>(s) {
      <span class="kw">return</span> s.padStart(<span class="num">10</span>, <span class="str">"0"</span>);
    },

    <span class="cmt">// Validate (after parseValue)</span>
    validateValue: <span class="kw">function</span>(s) {
      <span class="kw">if</span> (!s || s.length !== <span class="num">10</span> || isNaN(s)) {
        <span class="kw">throw new</span> ValidateException(
          <span class="str">"Sales order must be a 10-digit number"</span>);
      }
    }
  });
});`}</CodeBlock>

          <CodeBlock lang="XML" title="Formatter and type usage in view">{`<span class="cmt">&lt;!-- Formatter: reference via '.formatter.methodName' --&gt;</span>
&lt;<span class="kw">ObjectStatus</span>
  text=<span class="str">"{path:'OverallStatus', formatter:'.formatter.statusText'}"</span>
  state=<span class="str">"{path:'Criticality', formatter:'.formatter.criticalityToState'}"</span>/&gt;

<span class="cmt">&lt;!-- Custom type --&gt;</span>
&lt;<span class="kw">Input</span> value=<span class="str">"{path:'SalesOrder',
  type:'com.myco.salesorders.type.SalesOrderNumber'}"</span>/&gt;

<span class="cmt">&lt;!-- Built-in Currency type --&gt;</span>
&lt;<span class="kw">Text</span> text=<span class="str">"{parts:[{path:'NetAmount'},{path:'Currency'}],
  type:'sap.ui.model.type.Currency',
  formatOptions:{showMeasure:false, decimals:2}}"</span>/&gt;`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 11 — i18n & Localization ── */}
      <Chapter
        id="ch-11"
        eyebrow="Chapter 11 · UI5"
        title="i18n &amp; Localization"
        readTime="10 min read"
        {...getMarkReadProps('ch-11')}
      >
        <p>SAPUI5 uses Java-style <code>.properties</code> files for internationalization. The i18n ResourceModel loads the appropriate locale file based on the browser language. Locale-specific files only need to contain the overrides; the base <code>i18n.properties</code> serves as the fallback. Placeholders use <code>{'{0}'}</code>, <code>{'{1}'}</code> syntax.</p>

        <TabWrap tabs={['Properties File', 'Usage']}>
          <CodeBlock lang="Properties" title="i18n/i18n.properties">{`<span class="cmt"># App Title</span>
appTitle=Sales Orders

<span class="cmt"># Page Titles</span>
titleListPage=Sales Order List
titleDetailPage=Sales Order {0}

<span class="cmt"># Buttons</span>
btnCreate=Create
btnConfirm=Confirm
btnCancel=Cancel
btnDelete=Delete

<span class="cmt"># Status texts</span>
statusAccepted=Accepted
statusPending=Pending
statusError=Error

<span class="cmt"># Messages with placeholders</span>
msgConfirmDelete=Delete sales order {0}?
msgSuccess=Sales order {0} confirmed.

<span class="cmt"># Field Labels</span>
lblSalesOrder=Sales Order
lblCustomer=Customer
lblNetAmount=Net Amount
lblOrderDate=Order Date`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="Declaring and using i18n model">{`<span class="cmt">// manifest.json: declare ResourceModel</span>
<span class="str">"models"</span>: {
  <span class="str">"i18n"</span>: {
    <span class="str">"type"</span>: <span class="str">"sap.ui.model.resource.ResourceModel"</span>,
    <span class="str">"settings"</span>: {
      <span class="str">"bundleName"</span>: <span class="str">"com.myco.salesorders.i18n.i18n"</span>,
      <span class="str">"supportedLocales"</span>: [<span class="str">""</span>, <span class="str">"de"</span>, <span class="str">"fr"</span>, <span class="str">"ja"</span>],
      <span class="str">"fallbackLocale"</span>: <span class="str">""</span>
    }
  }
}

<span class="cmt">// Controller: get resource bundle from BaseController helper</span>
<span class="kw">var</span> oBundle = <span class="kw">this</span>.getResourceBundle();

<span class="cmt">// Simple key</span>
oBundle.getText(<span class="str">"btnCreate"</span>);                          <span class="cmt">// "Create"</span>

<span class="cmt">// With parameter substitution</span>
oBundle.getText(<span class="str">"titleDetailPage"</span>, [sSalesOrder]);    <span class="cmt">// "Sales Order 0000000100"</span>
oBundle.getText(<span class="str">"msgConfirmDelete"</span>, [sSalesOrder]);  <span class="cmt">// "Delete sales order 0000000100?"</span>

<span class="cmt">// XML view: binding syntax</span>
<span class="cmt">// &lt;Title text="{i18n&gt;appTitle}"/&gt;</span>
<span class="cmt">// &lt;Button text="{i18n&gt;btnCreate}"/&gt;</span>`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* ── CH 12 — QUnit & OPA5 Testing ── */}
      <Chapter
        id="ch-12"
        eyebrow="Chapter 12 · UI5"
        title="QUnit &amp; OPA5 Testing"
        readTime="18 min read"
        {...getMarkReadProps('ch-12')}
      >
        <p><strong>QUnit</strong> tests SAPUI5 units (formatters, types, controller methods) in isolation — fast, synchronous, no rendering needed. <strong>OPA5</strong> (One Page Acceptance Tests) automates user journeys in a real browser — it finds controls, interacts with them, and asserts on UI state. The Page Object pattern in OPA5 makes tests maintainable: actions and assertions live in page objects, journeys orchestrate them.</p>

        <TabWrap tabs={['QUnit Test', 'OPA5 Page Object', 'OPA5 Journey']}>
          <CodeBlock lang="JavaScript" title="test/unit/formatter.qunit.js">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"com/myco/salesorders/model/formatter"</span>,
  <span class="str">"sap/ui/model/resource/ResourceModel"</span>
], <span class="kw">function</span>(formatter, ResourceModel) {
  <span class="str">"use strict"</span>;

  QUnit.module(<span class="str">"formatter.statusText"</span>, {
    beforeEach: <span class="kw">function</span>() {
      <span class="kw">this</span>.oRM = <span class="kw">new</span> ResourceModel({
        bundleUrl: <span class="str">"../../i18n/i18n.properties"</span>
      });
      <span class="kw">this</span>.fn = formatter.statusText.bind({
        getOwnerComponent: () => ({
          getModel: () => ({
            getResourceBundle: () => <span class="kw">this</span>.oRM.getResourceBundle()
          })
        })
      });
    },
    afterEach: <span class="kw">function</span>() { <span class="kw">this</span>.oRM.destroy(); }
  });

  QUnit.test(<span class="str">"Accepted status"</span>, <span class="kw">function</span>(assert) {
    assert.strictEqual(<span class="kw">this</span>.fn(<span class="str">"A"</span>), <span class="str">"Accepted"</span>);
  });
  QUnit.test(<span class="str">"Error status"</span>, <span class="kw">function</span>(assert) {
    assert.strictEqual(<span class="kw">this</span>.fn(<span class="str">"E"</span>), <span class="str">"Error"</span>);
  });
  QUnit.test(<span class="str">"Unknown status returns raw value"</span>, <span class="kw">function</span>(assert) {
    assert.strictEqual(<span class="kw">this</span>.fn(<span class="str">"X"</span>), <span class="str">"X"</span>);
  });
});`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="test/integration/pages/SalesOrderList.js">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/test/Opa5"</span>,
  <span class="str">"sap/ui/test/actions/Press"</span>,
  <span class="str">"sap/ui/test/actions/EnterText"</span>,
  <span class="str">"sap/ui/test/matchers/AggregationLengthEquals"</span>,
  <span class="str">"sap/ui/test/matchers/I18NText"</span>
], <span class="kw">function</span>(Opa5, Press, EnterText,
    AggregationLengthEquals, I18NText) {
  <span class="str">"use strict"</span>;

  Opa5.createPageObjects({
    onTheSalesOrderListPage: {
      actions: {
        iPressCreateButton: <span class="kw">function</span>() {
          <span class="kw">return</span> <span class="kw">this</span>.waitFor({
            viewName: <span class="str">"SalesOrderList"</span>,
            controlType: <span class="str">"sap.m.Button"</span>,
            matchers: <span class="kw">new</span> I18NText({
              propertyName: <span class="str">"text"</span>, key: <span class="str">"btnCreate"</span>
            }),
            actions: <span class="kw">new</span> Press(),
            errorMessage: <span class="str">"Create button not found"</span>
          });
        },
        iSearchFor: <span class="kw">function</span>(sQuery) {
          <span class="kw">return</span> <span class="kw">this</span>.waitFor({
            id: <span class="str">"searchField"</span>,
            viewName: <span class="str">"SalesOrderList"</span>,
            actions: <span class="kw">new</span> EnterText({
              text: sQuery, pressEnterKey: <span class="kw">true</span>
            }),
            errorMessage: <span class="str">"Search field not found"</span>
          });
        }
      },
      assertions: {
        iSeeNOrdersInList: <span class="kw">function</span>(n) {
          <span class="kw">return</span> <span class="kw">this</span>.waitFor({
            id: <span class="str">"orderList"</span>,
            viewName: <span class="str">"SalesOrderList"</span>,
            matchers: <span class="kw">new</span> AggregationLengthEquals({
              name: <span class="str">"items"</span>, length: n
            }),
            success: <span class="kw">function</span>() {
              Opa5.assert.ok(<span class="kw">true</span>, <span class="str">"Saw "</span> + n + <span class="str">" orders"</span>);
            },
            errorMessage: <span class="str">"Did not see "</span> + n + <span class="str">" orders"</span>
          });
        }
      }
    }
  });
});`}</CodeBlock>

          <CodeBlock lang="JavaScript" title="test/integration/CreateOrderJourney.js">{`<span class="kw">sap.ui.define</span>([
  <span class="str">"sap/ui/test/opaQunit"</span>,
  <span class="str">"./pages/SalesOrderList"</span>,
  <span class="str">"./pages/SalesOrderDetail"</span>
], <span class="kw">function</span>(opaTest) {
  <span class="str">"use strict"</span>;

  QUnit.module(<span class="str">"Create Sales Order Journey"</span>);

  opaTest(<span class="str">"Should navigate to create page"</span>,
    <span class="kw">function</span>(Given, When, Then) {
    Given.iStartMyApp();
    When.onTheSalesOrderListPage.iPressCreateButton();
    Then.onTheSalesOrderDetailPage.iSeeCreateForm();
    Then.iTeardownMyApp();
  });

  opaTest(<span class="str">"Should filter by search query"</span>,
    <span class="kw">function</span>(Given, When, Then) {
    Given.iStartMyApp();
    When.onTheSalesOrderListPage.iSearchFor(<span class="str">"Bike"</span>);
    Then.onTheSalesOrderListPage.iSeeNOrdersInList(<span class="num">3</span>);
    Then.iTeardownMyApp();
  });
});`}</CodeBlock>
        </TabWrap>

        <Callout type="tip" title="OPA5 polling and timeouts">
          <p>OPA5's <code>waitFor</code> polls every 400ms by default and times out after 15 seconds. For slow-loading backend data in integration tests, increase the timeout: <code>Opa5.extendConfig({'{ timeout: 30, pollingInterval: 500 }'})</code>. For CI environments without a backend, use MockServer (<code>sap.ui.core.util.MockServer</code>) to serve local JSON fixture data against the metadata document.</p>
        </Callout>
      </Chapter>
    </>
  )
}
