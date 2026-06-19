import { useEffect } from 'react'
import Chapter from '../components/Chapter'
import CodeBlock from '../components/CodeBlock'
import TabWrap from '../components/TabWrap'
import Callout from '../components/Callout'
import CompareTable from '../components/CompareTable'
import Accordion from '../components/Accordion'
import PageHero from '../components/PageHero'
import { useMarkRead } from '../hooks/useMarkRead'

export default function Cds() {
  const { getMarkReadProps } = useMarkRead('cds')

  useEffect(() => {
    document.documentElement.style.setProperty('--module-color', 'var(--teal)')
    return () => {
      document.documentElement.style.removeProperty('--module-color')
    }
  }, [])

  return (
    <>
      <PageHero
        eyebrow="Module 02"
        title="CDS Views &amp; ABAP on HANA"
        description="Core Data Services is the declarative data modeling layer of ABAP on HANA. From simple view entities to AMDP table functions — the complete reference for S/4HANA development."
        tags={[
          { label: 'CDS', type: 'cds' },
          { label: 'View Entity', type: 'new' },
          { label: 'AMDP', type: 'adv' },
        ]}
      />

      {/* CH 1 */}
      <Chapter
        id="ch-1"
        eyebrow="Chapter 01 · CDS"
        title="CDS Basics &amp; DDL Syntax"
        readTime="12 min read"
        {...getMarkReadProps('ch-1')}
      >
        <p>CDS (Core Data Services) is SAP's approach to defining semantically rich data models directly in the database layer. DDL (Data Definition Language) files contain the view definition, annotations, and associations. The compiler translates them into an SQL view in the database and a CDS-specific metadata layer used by OData, Fiori Elements, and RAP.</p>
        <p>There are two main syntaxes: the classic <code>DEFINE VIEW</code> (pre-7.50) and the modern <code>DEFINE VIEW ENTITY</code>. For all new development — especially RAP and Fiori Elements — always use <code>DEFINE VIEW ENTITY</code>. The entity variant has stricter key handling, proper nullability semantics, and is the only form that supports provider contracts and RAP compositions.</p>

        <TabWrap tabs={['Classic DEFINE VIEW', 'DEFINE VIEW ENTITY', 'AS PROJECTION ON']}>
          <CodeBlock lang="ABAP-CDS" title="Classic DEFINE VIEW">
            {`<span class="ann">@AbapCatalog.sqlViewName</span>: <span class="str">'ZSALESORDV'</span>
<span class="ann">@AbapCatalog.compiler.compareFilter</span>: <span class="kw">true</span>
<span class="ann">@AbapCatalog.preserveKey</span>: <span class="kw">true</span>
<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order View (Classic)'</span>
<span class="kw">define view</span> <span class="cls">ZI_SalesOrder_Classic</span>
  <span class="kw">as select from</span> <span class="cls">vbak</span> <span class="kw">as</span> Header
  <span class="kw">inner join</span> <span class="cls">vbap</span> <span class="kw">as</span> Item
    <span class="kw">on</span> Header.vbeln = Item.vbeln
{
  <span class="kw">key</span> Header.vbeln  <span class="kw">as</span> SalesOrder,
  <span class="kw">key</span> Item.posnr    <span class="kw">as</span> SalesOrderItem,
      Header.kunnr  <span class="kw">as</span> SoldToParty,
      Header.audat  <span class="kw">as</span> OrderDate,
      Item.matnr    <span class="kw">as</span> Material,
      Item.kwmeng   <span class="kw">as</span> OrderQuantity,
      Item.vrkme    <span class="kw">as</span> OrderQuantityUnit,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'TransactionCurrency'</span>
      Item.netwr    <span class="kw">as</span> NetAmount,
      Item.waerk    <span class="kw">as</span> TransactionCurrency
}`}
          </CodeBlock>
          <CodeBlock lang="ABAP-CDS" title="Modern DEFINE VIEW ENTITY">
            {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#CHECK</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order'</span>
<span class="kw">define view entity</span> <span class="cls">ZI_SalesOrder</span>
  <span class="kw">as select from</span> <span class="cls">vbak</span> <span class="kw">as</span> Header
  <span class="kw">association</span> [<span class="num">0</span>..*] <span class="kw">to</span> <span class="cls">ZI_SalesOrderItem</span> <span class="kw">as</span> _Item
    <span class="kw">on</span> $projection.SalesOrder = _Item.SalesOrder
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">I_Customer</span> <span class="kw">as</span> _Customer
    <span class="kw">on</span> $projection.SoldToParty = _Customer.Customer
{
  <span class="kw">key</span> Header.vbeln   <span class="kw">as</span> SalesOrder,
      Header.kunnr   <span class="kw">as</span> SoldToParty,
      Header.audat   <span class="kw">as</span> OrderDate,
      Header.vkorg   <span class="kw">as</span> SalesOrganization,
      Header.vtweg   <span class="kw">as</span> DistributionChannel,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'DocumentCurrency'</span>
      Header.netwr   <span class="kw">as</span> NetAmount,
      Header.waerk   <span class="kw">as</span> DocumentCurrency,
      _Item,
      _Customer
}`}
          </CodeBlock>
          <CodeBlock lang="ABAP-CDS" title="Projection View (Consumption Layer)">
            {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order Projection'</span>
<span class="ann">@Metadata.allowExtensions</span>: <span class="kw">true</span>
<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">key</span> SalesOrder,
      SoldToParty,
      OrderDate,
      SalesOrganization,
      NetAmount,
      DocumentCurrency,
      <span class="cmt">-- Redirect association to consumption-layer item</span>
      _Item : redirected to composition child <span class="cls">ZC_SalesOrderItem</span>,
      _Customer
}
<span class="cmt">-- No SQL logic in projection — only annotation and association redirection</span>`}
          </CodeBlock>
        </TabWrap>

        <CompareTable
          headers={['Feature', 'Classic DEFINE VIEW', 'DEFINE VIEW ENTITY']}
          rows={[
            ['@AbapCatalog.sqlViewName', 'Required', 'Not allowed'],
            ['Key handling', 'Flexible (can omit)', 'Strict — must match DB key'],
            ['Nullability', 'Always nullable', 'Based on source table nullability'],
            ['RAP compatibility', '<span class="col-no">Not supported</span>', '<span class="col-yes">Required</span>'],
            ['Provider contract', '<span class="col-no">Not supported</span>', '<span class="col-yes">Supported</span>'],
            ['AS PROJECTION ON', '<span class="col-no">Not supported</span>', '<span class="col-yes">Supported</span>'],
            ['ABAP Cloud (BTP)', '<span class="col-no">Restricted</span>', '<span class="col-yes">Recommended</span>'],
          ]}
        />

        <Callout type="info" title="DEFINE VIEW ENTITY is mandatory in ABAP Cloud">
          <p>In BTP ABAP Environment, the classic <code>DEFINE VIEW</code> syntax is restricted. For all new S/4HANA development, use <code>DEFINE VIEW ENTITY</code>. The entity syntax is more expressive, integrates fully with RAP, and generates better HANA execution plans due to stricter type information.</p>
        </Callout>
      </Chapter>

      {/* CH 2 */}
      <Chapter
        id="ch-2"
        eyebrow="Chapter 02 · CDS"
        title="Associations &amp; Joins"
        readTime="14 min read"
        {...getMarkReadProps('ch-2')}
      >
        <p>Associations define potential joins that are evaluated lazily — the JOIN is only executed when the association is navigated via a path expression or explicitly expanded in an OData call. Joins inside the CDS view body are always-eager: they execute on every query regardless of which fields are selected.</p>
        <p>Cardinality matters: <code>[0..1]</code> is optional-to-one (LEFT OUTER JOIN semantics), <code>[1..1]</code> is mandatory-to-one (INNER JOIN semantics, the framework may optimize), and <code>[0..*]</code> is one-to-many. Always define the cardinality explicitly — the framework uses it for query optimization and Fiori UI rendering.</p>

        <CodeBlock lang="ABAP-CDS" title="Three-level association chain" tags={['Associations']}>
          {`<span class="kw">define view entity</span> <span class="cls">ZI_SalesOrderItem</span>
  <span class="kw">as select from</span> <span class="cls">vbap</span>
  <span class="kw">association to parent</span> <span class="cls">ZI_SalesOrder</span> <span class="kw">as</span> _SalesOrder
    <span class="kw">on</span> $projection.SalesOrder = _SalesOrder.SalesOrder
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">I_Material</span> <span class="kw">as</span> _Material
    <span class="kw">on</span> $projection.Material = _Material.Material
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">I_Plant</span>  <span class="kw">as</span> _Plant
    <span class="kw">on</span> $projection.Plant = _Plant.Plant
{
  <span class="kw">key</span> vbeln  <span class="kw">as</span> SalesOrder,
  <span class="kw">key</span> posnr  <span class="kw">as</span> SalesOrderItem,
      matnr  <span class="kw">as</span> Material,
      werks  <span class="kw">as</span> Plant,
      kwmeng <span class="kw">as</span> OrderQuantity,
      vrkme  <span class="kw">as</span> OrderQuantityUnit,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'TransactionCurrency'</span>
      netwr  <span class="kw">as</span> NetAmount,
      waerk  <span class="kw">as</span> TransactionCurrency,
      <span class="cmt">-- Path expression: navigates _Material then reads MaterialGroup</span>
      _Material.MaterialGroup,
      _SalesOrder,
      _Material,
      _Plant
}

<span class="cmt">-- In ABAP: READ ENTITIES ... BY \\_Material uses the association</span>
<span class="cmt">-- In OData: $expand=_Material($select=MaterialGroup)</span>
<span class="cmt">-- Three-level path: _SalesOrder._Customer.CustomerName</span>`}
        </CodeBlock>

        <CodeBlock lang="ABAP-CDS" title="Redirected association in projection" tags={['Projection']}>
          {`<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrderItem</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrderItem</span>
{
  <span class="kw">key</span> SalesOrder,
  <span class="kw">key</span> SalesOrderItem,
      Material,
      Plant,
      OrderQuantity,
      OrderQuantityUnit,
      NetAmount,
      TransactionCurrency,
      <span class="cmt">-- Redirect: point to consumption-layer views (not interface)</span>
      _SalesOrder : <span class="kw">redirected to parent</span>  <span class="cls">ZC_SalesOrder</span>,
      _Material   : <span class="kw">redirected to</span>         <span class="cls">ZC_Material</span>,
      _Plant      : <span class="kw">redirected to</span>         <span class="cls">ZC_Plant</span>
}`}
        </CodeBlock>

        <Callout type="tip" title="Association vs JOIN — when to use each">
          <p>Use a <strong>join</strong> when you always need fields from both tables (e.g., always show customer name alongside the order). Use an <strong>association</strong> when the related data is only sometimes needed (e.g., material details shown only on the item detail page, not in the list). Associations reduce unnecessary database reads in list scenarios.</p>
        </Callout>
      </Chapter>

      {/* CH 3 */}
      <Chapter
        id="ch-3"
        eyebrow="Chapter 03 · CDS"
        title="Annotations Overview"
        readTime="18 min read"
        {...getMarkReadProps('ch-3')}
      >
        <p>CDS annotations enrich the data model with semantic information consumed by higher layers — OData, Fiori Elements, RAP, and ABAP itself. They follow a hierarchical dot-notation namespace (e.g., <code>@Semantics.amount.currencyCode</code>). Annotations can be placed at view level, field level, or parameter level.</p>

        <Accordion
          items={[
            {
              title: <><span className="tag tag-cds">@AbapCatalog</span> Storage &amp; Buffering</>,
              defaultOpen: true,
              content: (
                <CodeBlock lang="ABAP-CDS" title="@AbapCatalog annotations">
                  {`<span class="ann">@AbapCatalog.viewEnhancementCategory</span>: [<span class="ann">#PROJECTION_LIST</span>]
<span class="cmt">-- buffering.status: #SWITCHED_OFF (default), #ACTIVE, #GENERIC, #SINGLE_ENTRY</span>
<span class="ann">@AbapCatalog.buffering</span>: {
  <span class="ann">status</span>: <span class="ann">#ACTIVE</span>,
  <span class="ann">type</span>: <span class="ann">#FULL</span>        <span class="cmt">-- Full buffering: entire table in memory</span>
}
<span class="cmt">-- Use #GENERIC for large tables (buffer key prefix ranges)</span>
<span class="cmt">-- Use #SINGLE_ENTRY for lookup tables accessed by exact key</span>
<span class="ann">@AbapCatalog.clientHandling.type</span>: <span class="ann">#CLIENT_DEPENDENT</span>`}
                </CodeBlock>
              ),
            },
            {
              title: <><span className="tag tag-cds">@Semantics</span> Data Semantics</>,
              defaultOpen: false,
              content: (
                <CodeBlock lang="ABAP-CDS" title="@Semantics key annotations">
                  {`<span class="cmt">-- Currency/Quantity pairing (mandatory for analytics and Fiori Elements)</span>
<span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'TransactionCurrency'</span>
NetAmount        : abap.curr(15,2);

<span class="ann">@Semantics.quantity.unitOfMeasure</span>: <span class="str">'OrderQuantityUnit'</span>
OrderQuantity    : abap.quan(13,3);

<span class="cmt">-- Timestamps and user tracking</span>
<span class="ann">@Semantics.systemDateTime.createdAt</span>:     <span class="kw">true</span>  CreatedAt    : abap.utclong;
<span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>  LastChangedAt: abap.utclong;
<span class="ann">@Semantics.user.createdBy</span>:               <span class="kw">true</span>  CreatedBy    : syuname;
<span class="ann">@Semantics.user.lastChangedBy</span>:           <span class="kw">true</span>  LastChangedBy: syuname;

<span class="cmt">-- UUID for draft-enabled entities</span>
<span class="ann">@Semantics.systemUuid</span>: <span class="kw">true</span>
TravelUUID : sysuuid_x16;

<span class="cmt">-- Text: marks a field as the human-readable description of the key</span>
<span class="ann">@Semantics.text</span>: <span class="kw">true</span>
MaterialDescription : abap.char(40);`}
                </CodeBlock>
              ),
            },
            {
              title: <><span className="tag tag-cds">@ObjectModel</span> Usage &amp; Behavior</>,
              defaultOpen: false,
              content: (
                <CodeBlock lang="ABAP-CDS" title="@ObjectModel annotations">
                  {`<span class="cmt">-- usageType: DATA_STRUCTURE, VIRTUAL_ELEMENT, EXTENSION, LANGUAGE_DEPENDENT_TEXT</span>
<span class="ann">@ObjectModel.usageType</span>: {
  <span class="ann">sizeCategory</span>: <span class="ann">#L</span>,            <span class="cmt">-- #S, #M, #L, #XL, #XXL</span>
  <span class="ann">dataClass</span>: <span class="ann">#TRANSACTIONAL</span>,    <span class="cmt">-- #MASTER, #TRANSACTIONAL, #CUSTOMIZING</span>
  <span class="ann">serviceQuality</span>: <span class="ann">#A</span>            <span class="cmt">-- #A=realtime, #B=near-rt, #C=offline</span>
}
<span class="ann">@ObjectModel.compositionRoot</span>: <span class="kw">true</span>   <span class="cmt">-- marks root of a BO tree</span>
<span class="ann">@ObjectModel.transactionalProcessingEnabled</span>: <span class="kw">true</span>
<span class="ann">@ObjectModel.virtualElement</span>: <span class="kw">true</span>    <span class="cmt">-- field computed in ABAP, not DB</span>
<span class="ann">@ObjectModel.invocationMethod</span>: <span class="str">'ZCL_SALESORDER_VE'</span>`}
                </CodeBlock>
              ),
            },
            {
              title: <><span className="tag tag-cds">@Search</span> Full-text Search</>,
              defaultOpen: false,
              content: (
                <CodeBlock lang="ABAP-CDS" title="@Search annotations">
                  {`<span class="ann">@Search.searchable</span>: <span class="kw">true</span>   <span class="cmt">-- enable $search on this view</span>

<span class="cmt">-- Individual field search settings</span>
<span class="ann">@Search.defaultSearchElement</span>: <span class="kw">true</span>
<span class="ann">@Search.fuzzinessThreshold</span>: <span class="num">0.8</span>  <span class="cmt">-- 0.0 = strict, 1.0 = very fuzzy</span>
MaterialDescription : abap.char(40);

<span class="ann">@Search.ranking</span>: <span class="ann">#HIGH</span>   <span class="cmt">-- boost this field in search ranking</span>
Material : abap.char(18);`}
                </CodeBlock>
              ),
            },
          ]}
        />

        <CodeBlock lang="ABAP-CDS" title="Fully annotated projection view" tags={['Full Example']}>
          {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order (UI Projection)'</span>
<span class="ann">@Metadata.allowExtensions</span>: <span class="kw">true</span>
<span class="ann">@ObjectModel.usageType</span>: { <span class="ann">sizeCategory</span>: <span class="ann">#L</span>, <span class="ann">dataClass</span>: <span class="ann">#TRANSACTIONAL</span>, <span class="ann">serviceQuality</span>: <span class="ann">#A</span> }
<span class="ann">@Search.searchable</span>: <span class="kw">true</span>
<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
      <span class="ann">@Search.defaultSearchElement</span>: <span class="kw">true</span>
      <span class="ann">@UI.selectionField</span>: [{ <span class="ann">position</span>: <span class="num">10</span> }]
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">10</span>, <span class="ann">label</span>: <span class="str">'Sales Order'</span> }]
  <span class="kw">key</span> SalesOrder,
      <span class="ann">@UI.selectionField</span>: [{ <span class="ann">position</span>: <span class="num">20</span> }]
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">20</span> }]
      SoldToParty,
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">30</span>, <span class="ann">label</span>: <span class="str">'Order Date'</span> }]
      OrderDate,
      <span class="ann">@Semantics.amount.currencyCode</span>: <span class="str">'DocumentCurrency'</span>
      <span class="ann">@UI.lineItem</span>: [{ <span class="ann">position</span>: <span class="num">40</span>, <span class="ann">label</span>: <span class="str">'Net Amount'</span> }]
      NetAmount,
      DocumentCurrency,
      _Item : <span class="kw">redirected to composition child</span> <span class="cls">ZC_SalesOrderItem</span>,
      _Customer
}`}
        </CodeBlock>
      </Chapter>

      {/* CH 4 */}
      <Chapter
        id="ch-4"
        eyebrow="Chapter 04 · CDS"
        title="Input Parameters &amp; Session Variables"
        readTime="10 min read"
        {...getMarkReadProps('ch-4')}
      >
        <p>CDS view entities can declare input parameters that are passed at query time. Parameters behave like bind variables — they appear in the WHERE clause or CASE expressions. Session variables provide context values from the ABAP session: current user, client, system date, and language. Both are accessed with the <code>$</code> prefix syntax.</p>

        <CodeBlock lang="ABAP-CDS" title="Parameterized view with CASE and session variables" tags={['Parameters']}>
          {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales by Company Code and Fiscal Year'</span>
<span class="kw">define view entity</span> <span class="cls">ZI_SalesByCompany</span>
  <span class="kw">with parameters</span>
    P_CompanyCode : bukrs,        <span class="cmt">-- mandatory parameter</span>
    P_FiscalYear  : gjahr         <span class="cmt">-- mandatory parameter</span>
  <span class="kw">as select from</span> <span class="cls">bkpf</span>
{
  <span class="kw">key</span> belnr   <span class="kw">as</span> AccountingDocument,
      bukrs   <span class="kw">as</span> CompanyCode,
      gjahr   <span class="kw">as</span> FiscalYear,
      blart   <span class="kw">as</span> AccountingDocumentType,
      budat   <span class="kw">as</span> PostingDate,
      <span class="cmt">-- Session variable: current system date</span>
      $session.system_date <span class="kw">as</span> SystemDate,
      <span class="cmt">-- Session variable: current user</span>
      $session.user        <span class="kw">as</span> CreatedByUser,
      <span class="cmt">-- CASE with parameter comparison</span>
      <span class="kw">case</span> blart
        <span class="kw">when</span> <span class="str">'SA'</span> <span class="kw">then</span> <span class="str">'Customer Invoice'</span>
        <span class="kw">when</span> <span class="str">'RE'</span> <span class="kw">then</span> <span class="str">'Vendor Invoice'</span>
        <span class="kw">when</span> <span class="str">'AB'</span> <span class="kw">then</span> <span class="str">'Accounting Document'</span>
        <span class="kw">else</span>           <span class="str">'Other'</span>
      <span class="kw">end</span>              <span class="kw">as</span> DocumentTypeText
}
<span class="kw">where</span>
      bukrs = $parameters.P_CompanyCode
  <span class="kw">and</span> gjahr = $parameters.P_FiscalYear`}
        </CodeBlock>

        <Callout type="warn" title="Parameters are query-time only">
          <p>CDS parameters cannot be defaulted — every call must supply all declared parameters. OData automatically adds them as function parameters. In ABAP: <code>SELECT FROM ZI_SalesByCompany( P_CompanyCode = '1000', P_FiscalYear = '2024' ) FIELDS ...</code></p>
        </Callout>
      </Chapter>

      {/* CH 5 */}
      <Chapter
        id="ch-5"
        eyebrow="Chapter 05 · CDS"
        title="CDS View Entities vs Classic CDS"
        readTime="12 min read"
        {...getMarkReadProps('ch-5')}
      >
        <p>The provider contract tells the runtime how a CDS view entity will be used, enabling targeted optimizations. <code>transactional_query</code> is used for RAP business objects — it optimizes for single-record access patterns. <code>analytical_query</code> is used for aggregation-heavy views — it leverages HANA column store capabilities. Omitting the contract (<code>none</code>) leaves the choice to the runtime.</p>

        <CodeBlock lang="ABAP-CDS" title="Root View Entity with provider contract" tags={['Root Entity']}>
          {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#CHECK</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order (Interface, Transactional)'</span>
<span class="kw">define root view entity</span> <span class="cls">ZI_SalesOrder</span>
  <span class="kw">provider contract</span> transactional_query
  <span class="kw">as select from</span> <span class="cls">zsalesorder</span>
  <span class="kw">composition</span> [<span class="num">0</span>..*] <span class="kw">of</span> <span class="cls">ZI_SalesOrderItem</span> <span class="kw">as</span> _Item
{
  <span class="kw">key</span> SalesOrderID,
      CustomerID,
      OrderDate,
      TotalNetAmount,
      TransactionCurrency,
      OverallStatus,
      <span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>
      LastChangedAt,
      _Item
}`}
        </CodeBlock>

        <CodeBlock lang="ABAP-CDS" title="EXTEND VIEW ENTITY" tags={['Extension']}>
          {`<span class="cmt">-- Add custom fields to a standard SAP view entity</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Extension for I_SalesOrder'</span>
<span class="kw">extend view entity</span> <span class="cls">I_SalesOrder</span> <span class="kw">with</span>
{
  <span class="cmt">-- Join to custom Z-table for additional attributes</span>
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">ZI_CustomAttribute</span> <span class="kw">as</span> _CustomAttribute
    <span class="kw">on</span> $projection.SalesOrder = _CustomAttribute.SalesOrder
}`}
        </CodeBlock>

        <CompareTable
          headers={['Provider Contract', 'Optimized For', 'RAP Support', 'Draft Support', 'Best Used With']}
          rows={[
            ['transactional_query', 'Key-based single-record reads', '<span class="col-yes">Yes (required)</span>', '<span class="col-yes">Yes</span>', 'RAP Business Objects, LROP'],
            ['analytical_query', 'Aggregation, GROUP BY, SUM', '<span class="col-no">No</span>', '<span class="col-no">No</span>', 'Analytical List Page, Embedded Analytics'],
            ['none', 'General purpose', 'Limited', 'Limited', 'Simple read-only OData, value helps'],
          ]}
        />
      </Chapter>

      {/* CH 6 */}
      <Chapter
        id="ch-6"
        eyebrow="Chapter 06 · CDS"
        title="Virtual Elements &amp; Calculated Fields"
        readTime="11 min read"
        {...getMarkReadProps('ch-6')}
      >
        <p>Virtual elements are CDS fields that are not stored in the database and cannot be expressed in SQL — their values are computed by an ABAP class at query time. Use them for logic that depends on complex ABAP algorithms, pricing function modules, or external system calls. Unlike calculated fields (CASE/arithmetic in the CDS DDL), virtual elements execute ABAP code per row.</p>

        <CodeBlock lang="ABAP-CDS" title="Virtual element declaration" tags={['Virtual Element']}>
          {`<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">key</span> SalesOrder,
      OverallStatus,
      NetAmount,
      <span class="cmt">-- Calculated field (DB-level CASE, always evaluated)</span>
      <span class="kw">case</span> OverallStatus
        <span class="kw">when</span> <span class="str">'A'</span> <span class="kw">then</span> <span class="num">3</span>  <span class="cmt">-- Positive (green)</span>
        <span class="kw">when</span> <span class="str">'R'</span> <span class="kw">then</span> <span class="num">1</span>  <span class="cmt">-- Critical (red)</span>
        <span class="kw">else</span>         <span class="num">2</span>  <span class="cmt">-- Warning (yellow)</span>
      <span class="kw">end</span>             <span class="kw">as</span> StatusCriticality,
      <span class="cmt">-- Virtual element: computed in ABAP by ZCL_SO_VE class</span>
      <span class="ann">@ObjectModel.virtualElement</span>: <span class="kw">true</span>
      <span class="ann">@ObjectModel.invocationMethod</span>: <span class="str">'ZCL_SO_VE-&gt;GET_DELIVERY_STATUS'</span>
      <span class="kw">cast</span>( <span class="kw">null</span> <span class="kw">as</span> abap.char(<span class="num">20</span>) ) <span class="kw">as</span> DeliveryStatusText
}`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="Virtual element implementation class" tags={['ABAP Class']}>
          {`<span class="kw">CLASS</span> <span class="cls">ZCL_SO_VE</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>
  <span class="kw">INTERFACES</span> <span class="cls">if_sadl_exit_calc_element_read</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">ALIASES</span>:
    <span class="meth">calculate</span> <span class="kw">FOR</span> <span class="cls">if_sadl_exit_calc_element_read~calculate</span>,
    <span class="meth">get_calc_element_props</span> <span class="kw">FOR</span>
      <span class="cls">if_sadl_exit_calc_element_read~get_calc_element_props</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">calculate</span>.
  <span class="cmt">-- in_calculation_fields = fields from CDS view needed as input</span>
  <span class="cmt">-- out_calculated_data   = table of result rows to populate</span>
  <span class="kw">DATA</span> <span class="var">lt_input</span> <span class="kw">TYPE STANDARD TABLE OF</span> <span class="cls">ZC_SALESORDER</span>.
  lt_input = <span class="kw">CORRESPONDING</span> #( in_calculation_fields ).

  out_calculated_data = <span class="kw">VALUE</span> #(
    <span class="kw">FOR</span> <span class="var">ls_order</span> <span class="kw">IN</span> <span class="var">lt_input</span>
    ( SalesOrder         = <span class="var">ls_order</span>-SalesOrder
      DeliveryStatusText = <span class="kw">SWITCH</span> #( <span class="var">ls_order</span>-OverallStatus
        <span class="kw">WHEN</span> <span class="str">'A'</span> <span class="kw">THEN</span> <span class="str">'Confirmed'</span>
        <span class="kw">WHEN</span> <span class="str">'R'</span> <span class="kw">THEN</span> <span class="str">'Rejected'</span>
        <span class="kw">ELSE</span>          <span class="str">'Open'</span> ) ) ).
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <Callout type="info" title="Virtual vs Calculated">
          <p>Calculated fields (CASE, arithmetic, string functions) execute entirely in HANA — they're fast. Virtual elements execute ABAP code per request — use them only for logic that genuinely cannot be expressed in SQL. Always profile virtual element performance with ST12 before deploying to production.</p>
        </Callout>
      </Chapter>

      {/* CH 7 */}
      <Chapter
        id="ch-7"
        eyebrow="Chapter 07 · CDS"
        title="CDS Table Functions (AMDP)"
        readTime="16 min read"
        {...getMarkReadProps('ch-7')}
      >
        <p>CDS Table Functions let you write SQLScript (SAP HANA's procedural SQL) inside ABAP and expose the result as a CDS view. They use the AMDP (ABAP Managed Database Procedures) framework. The CDS DDL declares the signature (parameters and return structure), and the implementation method contains the SQLScript body marked with AMDP-specific ABAP syntax.</p>

        <TabWrap tabs={['CDS Table Function DDL', 'AMDP Implementation']}>
          <CodeBlock lang="ABAP-CDS" title="DEFINE TABLE FUNCTION">
            {`<span class="ann">@EndUserText.label</span>: <span class="str">'Top Customers by Revenue'</span>
<span class="ann">@ClientHandling.type</span>: <span class="ann">#CLIENT_DEPENDENT</span>
<span class="kw">define table function</span> <span class="cls">ZTF_TOP_CUSTOMERS</span>
  <span class="kw">with parameters</span>
    @Environment.systemField: #CLIENT
    P_Client      : abap.clnt,
    P_SalesOrg    : vkorg,
    P_TopN        : abap.int4
  <span class="kw">returns</span>
  {
    client         : abap.clnt;
    CustomerID     : kunnr;
    CustomerName   : name1_gp;
    TotalRevenue   : abap.curr(15,2);
    Currency       : waers;
    RevenueRank    : abap.int4;
  }
  <span class="kw">implemented by method</span>
    <span class="cls">ZCL_TOP_CUSTOMERS_TF</span>=&gt;<span class="meth">get_top_customers</span>;`}
          </CodeBlock>
          <CodeBlock lang="ABAP" title="AMDP implementation with window function">
            {`<span class="kw">CLASS</span> <span class="cls">ZCL_TOP_CUSTOMERS_TF</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>
  <span class="kw">INTERFACES</span>: <span class="cls">if_amdp_marker_hdb</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">CLASS-METHODS</span> <span class="meth">get_top_customers</span>
    <span class="kw">FOR TABLE FUNCTION</span> <span class="cls">ZTF_TOP_CUSTOMERS</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ZCL_TOP_CUSTOMERS_TF</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">get_top_customers</span>
    <span class="kw">BY DATABASE FUNCTION FOR HDB</span>
    <span class="kw">LANGUAGE SQLSCRIPT</span>
    <span class="kw">OPTIONS READ-ONLY</span>
    <span class="kw">USING</span> vbak vbap kna1.

    <span class="cmt">-- SQLScript tabular variable</span>
    LT_REVENUE = SELECT
        h.mandt    AS client,
        h.kunnr    AS customerid,
        k.name1    AS customername,
        SUM(p.netwr) AS totalrevenue,
        h.waerk    AS currency
      FROM vbak AS h
      INNER JOIN vbap AS p ON h.mandt = p.mandt AND h.vbeln = p.vbeln
      LEFT  JOIN kna1 AS k ON h.mandt = k.mandt AND h.kunnr = k.kunnr
      WHERE h.mandt  = :p_client
        AND h.vkorg  = :p_salesorg
      GROUP BY h.mandt, h.kunnr, k.name1, h.waerk;

    <span class="cmt">-- Window function: RANK() OVER PARTITION for ranking within currency</span>
    RETURN SELECT
        client, customerid, customername, totalrevenue, currency,
        RANK() OVER (PARTITION BY currency ORDER BY totalrevenue DESC)
          AS revenuerank
      FROM :LT_REVENUE
      WHERE RANK() OVER (PARTITION BY currency ORDER BY totalrevenue DESC)
            &lt;= :p_topn
      ORDER BY currency, revenuerank;
  <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`}
          </CodeBlock>
        </TabWrap>

        <Callout type="warn" title="HANA-only restriction">
          <p>AMDP procedures are HDB-specific. They will NOT run on non-HANA databases (e.g., MaxDB in development). Wrap AMDP calls in a capability check or provide a pure ABAP fallback for non-HANA systems. In S/4HANA Cloud and BTP, HANA is always the database so this restriction rarely applies in practice.</p>
        </Callout>
      </Chapter>

      {/* CH 8 */}
      <Chapter
        id="ch-8"
        eyebrow="Chapter 08 · CDS"
        title="Access Control (DCL)"
        readTime="12 min read"
        {...getMarkReadProps('ch-8')}
      >
        <p>DCL (Data Control Language) files define access control conditions for CDS views. When a view has <code>@AccessControl.authorizationCheck: #CHECK</code> and a matching DCL role, the framework automatically appends the WHERE conditions from the DCL to every query. This is transparent to the caller — the restriction is enforced at the data layer, not the application layer.</p>

        <TabWrap tabs={['Basic DCL', 'PFCG Aspect', 'User-based']}>
          <CodeBlock lang="ABAP-CDS" title="Basic DCL — company code restriction">
            {`<span class="ann">@EndUserText.label</span>: <span class="str">'Sales Order Access Control'</span>
<span class="ann">@MappingRole</span>: <span class="kw">true</span>
<span class="kw">define role</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">grant select on</span> <span class="cls">ZI_SalesOrder</span>
    <span class="kw">where</span> (SalesOrganization) = aspect pfcg_auth( <span class="cls">V_VBAK_VKO</span>,
                                                     <span class="cls">VKORG</span>,
                                                     <span class="str">'03'</span> );
}`}
          </CodeBlock>
          <CodeBlock lang="ABAP-CDS" title="PFCG aspect with multiple auth objects">
            {`<span class="kw">define role</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">grant select on</span> <span class="cls">ZI_SalesOrder</span>
    <span class="kw">where</span>
      <span class="cmt">-- Check sales org authorization (V_VBAK_VKO, activity '03' = display)</span>
      (SalesOrganization) = <span class="kw">aspect</span> <span class="meth">pfcg_auth</span>( <span class="cls">V_VBAK_VKO</span>, <span class="cls">VKORG</span>, <span class="str">'03'</span> )
      <span class="kw">and</span>
      <span class="cmt">-- Check distribution channel authorization</span>
      (DistributionChannel) = <span class="kw">aspect</span> <span class="meth">pfcg_auth</span>( <span class="cls">V_VBAK_VKO</span>, <span class="cls">VTWEG</span>, <span class="str">'03'</span> );
}
<span class="cmt">-- Both conditions must be met: user needs auth for BOTH vkorg AND vtweg</span>`}
          </CodeBlock>
          <CodeBlock lang="ABAP-CDS" title="User-based restriction">
            {`<span class="kw">define role</span> <span class="cls">ZI_MyOrders</span>
{
  <span class="kw">grant select on</span> <span class="cls">ZI_SalesOrder</span>
    <span class="kw">where</span>
      <span class="cmt">-- $session.user is automatically set by the framework</span>
      CreatedByUser = <span class="kw">aspect</span> <span class="meth">user</span>;
      <span class="cmt">-- Equivalent to: where CreatedByUser = $session.user</span>
      <span class="cmt">-- Users only see their own sales orders</span>
}`}
          </CodeBlock>
        </TabWrap>

        <Callout type="danger" title="Never use #NOT_REQUIRED in production">
          <p>Setting <code>@AccessControl.authorizationCheck: #NOT_REQUIRED</code> means no DCL is evaluated — every user who can access the OData service sees ALL data. This is acceptable only during development. Before transport to quality/production, always add a DCL role or use <code>#CHECK</code>.</p>
        </Callout>
      </Chapter>

      {/* CH 9 */}
      <Chapter
        id="ch-9"
        eyebrow="Chapter 09 · CDS"
        title="CDS-based Value Helps"
        readTime="10 min read"
        {...getMarkReadProps('ch-9')}
      >
        <p>CDS-based value helps are declared via <code>@Consumption.valueHelpDefinition</code> annotations on the field in a projection view. The Fiori Elements runtime automatically generates the value help dialog, filter bar, and table based on the referenced CDS view — no additional F4 coding needed.</p>

        <CodeBlock lang="ABAP-CDS" title="Value help with additionalBinding" tags={['Value Help']}>
          {`<span class="kw">define view entity</span> <span class="cls">ZC_SalesOrder</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_SalesOrder</span>
{
  <span class="kw">key</span> SalesOrder,
  <span class="cmt">-- Value help: search for currency code, automatically populate field</span>
      <span class="ann">@Consumption.valueHelpDefinition</span>: [{
        <span class="ann">entity</span>: {
          <span class="ann">name</span>: <span class="str">'I_CurrencyStdVH'</span>,        <span class="cmt">-- SAP standard currency VH view</span>
          <span class="ann">element</span>: <span class="str">'Currency'</span>             <span class="cmt">-- field in VH view that maps to local field</span>
        },
        <span class="ann">useForValidation</span>: <span class="kw">true</span>           <span class="cmt">-- validate entered value against VH</span>
      }]
      DocumentCurrency,
  <span class="cmt">-- Collective value help: multiple VH sources for SalesOrg</span>
      <span class="ann">@Consumption.valueHelpDefinition</span>: [
        {
          <span class="ann">entity</span>: { <span class="ann">name</span>: <span class="str">'I_SalesOrganizationStdVH'</span>, <span class="ann">element</span>: <span class="str">'SalesOrganization'</span> },
          <span class="ann">additionalBinding</span>: [
            <span class="cmt">-- When user selects a SalesOrg, also fill DistributionChannel</span>
            { <span class="ann">localElement</span>: <span class="str">'DistributionChannel'</span>,
              <span class="ann">element</span>: <span class="str">'DistributionChannel'</span> }
          ]
        }
      ]
      SalesOrganization,
      DistributionChannel,
      NetAmount
}`}
        </CodeBlock>

        <Callout type="tip" title="useForValidation">
          <p>Setting <code>useForValidation: true</code> means Fiori Elements validates the user's typed value against the value help source view. If the value doesn't exist in the VH view, an error is shown before submit. This provides declarative input validation without writing any ABAP validation code.</p>
        </Callout>
      </Chapter>

      {/* CH 10 */}
      <Chapter
        id="ch-10"
        eyebrow="Chapter 10 · CDS"
        title="HANA-specific Optimizations"
        readTime="14 min read"
        {...getMarkReadProps('ch-10')}
      >
        <p>The core principle of ABAP on HANA is <em>code pushdown</em>: move computation from the ABAP application server to the HANA database engine. HANA's columnar storage and parallel execution are orders of magnitude faster for aggregations, joins, and analytical queries than equivalent ABAP loops. Every SELECT in a loop, every LOOP AT with aggregation, and every multi-step data preparation in ABAP is a pushdown candidate.</p>

        <TabWrap tabs={['Before (ABAP loop)', 'After (CDS pushdown)', 'Window Functions']}>
          <CodeBlock lang="ABAP" title="Anti-pattern: aggregate in ABAP">
            {`<span class="cmt">-- BAD: Select all orders then aggregate in ABAP memory</span>
<span class="kw">SELECT</span> vbeln, kunnr, netwr, waerk
  <span class="kw">FROM</span> vbak
  <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_orders</span>).                <span class="cmt">-- millions of rows transferred</span>

<span class="kw">DATA</span> <span class="var">lt_summary</span> <span class="kw">TYPE SORTED TABLE OF</span> <span class="typ">ty_summary</span>
  <span class="kw">WITH UNIQUE KEY</span> kunnr.

<span class="kw">LOOP AT</span> <span class="var">lt_orders</span> <span class="kw">INTO DATA</span>(<span class="var">ls_order</span>).          <span class="cmt">-- ABAP loop per row</span>
  <span class="kw">READ TABLE</span> <span class="var">lt_summary</span> <span class="kw">WITH KEY</span> kunnr = <span class="var">ls_order</span>-kunnr
    <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;sum&gt;).
  <span class="kw">IF</span> sy-subrc = <span class="num">0</span>.
    &lt;sum&gt;-total_revenue = &lt;sum&gt;-total_revenue + <span class="var">ls_order</span>-netwr.
  <span class="kw">ELSE</span>.
    <span class="kw">APPEND VALUE</span> #( kunnr = <span class="var">ls_order</span>-kunnr
                     total_revenue = <span class="var">ls_order</span>-netwr ) <span class="kw">TO</span> <span class="var">lt_summary</span>.
  <span class="kw">ENDIF</span>.
<span class="kw">ENDLOOP</span>.     <span class="cmt">-- Network + CPU + memory: extremely slow</span>`}
          </CodeBlock>
          <CodeBlock lang="ABAP-CDS" title="Best practice: aggregate in CDS">
            {`<span class="cmt">-- CDS view: aggregation at HANA layer, only summary rows transferred</span>
<span class="kw">define view entity</span> <span class="cls">ZI_CustomerRevenue</span>
  <span class="kw">as select from</span> <span class="cls">vbak</span>
{
  <span class="kw">key</span> kunnr              <span class="kw">as</span> CustomerID,
      <span class="kw">sum</span>(netwr)         <span class="kw">as</span> TotalRevenue,
      waerk              <span class="kw">as</span> Currency,
      <span class="kw">count</span>(*)           <span class="kw">as</span> OrderCount
}
<span class="kw">where</span> vkorg = <span class="str">'1000'</span>
<span class="kw">group by</span> kunnr, waerk

<span class="cmt">-- ABAP: one SELECT, HANA returns only aggregated rows</span>
<span class="kw">SELECT</span> CustomerID, TotalRevenue, OrderCount
  <span class="kw">FROM</span> ZI_CustomerRevenue
  <span class="kw">ORDER BY</span> TotalRevenue <span class="kw">DESCENDING</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_summary</span>).   <span class="cmt">-- Only summary rows from HANA</span>`}
          </CodeBlock>
          <CodeBlock lang="ABAP" title="AMDP with RANK() window function">
            {`<span class="kw">METHOD</span> <span class="meth">rank_customers_by_region</span>
  <span class="kw">BY DATABASE PROCEDURE FOR HDB</span>
  <span class="kw">LANGUAGE SQLSCRIPT</span>
  <span class="kw">OPTIONS READ-ONLY</span>
  <span class="kw">USING</span> vbak vbap kna1.

  LT_REVENUE = SELECT
    h.kunnr AS customer_id,
    k.regio AS region,
    SUM(p.netwr) AS revenue
  FROM vbak h
  JOIN vbap p ON h.mandt = p.mandt AND h.vbeln = p.vbeln
  JOIN kna1 k ON h.mandt = k.mandt AND h.kunnr = k.kunnr
  WHERE h.mandt = :p_client
  GROUP BY h.kunnr, k.regio;

  <span class="cmt">-- RANK partitioned by region — ranks customers within their region</span>
  RETURN SELECT
    customer_id, region, revenue,
    RANK()   OVER (PARTITION BY region ORDER BY revenue DESC) AS rank_in_region,
    PERCENT_RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS pct_rank,
    SUM(revenue) OVER (PARTITION BY region) AS region_total
  FROM :LT_REVENUE
  ORDER BY region, rank_in_region;
<span class="kw">ENDMETHOD</span>.`}
          </CodeBlock>
        </TabWrap>

        <Callout type="tip" title="The pushdown rule">
          <p>If you're writing a LOOP AT after a SELECT, ask: "could HANA compute this?" For aggregation (SUM/COUNT/AVG), ranking (RANK/ROW_NUMBER), filtering, joining, or string manipulation — the answer is almost always yes. Push it to CDS or AMDP. Keep ABAP for business logic that requires object-oriented patterns, FM calls, or external system interaction.</p>
        </Callout>
      </Chapter>
    </>
  )
}
