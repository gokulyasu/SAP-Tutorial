import { useEffect } from 'react'
import { Chapter, CodeBlock, TabWrap, Callout, CompareTable, PageHero } from '../components'
import { useMarkRead } from '../hooks/useMarkRead'

export default function Rap() {
  const { getMarkReadProps } = useMarkRead('rap')

  useEffect(() => {
    document.documentElement.style.setProperty('--module-color', 'var(--accent)')
    return () => {
      document.documentElement.style.removeProperty('--module-color')
    }
  }, [])

  return (
    <div className="content-wrap">
      <PageHero
        eyebrow="Module 03"
        title="RAP — RESTful Application Programming"
        description="The modern SAP programming model for building transactional business applications on S/4HANA and BTP. From BDEF to EML, draft to authorization."
        tags={[
          { label: 'RAP', type: 'rap' },
          { label: 'S/4HANA 2023', type: 'new' },
          { label: 'Advanced', type: 'adv' },
          { label: 'CDS', type: 'cds' },
        ]}
      />

      {/* ═══ CH 1: RAP Overview ═══ */}
      <Chapter
        id="ch-1"
        eyebrow="Chapter 01 · RAP"
        title="RAP Architecture Overview"
        readTime="10 min read"
        {...getMarkReadProps('ch-1')}
      >
        <p>RAP (RESTful ABAP Programming Model) is SAP's strategic programming model for building transactional and query-based applications. It replaces the classic BOPF and Web Dynpro approach with a layered architecture grounded in CDS View Entities and OData V4.</p>
        <p>The RAP stack operates in layers: a CDS data model defines the shape of business objects, a Behavior Definition (BDEF) declares what operations are permitted, a Behavior Implementation class provides the business logic, and a Service Definition + Binding exposes the BO as an OData service. Each layer has a single responsibility and can be tested independently.</p>

        <div className="timeline">
          <div className="tl-item"><div className="tl-dot">1</div><div className="tl-body"><h4>CDS View Entity</h4><p>Data model — defines fields, associations, and composition hierarchy. The schema of the business object.</p></div></div>
          <div className="tl-item"><div className="tl-dot">2</div><div className="tl-body"><h4>Behavior Definition (BDEF)</h4><p>Declares operations (create/update/delete/actions), feature controls, numbering, draft, authorization, and lock strategy.</p></div></div>
          <div className="tl-item"><div className="tl-dot">3</div><div className="tl-body"><h4>Behavior Implementation Class</h4><p>ABAP class implementing handler and saver methods. Contains actual business logic for validations, determinations, and actions.</p></div></div>
          <div className="tl-item"><div className="tl-dot">4</div><div className="tl-body"><h4>Service Definition</h4><p>Lists which CDS entities to expose in the OData service.</p></div></div>
          <div className="tl-item"><div className="tl-dot">5</div><div className="tl-body"><h4>Service Binding</h4><p>Binds the service to a protocol (OData V2 / V4) and usage type (UI, API). Generates the OData endpoint.</p></div></div>
        </div>

        <Callout type="info" title="BTP ABAP Environment">
          <p>In BTP ABAP Environment, RAP is the ONLY supported programming model for transactional apps. Classic BAPIs, function modules, and direct database access are blocked by ABAP Cloud restrictions. Use EML (Entity Manipulation Language) for all BO access.</p>
        </Callout>

        <CompareTable
          headers={['BO Type', 'Persistence', 'CRUD', 'Use Case']}
          rows={[
            ['Managed', 'Automatic (table mapping)', 'Framework-provided', 'Standard transactional apps'],
            ['Unmanaged', 'Developer-implemented', 'Full custom logic', 'Complex save sequences, legacy integration'],
            ['Abstract Entity', 'None', 'n/a', 'Action parameters, function results'],
            ['Query Entity', 'Read-only', 'GET only', 'Reporting, search-only scenarios'],
          ]}
        />

        <CodeBlock lang="ABAP-CDS" title="Service Definition" tags={['Service Def']}>
          {`<span class="ann">@EndUserText.label</span>: <span class="str">'Travel Service'</span>
<span class="kw">DEFINE SERVICE</span> <span class="cls">ZSD_TRAVELSERVICE</span>
  <span class="kw">EXPOSING</span>
    <span class="cls">ZC_Travel</span>       <span class="kw">AS</span> Travel,
    <span class="cls">ZC_Booking</span>      <span class="kw">AS</span> Booking,
    <span class="cls">ZC_BookingSupplement</span> <span class="kw">AS</span> BookingSupplement,
    <span class="cls">ZD_RejectTravel</span>  <span class="kw">AS</span> RejectTravel; <span class="cmt">-- abstract entity (action param)</span>`}
        </CodeBlock>

        <CodeBlock lang="ABAP-CDS" title="Service Binding (OData V4 UI)" tags={['Service Binding']}>
          {`<span class="ann">@EndUserText.label</span>: <span class="str">'Travel UI V4'</span>
<span class="kw">DEFINE SERVICE BINDING</span> <span class="cls">ZUI_TRAVEL_O4</span>
  <span class="kw">USING</span> <span class="cls">ZSD_TRAVELSERVICE</span>
  <span class="kw">WITH UI;</span>
<span class="cmt">-- Protocol: OData V4, Usage Type: UI (generates /sap/opu/odata4/...)</span>
<span class="cmt">-- For pure API access use: WITH ODATA V4 API</span>`}
        </CodeBlock>
      </Chapter>

      {/* ═══ CH 2: Data Model ═══ */}
      <Chapter
        id="ch-2"
        eyebrow="Chapter 02 · RAP"
        title="Business Object Structure"
        readTime="12 min read"
        {...getMarkReadProps('ch-2')}
      >
        <p>A RAP Business Object is a tree of CDS View Entities connected by compositions. The root entity is the top-level node (e.g., Travel), and child entities (e.g., Booking) hang off it via composition associations. The composition defines the transactional boundary — all nodes share one lock, one draft group, and one save sequence.</p>

        <CodeBlock lang="ABAP-CDS" title="Root Entity — ZI_Travel (ZTRAVEL table)" tags={['Root']}>
          {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Travel'</span>
<span class="kw">define root view entity</span> <span class="cls">ZI_Travel</span>
  <span class="kw">as select from</span> <span class="cls">ztravel</span>
  <span class="kw">composition</span> [<span class="num">0</span>..*] <span class="kw">of</span> <span class="cls">ZI_Booking</span>          <span class="kw">as</span> _Booking
  <span class="kw">association</span> [<span class="num">0</span>..<span class="num">1</span>] <span class="kw">to</span> <span class="cls">ZI_Agency</span>            <span class="kw">as</span> _Agency
    <span class="kw">on</span> $projection.<span class="var">AgencyID</span> = _Agency.<span class="var">AgencyID</span>
{
  <span class="kw">key</span>  <span class="var">travel_id</span>     <span class="kw">as</span> TravelID,
       <span class="var">agency_id</span>     <span class="kw">as</span> AgencyID,
       <span class="var">customer_id</span>   <span class="kw">as</span> CustomerID,
       <span class="var">begin_date</span>    <span class="kw">as</span> BeginDate,
       <span class="var">end_date</span>      <span class="kw">as</span> EndDate,
       <span class="var">total_price</span>   <span class="kw">as</span> TotalPrice,
       <span class="var">currency_code</span> <span class="kw">as</span> CurrencyCode,
       <span class="var">status</span>        <span class="kw">as</span> OverallStatus,
       <span class="var">description</span>   <span class="kw">as</span> Description,
       <span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>
       <span class="var">last_changed_at</span> <span class="kw">as</span> LastChangedAt,
       <span class="ann">@Semantics.systemDateTime.createdAt</span>: <span class="kw">true</span>
       <span class="var">created_at</span>    <span class="kw">as</span> CreatedAt,
       _Booking,
       _Agency
}`}
        </CodeBlock>

        <CodeBlock lang="ABAP-CDS" title="Child Entity — ZI_Booking (ZBOOKING table)" tags={['Child']}>
          {`<span class="ann">@AccessControl.authorizationCheck</span>: <span class="ann">#NOT_REQUIRED</span>
<span class="ann">@EndUserText.label</span>: <span class="str">'Booking'</span>
<span class="kw">define view entity</span> <span class="cls">ZI_Booking</span>
  <span class="kw">as select from</span> <span class="cls">zbooking</span>
  <span class="kw">association to parent</span> <span class="cls">ZI_Travel</span>             <span class="kw">as</span> _Travel
    <span class="kw">on</span> $projection.<span class="var">TravelID</span> = _Travel.<span class="var">TravelID</span>
  <span class="kw">composition</span> [<span class="num">0</span>..*] <span class="kw">of</span> <span class="cls">ZI_BookingSupplement</span> <span class="kw">as</span> _BookingSupplement
{
  <span class="kw">key</span> <span class="var">travel_id</span>        <span class="kw">as</span> TravelID,
  <span class="kw">key</span> <span class="var">booking_id</span>       <span class="kw">as</span> BookingID,
      <span class="var">booking_date</span>     <span class="kw">as</span> BookingDate,
      <span class="var">customer_id</span>      <span class="kw">as</span> CustomerID,
      <span class="var">carrier_id</span>       <span class="kw">as</span> CarrierID,
      <span class="var">connection_id</span>    <span class="kw">as</span> ConnectionID,
      <span class="var">flight_price</span>     <span class="kw">as</span> FlightPrice,
      <span class="var">currency_code</span>    <span class="kw">as</span> CurrencyCode,
      <span class="ann">@Semantics.systemDateTime.lastChangedAt</span>: <span class="kw">true</span>
      <span class="var">last_changed_at</span>  <span class="kw">as</span> LastChangedAt,
      _Travel,
      _BookingSupplement
}`}
        </CodeBlock>

        <Callout type="tip" title="Design the composition hierarchy carefully">
          <p>All nodes in one BO share one lock and one save sequence. A very deep hierarchy means every operation locks the entire tree. Keep composition trees shallow — 2–3 levels is typical. Use associations (not compositions) for reference data like Agency or Customer.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 3: Behavior Definition ═══ */}
      <Chapter
        id="ch-3"
        eyebrow="Chapter 03 · RAP"
        title="Managed vs Unmanaged BOs"
        readTime="10 min read"
        {...getMarkReadProps('ch-3')}
      >
        <p>In a <strong>Managed BO</strong>, the RAP runtime handles all CRUD operations automatically. You map each entity to a persistent database table and the framework generates the SQL for create, update, and delete. You only write business logic in handlers and save is handled by the <code>additional save</code> extension point if needed.</p>
        <p>In an <strong>Unmanaged BO</strong>, you implement the entire save sequence yourself — including the <code>save_modified</code> method that writes to the database. Use this when legacy function modules, complex multi-table writes, or external system calls are part of the save. The tradeoff is more boilerplate for full control.</p>

        <CodeBlock lang="ABAP-CDS" title="Managed BDEF" tags={['Managed']}>
          {`<span class="kw">managed</span>; <span class="cmt">-- framework handles CRUD persistence</span>
<span class="kw">with additional save</span>; <span class="cmt">-- optional: inject custom save logic</span>
<span class="kw">implementation in class</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">unique</span>;

<span class="kw">define behavior for</span> <span class="cls">ZI_Travel</span> <span class="kw">alias</span> Travel
<span class="kw">persistent table</span> <span class="var">ztravel</span>
<span class="kw">lock master</span>
<span class="kw">authorization master</span> ( <span class="kw">instance</span> )
<span class="kw">etag master</span> LastChangedAt
{
  <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">delete</span>;
  <span class="cmt">-- associations, actions, etc. declared here</span>
}`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="Unmanaged save_modified" tags={['Unmanaged']}>
          {`<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL_SAVER</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span> <span class="kw">FINAL</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">cl_abap_behavior_saver</span>.
<span class="kw">PROTECTED SECTION</span>.
  <span class="kw">METHODS</span>: <span class="meth">save_modified</span> <span class="kw">REDEFINITION</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL_SAVER</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">save_modified</span>.
    <span class="cmt">-- Handle creates</span>
    <span class="kw">IF</span> create-travel <span class="kw">IS NOT INITIAL</span>.
      <span class="kw">INSERT</span> ztravel <span class="kw">FROM TABLE</span> (
        <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">entity</span> <span class="kw">IN</span> create-travel
          ( travel_id     = <span class="var">entity</span>-TravelID
            agency_id     = <span class="var">entity</span>-AgencyID
            customer_id   = <span class="var">entity</span>-CustomerID
            begin_date    = <span class="var">entity</span>-BeginDate
            end_date      = <span class="var">entity</span>-EndDate
            total_price   = <span class="var">entity</span>-TotalPrice
            currency_code = <span class="var">entity</span>-CurrencyCode
            status        = <span class="var">entity</span>-OverallStatus ) ) ).
    <span class="kw">ENDIF</span>.
    <span class="cmt">-- Handle updates</span>
    <span class="kw">IF</span> update-travel <span class="kw">IS NOT INITIAL</span>.
      <span class="kw">MODIFY</span> ztravel <span class="kw">FROM TABLE</span> (
        <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">entity</span> <span class="kw">IN</span> update-travel
          ( travel_id   = <span class="var">entity</span>-TravelID
            total_price = <span class="var">entity</span>-TotalPrice ) ) ).
    <span class="kw">ENDIF</span>.
    <span class="cmt">-- Handle deletes</span>
    <span class="kw">IF</span> delete-travel <span class="kw">IS NOT INITIAL</span>.
      <span class="kw">DELETE</span> ztravel <span class="kw">FROM TABLE</span> (
        <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">entity</span> <span class="kw">IN</span> delete-travel
          ( travel_id = <span class="var">entity</span>-TravelID ) ) ).
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`}
        </CodeBlock>
      </Chapter>

      {/* ═══ CH 4: Behavior Implementation ═══ */}
      <Chapter
        id="ch-4"
        eyebrow="Chapter 04 · RAP"
        title="Behavior Definition (BDEF) Deep Dive"
        readTime="15 min read"
        {...getMarkReadProps('ch-4')}
      >
        <p>The Behavior Definition is the contract for a RAP Business Object. It declares every operation, control, and structural property. The BDEF has two flavors: the <em>interface behavior</em> on the base CDS entity (ZI_) which declares the full implementation, and the <em>projection behavior</em> on the consumption CDS entity (ZC_) which re-exposes a subset of operations to the Fiori UI or OData service.</p>

        <CodeBlock lang="ABAP-CDS" title="Complete BDEF — ZI_Travel (Root)" tags={['BDEF', 'Full']}>
          {`<span class="kw">managed</span>;
<span class="kw">implementation in class</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">unique</span>;

<span class="kw">define behavior for</span> <span class="cls">ZI_Travel</span> <span class="kw">alias</span> Travel
<span class="kw">persistent table</span> <span class="var">ztravel</span>
<span class="kw">draft table</span>      <span class="var">ztravel_d</span>
<span class="kw">lock master</span>
<span class="kw">total etag</span> LocalLastChangedAt
<span class="kw">authorization master</span> ( <span class="kw">global</span> )
<span class="kw">etag master</span> LastChangedAt
{
  <span class="cmt">-- Standard operations</span>
  <span class="kw">create</span>;
  <span class="kw">update</span>;
  <span class="kw">delete</span>;

  <span class="cmt">-- Draft handling</span>
  <span class="kw">draft action</span> Edit;
  <span class="kw">draft action</span> Activate <span class="kw">optimistick lock</span> LastChangedAt;
  <span class="kw">draft action</span> Discard;
  <span class="kw">draft action</span> Resume;
  <span class="kw">draft determine action</span> Prepare;

  <span class="cmt">-- Field controls</span>
  <span class="kw">field</span> ( <span class="kw">readonly</span> ) TravelID;
  <span class="kw">field</span> ( <span class="kw">readonly : update, mandatory : create</span> ) AgencyID, CustomerID;
  <span class="kw">field</span> ( <span class="kw">features</span> : instance ) OverallStatus;

  <span class="cmt">-- Numbering</span>
  <span class="kw">numbering</span> : <span class="kw">managed</span>;  <span class="cmt">-- auto UUID for TravelID</span>

  <span class="cmt">-- Associations (compositions)</span>
  <span class="kw">association</span> _Booking { <span class="kw">create</span>; <span class="kw">with draft</span>; }

  <span class="cmt">-- Business actions</span>
  <span class="kw">action</span> acceptTravel     <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;
  <span class="kw">action</span> rejectTravel     <span class="kw">parameter</span> <span class="cls">ZD_RejectTravel</span> <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;

  <span class="cmt">-- Determinations</span>
  <span class="kw">determination</span> setInitialStatus  <span class="kw">on modify</span> { <span class="kw">create</span>; }
  <span class="kw">determination</span> calculateTotalPrice <span class="kw">on modify</span> { <span class="kw">field</span> BookingFee, FlightPrice; }

  <span class="cmt">-- Validations</span>
  <span class="kw">validation</span> validateDates      <span class="kw">on save</span> { <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">field</span> BeginDate, EndDate; }
  <span class="kw">validation</span> validateAgency     <span class="kw">on save</span> { <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">field</span> AgencyID; }

  <span class="cmt">-- Feature control</span>
  <span class="kw">features</span> : <span class="kw">instance</span>;
}`}
        </CodeBlock>

        <CodeBlock lang="ABAP-CDS" title="Projection BDEF — ZC_Travel" tags={['Projection']}>
          {`<span class="kw">projection</span>;
<span class="kw">strict</span> ( <span class="num">2</span> ); <span class="cmt">-- enforce strict mode</span>

<span class="kw">define behavior for</span> <span class="cls">ZC_Travel</span> <span class="kw">alias</span> Travel
{
  <span class="kw">use create</span>;
  <span class="kw">use update</span>;
  <span class="kw">use delete</span>;

  <span class="kw">use draft action</span> Edit;
  <span class="kw">use draft action</span> Activate;
  <span class="kw">use draft action</span> Discard;
  <span class="kw">use draft action</span> Resume;
  <span class="kw">use draft determine action</span> Prepare;

  <span class="kw">use action</span> acceptTravel;
  <span class="kw">use action</span> rejectTravel;

  <span class="kw">use association</span> _Booking { <span class="kw">create</span>; <span class="kw">with draft</span>; }
}`}
        </CodeBlock>

        <Callout type="warn" title="etag master field type">
          <p>The <code>etag master</code> field must be of type <code>abap.utclong</code> or a timestamp type. Using a counter integer is possible but loses automatic conflict detection when two users edit simultaneously. Always use <code>@Semantics.systemDateTime.lastChangedAt</code> on the etag field in the CDS view.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 5: CRUD Operations ═══ */}
      <Chapter
        id="ch-5"
        eyebrow="Chapter 05 · RAP"
        title="Behavior Implementation"
        readTime="18 min read"
        {...getMarkReadProps('ch-5')}
      >
        <p>The Behavior Implementation class is a standard ABAP class that inherits from <code>cl_abap_behavior_handler</code>. Method signatures are strictly defined by the framework — the FOR CREATE, FOR UPDATE, and FOR DELETE methods receive typed tables of entity data and must populate the <code>mapped</code>, <code>failed</code>, and <code>reported</code> response structures.</p>
        <p>The <code>%tky</code> (transactional key) is the primary identifier within a handler — it includes both the entity key and the draft indicator. Use <code>%tky</code> when addressing instances within EML statements inside handlers to correctly handle both active and draft records.</p>

        <TabWrap tabs={['FOR CREATE', 'FOR UPDATE', 'FOR READ']}>
          <CodeBlock lang="ABAP" title="FOR CREATE handler">
            {`<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span> <span class="kw">ABSTRACT</span> <span class="kw">FINAL</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">cl_abap_behavior_handler</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">create_travel</span>
      <span class="kw">FOR CREATE</span> Travel
        <span class="kw">IMPORTING</span> entities <span class="kw">FOR CREATE</span> Travel.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">create_travel</span>.
  <span class="kw">DATA</span> <span class="var">lt_create</span> <span class="kw">TYPE TABLE FOR CREATE</span> <span class="cls">ZI_Travel</span>.

  <span class="kw">LOOP AT</span> entities <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;entity&gt;).
    <span class="cmt">-- Set initial status if not provided</span>
    <span class="kw">IF</span> &lt;entity&gt;-OverallStatus <span class="kw">IS INITIAL</span>.
      &lt;entity&gt;-OverallStatus = <span class="str">'O'</span>. <span class="cmt">-- Open</span>
    <span class="kw">ENDIF</span>.

    <span class="cmt">-- Validate mandatory fields</span>
    <span class="kw">IF</span> &lt;entity&gt;-AgencyID <span class="kw">IS INITIAL</span>.
      <span class="kw">APPEND VALUE</span> #(
        %cid      = &lt;entity&gt;-%cid
        %key      = &lt;entity&gt;-%key
        %create   = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
      <span class="kw">APPEND VALUE</span> #(
        %cid      = &lt;entity&gt;-%cid
        %key      = &lt;entity&gt;-%key
        %msg      = <span class="kw">new_message_with_text</span>(
                      severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
                      text     = <span class="str">'Agency ID is required'</span> )
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">CONTINUE</span>.
    <span class="kw">ENDIF</span>.

    <span class="cmt">-- Passed validation — add to create table</span>
    <span class="kw">APPEND VALUE</span> #(
      %cid = &lt;entity&gt;-%cid
      %key = &lt;entity&gt;-%key
    ) <span class="kw">TO</span> <span class="var">mapped</span>-travel.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
          </CodeBlock>

          <CodeBlock lang="ABAP" title="FOR UPDATE handler">
            {`<span class="kw">METHOD</span> <span class="meth">update_travel</span>.
  <span class="kw">LOOP AT</span> entities <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;entity&gt;).
    <span class="cmt">-- %control contains which fields were actually sent</span>
    <span class="kw">IF</span> &lt;entity&gt;-%control-BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on <span class="kw">AND</span>
       &lt;entity&gt;-%control-EndDate   = <span class="kw">if_abap_behv</span>=&gt;mk-on.
      <span class="cmt">-- Both date fields changed — cross-validate</span>
      <span class="kw">IF</span> &lt;entity&gt;-BeginDate &gt; &lt;entity&gt;-EndDate.
        <span class="kw">APPEND VALUE</span> #(
          %tky = &lt;entity&gt;-%tky
          %msg = <span class="kw">new_message_with_text</span>(
            severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
            text = <span class="str">'Begin date must not exceed end date'</span> )
        ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
        <span class="kw">APPEND VALUE</span> #( %tky = &lt;entity&gt;-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
        <span class="kw">CONTINUE</span>.
      <span class="kw">ENDIF</span>.
    <span class="kw">ENDIF</span>.

    <span class="kw">APPEND VALUE</span> #( %tky = &lt;entity&gt;-%tky ) <span class="kw">TO</span> <span class="var">mapped</span>-travel.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
          </CodeBlock>

          <CodeBlock lang="ABAP" title="FOR READ handler (unmanaged)">
            {`<span class="kw">METHOD</span> <span class="meth">read_travel</span>.
  <span class="kw">SELECT</span> travel_id, agency_id, customer_id, begin_date, end_date,
         total_price, currency_code, status, last_changed_at
    <span class="kw">FROM</span> ztravel
    <span class="kw">FOR ALL ENTRIES IN</span> @keys
    <span class="kw">WHERE</span> travel_id = @keys-TravelID
    <span class="kw">INTO CORRESPONDING FIELDS OF TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_db</span>).

  <span class="kw">LOOP AT</span> keys <span class="kw">INTO DATA</span>(<span class="var">lv_key</span>).
    <span class="kw">READ TABLE</span> <span class="var">lt_db</span>
      <span class="kw">WITH KEY</span> travel_id = <span class="var">lv_key</span>-TravelID
      <span class="kw">INTO DATA</span>(<span class="var">ls_db</span>).
    <span class="kw">IF</span> sy-subrc = <span class="num">0</span>.
      <span class="kw">APPEND VALUE</span> #(
        TravelID      = <span class="var">ls_db</span>-travel_id
        AgencyID      = <span class="var">ls_db</span>-agency_id
        OverallStatus = <span class="var">ls_db</span>-status
        LastChangedAt = <span class="var">ls_db</span>-last_changed_at
      ) <span class="kw">TO</span> result.
    <span class="kw">ELSE</span>.
      <span class="kw">APPEND VALUE</span> #(
        %key = <span class="var">lv_key</span>-%key
        %read = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
          </CodeBlock>
        </TabWrap>

        <Callout type="info" title="%tky vs %key">
          <p><code>%tky</code> (transactional key) includes the draft indicator flag alongside the entity key. Within handler methods, always use <code>%tky</code> when referencing instances in EML — using <code>%key</code> alone may miss draft records and cause incorrect behavior in draft-enabled BOs.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 6: EML ═══ */}
      <Chapter
        id="ch-6"
        eyebrow="Chapter 06 · RAP"
        title="Determinations &amp; Validations"
        readTime="14 min read"
        {...getMarkReadProps('ch-6')}
      >
        <p>Validations check business rules and report errors — they never modify data. They run <code>on save</code> and append entries to <code>failed</code> and <code>reported</code>. Determinations compute derived data — they run <code>on modify</code> (field-triggered or operation-triggered) and use MODIFY ENTITIES IN LOCAL MODE to update fields on the current BO.</p>

        <TabWrap tabs={['MODIFY EML', 'READ EML', 'Test Class']}>
          <CodeBlock lang="ABAP" title="EML MODIFY — Create Travel">
            {`<span class="kw">DATA</span> <span class="var">lt_create</span> <span class="kw">TYPE TABLE FOR CREATE</span> <span class="cls">ZI_Travel</span>\\Travel.

<span class="kw">APPEND VALUE</span> #(
  <span class="cmt">-- %cid is a client-side correlation ID, not the DB key</span>
  %cid          = <span class="str">'CID_001'</span>
  AgencyID      = <span class="str">'070006'</span>
  CustomerID    = <span class="str">'000001'</span>
  BeginDate     = <span class="str">'20250101'</span>
  EndDate       = <span class="str">'20250115'</span>
  TotalPrice    = <span class="str">'0.00'</span>
  CurrencyCode  = <span class="str">'EUR'</span>
  Description   = <span class="str">'Test travel from EML'</span>
  %control = <span class="kw">VALUE</span> #(
    AgencyID     = <span class="kw">if_abap_behv</span>=&gt;mk-on
    CustomerID   = <span class="kw">if_abap_behv</span>=&gt;mk-on
    BeginDate    = <span class="kw">if_abap_behv</span>=&gt;mk-on
    EndDate      = <span class="kw">if_abap_behv</span>=&gt;mk-on
    Description  = <span class="kw">if_abap_behv</span>=&gt;mk-on )
) <span class="kw">TO</span> <span class="var">lt_create</span>.

<span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span>
  <span class="kw">ENTITY</span> Travel <span class="kw">CREATE FIELDS</span> (
    AgencyID CustomerID BeginDate EndDate Description )
    <span class="kw">WITH</span> <span class="var">lt_create</span>
  <span class="kw">MAPPED</span>   <span class="kw">DATA</span>(<span class="var">mapped</span>)
  <span class="kw">FAILED</span>   <span class="kw">DATA</span>(<span class="var">failed</span>)
  <span class="kw">REPORTED DATA</span>(<span class="var">reported</span>).

<span class="kw">COMMIT ENTITIES</span>
  <span class="kw">BEGIN RESPONSE OF</span> <span class="cls">ZI_Travel</span>
    <span class="kw">FAILED</span>   <span class="kw">DATA</span>(<span class="var">failed_commit</span>)
    <span class="kw">REPORTED DATA</span>(<span class="var">reported_commit</span>).

<span class="kw">IF</span> mapped-travel <span class="kw">IS NOT INITIAL</span>.
  <span class="kw">DATA</span>(<span class="var">lv_new_id</span>) = mapped-travel[ <span class="num">1</span> ]-TravelID.
  <span class="cmt">-- new TravelID assigned by framework</span>
<span class="kw">ENDIF</span>.`}
          </CodeBlock>

          <CodeBlock lang="ABAP" title="EML READ — Read with expand">
            {`<span class="kw">DATA</span> <span class="var">lt_keys</span> <span class="kw">TYPE TABLE FOR READ IMPORT</span> <span class="cls">ZI_Travel</span>\\Travel.
<span class="kw">APPEND VALUE</span> #( TravelID = <span class="str">'00000001'</span> ) <span class="kw">TO</span> <span class="var">lt_keys</span>.

<span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
  <span class="kw">ENTITY</span> Travel
    <span class="kw">ALL FIELDS</span>
    <span class="kw">WITH CORRESPONDING</span> #( <span class="var">lt_keys</span> )
  <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>)
  <span class="kw">BY</span> \\_Booking
    <span class="kw">ALL FIELDS</span>
    <span class="kw">WITH CORRESPONDING</span> #( <span class="var">lt_keys</span> )
  <span class="kw">RESULT DATA</span>(<span class="var">lt_bookings</span>)
  <span class="kw">FAILED DATA</span>(<span class="var">failed</span>).

<span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">INTO DATA</span>(<span class="var">ls_travel</span>).
  <span class="cmt">-- Access booking children for this travel</span>
  <span class="kw">LOOP AT</span> <span class="var">lt_bookings</span> <span class="kw">INTO DATA</span>(<span class="var">ls_booking</span>)
    <span class="kw">WHERE</span> TravelID = <span class="var">ls_travel</span>-TravelID.
    <span class="cmt">-- Process booking...</span>
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDLOOP</span>.`}
          </CodeBlock>

          <CodeBlock lang="ABAP" title="RAP BO Test Class">
            {`<span class="kw">CLASS</span> <span class="cls">ltcl_travel_test</span> <span class="kw">DEFINITION FINAL FOR TESTING</span>
  <span class="kw">RISK LEVEL</span> <span class="var">HARMLESS</span>
  <span class="kw">DURATION</span>   <span class="var">SHORT</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">CLASS-DATA</span>: <span class="var">environment</span> <span class="kw">TYPE REF TO</span> <span class="cls">if_botd_txbufdep_bo_test_env</span>.
  <span class="kw">CLASS-METHODS</span>:
    <span class="meth">class_setup</span>,
    <span class="meth">class_teardown</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">setup</span>,
    <span class="meth">test_accept_travel</span> <span class="kw">FOR TESTING</span>,
    <span class="meth">test_validate_dates</span> <span class="kw">FOR TESTING</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ltcl_travel_test</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">class_setup</span>.
    <span class="var">environment</span> = <span class="cls">cl_botd_txbufdep_bo_test_env</span>=&gt;<span class="meth">create_instance</span>(
      <span class="var">i_for_entity</span> = <span class="str">'ZI_TRAVEL'</span> ).
  <span class="kw">ENDMETHOD</span>.

  <span class="kw">METHOD</span> <span class="meth">setup</span>.
    <span class="var">environment</span>-&gt;<span class="meth">clear_doubles</span>( ).
  <span class="kw">ENDMETHOD</span>.

  <span class="kw">METHOD</span> <span class="meth">test_accept_travel</span>.
    <span class="cmt">-- Arrange: create a travel in status Open</span>
    <span class="kw">DATA</span> <span class="var">lt_create</span> <span class="kw">TYPE TABLE FOR CREATE</span> <span class="cls">ZI_Travel</span>\\Travel.
    <span class="kw">APPEND VALUE</span> #(
      %cid = <span class="str">'CID_001'</span>   OverallStatus = <span class="str">'O'</span>
      AgencyID = <span class="str">'070006'</span> CustomerID = <span class="str">'000001'</span>
      BeginDate = <span class="str">'20250101'</span> EndDate = <span class="str">'20250115'</span>
      %control = <span class="kw">VALUE</span> #(
        OverallStatus = <span class="kw">if_abap_behv</span>=&gt;mk-on
        AgencyID = <span class="kw">if_abap_behv</span>=&gt;mk-on
        CustomerID = <span class="kw">if_abap_behv</span>=&gt;mk-on
        BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on
        EndDate = <span class="kw">if_abap_behv</span>=&gt;mk-on )
    ) <span class="kw">TO</span> <span class="var">lt_create</span>.

    <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
      <span class="kw">ENTITY</span> Travel <span class="kw">CREATE FIELDS</span> (
        OverallStatus AgencyID CustomerID BeginDate EndDate )
        <span class="kw">WITH</span> <span class="var">lt_create</span>
      <span class="kw">MAPPED DATA</span>(<span class="var">mapped</span>).
    <span class="kw">ASSERT</span> mapped-travel <span class="kw">IS NOT INITIAL</span>.

    <span class="cmt">-- Act: call acceptTravel action</span>
    <span class="kw">DATA</span> <span class="var">lt_keys</span> <span class="kw">TYPE TABLE FOR ACTION IMPORT</span> <span class="cls">ZI_Travel</span>\\Travel~acceptTravel.
    <span class="kw">APPEND VALUE</span> #( %tky = mapped-travel[ <span class="num">1</span> ]-%tky ) <span class="kw">TO</span> <span class="var">lt_keys</span>.

    <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
      <span class="kw">ENTITY</span> Travel <span class="kw">EXECUTE</span> acceptTravel <span class="kw">FROM</span> <span class="var">lt_keys</span>
      <span class="kw">RESULT DATA</span>(<span class="var">lt_result</span>)
      <span class="kw">FAILED DATA</span>(<span class="var">failed</span>).

    <span class="cmt">-- Assert</span>
    <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_initial</span>( act = failed-travel ).
    <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
      exp = <span class="str">'A'</span>  act = <span class="var">lt_result</span>[ <span class="num">1</span> ]-%param-OverallStatus ).
  <span class="kw">ENDMETHOD</span>.

  <span class="kw">METHOD</span> <span class="meth">class_teardown</span>.
    <span class="var">environment</span>-&gt;<span class="meth">destroy</span>( ).
  <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`}
          </CodeBlock>
        </TabWrap>

        <Callout type="tip" title="IN LOCAL MODE">
          <p>IN LOCAL MODE bypasses authorization checks, draft handling, and determination/validation re-triggering. Use it in unit tests and inside handler methods (determinations calling MODIFY). Never use it in integration tests — those need real authorization to test end-to-end behavior.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 7: Actions ═══ */}
      <Chapter
        id="ch-7"
        eyebrow="Chapter 07 · RAP"
        title="Actions &amp; Functions"
        readTime="12 min read"
        {...getMarkReadProps('ch-7')}
      >
        <p>Actions change state — they can modify the BO, trigger side effects, or invoke external systems. Functions are read-only and return computed data. Both are declared in the BDEF and implemented in the handler class.</p>

        <CodeBlock lang="ABAP-CDS" title="BDEF action declarations" tags={['BDEF', 'Action']}>
          {`<span class="cmt">-- In the interface BDEF (ZI_Travel)</span>
  <span class="kw">action</span> acceptTravel  <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;
  <span class="kw">action</span> rejectTravel  <span class="kw">parameter</span> <span class="cls">ZD_RejectTravel</span> <span class="kw">result</span> [<span class="num">1</span>] $<span class="kw">self</span>;

<span class="cmt">-- Abstract entity for action parameter (ZD_RejectTravel)</span>
<span class="kw">define abstract entity</span> <span class="cls">ZD_RejectTravel</span>
{
  <span class="var">Reason</span> : <span class="typ">abap.char( 100 )</span>;
}

<span class="cmt">-- In projection BDEF (ZC_Travel) re-expose actions</span>
  <span class="kw">use action</span> acceptTravel;
  <span class="kw">use action</span> rejectTravel;`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="acceptTravel action implementation" tags={['Action']}>
          {`<span class="kw">METHOD</span> <span class="meth">acceptTravel</span>.
  <span class="cmt">-- Read current status to validate transition</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">FIELDS</span> ( OverallStatus )
    <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>).

  <span class="kw">DATA</span> <span class="var">lt_update</span> <span class="kw">TYPE TABLE FOR UPDATE</span> <span class="cls">ZI_Travel</span>\\Travel.

  <span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;travel&gt;).
    <span class="kw">CASE</span> &lt;travel&gt;-OverallStatus.
      <span class="kw">WHEN</span> <span class="str">'A'</span>. <span class="cmt">-- Already accepted</span>
        <span class="kw">APPEND VALUE</span> #(
          %tky = &lt;travel&gt;-%tky
          %msg = <span class="kw">new_message_with_text</span>(
            severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-warning
            text     = <span class="str">'Travel is already accepted'</span> )
        ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">WHEN</span> <span class="str">'X'</span>. <span class="cmt">-- Rejected — cannot accept</span>
        <span class="kw">APPEND VALUE</span> #(
          %tky = &lt;travel&gt;-%tky
          %msg = <span class="kw">new_message_with_text</span>(
            severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
            text     = <span class="str">'Rejected travel cannot be accepted'</span> )
        ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
        <span class="kw">APPEND VALUE</span> #( %tky = &lt;travel&gt;-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
      <span class="kw">WHEN OTHERS</span>.
        <span class="kw">APPEND VALUE</span> #(
          %tky              = &lt;travel&gt;-%tky
          OverallStatus     = <span class="str">'A'</span>
          %control-OverallStatus = <span class="kw">if_abap_behv</span>=&gt;mk-on
        ) <span class="kw">TO</span> <span class="var">lt_update</span>.
    <span class="kw">ENDCASE</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">UPDATE FIELDS</span> ( OverallStatus ) <span class="kw">WITH</span> <span class="var">lt_update</span>
    <span class="kw">FAILED DATA</span>(<span class="var">failed_modify</span>)
    <span class="kw">REPORTED DATA</span>(<span class="var">reported_modify</span>).

  failed   = <span class="kw">CORRESPONDING</span> #( <span class="kw">DEEP</span> failed_modify   ).
  reported = <span class="kw">CORRESPONDING</span> #( <span class="kw">DEEP</span> reported_modify ).

  <span class="cmt">-- Return the updated records as action result</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">ALL FIELDS WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_result</span>).

  result = <span class="kw">VALUE</span> #( <span class="kw">FOR</span> r <span class="kw">IN</span> <span class="var">lt_result</span>
    ( %tky   = r-%tky
      %param = r ) ).
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>
      </Chapter>

      {/* ═══ CH 8: Validations ═══ */}
      <Chapter
        id="ch-8"
        eyebrow="Chapter 08 · RAP"
        title="Validations"
        readTime="12 min read"
        {...getMarkReadProps('ch-8')}
      >
        <p>Validations check business rules and report errors — they never modify data. They run <code>on save</code> and append entries to <code>failed</code> and <code>reported</code>. The <code>failed</code> structure signals that an instance has an error. The <code>reported</code> structure carries the user-facing messages with field-level highlighting via <code>%element</code>.</p>

        <CodeBlock lang="ABAP" title="Validation — validateDates (FAILED/REPORTED structures)" tags={['Validation']}>
          {`<span class="kw">METHOD</span> <span class="meth">validateDates</span>.
  <span class="cmt">-- Read current values for all affected instances</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel
      <span class="kw">FIELDS</span> ( BeginDate EndDate )
      <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>)
    <span class="kw">FAILED DATA</span>(<span class="var">failed_read</span>).

  <span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">INTO DATA</span>(<span class="var">ls_travel</span>).
    <span class="kw">DATA</span> <span class="var">lv_invalid</span> <span class="kw">TYPE</span> abap_boolean <span class="kw">VALUE</span> abap_false.

    <span class="kw">IF</span> <span class="var">ls_travel</span>-BeginDate <span class="kw">IS INITIAL</span>.
      <span class="kw">APPEND VALUE</span> #(
        %tky = <span class="var">ls_travel</span>-%tky
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Begin date is required'</span> )
        %element-BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="var">lv_invalid</span> = abap_true.
    <span class="kw">ELSEIF</span> <span class="var">ls_travel</span>-EndDate <span class="kw">IS NOT INITIAL</span> <span class="kw">AND</span>
           <span class="var">ls_travel</span>-BeginDate &gt; <span class="var">ls_travel</span>-EndDate.
      <span class="kw">APPEND VALUE</span> #(
        %tky = <span class="var">ls_travel</span>-%tky
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Begin date must not exceed end date'</span> )
        %element-BeginDate = <span class="kw">if_abap_behv</span>=&gt;mk-on
        %element-EndDate   = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="var">lv_invalid</span> = abap_true.
    <span class="kw">ENDIF</span>.

    <span class="kw">IF</span> <span class="var">lv_invalid</span> = abap_true.
      <span class="kw">APPEND VALUE</span> #( %tky = <span class="var">ls_travel</span>-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="Validation — validateAgency" tags={['Validation']}>
          {`<span class="kw">METHOD</span> <span class="meth">validateAgency</span>.
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">FIELDS</span> ( AgencyID )
    <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>).

  <span class="kw">LOOP AT</span> <span class="var">lt_travel</span> <span class="kw">INTO DATA</span>(<span class="var">ls_travel</span>).
    <span class="kw">SELECT SINGLE</span> agency_id <span class="kw">FROM</span> zagency
      <span class="kw">WHERE</span> agency_id = @<span class="var">ls_travel</span>-AgencyID
      <span class="kw">INTO</span> @<span class="kw">DATA</span>(<span class="var">lv_agency</span>).

    <span class="kw">IF</span> sy-subrc &lt;&gt; <span class="num">0</span>.
      <span class="kw">APPEND VALUE</span> #(
        %tky = <span class="var">ls_travel</span>-%tky
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Agency does not exist'</span> )
        %element-AgencyID = <span class="kw">if_abap_behv</span>=&gt;mk-on
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">APPEND VALUE</span> #( %tky = <span class="var">ls_travel</span>-%tky ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <Callout type="danger" title="Never modify data in a validation">
          <p>Validations must ONLY append to <code>failed</code> and <code>reported</code>. Any MODIFY ENTITIES call inside a validation method is an architecture violation. It will cause unpredictable behavior because validations may run multiple times, and the framework does not guarantee isolation between validation runs.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 9: Determinations ═══ */}
      <Chapter
        id="ch-9"
        eyebrow="Chapter 09 · RAP"
        title="Determinations"
        readTime="12 min read"
        {...getMarkReadProps('ch-9')}
      >
        <p>Determinations compute derived data — they run <code>on modify</code> (field-triggered or operation-triggered) and use MODIFY ENTITIES IN LOCAL MODE to update fields on the current BO. Unlike validations, they are allowed to write back to the BO because they are part of the transactional buffer phase before save.</p>

        <CodeBlock lang="ABAP-CDS" title="BDEF determination declarations (on save)" tags={['BDEF', 'Determination']}>
          {`<span class="cmt">-- In the BDEF (on modify = runs during field change)</span>
  <span class="kw">determination</span> setInitialStatus    <span class="kw">on modify</span> { <span class="kw">create</span>; }
  <span class="kw">determination</span> calculateTotalPrice <span class="kw">on modify</span> { <span class="kw">field</span> BookingFee, FlightPrice; }

<span class="cmt">-- On save determination (runs during save sequence)</span>
  <span class="kw">determination</span> setStatusOnSave     <span class="kw">on save</span>   { <span class="kw">create</span>; <span class="kw">update</span>; }`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="Determination — calculateTotalPrice (on save)" tags={['Determination']}>
          {`<span class="kw">METHOD</span> <span class="meth">calculateTotalPrice</span>.
  <span class="cmt">-- Read bookings for all affected travel instances</span>
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">BY</span> \\_Booking
      <span class="kw">ALL FIELDS</span>
      <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_bookings</span>).

  <span class="cmt">-- Aggregate total per TravelID</span>
  <span class="kw">DATA</span> <span class="var">lt_updates</span> <span class="kw">TYPE TABLE FOR UPDATE</span> <span class="cls">ZI_Travel</span>\\Travel.

  <span class="kw">LOOP AT</span> keys <span class="kw">INTO DATA</span>(<span class="var">ls_key</span>).
    <span class="kw">DATA</span>(<span class="var">lv_total</span>) = <span class="kw">REDUCE</span> curr15_2
      ( <span class="kw">INIT</span> total = <span class="kw">CONV</span> curr15_2( <span class="num">0</span> )
        <span class="kw">FOR</span> booking <span class="kw">IN</span> <span class="var">lt_bookings</span>
          <span class="kw">WHERE</span> ( TravelID = <span class="var">ls_key</span>-TravelID )
        <span class="kw">NEXT</span> total = total + booking-FlightPrice ).

    <span class="kw">APPEND VALUE</span> #(
      %tky            = <span class="var">ls_key</span>-%tky
      TotalPrice      = <span class="var">lv_total</span>
      %control-TotalPrice = <span class="kw">if_abap_behv</span>=&gt;mk-on
    ) <span class="kw">TO</span> <span class="var">lt_updates</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="cmt">-- Modify the BO in local mode (no authorization, no validation re-trigger)</span>
  <span class="kw">MODIFY ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel
      <span class="kw">UPDATE FIELDS</span> ( TotalPrice )
      <span class="kw">WITH</span> <span class="var">lt_updates</span>
    <span class="kw">REPORTED DATA</span>(<span class="var">reported_modify</span>).

  reported = <span class="kw">CORRESPONDING</span> #( <span class="kw">DEEP</span> reported_modify ).
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <Callout type="info" title="on modify vs on save">
          <p><code>on modify</code> determinations fire in the transactional buffer as soon as the triggering field or operation occurs — they run before save. <code>on save</code> determinations run during the save sequence after all <code>on modify</code> determinations have completed. Use <code>on save</code> for computations that depend on the final state of all fields.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 10: Draft Handling ═══ */}
      <Chapter
        id="ch-10"
        eyebrow="Chapter 10 · RAP"
        title="Draft Handling"
        readTime="14 min read"
        {...getMarkReadProps('ch-10')}
      >
        <p>Draft allows users to save work-in-progress without committing to the active database. The RAP framework stores draft records in a separate draft table alongside the active table. The Fiori UI shows a "Draft" badge and allows users to resume editing across sessions.</p>
        <p>To enable draft, add a draft table to the BO (mirroring the active table plus additional administrative fields), declare draft in the BDEF, and add draft action annotations to the projection CDS view for the Fiori UI.</p>

        <CodeBlock lang="ABAP" title="Draft Table ZTRAVEL_D definition" tags={['Draft Table']}>
          {`<span class="ann">@EndUserText.label</span>: <span class="str">'Travel Draft Table'</span>
<span class="ann">@AbapCatalog.enhancement.category</span>: <span class="ann">#NOT_EXTENSIBLE</span>
<span class="kw">define table</span> <span class="cls">ztravel_d</span> {
  <span class="cmt">-- Draft admin fields (required by framework)</span>
  <span class="kw">key</span> <span class="var">mandt</span>                             : <span class="typ">mandt</span> <span class="kw">not null</span>;
  <span class="kw">key</span> <span class="var">draftentityoperationcode</span>           : <span class="typ">abap.int1</span> <span class="kw">not null</span>;
  <span class="kw">key</span> <span class="var">draftentityuuid</span>                   : <span class="typ">sysuuid_x16</span> <span class="kw">not null</span>;
      <span class="var">draftentitycreationdatetime</span>         : <span class="typ">timestampl</span>;
      <span class="var">draftentitylastchangeddatetime</span>      : <span class="typ">timestampl</span>;
      <span class="var">draftadministrativedatauuid</span>         : <span class="typ">sysuuid_x16</span>;
      <span class="var">locallastchangedat</span>                  : <span class="typ">utclong</span>;
  <span class="cmt">-- Business fields (mirror of ztravel)</span>
      <span class="var">travel_id</span>     : <span class="typ">ztravelid</span>;
      <span class="var">agency_id</span>     : <span class="typ">zagencyid</span>;
      <span class="var">customer_id</span>   : <span class="typ">zcustomerid</span>;
      <span class="var">begin_date</span>    : <span class="typ">s_date</span>;
      <span class="var">end_date</span>      : <span class="typ">s_date</span>;
      <span class="var">total_price</span>   : <span class="typ">ztotalprice</span>;
      <span class="var">currency_code</span> : <span class="typ">waers</span>;
      <span class="var">status</span>        : <span class="typ">ztravelstatus</span>;
      <span class="var">description</span>   : <span class="typ">zdescription</span>;
}`}
        </CodeBlock>

        <CodeBlock lang="ABAP-CDS" title="BDEF draft keywords" tags={['BDEF', 'Draft']}>
          {`<span class="kw">managed</span>;
<span class="kw">implementation in class</span> <span class="cls">ZBP_TRAVEL</span> <span class="kw">unique</span>;

<span class="kw">define behavior for</span> <span class="cls">ZI_Travel</span> <span class="kw">alias</span> Travel
<span class="kw">persistent table</span> <span class="var">ztravel</span>
<span class="kw">draft table</span>      <span class="var">ztravel_d</span>   <span class="cmt">-- enable draft for this node</span>
<span class="kw">lock master</span>
<span class="kw">total etag</span> LocalLastChangedAt
<span class="kw">etag master</span> LastChangedAt
{
  <span class="kw">create</span>; <span class="kw">update</span>; <span class="kw">delete</span>;

  <span class="cmt">-- Draft lifecycle actions (auto-implemented by framework)</span>
  <span class="kw">draft action</span> Edit;
  <span class="kw">draft action</span> Activate <span class="kw">optimistick lock</span> LastChangedAt;
  <span class="kw">draft action</span> Discard;
  <span class="kw">draft action</span> Resume;
  <span class="kw">draft determine action</span> Prepare;   <span class="cmt">-- triggers validations without saving</span>

  <span class="kw">association</span> _Booking { <span class="kw">create</span>; <span class="kw">with draft</span>; }  <span class="cmt">-- draft cascades to child</span>
}`}
        </CodeBlock>

        <Callout type="info" title="Draft lifecycle">
          <p>Draft is created when the user opens a record for editing. The <strong>Prepare</strong> action runs all validations without saving to activate. <strong>Activate</strong> copies draft to the active table. <strong>Discard</strong> deletes the draft. Drafts expire after 30 days by default (configurable in SFW5). The draft lock prevents other users from concurrently editing the same record.</p>
        </Callout>
      </Chapter>

      {/* ═══ CH 11: Feature Control ═══ */}
      <Chapter
        id="ch-11"
        eyebrow="Chapter 11 · RAP"
        title="Side Effects &amp; Feature Control"
        readTime="11 min read"
        {...getMarkReadProps('ch-11')}
      >
        <p>Side effects tell the Fiori UI which fields to refresh after an action or field change. Without side effects, the UI shows stale data until the user refreshes manually. Feature control dynamically enables or disables operations and fields per BO instance — for example, hiding the "Accept" button for already-accepted travels.</p>

        <CodeBlock lang="ABAP-CDS" title="@Consumption.sideEffects annotation" tags={['Side Effects']}>
          {`<span class="cmt">-- On projection CDS view ZC_Travel</span>
<span class="ann">@Consumption.sideEffects</span>: [{
  <span class="ann">sourceProperties</span>: [<span class="str">'BeginDate'</span>, <span class="str">'EndDate'</span>],
  <span class="ann">targetProperties</span>: [<span class="str">'TotalPrice'</span>]
},{
  <span class="ann">sourceProperties</span>: [<span class="str">'AgencyID'</span>],
  <span class="ann">targetEntities</span>: [<span class="str">'_Agency'</span>]
}]
<span class="kw">define view entity</span> <span class="cls">ZC_Travel</span>
  <span class="kw">as projection on</span> <span class="cls">ZI_Travel</span>
{ ... }`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="get_instance_features implementation (if_abap_behv=>fc-o-enabled/disabled)" tags={['Feature Control']}>
          {`<span class="kw">METHOD</span> <span class="meth">get_instance_features</span>.
  <span class="kw">READ ENTITIES OF</span> <span class="cls">ZI_Travel</span> <span class="kw">IN LOCAL MODE</span>
    <span class="kw">ENTITY</span> Travel <span class="kw">FIELDS</span> ( OverallStatus )
    <span class="kw">WITH CORRESPONDING</span> #( keys )
    <span class="kw">RESULT DATA</span>(<span class="var">lt_travel</span>).

  result = <span class="kw">VALUE</span> #( <span class="kw">FOR</span> <span class="var">ls_travel</span> <span class="kw">IN</span> <span class="var">lt_travel</span>
    ( %tky                   = <span class="var">ls_travel</span>-%tky
      <span class="cmt">-- Accept: only enabled when status is Open (O)</span>
      %action-acceptTravel   = <span class="kw">COND</span> #(
        <span class="kw">WHEN</span> <span class="var">ls_travel</span>-OverallStatus = <span class="str">'O'</span>
          <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-enabled
          <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-disabled )
      <span class="cmt">-- Reject: only enabled when not already rejected or accepted</span>
      %action-rejectTravel   = <span class="kw">COND</span> #(
        <span class="kw">WHEN</span> <span class="var">ls_travel</span>-OverallStatus = <span class="str">'O'</span>
          <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-enabled
          <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;fc-o-disabled )
      <span class="cmt">-- OverallStatus field: readonly once accepted/rejected</span>
      %field-OverallStatus   = <span class="kw">COND</span> #(
        <span class="kw">WHEN</span> <span class="var">ls_travel</span>-OverallStatus = <span class="str">'O'</span>
          <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;fc-f-unrestricted
          <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;fc-f-read_only ) ) ).
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>
      </Chapter>

      {/* ═══ CH 12: Numbering & Authorization ═══ */}
      <Chapter
        id="ch-12"
        eyebrow="Chapter 12 · RAP"
        title="Numbering &amp; Authorization"
        readTime="10 min read"
        {...getMarkReadProps('ch-12')}
      >
        <p>RAP provides four numbering strategies. <strong>Managed UUID</strong> is the simplest — the framework auto-generates a UUID key. <strong>Managed sequence</strong> uses a DB sequence. <strong>Early numbering</strong> assigns a human-readable key (e.g., from a number range) before the DB write, in the <code>earlynumbering_create</code> method. <strong>Late numbering</strong> assigns the key during the SAVE phase in the <code>adjust_numbers</code> method of the saver class.</p>
        <p>RAP supports two authorization modes: <strong>global authorization</strong> (checks whether the current user may perform an operation type at all) and <strong>instance authorization</strong> (checks per-record). The authorization master is defined on the root BO and propagated to dependent nodes.</p>

        <CodeBlock lang="ABAP" title="Early numbering — earlynumbering_create" tags={['Numbering']}>
          {`<span class="kw">METHOD</span> <span class="meth">earlynumbering_create</span>.
  <span class="kw">DATA</span> <span class="var">lv_travel_id</span> <span class="kw">TYPE</span> ztravelid.

  <span class="kw">LOOP AT</span> entities <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;entity&gt;).
    <span class="cmt">-- Call number range object /SCMTMS/TU</span>
    <span class="kw">CALL FUNCTION</span> <span class="str">'NUMBER_GET_NEXT'</span>
      <span class="kw">EXPORTING</span>
        <span class="var">nr_range_nr</span> = <span class="str">'01'</span>
        <span class="var">object</span>      = <span class="str">'ZTRAVEL'</span>
      <span class="kw">IMPORTING</span>
        <span class="var">number</span>      = <span class="var">lv_travel_id</span>
      <span class="kw">EXCEPTIONS</span>
        <span class="var">interval_not_found</span> = <span class="num">1</span>
        <span class="var">number_range_not_intern</span> = <span class="num">2</span>
        <span class="var">OTHERS</span> = <span class="num">3</span>.

    <span class="kw">IF</span> sy-subrc &lt;&gt; <span class="num">0</span>.
      <span class="kw">APPEND VALUE</span> #(
        %cid = &lt;entity&gt;-%cid
        %msg = <span class="kw">new_message_with_text</span>(
          severity = <span class="kw">if_abap_behv_message</span>=&gt;severity-error
          text = <span class="str">'Failed to get number for TravelID'</span> )
      ) <span class="kw">TO</span> <span class="var">reported</span>-travel.
      <span class="kw">APPEND VALUE</span> #( %cid = &lt;entity&gt;-%cid ) <span class="kw">TO</span> <span class="var">failed</span>-travel.
      <span class="kw">CONTINUE</span>.
    <span class="kw">ENDIF</span>.

    &lt;entity&gt;-%key-TravelID = <span class="var">lv_travel_id</span>.

    <span class="kw">APPEND VALUE</span> #(
      %cid = &lt;entity&gt;-%cid
      %key = &lt;entity&gt;-%key
    ) <span class="kw">TO</span> <span class="var">mapped</span>-travel.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="Late numbering — adjust_numbers in saver" tags={['Late Numbering']}>
          {`<span class="kw">CLASS</span> <span class="cls">ZBP_TRAVEL_SAVER</span> <span class="kw">DEFINITION</span> <span class="kw">INHERITING FROM</span> <span class="cls">cl_abap_behavior_saver</span>.
<span class="kw">PROTECTED SECTION</span>.
  <span class="kw">METHODS</span> adjust_numbers <span class="kw">REDEFINITION</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">adjust_numbers</span>.
  <span class="kw">DATA</span> <span class="var">lv_number</span> <span class="kw">TYPE</span> ztravelid.

  <span class="kw">LOOP AT</span> mapped-travel <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;mapped&gt;).
    <span class="kw">CALL FUNCTION</span> <span class="str">'NUMBER_GET_NEXT'</span>
      <span class="kw">EXPORTING</span> <span class="var">nr_range_nr</span> = <span class="str">'01'</span>  <span class="var">object</span> = <span class="str">'ZTRAVEL'</span>
      <span class="kw">IMPORTING</span> <span class="var">number</span>      = <span class="var">lv_number</span>
      <span class="kw">EXCEPTIONS</span> <span class="kw">OTHERS</span> = <span class="num">4</span>.

    <span class="kw">IF</span> sy-subrc = <span class="num">0</span>.
      &lt;mapped&gt;-%key-TravelID = <span class="var">lv_number</span>.
      <span class="cmt">-- Also update the %pid (preliminary ID) -&gt; real key mapping</span>
      mapped-travel = <span class="kw">VALUE</span> #(
        <span class="kw">BASE</span> mapped-travel
        ( %cid = &lt;mapped&gt;-%cid
          %pid = &lt;mapped&gt;-%pid
          %key = &lt;mapped&gt;-%key ) ).
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDLOOP</span>.
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <CodeBlock lang="ABAP" title="Global authorization check" tags={['Auth']}>
          {`<span class="kw">METHOD</span> <span class="meth">get_global_authorizations</span>.
  <span class="cmt">-- Check if user is allowed to create travels at all</span>
  <span class="kw">AUTHORITY-CHECK OBJECT</span> <span class="str">'S_TRVL_BKS'</span>
    <span class="kw">ID</span> <span class="str">'TRVL_ACT'</span> <span class="kw">FIELD</span> <span class="str">'CREATE'</span>
    <span class="kw">ID</span> <span class="str">'ACTVT'</span>    <span class="kw">FIELD</span> <span class="str">'01'</span>.

  result-%global-%action-create = <span class="kw">COND</span> #(
    <span class="kw">WHEN</span> sy-subrc = <span class="num">0</span>
      <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;auth-allowed
      <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;auth-unauthorized ).

  <span class="kw">AUTHORITY-CHECK OBJECT</span> <span class="str">'S_TRVL_BKS'</span>
    <span class="kw">ID</span> <span class="str">'TRVL_ACT'</span> <span class="kw">FIELD</span> <span class="str">'DELETE'</span>
    <span class="kw">ID</span> <span class="str">'ACTVT'</span>    <span class="kw">FIELD</span> <span class="str">'06'</span>.

  result-%global-%action-delete = <span class="kw">COND</span> #(
    <span class="kw">WHEN</span> sy-subrc = <span class="num">0</span>
      <span class="kw">THEN</span> <span class="kw">if_abap_behv</span>=&gt;auth-allowed
      <span class="kw">ELSE</span> <span class="kw">if_abap_behv</span>=&gt;auth-unauthorized ).
<span class="kw">ENDMETHOD</span>.`}
        </CodeBlock>

        <Callout type="warn" title="AUTHORITY-CHECK in BTP ABAP Environment">
          <p>In BTP ABAP Environment (ABAP Cloud), the classic <code>AUTHORITY-CHECK</code> statement is not available. Use the <code>cl_abap_authority_check</code> class or the released authorization APIs instead. The classic statement is restricted in ABAP Cloud to prevent bypassing the controlled authorization model.</p>
        </Callout>

        <Callout type="tip" title="Managed UUID is simplest">
          <p>For most RAP scenarios, use <code>numbering:managed</code> in the BDEF and declare the key as <code>uuid</code> type in the CDS view. The framework assigns a UUID automatically. Reserve early/late numbering for cases where a human-readable sequential key from a number range object is a hard business requirement.</p>
        </Callout>
      </Chapter>
    </div>
  )
}