import { useEffect } from 'react'
import { Chapter, CodeBlock, Callout, CompareTable, Accordion, PageHero } from '../components'
import { useMarkRead } from '../hooks/useMarkRead'

export default function Odata() {
  const { getMarkReadProps } = useMarkRead('odata')

  useEffect(() => {
    document.documentElement.style.setProperty('--module-color', 'var(--green)')
    return () => {
      document.documentElement.style.removeProperty('--module-color')
    }
  }, [])

  /* ── Chapter 1 ─────────────────────────────────────────────── */
  const ch1Metadata = `<span class="cmt">&lt;!-- GET /sap/opu/odata/sap/ZSALES_SRV/$metadata --&gt;</span>
<span class="kw">&lt;edmx:Edmx</span> <span class="var">Version</span>=<span class="str">"1.0"</span> <span class="var">xmlns:edmx</span>=<span class="str">"http://schemas.microsoft.com/ado/2007/06/edmx"</span>
            <span class="var">xmlns:m</span>=<span class="str">"http://schemas.microsoft.com/ado/2007/08/dataservices/metadata"</span>
            <span class="var">xmlns:sap</span>=<span class="str">"http://www.sap.com/Protocols/SAPData"</span><span class="kw">&gt;</span>
  <span class="kw">&lt;edmx:DataServices</span> <span class="var">m:DataServiceVersion</span>=<span class="str">"2.0"</span><span class="kw">&gt;</span>
    <span class="kw">&lt;Schema</span> <span class="var">Namespace</span>=<span class="str">"ZSALES_SRV"</span>
            <span class="var">xmlns</span>=<span class="str">"http://schemas.microsoft.com/ado/2008/09/edm"</span><span class="kw">&gt;</span>

      <span class="cmt">&lt;!-- Entity Type Definition --&gt;</span>
      <span class="kw">&lt;EntityType</span> <span class="var">Name</span>=<span class="str">"SalesOrderType"</span> <span class="var">sap:content-version</span>=<span class="str">"1"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;Key&gt;</span>
          <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;/Key&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span>   <span class="var">Type</span>=<span class="str">"Edm.String"</span>  <span class="var">Nullable</span>=<span class="str">"false"</span>
                   <span class="var">MaxLength</span>=<span class="str">"10"</span> <span class="var">sap:label</span>=<span class="str">"Sales Order"</span> <span class="var">sap:key-fields</span>=<span class="str">"true"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"CustomerName"</span>  <span class="var">Type</span>=<span class="str">"Edm.String"</span>  <span class="var">MaxLength</span>=<span class="str">"80"</span>
                   <span class="var">sap:label</span>=<span class="str">"Customer"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"NetAmount"</span>     <span class="var">Type</span>=<span class="str">"Edm.Decimal"</span> <span class="var">Precision</span>=<span class="str">"15"</span> <span class="var">Scale</span>=<span class="str">"2"</span>
                   <span class="var">sap:label</span>=<span class="str">"Net Amount"</span> <span class="var">sap:unit</span>=<span class="str">"CurrencyCode"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"CurrencyCode"</span>  <span class="var">Type</span>=<span class="str">"Edm.String"</span>  <span class="var">MaxLength</span>=<span class="str">"5"</span>
                   <span class="var">sap:label</span>=<span class="str">"Currency"</span> <span class="var">sap:semantics</span>=<span class="str">"currency-code"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"OrderDate"</span>     <span class="var">Type</span>=<span class="str">"Edm.DateTime"</span>
                   <span class="var">sap:label</span>=<span class="str">"Order Date"</span> <span class="var">sap:display-format</span>=<span class="str">"Date"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"LifecycleStatus"</span> <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">MaxLength</span>=<span class="str">"1"</span>
                   <span class="var">sap:label</span>=<span class="str">"Status"</span><span class="kw">/&gt;</span>
        <span class="cmt">&lt;!-- Navigation to Items (1:N) --&gt;</span>
        <span class="kw">&lt;NavigationProperty</span> <span class="var">Name</span>=<span class="str">"SalesOrderItemSet"</span>
          <span class="var">Relationship</span>=<span class="str">"ZSALES_SRV.SalesOrder_to_Items"</span>
          <span class="var">FromRole</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span>
          <span class="var">ToRole</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
      <span class="kw">&lt;/EntityType&gt;</span>

      <span class="kw">&lt;EntityType</span> <span class="var">Name</span>=<span class="str">"SalesOrderItemType"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;Key&gt;</span>
          <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"ItemNumber"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;/Key&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span> <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">Nullable</span>=<span class="str">"false"</span> <span class="var">MaxLength</span>=<span class="str">"10"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"ItemNumber"</span>   <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">Nullable</span>=<span class="str">"false"</span> <span class="var">MaxLength</span>=<span class="str">"6"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"Material"</span>    <span class="var">Type</span>=<span class="str">"Edm.String"</span> <span class="var">MaxLength</span>=<span class="str">"40"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"Quantity"</span>    <span class="var">Type</span>=<span class="str">"Edm.Decimal"</span> <span class="var">Precision</span>=<span class="str">"13"</span> <span class="var">Scale</span>=<span class="str">"3"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;Property</span> <span class="var">Name</span>=<span class="str">"NetAmount"</span>   <span class="var">Type</span>=<span class="str">"Edm.Decimal"</span> <span class="var">Precision</span>=<span class="str">"15"</span> <span class="var">Scale</span>=<span class="str">"2"</span><span class="kw">/&gt;</span>
      <span class="kw">&lt;/EntityType&gt;</span>

      <span class="cmt">&lt;!-- Association: 1 SalesOrder : N Items --&gt;</span>
      <span class="kw">&lt;Association</span> <span class="var">Name</span>=<span class="str">"SalesOrder_to_Items"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;End</span> <span class="var">Type</span>=<span class="str">"ZSALES_SRV.SalesOrderType"</span>     <span class="var">Multiplicity</span>=<span class="str">"1"</span>
             <span class="var">Role</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;End</span> <span class="var">Type</span>=<span class="str">"ZSALES_SRV.SalesOrderItemType"</span>  <span class="var">Multiplicity</span>=<span class="str">"*"</span>
             <span class="var">Role</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;ReferentialConstraint&gt;</span>
          <span class="kw">&lt;Principal</span> <span class="var">Role</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span><span class="kw">&gt;</span>
            <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;/Principal&gt;</span>
          <span class="kw">&lt;Dependent</span> <span class="var">Role</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">&gt;</span>
            <span class="kw">&lt;PropertyRef</span> <span class="var">Name</span>=<span class="str">"SalesOrderId"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;/Dependent&gt;</span>
        <span class="kw">&lt;/ReferentialConstraint&gt;</span>
      <span class="kw">&lt;/Association&gt;</span>

      <span class="cmt">&lt;!-- Entity Container (EntitySets) --&gt;</span>
      <span class="kw">&lt;EntityContainer</span> <span class="var">Name</span>=<span class="str">"ZSALES_SRV_Entities"</span> <span class="var">m:IsDefaultEntityContainer</span>=<span class="str">"true"</span><span class="kw">&gt;</span>
        <span class="kw">&lt;EntitySet</span> <span class="var">Name</span>=<span class="str">"SalesOrderSet"</span>     <span class="var">EntityType</span>=<span class="str">"ZSALES_SRV.SalesOrderType"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;EntitySet</span> <span class="var">Name</span>=<span class="str">"SalesOrderItemSet"</span> <span class="var">EntityType</span>=<span class="str">"ZSALES_SRV.SalesOrderItemType"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;AssociationSet</span> <span class="var">Name</span>=<span class="str">"SalesOrder_to_Items_AssocSet"</span>
                        <span class="var">Association</span>=<span class="str">"ZSALES_SRV.SalesOrder_to_Items"</span><span class="kw">&gt;</span>
          <span class="kw">&lt;End</span> <span class="var">EntitySet</span>=<span class="str">"SalesOrderSet"</span>     <span class="var">Role</span>=<span class="str">"FromRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
          <span class="kw">&lt;End</span> <span class="var">EntitySet</span>=<span class="str">"SalesOrderItemSet"</span> <span class="var">Role</span>=<span class="str">"ToRole_SalesOrder_to_Items"</span><span class="kw">/&gt;</span>
        <span class="kw">&lt;/AssociationSet&gt;</span>
      <span class="kw">&lt;/EntityContainer&gt;</span>
    <span class="kw">&lt;/Schema&gt;</span>
  <span class="kw">&lt;/edmx:DataServices&gt;</span>
<span class="kw">&lt;/edmx:Edmx&gt;</span>`

  const ch1ServiceDoc = `<span class="cmt">// GET /sap/opu/odata/sap/ZSALES_SRV/?$format=json</span>
{
  <span class="str">"d"</span>: {
    <span class="str">"EntitySets"</span>: [
      <span class="str">"SalesOrderSet"</span>,
      <span class="str">"SalesOrderItemSet"</span>,
      <span class="str">"BusinessPartnerSet"</span>,
      <span class="str">"ProductSet"</span>
    ]
  }
}`

  /* ── Chapter 2 ─────────────────────────────────────────────── */
  const ch2Mpc = `<span class="cmt">"***********************************************
" Class: ZCL_ZMY_SERVICE_MPC_EXT
" Generated by SEGW — override DEFINE here
"***********************************************</span>
<span class="kw">CLASS</span> <span class="cls">zcl_zmy_service_mpc_ext</span> <span class="kw">DEFINITION</span>
  <span class="kw">PUBLIC</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">zcl_zmy_service_mpc</span>
  <span class="kw">FINAL</span>
  <span class="kw">CREATE PUBLIC</span>.

  <span class="kw">PUBLIC SECTION</span>.
    <span class="kw">METHODS</span> <span class="meth">define</span>
      <span class="kw">REDEFINITION</span>.

<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">zcl_zmy_service_mpc_ext</span> <span class="kw">IMPLEMENTATION</span>.

  <span class="kw">METHOD</span> <span class="meth">define</span>.
    <span class="cmt">" First call the base class — builds all auto-generated entities</span>
    <span class="kw">CALL METHOD</span> <span class="kw">super</span>=&gt;<span class="meth">define</span>.

    <span class="cmt">" Add a custom complex type for address</span>
    <span class="kw">DATA</span>: <span class="var">lo_complex_type</span> <span class="kw">TYPE REF TO</span> <span class="typ">/iwbep/if_mgw_odata_complex_type</span>.
    <span class="var">lo_complex_type</span> = <span class="var">model</span>-&gt;<span class="meth">create_complex_type</span>(
                         <span class="var">iv_name</span> = <span class="str">'AddressType'</span> ).
    <span class="var">lo_complex_type</span>-&gt;<span class="meth">create_property</span>(
      <span class="var">iv_property_name</span> = <span class="str">'Street'</span>
      <span class="var">iv_edm_type</span>      = <span class="str">'String'</span>
      <span class="var">iv_max_length</span>    = <span class="str">'60'</span> ).
    <span class="var">lo_complex_type</span>-&gt;<span class="meth">create_property</span>(
      <span class="var">iv_property_name</span> = <span class="str">'City'</span>
      <span class="var">iv_edm_type</span>      = <span class="str">'String'</span>
      <span class="var">iv_max_length</span>    = <span class="str">'40'</span> ).

    <span class="cmt">" Add a function import for order confirmation</span>
    <span class="kw">DATA</span>: <span class="var">lo_func_import</span> <span class="kw">TYPE REF TO</span> <span class="typ">/iwbep/if_mgw_odata_func_import</span>.
    <span class="var">lo_func_import</span> = <span class="var">model</span>-&gt;<span class="meth">create_function_import</span>(
                       <span class="var">iv_name</span>       = <span class="str">'ConfirmSalesOrder'</span>
                       <span class="var">iv_http_method</span> = <span class="str">'POST'</span> ).
    <span class="var">lo_func_import</span>-&gt;<span class="meth">create_parameter</span>(
      <span class="var">iv_parameter_name</span> = <span class="str">'SalesOrderId'</span>
      <span class="var">iv_edm_type</span>       = <span class="str">'String'</span>
      <span class="var">iv_nullable</span>       = <span class="kw">abap_false</span> ).
    <span class="var">lo_func_import</span>-&gt;<span class="meth">set_return_type</span>(
      <span class="var">iv_return_type_name</span> = <span class="str">'SalesOrderType'</span>
      <span class="var">iv_is_collection</span>    = <span class="kw">abap_false</span> ).

  <span class="kw">ENDMETHOD</span>.

<span class="kw">ENDCLASS</span>.`

  const ch2Icf = `<span class="cmt"># V2 OData service endpoint pattern</span>
<span class="kw">GET</span> /sap/opu/odata/sap/<span class="var">{SERVICE_TECHNICAL_NAME}</span>/

<span class="cmt"># Concrete examples</span>
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet(<span class="str">'0000001234'</span>)
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/$metadata
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/

<span class="cmt"># ICF node hierarchy (transaction SICF)</span>
<span class="cmt"># default_host &gt; sap &gt; opu &gt; odata &gt; sap &gt; {SERVICE_NAME}</span>

<span class="cmt"># Gateway Hub system endpoint (separate from backend)</span>
<span class="kw">GET</span> https://<span class="var">gateway-host</span>.corp.example.com/sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet
   Host: <span class="var">gateway-host</span>.corp.example.com
   Accept: application/json
   sap-client: 100

<span class="cmt"># V4 endpoint pattern (RAP-generated)</span>
<span class="kw">GET</span> /sap/opu/odata4/sap/<span class="var">{SERVICE_BINDING_NAME}</span>/srvd_a2x/sap/<span class="var">{SERVICE_DEF}</span>/0001/
<span class="kw">GET</span> /sap/opu/odata4/sap/zsalesorder_api_o4/srvd_a2x/sap/zsalesorder/0001/SalesOrder`

  /* ── Chapter 3 ─────────────────────────────────────────────── */
  const ch3GetEntityset = `<span class="kw">METHOD</span> <span class="meth">salesorderset_get_entityset</span>.
<span class="cmt">"* Method:  SALESORDERSET_GET_ENTITYSET
"* Handles: GET /SalesOrderSet?$filter=...&amp;$top=...&amp;$skip=...&amp;$orderby=...
"* Called by /IWBEP/ framework automatically</span>

  <span class="kw">DATA</span>: <span class="var">lt_sales_orders</span>  <span class="kw">TYPE TABLE OF</span> <span class="typ">zsales_order_s</span>,
        <span class="var">ls_entity</span>        <span class="kw">TYPE</span>          <span class="typ">zsalesordertype</span>,
        <span class="var">lv_top</span>           <span class="kw">TYPE</span>          <span class="typ">i</span>,
        <span class="var">lv_skip</span>          <span class="kw">TYPE</span>          <span class="typ">i</span>.

  <span class="cmt">" --- $top and $skip (paging) ---</span>
  <span class="kw">IF</span> <span class="var">io_tech_request_context</span>-&gt;<span class="meth">has_paging</span>( ) = <span class="kw">abap_true</span>.
    <span class="var">lv_top</span>  = <span class="var">io_tech_request_context</span>-&gt;<span class="meth">get_top</span>( ).
    <span class="var">lv_skip</span> = <span class="var">io_tech_request_context</span>-&gt;<span class="meth">get_skip</span>( ).
  <span class="kw">ENDIF</span>.

  <span class="cmt">" --- Filter processing ---</span>
  <span class="kw">DATA</span>: <span class="var">ls_filter_select_options</span> <span class="kw">LIKE LINE OF</span> <span class="var">it_filter_select_options</span>,
        <span class="var">lv_so_id_low</span>  <span class="kw">TYPE</span> <span class="typ">vbeln</span>,
        <span class="var">lv_so_id_high</span> <span class="kw">TYPE</span> <span class="typ">vbeln</span>.

  <span class="kw">LOOP AT</span> <span class="var">it_filter_select_options</span> <span class="kw">INTO</span> <span class="var">ls_filter_select_options</span>
           <span class="kw">WHERE</span> <span class="var">name</span> = <span class="str">'SALESORDERID'</span>.
    <span class="kw">LOOP AT</span> <span class="var">ls_filter_select_options</span>-<span class="var">select_options</span> <span class="kw">INTO DATA</span>(<span class="var">ls_range</span>).
      <span class="kw">IF</span> <span class="var">ls_range</span>-<span class="var">option</span> = <span class="str">'BT'</span>.
        <span class="var">lv_so_id_low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>.
        <span class="var">lv_so_id_high</span> = <span class="var">ls_range</span>-<span class="var">high</span>.
      <span class="kw">ELSEIF</span> <span class="var">ls_range</span>-<span class="var">option</span> = <span class="str">'EQ'</span>.
        <span class="var">lv_so_id_low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>.
        <span class="var">lv_so_id_high</span> = <span class="var">ls_range</span>-<span class="var">low</span>.
      <span class="kw">ENDIF</span>.
    <span class="kw">ENDLOOP</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">SELECT</span> <span class="var">vbeln</span> <span class="var">kunnr</span> <span class="var">netwr</span> <span class="var">waerk</span> <span class="var">erdat</span>
    <span class="kw">FROM</span> <span class="typ">vbak</span>
    <span class="kw">INTO CORRESPONDING FIELDS OF TABLE</span> <span class="var">lt_sales_orders</span>
    <span class="kw">WHERE</span> <span class="var">vbeln</span> <span class="kw">BETWEEN</span> <span class="var">lv_so_id_low</span> <span class="kw">AND</span> <span class="var">lv_so_id_high</span>
      <span class="kw">AND</span>  <span class="var">auart</span> = <span class="str">'ZOR'</span>
    <span class="kw">ORDER BY</span> <span class="var">erdat</span> <span class="kw">DESCENDING</span>.

  <span class="cmt">" Map to OData entity structure</span>
  <span class="kw">LOOP AT</span> <span class="var">lt_sales_orders</span> <span class="kw">INTO DATA</span>(<span class="var">ls_so</span>).
    <span class="kw">CLEAR</span> <span class="var">ls_entity</span>.
    <span class="var">ls_entity</span>-<span class="var">salesorderid</span> = <span class="var">ls_so</span>-<span class="var">vbeln</span>.
    <span class="var">ls_entity</span>-<span class="var">customername</span> = <span class="var">ls_so</span>-<span class="var">kunnr</span>.
    <span class="var">ls_entity</span>-<span class="var">netamount</span>    = <span class="var">ls_so</span>-<span class="var">netwr</span>.
    <span class="var">ls_entity</span>-<span class="var">currencycode</span> = <span class="var">ls_so</span>-<span class="var">waerk</span>.
    <span class="var">ls_entity</span>-<span class="var">orderdate</span>    = <span class="var">ls_so</span>-<span class="var">erdat</span>.
    <span class="kw">APPEND</span> <span class="var">ls_entity</span> <span class="kw">TO</span> <span class="var">et_entityset</span>.
  <span class="kw">ENDLOOP</span>.

<span class="kw">ENDMETHOD</span>.`

  const ch3CreateEntity = `<span class="kw">METHOD</span> <span class="meth">salesorderset_create_entity</span>.
<span class="cmt">"* Method:  SALESORDERSET_CREATE_ENTITY
"* Handles: POST /SalesOrderSet
"* Returns 201 Created + Location header on success</span>

  <span class="kw">DATA</span>: <span class="var">ls_entity</span>     <span class="kw">TYPE</span> <span class="typ">zsalesordertype</span>,
        <span class="var">ls_create_in</span>  <span class="kw">TYPE</span> <span class="typ">zsalesordertype</span>,
        <span class="var">ls_bapi_hdr</span>   <span class="kw">TYPE</span> <span class="typ">bapiorders01</span>,
        <span class="var">lt_return</span>     <span class="kw">TYPE TABLE OF</span> <span class="typ">bapiret2</span>,
        <span class="var">lv_vbeln</span>      <span class="kw">TYPE</span> <span class="typ">vbeln_va</span>.

  <span class="var">io_data_provider</span>-&gt;<span class="meth">read_entry_data</span>(
    <span class="kw">IMPORTING</span> <span class="var">es_data</span> = <span class="var">ls_create_in</span> ).

  <span class="kw">IF</span> <span class="var">ls_create_in</span>-<span class="var">customername</span> <span class="kw">IS INITIAL</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">textid</span>  = <span class="cls">/iwbep/cx_mgw_busi_exception</span>=&gt;<span class="var">business_error</span>
        <span class="var">message</span> = <span class="str">'Customer name is mandatory'</span>.
  <span class="kw">ENDIF</span>.

  <span class="var">ls_bapi_hdr</span>-<span class="var">doc_type</span>   = <span class="str">'ZOR'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">sales_org</span>  = <span class="str">'1000'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">distr_chan</span> = <span class="str">'10'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">division</span>   = <span class="str">'00'</span>.
  <span class="var">ls_bapi_hdr</span>-<span class="var">currency</span>   = <span class="var">ls_create_in</span>-<span class="var">currencycode</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_SALESORDER_CREATEFROMDAT2'</span>
    <span class="kw">EXPORTING</span>  <span class="var">order_header_in</span> = <span class="var">ls_bapi_hdr</span>
    <span class="kw">IMPORTING</span>  <span class="var">salesdocument</span>   = <span class="var">lv_vbeln</span>
    <span class="kw">TABLES</span>     <span class="var">return</span>           = <span class="var">lt_return</span>.

  <span class="kw">IF</span> <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'E'</span> ] ) <span class="kw">OR</span>
     <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'A'</span> ] ).
    <span class="kw">CALL METHOD</span> <span class="var">mo_context</span>-&gt;<span class="meth">get_message_container</span>( )
      -&gt;<span class="meth">add_messages_from_bapi</span>(
         <span class="var">it_bapi_messages</span>  = <span class="var">lt_return</span>
         <span class="var">iv_error_category</span> = <span class="str">/iwbep/if_message_container=&gt;gc_category_business</span> ).
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">message_container</span> = <span class="var">mo_context</span>-&gt;<span class="meth">get_message_container</span>( ).
  <span class="kw">ENDIF</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_TRANSACTION_COMMIT'</span>
    <span class="kw">EXPORTING</span> <span class="var">wait</span> = <span class="kw">abap_true</span>.

  <span class="var">er_entity</span>-<span class="var">salesorderid</span> = <span class="var">lv_vbeln</span>.
  <span class="var">er_entity</span>-<span class="var">customername</span> = <span class="var">ls_create_in</span>-<span class="var">customername</span>.

<span class="kw">ENDMETHOD</span>.`

  /* ── Chapter 4 ─────────────────────────────────────────────── */
  const ch4FilterProcessing = `<span class="kw">METHOD</span> <span class="meth">salesorderset_get_entityset</span>.
<span class="cmt">"* Demonstrates full filter, sort, paging, expand handling</span>

  <span class="kw">DATA</span>: <span class="var">lt_vbak</span>     <span class="kw">TYPE TABLE OF</span> <span class="typ">vbak</span>,
        <span class="var">lt_range_id</span> <span class="kw">TYPE</span>  <span class="typ">/iwbep/t_cod_select_options</span>,
        <span class="var">lt_range_dt</span> <span class="kw">TYPE</span>  <span class="typ">/iwbep/t_cod_select_options</span>,
        <span class="var">ls_range</span>    <span class="kw">TYPE</span>  <span class="typ">/iwbep/s_cod_select_option</span>,
        <span class="var">ls_so</span>       <span class="kw">LIKE LINE OF</span> <span class="var">et_entityset</span>.

  <span class="kw">LOOP AT</span> <span class="var">it_filter_select_options</span> <span class="kw">INTO DATA</span>(<span class="var">ls_fso</span>)
       <span class="kw">WHERE</span> <span class="var">name</span> = <span class="str">'SALESORDERID'</span>.
    <span class="var">lt_range_id</span> = <span class="var">ls_fso</span>-<span class="var">select_options</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">LOOP AT</span> <span class="var">it_filter_select_options</span> <span class="kw">INTO</span> <span class="var">ls_fso</span>
       <span class="kw">WHERE</span> <span class="var">name</span> = <span class="str">'ORDERDATE'</span>.
    <span class="var">lt_range_dt</span> = <span class="var">ls_fso</span>-<span class="var">select_options</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">DATA</span>: <span class="var">lr_vbeln</span> <span class="kw">TYPE RANGE OF</span> <span class="typ">vbeln</span>,
        <span class="var">lr_erdat</span> <span class="kw">TYPE RANGE OF</span> <span class="typ">erdat</span>.

  <span class="kw">LOOP AT</span> <span class="var">lt_range_id</span> <span class="kw">INTO</span> <span class="var">ls_range</span>.
    <span class="kw">APPEND VALUE</span> #( <span class="var">sign</span> = <span class="var">ls_range</span>-<span class="var">sign</span> <span class="var">option</span> = <span class="var">ls_range</span>-<span class="var">option</span>
                    <span class="var">low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>  <span class="var">high</span>   = <span class="var">ls_range</span>-<span class="var">high</span> )
      <span class="kw">TO</span> <span class="var">lr_vbeln</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">LOOP AT</span> <span class="var">lt_range_dt</span> <span class="kw">INTO</span> <span class="var">ls_range</span>.
    <span class="kw">APPEND VALUE</span> #( <span class="var">sign</span> = <span class="var">ls_range</span>-<span class="var">sign</span> <span class="var">option</span> = <span class="var">ls_range</span>-<span class="var">option</span>
                    <span class="var">low</span>  = <span class="var">ls_range</span>-<span class="var">low</span>  <span class="var">high</span>   = <span class="var">ls_range</span>-<span class="var">high</span> )
      <span class="kw">TO</span> <span class="var">lr_erdat</span>.
  <span class="kw">ENDLOOP</span>.

  <span class="kw">SELECT</span> <span class="var">vbeln</span> <span class="var">kunnr</span> <span class="var">netwr</span> <span class="var">waerk</span> <span class="var">erdat</span> <span class="var">gbstk</span>
    <span class="kw">FROM</span> <span class="typ">vbak</span>
    <span class="kw">INTO CORRESPONDING FIELDS OF TABLE</span> <span class="var">lt_vbak</span>
    <span class="kw">WHERE</span> <span class="var">vbeln</span> <span class="kw">IN</span> <span class="var">lr_vbeln</span>
      <span class="kw">AND</span>  <span class="var">erdat</span> <span class="kw">IN</span> <span class="var">lr_erdat</span>
      <span class="kw">AND</span>  <span class="var">auart</span> = <span class="str">'ZOR'</span>.

  <span class="cmt">" Handle $orderby (sort)</span>
  <span class="kw">IF</span> <span class="kw">line_exists</span>( <span class="var">it_order</span>[ <span class="num">1</span> ] ).
    <span class="kw">DATA</span>(<span class="var">lv_sort_field</span>) = <span class="var">it_order</span>[ <span class="num">1</span> ]-<span class="var">name</span>.
    <span class="kw">IF</span> <span class="var">lv_sort_field</span> = <span class="str">'NetAmount'</span>.
      <span class="kw">IF</span> <span class="var">it_order</span>[ <span class="num">1</span> ]-<span class="var">order</span> = <span class="str">'desc'</span>.
        <span class="kw">SORT</span> <span class="var">lt_vbak</span> <span class="kw">BY</span> <span class="var">netwr</span> <span class="kw">DESCENDING</span>.
      <span class="kw">ELSE</span>.
        <span class="kw">SORT</span> <span class="var">lt_vbak</span> <span class="kw">BY</span> <span class="var">netwr</span>.
      <span class="kw">ENDIF</span>.
    <span class="kw">ENDIF</span>.
  <span class="kw">ENDIF</span>.

  <span class="kw">LOOP AT</span> <span class="var">lt_vbak</span> <span class="kw">INTO DATA</span>(<span class="var">ls_vbak</span>).
    <span class="kw">CLEAR</span> <span class="var">ls_so</span>.
    <span class="var">ls_so</span>-<span class="var">salesorderid</span>   = <span class="var">ls_vbak</span>-<span class="var">vbeln</span>.
    <span class="var">ls_so</span>-<span class="var">customername</span>   = <span class="var">ls_vbak</span>-<span class="var">kunnr</span>.
    <span class="var">ls_so</span>-<span class="var">netamount</span>      = <span class="var">ls_vbak</span>-<span class="var">netwr</span>.
    <span class="var">ls_so</span>-<span class="var">currencycode</span>   = <span class="var">ls_vbak</span>-<span class="var">waerk</span>.
    <span class="var">ls_so</span>-<span class="var">orderdate</span>      = <span class="var">ls_vbak</span>-<span class="var">erdat</span>.
    <span class="var">ls_so</span>-<span class="var">lifecyclestatus</span> = <span class="var">ls_vbak</span>-<span class="var">gbstk</span>.
    <span class="kw">APPEND</span> <span class="var">ls_so</span> <span class="kw">TO</span> <span class="var">et_entityset</span>.
  <span class="kw">ENDLOOP</span>.

<span class="kw">ENDMETHOD</span>.`

  const ch4UpdateEntity = `<span class="kw">METHOD</span> <span class="meth">salesorderset_update_entity</span>.
<span class="cmt">"* Handles: PATCH /SalesOrderSet('0000001234')
"* Client sends: If-Match: W/"datetime'2024-03-15T08%3A30%3A00'"</span>

  <span class="kw">DATA</span>: <span class="var">ls_entity</span>   <span class="kw">LIKE</span> <span class="var">er_entity</span>,
        <span class="var">lv_etag_in</span>  <span class="kw">TYPE</span> <span class="typ">string</span>,
        <span class="var">lv_etag_cur</span> <span class="kw">TYPE</span> <span class="typ">string</span>,
        <span class="var">ls_vbak</span>     <span class="kw">TYPE</span> <span class="typ">vbak</span>.

  <span class="kw">DATA</span>(<span class="var">lv_so_id</span>) = <span class="var">it_key_tab</span>[ <span class="var">name</span> = <span class="str">'SalesOrderId'</span> ]-<span class="var">value</span>.

  <span class="var">lv_etag_in</span> = <span class="var">io_tech_request_context</span>-&gt;<span class="meth">get_request_header</span>(
                  <span class="var">iv_name</span> = <span class="str">'if-match'</span> ).

  <span class="kw">SELECT SINGLE</span> <span class="var">vbeln</span> <span class="var">aedat</span> <span class="var">aezet</span>
    <span class="kw">FROM</span> <span class="typ">vbak</span>
    <span class="kw">INTO CORRESPONDING FIELDS OF</span> <span class="var">ls_vbak</span>
    <span class="kw">WHERE</span> <span class="var">vbeln</span> = <span class="var">lv_so_id</span>.

  <span class="kw">IF</span> <span class="var">sy-subrc</span> &lt;&gt; <span class="num">0</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span> <span class="var">message</span> = <span class="str">'Sales order not found'</span>.
  <span class="kw">ENDIF</span>.

  <span class="var">lv_etag_cur</span> = |W/"datetime'{ <span class="var">ls_vbak</span>-<span class="var">aedat</span> }T{ <span class="var">ls_vbak</span>-<span class="var">aezet</span> }'"| .

  <span class="kw">IF</span> <span class="var">lv_etag_in</span> &lt;&gt; <span class="str">'*'</span>
     <span class="kw">AND</span> <span class="var">lv_etag_in</span> &lt;&gt; <span class="var">lv_etag_cur</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_tech_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">textid</span>  = <span class="cls">/iwbep/cx_mgw_tech_exception</span>=&gt;<span class="var">precondition_failed</span>
        <span class="var">message</span> = <span class="str">'ETag mismatch — record was modified by another user'</span>.
  <span class="kw">ENDIF</span>.

  <span class="var">io_data_provider</span>-&gt;<span class="meth">read_entry_data</span>(
    <span class="kw">IMPORTING</span> <span class="var">es_data</span> = <span class="var">ls_entity</span> ).

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_TRANSACTION_COMMIT'</span>
    <span class="kw">EXPORTING</span> <span class="var">wait</span> = <span class="kw">abap_true</span>.

  <span class="var">er_entity</span> = <span class="var">ls_entity</span>.

<span class="kw">ENDMETHOD</span>.`

  /* ── Chapter 5 ─────────────────────────────────────────────── */
  const ch5Lambda = `<span class="cmt"># any() — at least one item satisfies the condition</span>
<span class="kw">GET</span> /SalesOrderSet?$filter=SalesOrderItemSet/any(item:item/Material eq 'PUMP-001')
    &amp;$expand=SalesOrderItemSet($filter=Material eq 'PUMP-001')
    &amp;$select=SalesOrderId,CustomerName,NetAmount

<span class="cmt"># all() — every item satisfies the condition</span>
<span class="kw">GET</span> /SalesOrderSet?$filter=SalesOrderItemSet/all(item:item/NetAmount gt 500)

<span class="cmt"># Nested lambda with multiple conditions</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=LifecycleStatus eq 'N'
    and SalesOrderItemSet/any(i:i/Material eq 'PUMP-001'
                               and i/Quantity gt 10)

<span class="cmt"># Lambda on complex type collection</span>
<span class="kw">GET</span> /BusinessPartnerSet
  ?$filter=Addresses/any(a:a/Country eq 'DE' and a/PostalCode ge '70000')`

  const ch5Apply = `<span class="cmt"># Group sales by customer, sum net amount, count orders</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$apply=groupby(
    (CustomerName,CurrencyCode),
    aggregate(
      NetAmount with sum as TotalNet,
      $count as OrderCount
    )
  )

<span class="cmt"># Filter before grouping (more efficient — pushed to DB)</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$apply=filter(LifecycleStatus eq 'C')
    /groupby(
      (CustomerName),
      aggregate(NetAmount with sum as TotalNet)
    )
    /orderby(TotalNet desc)
    /top(10)

<span class="cmt"># Average quantity per material across all orders</span>
<span class="kw">GET</span> /SalesOrderItemSet
  ?$apply=groupby(
    (Material),
    aggregate(Quantity with average as AvgQty,
              NetAmount with max as MaxAmount)
  )`

  const ch5Actions = `<span class="cmt"># V4 Action (has side effects — uses POST)
# Bound action: called on a specific entity instance</span>
<span class="kw">POST</span> /SalesOrderSet('0000001234')/com.sap.gateway.srvd_a2x.zsales.v0001.ConfirmOrder
Content-Type: application/json
Accept: application/json

{
  "ConfirmationDate": "2025-06-01"
}

<span class="cmt"># Unbound action import (called at service root)</span>
<span class="kw">POST</span> /SubmitBulkOrders
Content-Type: application/json

{
  "CustomerIds": ["CUST001","CUST002","CUST003"],
  "SalesOrg": "1000",
  "SubmissionDate": "2025-06-01"
}

<span class="cmt"># V4 Function (no side effects — uses GET)
# Functions use parentheses for parameters in URL</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')/com.sap.gateway.srvd_a2x.zsales.v0001.GetPdfLink()

<span class="cmt"># Unbound function with parameters</span>
<span class="kw">GET</span> /CalculateShippingCost(Weight=25.5,DestinationCountry='US',Carrier='DHL')`

  /* ── Chapter 6 ─────────────────────────────────────────────── */
  const ch6Filter = `<span class="cmt"># 'in' operator (value list) — V4 only</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=LifecycleStatus in ('N','P','X')
    and CurrencyCode in ('USD','EUR','GBP')

<span class="cmt"># String functions</span>
<span class="kw">GET</span> /BusinessPartnerSet
  ?$filter=contains(tolower(CompanyName),'acme')
    or startswith(CustomerName,'Smith')

<span class="cmt"># Date arithmetic</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=OrderDate ge 2025-01-01
    and OrderDate lt now()

<span class="cmt"># Nested not + combined conditions</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=not (LifecycleStatus eq 'C')
    and (NetAmount gt 10000 or Priority eq 'HIGH')
    and SalesOrderItemSet/any(i:i/Material eq 'PUMP-001')

<span class="cmt"># matchesPattern (regex — V4.01)</span>
<span class="kw">GET</span> /ProductSet
  ?$filter=matchesPattern(ProductId,'^PUMP-[0-9]{3}$')`

  const ch6Expand = `<span class="cmt"># Expand items with their own filter + select + top</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')
  ?$expand=SalesOrderItemSet(
    $filter=NetAmount gt 100;
    $select=ItemNumber,Material,Quantity,NetAmount;
    $top=20;
    $orderby=NetAmount desc;
    $expand=Product(
      $select=ProductId,ProductName,Category
    )
  )
  &amp;$select=SalesOrderId,CustomerName,NetAmount,CurrencyCode,OrderDate

<span class="cmt"># Multiple expansions in one request</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$filter=LifecycleStatus eq 'N'
  &amp;$expand=SalesOrderItemSet($select=Material,Quantity),
           BusinessPartner($select=CompanyName,Country)
  &amp;$select=SalesOrderId,NetAmount
  &amp;$top=50
  &amp;$count=true

<span class="cmt"># Deep nested expand (3 levels)</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')
  ?$expand=SalesOrderItemSet(
    $expand=Product(
      $expand=ProductCategory($select=CategoryName)
    )
  )`

  const ch6ApplyPipeline = `<span class="cmt"># Full pipeline: filter → group → compute → order → top</span>
<span class="kw">GET</span> /SalesOrderItemSet
  ?$apply=filter(SalesOrder/LifecycleStatus eq 'C'
             and SalesOrder/OrderDate ge 2025-01-01)
    /groupby(
      (SalesOrder/CustomerName, Material),
      aggregate(
        NetAmount  with sum   as TotalRevenue,
        Quantity   with sum   as TotalQty,
        $count             as ItemCount
      )
    )
    /compute(TotalRevenue div TotalQty as AvgUnitPrice)
    /filter(TotalRevenue gt 50000)
    /orderby(TotalRevenue desc)
    /top(20)

<span class="cmt"># Response shape</span>
{
  <span class="str">"@odata.context"</span>: <span class="str">"$metadata#SalesOrderItemSet(CustomerName,Material,...)"</span>,
  <span class="str">"@odata.count"</span>: <span class="num">20</span>,
  <span class="str">"value"</span>: [
    {
      <span class="str">"CustomerName"</span>: <span class="str">"Acme Corp"</span>,
      <span class="str">"Material"</span>:     <span class="str">"PUMP-001"</span>,
      <span class="str">"TotalRevenue"</span>: <span class="num">284500.00</span>,
      <span class="str">"TotalQty"</span>:     <span class="num">142</span>,
      <span class="str">"ItemCount"</span>:    <span class="num">38</span>,
      <span class="str">"AvgUnitPrice"</span>: <span class="num">2003.52</span>
    }
  ]
}`

  /* ── Chapter 7 ─────────────────────────────────────────────── */
  const ch7V2Batch = `<span class="kw">POST</span> /sap/opu/odata/sap/ZSALES_SRV/$batch
Content-Type: multipart/mixed; boundary=batch_36522ad7-fc75-4b56-8c71-56071383e77c
Accept: multipart/mixed

--batch_36522ad7-fc75-4b56-8c71-56071383e77c
Content-Type: multipart/mixed; boundary=changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12

--changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12
Content-Type: application/http
Content-Transfer-Encoding: binary
Content-ID: 1

POST SalesOrderSet HTTP/1.1
Accept: application/json
Content-Type: application/json

{
  "CustomerName": "Acme Corp",
  "NetAmount": "15000.00",
  "CurrencyCode": "EUR"
}

--changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12
Content-Type: application/http
Content-Transfer-Encoding: binary
Content-ID: 2

PATCH SalesOrderSet('0000001111') HTTP/1.1
Accept: application/json
Content-Type: application/json
If-Match: W/"datetime'2024-01-15T12%3A00%3A00'"

{
  "LifecycleStatus": "P"
}

--changeset_77162ffa-a983-4b5c-bd36-73e5d2de5c12--

--batch_36522ad7-fc75-4b56-8c71-56071383e77c
Content-Type: application/http
Content-Transfer-Encoding: binary

GET SalesOrderSet?$top=5&amp;$orderby=OrderDate desc HTTP/1.1
Accept: application/json

--batch_36522ad7-fc75-4b56-8c71-56071383e77c--`

  const ch7V4Batch = `<span class="cmt">// POST /sap/opu/odata4/sap/zsales_api_o4/srvd_a2x/sap/zsales/0001/$batch
// Content-Type: application/json
// OData-MaxVersion: 4.01</span>

{
  <span class="str">"requests"</span>: [
    {
      <span class="str">"id"</span>:      <span class="str">"r1"</span>,
      <span class="str">"method"</span>: <span class="str">"POST"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder"</span>,
      <span class="str">"headers"</span>: { <span class="str">"content-type"</span>: <span class="str">"application/json"</span> },
      <span class="str">"body"</span>: {
        <span class="str">"SalesOrderType"</span>:      <span class="str">"ZOR"</span>,
        <span class="str">"SalesOrganization"</span>:   <span class="str">"1000"</span>,
        <span class="str">"DistributionChannel"</span>:  <span class="str">"10"</span>,
        <span class="str">"OrganizationDivision"</span>: <span class="str">"00"</span>
      },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    },
    {
      <span class="str">"id"</span>:      <span class="str">"r2"</span>,
      <span class="str">"method"</span>: <span class="str">"PATCH"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder('0000001111')"</span>,
      <span class="str">"headers"</span>: {
        <span class="str">"content-type"</span>: <span class="str">"application/json"</span>,
        <span class="str">"if-match"</span>: <span class="str">"W/\"2025-03-01T08:00:00Z\""</span>
      },
      <span class="str">"body"</span>: { <span class="str">"OverallSDProcessStatus"</span>: <span class="str">"P"</span> },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    },
    {
      <span class="str">"id"</span>:      <span class="str">"r3"</span>,
      <span class="str">"method"</span>: <span class="str">"GET"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder?$top=5&amp;$select=SalesOrder,NetAmount&amp;$orderby=CreationDate desc"</span>
    }
  ]
}`

  const ch7ContentId = `<span class="cmt">// Create a SalesOrder and immediately add an item using $r1 reference.
// The item request does not need to know the new order's key in advance.</span>
{
  <span class="str">"requests"</span>: [
    {
      <span class="str">"id"</span>:      <span class="str">"r1"</span>,
      <span class="str">"method"</span>: <span class="str">"POST"</span>,
      <span class="str">"url"</span>:    <span class="str">"SalesOrder"</span>,
      <span class="str">"headers"</span>: { <span class="str">"content-type"</span>: <span class="str">"application/json"</span> },
      <span class="str">"body"</span>: {
        <span class="str">"SalesOrderType"</span>:    <span class="str">"ZOR"</span>,
        <span class="str">"SalesOrganization"</span>: <span class="str">"1000"</span>,
        <span class="str">"SoldToParty"</span>:       <span class="str">"CUST001"</span>
      },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    },
    {
      <span class="str">"id"</span>:      <span class="str">"r2"</span>,
      <span class="str">"method"</span>: <span class="str">"POST"</span>,
      <span class="str">"url"</span>:    <span class="str">"$r1/SalesOrderItem"</span>,
      <span class="str">"headers"</span>: { <span class="str">"content-type"</span>: <span class="str">"application/json"</span> },
      <span class="str">"body"</span>: {
        <span class="str">"SalesOrderItem"</span>:       <span class="str">"000010"</span>,
        <span class="str">"Material"</span>:             <span class="str">"PUMP-001"</span>,
        <span class="str">"RequestedQuantity"</span>:    <span class="num">5</span>,
        <span class="str">"RequestedQuantityUnit"</span>: <span class="str">"EA"</span>
      },
      <span class="str">"atomicityGroup"</span>: <span class="str">"txn1"</span>
    }
  ]
}`

  /* ── Chapter 8 ─────────────────────────────────────────────── */
  const ch8V2Error = `<span class="cmt">// HTTP 400 Bad Request
// Content-Type: application/json;charset=utf-8</span>
{
  <span class="str">"error"</span>: {
    <span class="str">"code"</span>: <span class="str">"SY/530"</span>,
    <span class="str">"message"</span>: {
      <span class="str">"lang"</span>:  <span class="str">"en"</span>,
      <span class="str">"value"</span>: <span class="str">"Sales order 0000001234 cannot be changed: status is Completed"</span>
    },
    <span class="str">"innererror"</span>: {
      <span class="str">"application"</span>: {
        <span class="str">"component_id"</span>:    <span class="str">"SD-SLS"</span>,
        <span class="str">"service_id"</span>:     <span class="str">"ZSALES_SRV"</span>,
        <span class="str">"service_version"</span>: <span class="str">"0001"</span>
      },
      <span class="str">"transactionid"</span>: <span class="str">"C4A3B8FD0E1C2D9A"</span>,
      <span class="str">"timestamp"</span>:     <span class="str">"20250601103042.1234567"</span>,
      <span class="str">"errordetails"</span>: [
        {
          <span class="str">"code"</span>:       <span class="str">"V1/601"</span>,
          <span class="str">"message"</span>:   <span class="str">"Sales order 0000001234: Overall status is Completed"</span>,
          <span class="str">"propertyref"</span>: <span class="str">"LifecycleStatus"</span>,
          <span class="str">"severity"</span>:   <span class="str">"error"</span>
        }
      ]
    }
  }
}`

  const ch8V4Error = `<span class="cmt">// HTTP 422 Unprocessable Entity (V4 business error)
// Content-Type: application/json;odata.metadata=minimal</span>
{
  <span class="str">"error"</span>: {
    <span class="str">"code"</span>:    <span class="str">"ZSALES/001"</span>,
    <span class="str">"message"</span>: <span class="str">"Sales order cannot be confirmed: open delivery still pending"</span>,
    <span class="str">"target"</span>:  <span class="str">"OverallSDProcessStatus"</span>,
    <span class="str">"details"</span>: [
      {
        <span class="str">"code"</span>:    <span class="str">"ZSALES/002"</span>,
        <span class="str">"message"</span>: <span class="str">"Delivery 0080001234 has not been goods-issued"</span>,
        <span class="str">"target"</span>:  <span class="str">"SalesOrderItem/DeliveryStatus"</span>
      },
      {
        <span class="str">"code"</span>:    <span class="str">"ZSALES/003"</span>,
        <span class="str">"message"</span>: <span class="str">"Billing block is set on item 000010"</span>,
        <span class="str">"target"</span>:  <span class="str">"SalesOrderItem(SalesOrderItem='000010')/BillingBlockReason"</span>
      }
    ],
    <span class="str">"@SAP.Common.ExceptionCategory"</span>: <span class="str">"BusinessError"</span>,
    <span class="str">"@SAP.Common.TransactionId"</span>:     <span class="str">"A1B2C3D4E5F60718"</span>,
    <span class="str">"@SAP.Common.NumericSeverity"</span>:   <span class="num">4</span>
  }
}`

  const ch8RaisingExceptions = `<span class="kw">METHOD</span> <span class="meth">salesorderset_update_entity</span>.

  <span class="kw">DATA</span>: <span class="var">lo_msg_cont</span>  <span class="kw">TYPE REF TO</span> <span class="typ">/iwbep/if_message_container</span>,
        <span class="var">ls_entity</span>   <span class="kw">LIKE</span> <span class="var">er_entity</span>,
        <span class="var">lt_return</span>   <span class="kw">TYPE TABLE OF</span> <span class="typ">bapiret2</span>.

  <span class="var">lo_msg_cont</span> = <span class="var">mo_context</span>-&gt;<span class="meth">get_message_container</span>( ).

  <span class="var">io_data_provider</span>-&gt;<span class="meth">read_entry_data</span>(
    <span class="kw">IMPORTING</span> <span class="var">es_data</span> = <span class="var">ls_entity</span> ).

  <span class="kw">IF</span> <span class="var">ls_entity</span>-<span class="var">lifecyclestatus</span> = <span class="str">'C'</span>.
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">textid</span>          = <span class="cls">/iwbep/cx_mgw_busi_exception</span>=&gt;<span class="var">business_error</span>
        <span class="var">message</span>         = <span class="str">'Cannot update a completed sales order'</span>
        <span class="var">http_status_code</span> = <span class="cls">/iwbep/cx_mgw_busi_exception</span>=&gt;<span class="var">gcs_http_status_codes-bad_request</span>.
  <span class="kw">ENDIF</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_SALESORDER_CHANGE'</span>
    <span class="kw">EXPORTING</span>  <span class="var">salesdocument</span> = <span class="var">ls_entity</span>-<span class="var">salesorderid</span>
    <span class="kw">TABLES</span>     <span class="var">return</span>         = <span class="var">lt_return</span>.

  <span class="kw">IF</span> <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'E'</span> ] ) <span class="kw">OR</span>
     <span class="kw">line_exists</span>( <span class="var">lt_return</span>[ <span class="var">type</span> = <span class="str">'A'</span> ] ).
    <span class="var">lo_msg_cont</span>-&gt;<span class="meth">add_messages_from_bapi</span>(
      <span class="var">it_bapi_messages</span>  = <span class="var">lt_return</span>
      <span class="var">iv_error_category</span> = <span class="cls">/iwbep/if_message_container</span>=&gt;<span class="var">gc_category_business</span> ).
    <span class="kw">RAISE EXCEPTION TYPE</span> <span class="cls">/iwbep/cx_mgw_busi_exception</span>
      <span class="kw">EXPORTING</span>
        <span class="var">message_container</span> = <span class="var">lo_msg_cont</span>.
  <span class="kw">ENDIF</span>.

  <span class="kw">CALL FUNCTION</span> <span class="str">'BAPI_TRANSACTION_COMMIT'</span> <span class="kw">EXPORTING</span> <span class="var">wait</span> = <span class="kw">abap_true</span>.
  <span class="var">er_entity</span> = <span class="var">ls_entity</span>.

<span class="kw">ENDMETHOD</span>.`

  /* ── Chapter 9 ─────────────────────────────────────────────── */
  const ch9IcfPaths = `<span class="cmt"># V2 OData services — /IWBEP/ framework</span>
/sap/opu/odata/sap/{SERVICE_TECHNICAL_NAME}/

<span class="cmt"># Examples</span>
/sap/opu/odata/sap/ZSALES_SRV/
/sap/opu/odata/sap/API_SALES_ORDER_SRV/     <span class="cmt"># SAP standard</span>
/sap/opu/odata/sap/ZGWSAMPLE_BASIC/

<span class="cmt"># V4 OData services — RAP / /IWOVG/ framework</span>
/sap/opu/odata4/sap/{BINDING_NAME}/srvd_a2x/sap/{SERVICE_DEF}/0001/

<span class="cmt"># Examples</span>
/sap/opu/odata4/sap/zsalesorder_api_o4/srvd_a2x/sap/zsalesorder/0001/
/sap/opu/odata4/sap/api_sales_order_srv_0/srvd_a2x/sap/sd_salesorder/0001/

<span class="cmt"># OAuth2 endpoints (SICF)</span>
/sap/bc/sec/oauth2/token     <span class="cmt"># token endpoint</span>
/sap/bc/sec/oauth2/authorize <span class="cmt"># authorization endpoint</span>

<span class="cmt"># Gateway ping (health check)</span>
/sap/public/ping`

  const ch9CacheInvalidation = `<span class="cmt">"* V2: Invalidate metadata cache for a specific service</span>

<span class="kw">DATA</span>: <span class="var">lo_cache_manager</span>  <span class="kw">TYPE REF TO</span> <span class="typ">/iwfnd/if_mgw_cache_manager</span>,
      <span class="var">lv_service_id</span>      <span class="kw">TYPE</span>          <span class="typ">/iwfnd/med_serv_regst_id</span>,
      <span class="var">lv_service_version</span> <span class="kw">TYPE</span>          <span class="typ">/iwfnd/med_serv_version</span>.

<span class="var">lv_service_id</span>      = <span class="str">'ZSALES_SRV'</span>.
<span class="var">lv_service_version</span> = <span class="str">'0001'</span>.

<span class="kw">TRY</span>.
  <span class="kw">CALL METHOD</span> <span class="cls">/iwfnd/cl_mgw_cache_manager</span>=&gt;<span class="meth">get_instance</span>
    <span class="kw">RECEIVING</span> <span class="var">ro_instance</span> = <span class="var">lo_cache_manager</span>.

  <span class="var">lo_cache_manager</span>-&gt;<span class="meth">invalidate_metadata_cache</span>(
    <span class="kw">EXPORTING</span>
      <span class="var">iv_service_id</span>      = <span class="var">lv_service_id</span>
      <span class="var">iv_service_version</span> = <span class="var">lv_service_version</span> ).

  <span class="kw">WRITE</span>: / <span class="str">'Metadata cache invalidated for'</span>, <span class="var">lv_service_id</span>.

<span class="kw">CATCH</span> <span class="cls">/iwfnd/cx_mgw_cache_exception</span> <span class="kw">INTO DATA</span>(<span class="var">lx_cache</span>).
  <span class="kw">WRITE</span>: / <span class="str">'Cache invalidation failed:'</span>, <span class="var">lx_cache</span>-&gt;<span class="meth">get_text</span>( ).
<span class="kw">ENDTRY</span>.`

  /* ── Chapter 10 ─────────────────────────────────────────────── */
  const ch10EtagConditional = `<span class="cmt"># First request — no cached ETag</span>
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet('0000001234')
Accept: application/json

<span class="cmt"># Response: 200 OK</span>
HTTP/1.1 200 OK
Content-Type: application/json
ETag: W/"datetime'2025-03-15T08%3A30%3A00'"
Cache-Control: no-cache

{ "d": { "SalesOrderId": "0000001234", "CustomerName": "Acme Corp",
         "NetAmount": "15000.00", "CurrencyCode": "EUR" } }

<span class="cmt"># Subsequent request — client sends cached ETag</span>
<span class="kw">GET</span> /sap/opu/odata/sap/ZSALES_SRV/SalesOrderSet('0000001234')
If-None-Match: W/"datetime'2025-03-15T08%3A30%3A00'"

<span class="cmt"># If unchanged — 304, no body transferred (saves bandwidth)</span>
HTTP/1.1 304 Not Modified
ETag: W/"datetime'2025-03-15T08%3A30%3A00'"

<span class="cmt"># If changed — 200 with new body and new ETag</span>
HTTP/1.1 200 OK
ETag: W/"datetime'2025-05-20T14%3A15%3A00'"
Content-Type: application/json`

  const ch10OptimisticLock = `<span class="cmt"># Step 1: GET the entity — receive ETag</span>
<span class="kw">GET</span> /SalesOrderSet('0000001234')
<span class="cmt"># Response ETag</span>
ETag: W/"datetime'2025-03-15T08%3A30%3A00'"

<span class="cmt"># Step 2: PATCH with If-Match — ETag matches current</span>
<span class="kw">PATCH</span> /SalesOrderSet('0000001234')
Content-Type: application/json
If-Match: W/"datetime'2025-03-15T08%3A30%3A00'"

{ "LifecycleStatus": "P" }

<span class="cmt"># Response: 200 OK — update succeeded</span>
HTTP/1.1 200 OK
ETag: W/"datetime'2025-05-20T09%3A00%3A00'"

<span class="cmt"># Concurrent user modified the record — ETag stale</span>
<span class="kw">PATCH</span> /SalesOrderSet('0000001234')
If-Match: W/"datetime'2025-03-15T08%3A30%3A00'"    <span class="cmt"># stale</span>

{ "LifecycleStatus": "C" }

<span class="cmt"># Response: 412 Precondition Failed</span>
HTTP/1.1 412 Precondition Failed
{
  "error": {
    "code": "/IWBEP/CM_V4_RUNTIME;004",
    "message": { "value": "ETag mismatch — record was modified by another session" }
  }
}`

  const ch10SelectOpt = `<span class="cmt"># BEFORE — fetches all 40 properties</span>
<span class="kw">GET</span> /SalesOrderSet?$top=100

<span class="cmt"># AFTER — only the columns needed for the list view</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$select=SalesOrderId,CustomerName,NetAmount,CurrencyCode,LifecycleStatus
  &amp;$top=100
  &amp;$count=true

<span class="cmt"># Server-side paging with skiptoken (cursor-based, efficient)</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$select=SalesOrderId,CustomerName,NetAmount
  &amp;$top=50
  &amp;$orderby=SalesOrderId

<span class="cmt"># Response includes __next link with skiptoken</span>
{
  "d": {
    "results": [ ... ],
    "__next": "/SalesOrderSet?$select=SalesOrderId,...&amp;$skiptoken='0000000050'"
  }
}

<span class="cmt"># Next page — use skiptoken (encodes last seen key, no OFFSET)</span>
<span class="kw">GET</span> /SalesOrderSet
  ?$select=SalesOrderId,CustomerName,NetAmount
  &amp;$top=50
  &amp;$skiptoken='0000000050'

<span class="cmt"># Compression headers (reduce wire transfer size ~70%)</span>
<span class="kw">GET</span> /SalesOrderSet?$select=SalesOrderId,NetAmount&amp;$top=200
Accept-Encoding: gzip, deflate`

  return (
    <div className="content-wrap">
      <PageHero
        module="OData Services"
        title="OData V2 & V4 Services"
        description="Master the OData protocol from $metadata to batch requests, V4 query capabilities, and performance optimization techniques for SAP Gateway services."
        tags={['OData', 'V4', 'Gateway', 'CRUD']}
        stats={[
          { label: 'Chapters', value: '10' },
          { label: 'Read time', value: '~3.5h' },
          { label: 'Level', value: 'Intermediate' },
        ]}
      />

      {/* ── Chapter 1 ──────────────────────────────────────────── */}
      <Chapter id="ch-1" num="01" title="Protocol Fundamentals" readTime="18 min" tags={['OData']} {...getMarkReadProps('ch-1')}>
        <p>OData (Open Data Protocol) is an OASIS standard that applies REST principles to data access. Built on HTTP, OData defines a uniform way to expose and consume structured data: every resource has a URL, HTTP verbs carry semantic meaning, and a machine-readable <code>$metadata</code> document describes the complete data model. SAP's application layer (Gateway, RAP) generates OData services that Fiori applications and external systems consume.</p>
        <p>The <strong>service document</strong> sits at the root URL and lists all available EntitySets. The <strong>$metadata document</strong> at <code>/$metadata</code> is an XML EDMX document that describes EntityTypes, their properties and key fields, NavigationProperties, Associations, FunctionImports, and ActionImports.</p>

        <h3>$metadata Document Structure</h3>
        <CodeBlock lang="XML" title="$metadata Document Structure" tags={['OData']}>{ch1Metadata}</CodeBlock>

        <h3>HTTP Verb to OData Operation Mapping</h3>
        <CompareTable
          headers={['HTTP Verb', 'OData Operation', 'DPC Method Called', 'Notes']}
          rows={[
            ['GET', 'Read (collection or single)', 'GET_ENTITYSET / GET_ENTITY', 'Safe, idempotent. Use $filter, $top, $skip, $expand.'],
            ['POST', 'Create new entity', 'CREATE_ENTITY', 'Returns 201 Created with Location header.'],
            ['PATCH', 'Partial update (merge)', 'UPDATE_ENTITY', 'Only changed fields sent. Preferred for V2 updates.'],
            ['PUT', 'Full replace', 'UPDATE_ENTITY', 'All fields required. Replaces entire entity.'],
            ['DELETE', 'Delete entity', 'DELETE_ENTITY', 'Returns 204 No Content on success.'],
          ]}
        />

        <h3>Service Document</h3>
        <CodeBlock lang="JSON" title="Service Document ($format=json)" tags={['OData']}>{ch1ServiceDoc}</CodeBlock>

        <h3>OData V2 vs V4 Feature Comparison</h3>
        <CompareTable
          headers={['Feature', 'V2', 'V4']}
          rows={[
            ['Protocol base', 'OData 2.0 (MS AtomPub extension)', 'OData 4.0 / 4.01 OASIS standard'],
            ['Default format', 'Atom XML (JSON via $format)', 'JSON (application/json)'],
            ['Delta queries', 'Not supported', 'Native — $deltatoken'],
            ['Lambda operators', 'Not supported', 'any() / all() on collections'],
            ['Containment nav', 'Not supported', 'Full containment navigation'],
            ['$apply aggregation', 'Not supported', 'Full aggregation extension'],
            ['Action/Function imports', 'FunctionImport only', 'Actions (side effects) + Functions (safe)'],
            ['Type system', 'EDM 2.0 (EDMX 1.0)', 'CSDL 4.0 with richer primitives'],
            ['Batch format', 'Multipart MIME', 'Multipart MIME + JSON batch'],
            ['Open types', 'Not supported', 'OpenType=true allows dynamic props'],
          ]}
        />
      </Chapter>

      {/* ── Chapter 2 ──────────────────────────────────────────── */}
      <Chapter id="ch-2" num="02" title="V2 Architecture & Setup" readTime="20 min" tags={['OData']} {...getMarkReadProps('ch-2')}>
        <p>SAP's OData V2 runtime is the <strong>/IWBEP/</strong> (Internet Web Business Enablement Platform) framework. When a client calls a Gateway URL, the request travels through ICF, reaches the Gateway handler, which dispatches to the service by looking up the <strong>Service Registry</strong> (/IWFND/MAINT_SERVICE). From there, the framework instantiates the <strong>Model Provider Class (MPC)</strong> to validate $metadata and the <strong>Data Provider Class (DPC)</strong> to execute the data operation.</p>
        <p>The code generation wizard in transaction <strong>SEGW</strong> produces two pairs of classes: <code>ZCL_ZXXX_MPC</code> / <code>ZCL_ZXXX_MPC_EXT</code> (model) and <code>ZCL_ZXXX_DPC</code> / <code>ZCL_ZXXX_DPC_EXT</code> (data). You always work in the <code>_EXT</code> variants — SEGW regenerates the base classes.</p>

        <h3>MPC Extension Class</h3>
        <CodeBlock lang="ABAP" title="MPC Extension Class" tags={['OData']}>{ch2Mpc}</CodeBlock>

        <h3>ICF Node Path Structure</h3>
        <CodeBlock lang="HTTP" title="ICF Node Paths" tags={['OData']}>{ch2Icf}</CodeBlock>

        <h3>Service Registration Sequence</h3>
        <div className="tl-items">
          {[
            ['Step 1 — Create Service in SEGW', 'Open transaction SEGW, create project, define EntityTypes/EntitySets, generate MPC and DPC classes. This produces _BASE and _EXT pairs.'],
            ['Step 2 — Implement DPC_EXT methods', 'In SE80 or ADT, open ZCL_ZXXX_DPC_EXT and redefine the methods needed (SALESORDERSET_GET_ENTITYSET, etc.). Activate the class.'],
            ['Step 3 — Publish Service locally (/IWBEP/)', 'Back in SEGW, click "Publish Local" or use transaction /IWBEP/REG_SERVICE. Registers the service in the backend service catalog.'],
            ['Step 4 — Activate on Gateway Hub (/IWFND/)', 'In /IWFND/MAINT_SERVICE, add the service from backend. Assign a System Alias pointing to the backend RFC destination.'],
            ['Step 5 — Test with /IWFND/GW_CLIENT', 'Use transaction /IWFND/GW_CLIENT to issue test HTTP requests directly on the Gateway system. Verify $metadata, GET collection, POST, error handling.'],
          ].map(([title, desc]) => (
            <div className="tl-item" key={title}>
              <div className="tl-item-title">{title}</div>
              <div className="tl-item-desc">{desc}</div>
            </div>
          ))}
        </div>

        <Callout type="info" title="MPC Extension Pattern">
          The MPC_EXT approach lets you override only what you need without losing SAP's generated baseline. Never edit MPC_BASE directly — regeneration overwrites your changes. Always implement custom model additions in the DEFINE method of MPC_EXT, calling <code>super-&gt;define( )</code> first to load the auto-generated entities.
        </Callout>
      </Chapter>

      {/* ── Chapter 3 ──────────────────────────────────────────── */}
      <Chapter id="ch-3" num="03" title="MPC & DPC Deep Dive" readTime="25 min" tags={['OData']} {...getMarkReadProps('ch-3')}>
        <p>The Data Provider Class (DPC) is the heart of your OData service implementation. The framework calls specific methods on DPC_EXT based on the HTTP method and the target EntitySet. The method naming convention is <strong>strictly enforced</strong>: <code>&lt;ENTITYSETNAME&gt;_&lt;OPERATION&gt;</code>. For <code>SalesOrderSet</code> and GET collection, the method is <code>SALESORDERSET_GET_ENTITYSET</code>.</p>
        <p>The <code>io_tech_request_context</code> parameter gives access to the raw request context: HTTP headers (including CSRF token and If-Match), URI parameters, and request body. This is essential when implementing ETags, checking request content, or accessing custom headers.</p>

        <h3>DPC GET_ENTITYSET Implementation</h3>
        <CodeBlock lang="ABAP" title="DPC GET_ENTITYSET Implementation" tags={['OData']}>{ch3GetEntityset}</CodeBlock>

        <h3>DPC CREATE_ENTITY Implementation</h3>
        <CodeBlock lang="ABAP" title="DPC CREATE_ENTITY Implementation" tags={['OData']}>{ch3CreateEntity}</CodeBlock>

        <Callout type="warn" title="Method Naming Convention">
          The method naming convention is strictly enforced. <code>ZSALESORDERSET_GET_ENTITYSET</code> must match exactly the EntitySet name (case-sensitive). A single character mismatch means the DPC method is never called — the framework returns an empty result silently.
        </Callout>
      </Chapter>

      {/* ── Chapter 4 ──────────────────────────────────────────── */}
      <Chapter id="ch-4" num="04" title="V2 CRUD Implementation" readTime="22 min" tags={['OData']} {...getMarkReadProps('ch-4')}>
        <p>A complete CRUD implementation in OData V2 covers GET_ENTITYSET (collection read), GET_ENTITY (single record read), CREATE_ENTITY, UPDATE_ENTITY, and DELETE_ENTITY. Filters arrive in <code>IT_FILTER_SELECT_OPTIONS</code> as a table of ranges. Sort fields arrive in <code>IT_ORDER</code>. Expand navigation names arrive in <code>IT_EXPAND_SELECT</code>.</p>
        <p>CSRF (Cross-Site Request Forgery) protection is mandatory for all state-changing requests (POST, PATCH, PUT, DELETE). The client first fetches the token via <code>GET</code> with header <code>x-csrf-token: Fetch</code>. Subsequent mutating requests must include this token.</p>
        <p>ETags and the <code>If-Match</code> header enable optimistic locking: the server returns an ETag with each GET, and the client must send it back on PATCH/PUT. If the resource was modified between the GET and the update, the server returns 412 Precondition Failed.</p>

        <h3>Filter Processing in GET_ENTITYSET</h3>
        <CodeBlock lang="ABAP" title="Filter Processing in GET_ENTITYSET" tags={['OData']}>{ch4FilterProcessing}</CodeBlock>

        <h3>UPDATE_ENTITY with Optimistic Locking</h3>
        <CodeBlock lang="ABAP" title="UPDATE_ENTITY with Optimistic Locking" tags={['OData']}>{ch4UpdateEntity}</CodeBlock>

        <Callout type="tip" title="Always Implement GET_ENTITY Too">
          Always implement GET_ENTITY in addition to GET_ENTITYSET. Many Fiori apps load individual records via direct key access after navigating from a list — if GET_ENTITY is missing, they'll get a 405 Method Not Allowed.
        </Callout>
      </Chapter>

      {/* ── Chapter 5 ──────────────────────────────────────────── */}
      <Chapter id="ch-5" num="05" title="V4 Differences & Advantages" readTime="20 min" tags={['OData', 'V4']} {...getMarkReadProps('ch-5')}>
        <p>OData V4 is the OASIS-standardized successor, officially published in 2014 and now the foundation for all new SAP services. In the SAP BTP/S4HANA context, the RAP framework generates V4 services automatically from annotated CDS views and behavior definitions — you do not write MPC/DPC classes. The service is exposed as a <strong>Service Binding</strong> of type <code>OData V4 - UI</code> or <code>OData V4 - Web API</code>.</p>
        <p>Key advantages of V4 over V2 include: native <strong>delta queries</strong> (<code>$deltatoken</code>), <strong>lambda operators</strong> (<code>any()</code> and <code>all()</code>) for filtering on collection properties, <strong>$apply</strong> for server-side aggregation, <strong>containment navigation</strong>, and a richer <strong>type system</strong>.</p>

        <h3>Lambda Operators in $filter</h3>
        <CodeBlock lang="HTTP" title="Lambda Operators in $filter" tags={['OData', 'V4']}>{ch5Lambda}</CodeBlock>

        <h3>$apply Aggregation</h3>
        <CodeBlock lang="HTTP" title="$apply Aggregation" tags={['OData', 'V4']}>{ch5Apply}</CodeBlock>

        <h3>Action Import Invocation</h3>
        <CodeBlock lang="HTTP" title="Action Import Invocation" tags={['OData', 'V4']}>{ch5Actions}</CodeBlock>

        <h3>OData V2 vs V4 — Key Differences</h3>
        <CompareTable
          headers={['Aspect', 'V2 Behavior', 'V4 Behavior']}
          rows={[
            ['Response envelope', '{ "d": { "results": [...] } }', '{ "value": [...] }'],
            ['Count in response', '__count in body', '@odata.count in body'],
            ['Navigation links', '__deferred object', '@odata.navigationLink'],
            ['ETags', 'Custom implementation in DPC', 'Framework-managed via @odata.etag'],
            ['Dates', '/Date(1711454400000)/', 'ISO 8601: 2024-03-26T08:00:00Z'],
            ['Null handling', 'Empty strings for null', 'Proper JSON null'],
            ['Collection of primitives', 'Not supported', 'Fully supported'],
            ['Annotations in response', 'Limited SAP extensions', 'Rich @Common, @UI vocabulary'],
            ['SAP generation tool', 'SEGW (transaction)', 'ADT / Eclipse (RAP behavior)'],
            ['Async operations', 'Not standard', 'Prefer via respond-async header'],
          ]}
        />
      </Chapter>

      {/* ── Chapter 6 ──────────────────────────────────────────── */}
      <Chapter id="ch-6" num="06" title="V4 Query Capabilities" readTime="18 min" tags={['OData', 'V4']} {...getMarkReadProps('ch-6')}>
        <p>OData V4 vastly expands querying power compared to V2. The <strong>$filter</strong> system operator now supports the <code>in</code> operator (SQL-style value lists), <code>contains()</code>, <code>startswith()</code>, <code>endswith()</code>, <code>matchesPattern()</code> (regex), and lambda operators for navigating into collections. The <strong>$expand</strong> system query option supports nested inline options.</p>
        <p><strong>$compute</strong> introduces computed properties inline without touching the service definition. <strong>$search</strong> delegates free-text search to the service implementation, which in SAP RAP routes to HANA full-text search or CONTAINS predicates.</p>

        <h3>Complex $filter Expression</h3>
        <CodeBlock lang="HTTP" title="Complex $filter Expression" tags={['OData', 'V4']}>{ch6Filter}</CodeBlock>

        <h3>Nested $expand with Inline Options</h3>
        <CodeBlock lang="HTTP" title="Nested $expand with Inline Options" tags={['OData', 'V4']}>{ch6Expand}</CodeBlock>

        <h3>$apply Transformation Pipeline</h3>
        <CodeBlock lang="HTTP" title="$apply Transformation Pipeline" tags={['OData', 'V4']}>{ch6ApplyPipeline}</CodeBlock>

        <Callout type="tip" title="$apply Pipeline Order Matters">
          The $apply transformation pipeline executes left to right. Put $filter first to reduce the data set before grouping — this pushes the filter to HANA before aggregation, which can dramatically reduce memory and CPU usage for large entity sets.
        </Callout>
      </Chapter>

      {/* ── Chapter 7 ──────────────────────────────────────────── */}
      <Chapter id="ch-7" num="07" title="Batch Requests & Change Sets" readTime="16 min" tags={['OData']} {...getMarkReadProps('ch-7')}>
        <p>The <strong>$batch</strong> endpoint lets you combine multiple OData requests into a single HTTP call, reducing round trips and enabling transactional grouping. In V2, the batch body uses multipart MIME format. In V4, both multipart MIME and a new JSON batch format are supported.</p>
        <p>Within a batch, <strong>change sets</strong> group mutating requests that must all succeed or all fail — they behave like a single database transaction. If any request in a change set fails, all requests in that change set are rolled back.</p>
        <p><strong>Content-ID referencing</strong> lets a later request in the same batch reference the resource created by an earlier request using <code>$&lt;ContentID&gt;</code> in the URL — eliminating the need to know the new entity's key before the batch executes.</p>

        <h3>V2 Multipart Batch Request</h3>
        <CodeBlock lang="HTTP" title="V2 Multipart Batch Request" tags={['OData']}>{ch7V2Batch}</CodeBlock>

        <h3>V4 JSON Batch Request</h3>
        <CodeBlock lang="JSON" title="V4 JSON Batch Request" tags={['OData', 'V4']}>{ch7V4Batch}</CodeBlock>

        <h3>V4 Content-ID Reference</h3>
        <CodeBlock lang="JSON" title="V4 Content-ID Reference" tags={['OData', 'V4']}>{ch7ContentId}</CodeBlock>

        <Callout type="warn" title="Changeset Atomicity Scope">
          A single failed request inside a $batch changeset rolls back ALL requests in that changeset, but NOT requests in other changesets or outside of changesets. Structure your changesets to match your transactional boundaries — don't bundle unrelated mutations into the same changeset.
        </Callout>
      </Chapter>

      {/* ── Chapter 8 ──────────────────────────────────────────── */}
      <Chapter id="ch-8" num="08" title="Error Handling & Response Codes" readTime="15 min" tags={['OData']} {...getMarkReadProps('ch-8')}>
        <p>OData defines a standard error response structure so clients can reliably parse errors from any service. In V2, errors arrive as <code>{'{ "error": { "code": "...", "message": { "lang": "en", "value": "..." } } }'}</code>. In V4, the structure is flatter with a <code>details</code> array for multiple messages.</p>
        <p>In DPC, you raise business exceptions using <code>/IWBEP/CX_MGW_BUSI_EXCEPTION</code> (business logic errors, 4xx) and technical exceptions using <code>/IWBEP/CX_MGW_TECH_EXCEPTION</code> (framework/system errors, 5xx). Use the message container API to attach multiple messages before raising.</p>

        <h3>V2 Error Response Structure</h3>
        <CodeBlock lang="JSON" title="V2 Error Response Structure" tags={['OData']}>{ch8V2Error}</CodeBlock>

        <h3>V4 Error Response Structure</h3>
        <CodeBlock lang="JSON" title="V4 Error Response Structure" tags={['OData', 'V4']}>{ch8V4Error}</CodeBlock>

        <h3>Raising Business Exceptions in DPC</h3>
        <CodeBlock lang="ABAP" title="Raising Business Exceptions in DPC" tags={['OData']}>{ch8RaisingExceptions}</CodeBlock>

        <h3>HTTP Status Code Reference</h3>
        <CompareTable
          headers={['Status', 'Meaning', 'SAP Usage']}
          rows={[
            ['200 OK', 'Success with body', 'GET (entity/collection), PATCH with return, FunctionImport'],
            ['201 Created', 'Resource created', 'POST (CREATE_ENTITY). Location header contains new entity URL.'],
            ['204 No Content', 'Success without body', 'DELETE, PATCH/PUT when no return body needed'],
            ['400 Bad Request', 'Malformed request', 'Invalid query syntax, missing mandatory parameter, business validation'],
            ['401 Unauthorized', 'Authentication required', 'Missing or invalid credentials. SAP returns WWW-Authenticate header.'],
            ['403 Forbidden', 'Authenticated but no access', 'Missing CSRF token, missing authorization object, locked object'],
            ['404 Not Found', 'Entity does not exist', 'GET/PATCH/DELETE on non-existent key'],
            ['409 Conflict', 'State conflict', 'SAP lock (enqueue) conflict, duplicate key on POST'],
            ['412 Precondition Failed', 'ETag mismatch', 'If-Match header does not match current ETag on PATCH/PUT/DELETE'],
            ['422 Unprocessable Entity', 'Business error', 'V4 preferred code for business validation failures'],
            ['500 Internal Server Error', 'Unexpected server fault', 'Uncaught ABAP exception, technical framework error. Check /IWFND/ERROR_LOG.'],
          ]}
        />
      </Chapter>

      {/* ── Chapter 9 ──────────────────────────────────────────── */}
      <Chapter id="ch-9" num="09" title="Service Maintenance (IWFND)" readTime="14 min" tags={['OData']} {...getMarkReadProps('ch-9')}>
        <p>The <strong>/IWFND/</strong> namespace provides the Gateway administration toolset. On the Gateway Hub system, these transactions let you activate services, configure system aliases, read error logs, test calls, and manage metadata caching. Understanding these tools is essential for any SAP OData development or support role.</p>

        <Accordion items={[
          {
            title: 'Service Activation Steps',
            body: (
              <div className="tl-items">
                {[
                  ['1. Open /IWFND/MAINT_SERVICE', 'Transaction on the Gateway Hub system. For S/4HANA embedded gateway, this may run on the same system as the backend.'],
                  ['2. Click "Add Service"', 'Enter the backend System Alias and service technical name. The tool connects to the backend via RFC and retrieves the service metadata.'],
                  ['3. Assign System Alias', 'Select or create a System Alias that points to the backend RFC destination where the DPC class resides.'],
                  ['4. Activate ICF Node', 'The ICF node under /sap/opu/odata/sap/ must be active. Check in SICF — right-click the node and activate if inactive.'],
                  ['5. Verify via $metadata call', 'Test the activated service by calling /$metadata in a browser or /IWFND/GW_CLIENT. A valid EDMX response confirms everything is wired up.'],
                ].map(([title, desc]) => (
                  <div className="tl-item" key={title}>
                    <div className="tl-item-title">{title}</div>
                    <div className="tl-item-desc">{desc}</div>
                  </div>
                ))}
              </div>
            ),
          },
          {
            title: 'System Alias Configuration',
            body: (
              <>
                <p>A <strong>System Alias</strong> maps a logical name (e.g., <code>SAPES6</code>) to a Gateway destination. Each OData service on the Gateway Hub references one System Alias. To configure:</p>
                <ol style={{ paddingLeft: '1.5rem', color: 'var(--text-2)', fontSize: 'var(--text-sm)', lineHeight: '2' }}>
                  <li>Open <strong>/IWFND/MAINT_SERVICE</strong> → Configuration → Connection Settings</li>
                  <li>Create a new alias: enter RFC destination pointing to the ABAP backend</li>
                  <li>Set type to "Backend" for embedded or "RFC" for Hub deployment</li>
                  <li>Test the connection using the built-in ping function</li>
                  <li>Assign the alias to all services that should run on that backend system</li>
                </ol>
                <p>In <strong>S/4HANA Cloud</strong>, system aliases are pre-configured and managed through SAP BTP communication arrangements.</p>
              </>
            ),
          },
          {
            title: 'Error Log Reading Guide',
            body: (
              <>
                <p>Transaction <strong>/IWFND/ERROR_LOG</strong> captures all OData errors at the Gateway layer. Each entry includes the full request URL, HTTP status, transaction ID, and the full ABAP call stack.</p>
                <p><strong>Key columns to check:</strong></p>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-2)', fontSize: 'var(--text-sm)', lineHeight: '2' }}>
                  <li><strong>Service</strong> — identifies which OData service triggered the error</li>
                  <li><strong>Error Category</strong> — Technical (500), Business (4xx), Authorization (401/403)</li>
                  <li><strong>Transaction ID</strong> — match with the client-side error response <code>transactionid</code></li>
                  <li><strong>Time Stamp</strong> — UTC. Correlate with frontend browser network tab timing.</li>
                  <li><strong>Request Path</strong> — full URL with query options; helps reproduce the issue</li>
                </ul>
              </>
            ),
          },
          {
            title: 'GW_CLIENT Usage Tips',
            body: (
              <>
                <p>Transaction <strong>/IWFND/GW_CLIENT</strong> is an HTTP client built into the Gateway system. It lets you issue any OData request without leaving the SAP GUI. Essential for testing during development.</p>
                <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-2)', fontSize: 'var(--text-sm)', lineHeight: '2' }}>
                  <li>Always test <code>/$metadata</code> first — a valid EDMX response confirms the service is registered</li>
                  <li>For POST/PATCH/PUT, first call <code>GET /</code> with <code>x-csrf-token: Fetch</code> header, then copy the token</li>
                  <li>Use "Add URI Option" buttons to construct $filter / $expand / $select without typos</li>
                  <li>Check the "HTTP Response" and "HTTP Log" tabs</li>
                  <li>Use "Execute + Trace" to get a performance trace with timing breakdown per layer</li>
                </ul>
              </>
            ),
          },
          {
            title: 'OAuth2 Configuration Overview',
            body: (
              <>
                <p>SAP Gateway supports OAuth 2.0 for securing OData services. The configuration uses transaction <strong>/IWFND/OAUTH_ADMIN</strong>. The typical flow is the OAuth 2.0 Authorization Code Grant for browser-based Fiori apps.</p>
                <ol style={{ paddingLeft: '1.5rem', color: 'var(--text-2)', fontSize: 'var(--text-sm)', lineHeight: '2' }}>
                  <li>Create an OAuth 2.0 Client in <strong>SOAUTH2</strong> — assign scope(s) matching your OData service technical names</li>
                  <li>Activate the OAuth handler in SICF under <code>/sap/bc/sec/oauth2/</code></li>
                  <li>In <strong>/IWFND/OAUTH_ADMIN</strong>, create a scope entry for each service</li>
                  <li>Assign the scope to your OAuth client in SOAUTH2</li>
                  <li>Configure the Fiori app to use the OAuth token endpoint</li>
                </ol>
                <p>For <strong>SAP BTP</strong> scenarios, OAuth is managed through Communication Arrangements and the SAP Authorization and Trust Management service (xsuaa).</p>
              </>
            ),
          },
        ]} />

        <h3>ICF Node Path Patterns</h3>
        <CodeBlock lang="HTTP" title="ICF Node Path Patterns" tags={['OData']}>{ch9IcfPaths}</CodeBlock>

        <h3>Metadata Cache Invalidation</h3>
        <CodeBlock lang="ABAP" title="Metadata Cache Invalidation" tags={['OData']}>{ch9CacheInvalidation}</CodeBlock>
      </Chapter>

      {/* ── Chapter 10 ──────────────────────────────────────────── */}
      <Chapter id="ch-10" num="10" title="Performance & Caching" readTime="16 min" tags={['OData', 'V4']} {...getMarkReadProps('ch-10')}>
        <p>OData performance optimization operates at multiple layers: the <strong>query layer</strong> (what you ask for), the <strong>transport layer</strong> (how much you transfer), and the <strong>caching layer</strong> (whether you need to fetch at all). Poor query design — unbounded GETs, over-expanded navigations, fetching all properties when only two are needed — is the most common cause of slow Fiori apps.</p>
        <p><strong>Server-side paging</strong> is critical for large entity sets. V2 supports <code>$skiptoken</code> in the response's <code>__next</code> link; the server encodes the last-seen key position so subsequent pages use a keyset (cursor) approach instead of DB-level OFFSET.</p>
        <p><strong>ETags</strong> and <code>If-None-Match</code> enable conditional GET — the client sends the cached ETag, and the server returns 304 Not Modified (no body transfer) if the resource hasn't changed.</p>

        <h3>ETag Conditional GET</h3>
        <CodeBlock lang="HTTP" title="ETag Conditional GET" tags={['OData']}>{ch10EtagConditional}</CodeBlock>

        <h3>Optimistic Locking with If-Match</h3>
        <CodeBlock lang="HTTP" title="Optimistic Locking with If-Match" tags={['OData']}>{ch10OptimisticLock}</CodeBlock>

        <h3>$select Payload Optimization</h3>
        <CodeBlock lang="HTTP" title="$select Payload Optimization" tags={['OData']}>{ch10SelectOpt}</CodeBlock>

        <Callout type="tip" title="Use skiptoken, Not $skip, for Large Sets">
          Implement skiptoken-based server paging for large entity sets. <code>$skip=N</code> requires the DB to count and skip N rows — expensive for large N on HANA with wide tables. Cursor-based skiptoken encodes the last-seen key and uses a WHERE clause (<code>WHERE vbeln &gt; '0000000050'</code>), which leverages the primary key index and runs in constant time regardless of page number.
        </Callout>
      </Chapter>
    </div>
  )
}