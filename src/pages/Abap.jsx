import { useEffect } from 'react'
import { Chapter, CodeBlock, TabWrap, Callout, CompareTable, PageHero } from '../components'
import { useMarkRead } from '../hooks/useMarkRead'

export default function Abap() {
  const { getMarkReadProps } = useMarkRead('abap')

  useEffect(() => {
    document.documentElement.style.setProperty('--module-color', 'var(--gold)')
    return () => {
      document.documentElement.style.removeProperty('--module-color')
    }
  }, [])

  return (
    <div className="content-wrap">
      <PageHero
        eyebrow="Module 01"
        title="ABAP — Basics to Advanced"
        description="Modern ABAP from inline declarations to design patterns. Covers ABAP 7.58 features, object-oriented patterns, performance optimization, and unit testing with CL_ABAP_TESTDOUBLE."
        tags={[
          { label: 'ABAP 7.58', type: 'abap' },
          { label: 'Modern ABAP', type: 'new' },
          { label: 'Performance', type: 'perf' },
        ]}
      />

      {/* CH 1 — Data Types & Variables */}
      <Chapter
        id="ch-1"
        eyebrow="Chapter 01 · ABAP"
        title="Data Types &amp; Variables"
        readTime="12 min read"
        {...getMarkReadProps('ch-1')}
      >
        <p>ABAP has a rich static type system. Elementary types map directly to database field types. Generic types like <code>ANY</code>, <code>DATA</code>, and <code>CLIKE</code> allow flexible method signatures. Since ABAP 7.40, inline declarations with <code>DATA(...)</code> and <code>FINAL(...)</code> eliminate verbose declaration blocks and bring type inference to ABAP.</p>
        <p>The <code>FINAL</code> keyword (ABAP 7.58) declares an immutable binding — the variable cannot be reassigned after initialization. This is equivalent to <code>const</code> in other languages and documents developer intent explicitly. Use it for loop variables, result containers, and any value that should not change.</p>

        <TabWrap tabs={['Elementary Types', 'Inline Declarations', 'CAST & Field Symbols']}>
          <CodeBlock lang="ABAP" title="All elementary types">{`<span class="cmt">-- Numeric types</span>
<span class="kw">DATA</span> <span class="var">lv_int</span>       <span class="kw">TYPE</span> <span class="typ">i</span>.                   <span class="cmt">-- Integer (4 bytes, signed)</span>
<span class="kw">DATA</span> <span class="var">lv_float</span>     <span class="kw">TYPE</span> <span class="typ">f</span>.                   <span class="cmt">-- Floating point (IEEE 754, 8 bytes)</span>
<span class="kw">DATA</span> <span class="var">lv_packed</span>    <span class="kw">TYPE</span> <span class="typ">p</span> <span class="kw">DECIMALS</span> <span class="num">2</span>.         <span class="cmt">-- Packed (BCD) — use for financial</span>
<span class="kw">DATA</span> <span class="var">lv_decfloat</span>  <span class="kw">TYPE</span> <span class="typ">decfloat16</span>.          <span class="cmt">-- IEEE 754 decimal float (modern)</span>

<span class="cmt">-- Character types</span>
<span class="kw">DATA</span> <span class="var">lv_char</span>      <span class="kw">TYPE</span> <span class="typ">c</span> <span class="kw">LENGTH</span> <span class="num">10</span>.         <span class="cmt">-- Fixed-length char (blank-padded)</span>
<span class="kw">DATA</span> <span class="var">lv_numc</span>      <span class="kw">TYPE</span> <span class="typ">n</span> <span class="kw">LENGTH</span> <span class="num">10</span>.         <span class="cmt">-- Numeric text (leading zeros)</span>
<span class="kw">DATA</span> <span class="var">lv_string</span>    <span class="kw">TYPE</span> <span class="typ">string</span>.             <span class="cmt">-- Variable-length string (heap)</span>

<span class="cmt">-- Date / Time</span>
<span class="kw">DATA</span> <span class="var">lv_date</span>      <span class="kw">TYPE</span> <span class="typ">d</span>.                   <span class="cmt">-- Date YYYYMMDD</span>
<span class="kw">DATA</span> <span class="var">lv_time</span>      <span class="kw">TYPE</span> <span class="typ">t</span>.                   <span class="cmt">-- Time HHMMSS</span>
<span class="kw">DATA</span> <span class="var">lv_utclong</span>   <span class="kw">TYPE</span> <span class="typ">utclong</span>.            <span class="cmt">-- UTC timestamp (nanoseconds)</span>

<span class="cmt">-- Binary types</span>
<span class="kw">DATA</span> <span class="var">lv_raw</span>       <span class="kw">TYPE</span> <span class="typ">x</span> <span class="kw">LENGTH</span> <span class="num">16</span>.         <span class="cmt">-- Fixed-length raw bytes</span>
<span class="kw">DATA</span> <span class="var">lv_xstring</span>   <span class="kw">TYPE</span> <span class="typ">xstring</span>.            <span class="cmt">-- Variable-length byte string</span>

<span class="cmt">-- ABAP 7.58: FINAL keyword for immutable binding</span>
<span class="kw">FINAL</span>(<span class="var">lv_order_id</span>) = <span class="str">'0000000001'</span>.           <span class="cmt">-- Cannot be reassigned</span>`}</CodeBlock>

          <CodeBlock lang="ABAP" title="Inline declarations and FINAL">{`<span class="cmt">-- DATA(...) infers type from assignment context</span>
<span class="kw">DATA</span>(<span class="var">lv_count</span>) = <span class="num">0</span>.                          <span class="cmt">-- type i</span>
<span class="kw">DATA</span>(<span class="var">lv_order</span>) = <span class="str">'0000000100'</span>.               <span class="cmt">-- type c length 10</span>

<span class="cmt">-- Inline in SELECT result</span>
<span class="kw">SELECT SINGLE</span> kunnr, netwr, waerk
  <span class="kw">FROM</span> vbak <span class="kw">WHERE</span> vbeln = <span class="var">lv_order</span>
  <span class="kw">INTO</span> @<span class="kw">DATA</span>(<span class="var">ls_order</span>).                      <span class="cmt">-- type inferred from SELECT list</span>

<span class="cmt">-- FINAL: type-inferred immutable binding (ABAP 7.58)</span>
<span class="kw">FINAL</span>(<span class="var">lv_net</span>) = <span class="var">ls_order</span>-netwr.             <span class="cmt">-- netwr type, cannot be changed</span>

<span class="cmt">-- Field symbol: pointer semantics (no copy)</span>
<span class="kw">LOOP AT</span> <span class="var">lt_items</span> <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;item&gt;).
  &lt;item&gt;-netwr = &lt;item&gt;-netwr * <span class="num">1</span>.<span class="num">19</span>.        <span class="cmt">-- modifies original table row in-place</span>
<span class="kw">ENDLOOP</span>.

<span class="cmt">-- Read-only field symbol (ABAP 7.54+): safer for iteration</span>
<span class="kw">LOOP AT</span> <span class="var">lt_items</span> <span class="kw">REFERENCE INTO</span> <span class="kw">DATA</span>(<span class="var">lr_item</span>).
  <span class="cmt">-- lr_item is a reference (REF TO), not a pointer</span>
  <span class="kw">WRITE</span> lr_item-&gt;netwr.
<span class="kw">ENDLOOP</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="CAST operator and type narrowing">{`<span class="cmt">-- CAST for type widening/narrowing (ABAP 7.40 SP8)</span>
<span class="kw">DATA</span> <span class="var">lo_doc</span>    <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_SALES_DOC</span>.
<span class="kw">DATA</span> <span class="var">lo_order</span>  <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_SALES_ORDER</span>.

<span class="cmt">-- Widening: parent ref = child obj (always safe)</span>
<span class="var">lo_doc</span> = <span class="var">lo_order</span>.

<span class="cmt">-- Narrowing: parent ref → child ref (CAST, may raise CX_SY_MOVE_CAST_ERROR)</span>
<span class="kw">TRY</span>.
  <span class="kw">DATA</span>(<span class="var">lo_order2</span>) = <span class="kw">CAST</span> <span class="cls">ZCL_SALES_ORDER</span>( <span class="var">lo_doc</span> ).
<span class="kw">CATCH</span> <span class="cls">cx_sy_move_cast_error</span>.
  <span class="cmt">-- lo_doc does not reference a ZCL_SALES_ORDER instance</span>
<span class="kw">ENDTRY</span>.

<span class="cmt">-- Check before CAST using IS INSTANCE OF</span>
<span class="kw">IF</span> <span class="var">lo_doc</span> <span class="kw">IS INSTANCE OF</span> <span class="cls">ZCL_SALES_ORDER</span>.
  <span class="kw">DATA</span>(<span class="var">lo_safe</span>) = <span class="kw">CAST</span> <span class="cls">ZCL_SALES_ORDER</span>( <span class="var">lo_doc</span> ). <span class="cmt">-- safe</span>
<span class="kw">ENDIF</span>.`}</CodeBlock>
        </TabWrap>

        <Callout type="warn" title="C type for order numbers is intentional">
          <p>Using <code>TYPE c LENGTH 10</code> for Sales Order IDs (VBELN), Material numbers (MATNR), and similar keys is correct — they must sort lexicographically and often have leading zeros. Never convert them to integer for "convenience" — you'll lose leading zeros and break ABAP table keys.</p>
        </Callout>
        <Callout type="tip" title="Prefer FINAL over DATA for non-reassigned variables">
          <p>Use <code>FINAL(var) = ...</code> wherever a variable is set once and never changed. It documents intent, helps the optimizer, and ATC rule ABAP_READABILITY_7 flags unnecessary DATA declarations that are only written once.</p>
        </Callout>
      </Chapter>

      {/* CH 2 — Internal Tables */}
      <Chapter
        id="ch-2"
        eyebrow="Chapter 02 · ABAP"
        title="Internal Tables"
        readTime="16 min read"
        {...getMarkReadProps('ch-2')}
      >
        <p>Internal tables are ABAP's in-memory collections. The three table kinds have different performance characteristics: <strong>STANDARD</strong> tables allow duplicates and use linear search for unsorted access; <strong>SORTED</strong> tables maintain sort order and use binary search; <strong>HASHED</strong> tables use a hash map for O(1) key access but cannot be sorted or accessed by index.</p>
        <p>Modern ABAP (7.40+) provides powerful functional operators: <code>REDUCE</code> for fold/aggregate, <code>FILTER</code> for conditional selection, and <code>CORRESPONDING</code> for structure mapping with <code>MAPPING</code> and <code>EXCEPT</code>. Table expressions (<code>itab[ col = val ]</code>) replace READ TABLE for inline access.</p>

        <CompareTable
          headers={['Kind', 'Key Access', 'Insert', 'Duplicates', 'Best For']}
          rows={[
            ['STANDARD', 'Linear O(n)', 'O(1) append', '<span class="col-yes">Allowed</span>', 'Small tables, sequential processing'],
            ['SORTED', 'Binary O(log n)', 'O(log n)', 'Optional', 'Range reads, sorted output needed'],
            ['HASHED', 'O(1) hash', 'O(1) avg', '<span class="col-no">Never</span>', 'Large lookup tables, dedup collections'],
          ]}
        />

        <TabWrap tabs={['Table Kinds', 'Table Expressions', 'REDUCE / FILTER', 'CORRESPONDING']}>
          <CodeBlock lang="ABAP" title="Standard, Sorted, Hashed table definitions">{`<span class="kw">TYPES</span>:
  <span class="kw">BEGIN OF</span> <span class="typ">ty_order</span>,
    vbeln <span class="kw">TYPE</span> vbeln,
    kunnr <span class="kw">TYPE</span> kunnr,
    netwr <span class="kw">TYPE</span> netwr,
  <span class="kw">END OF</span> <span class="typ">ty_order</span>.

<span class="cmt">-- STANDARD: append-oriented, EMPTY KEY avoids unnecessary key overhead</span>
<span class="kw">DATA</span> <span class="var">lt_std</span>     <span class="kw">TYPE STANDARD TABLE OF</span> <span class="typ">ty_order</span> <span class="kw">WITH EMPTY KEY</span>.

<span class="cmt">-- SORTED: binary search on kunnr, UNIQUE means no two rows same kunnr</span>
<span class="kw">DATA</span> <span class="var">lt_sorted</span>  <span class="kw">TYPE SORTED TABLE OF</span> <span class="typ">ty_order</span>
  <span class="kw">WITH NON-UNIQUE KEY</span> kunnr.

<span class="cmt">-- HASHED: O(1) access by vbeln, UNIQUE key required</span>
<span class="kw">DATA</span> <span class="var">lt_hashed</span>  <span class="kw">TYPE HASHED TABLE OF</span> <span class="typ">ty_order</span>
  <span class="kw">WITH UNIQUE KEY</span> vbeln.

<span class="cmt">-- Adding a secondary key to standard table for multi-key access</span>
<span class="kw">DATA</span> <span class="var">lt_multi</span> <span class="kw">TYPE STANDARD TABLE OF</span> <span class="typ">ty_order</span>
  <span class="kw">WITH NON-UNIQUE SORTED KEY</span> by_customer <span class="kw">COMPONENTS</span> kunnr.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="Table expressions and MODIFY/DELETE">{`<span class="cmt">-- Table expression: access single row by column value</span>
<span class="kw">DATA</span>(<span class="var">ls_order</span>) = <span class="var">lt_hashed</span>[ vbeln = <span class="str">'0000000100'</span> ].
<span class="cmt">-- Throws CX_SY_ITAB_LINE_NOT_FOUND if not found</span>

<span class="cmt">-- Safe access: VALUE #( OPTIONAL )</span>
<span class="kw">DATA</span>(<span class="var">ls_safe</span>) = <span class="kw">VALUE</span> <span class="typ">ty_order</span>( <span class="var">lt_hashed</span>[
  <span class="kw">KEY</span> <span class="kw">PRIMARY_KEY</span> vbeln = <span class="str">'0000000999'</span> ] <span class="kw">OPTIONAL</span> ).
<span class="cmt">-- Returns initial structure if not found (no exception)</span>

<span class="cmt">-- Conditional with DEFAULT</span>
<span class="kw">DATA</span>(<span class="var">lv_net</span>) = <span class="kw">VALUE</span> netwr( <span class="var">lt_hashed</span>[ vbeln = <span class="str">'0000000100'</span> ]-netwr
  <span class="kw">DEFAULT</span> <span class="num">0</span> ).

<span class="cmt">-- MODIFY with table expression (no READ + MODIFY loop)</span>
<span class="var">lt_hashed</span>[ vbeln = <span class="str">'0000000100'</span> ]-netwr = <span class="num">5000</span>.<span class="num">00</span>.

<span class="cmt">-- DELETE with condition (functional, no LOOP needed)</span>
<span class="kw">DELETE</span> <span class="var">lt_std</span> <span class="kw">WHERE</span> netwr &lt; <span class="num">100</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="REDUCE and FILTER functional operators">{`<span class="cmt">-- REDUCE: fold table to a single value (like Array.reduce)</span>
<span class="kw">DATA</span>(<span class="var">lv_total</span>) = <span class="kw">REDUCE</span> netwr(
  <span class="kw">INIT</span> sum = <span class="kw">CONV</span> netwr( <span class="num">0</span> )
  <span class="kw">FOR</span> <span class="var">order</span> <span class="kw">IN</span> <span class="var">lt_std</span>
    <span class="kw">WHERE</span> ( kunnr = <span class="str">'0000001000'</span> )
  <span class="kw">NEXT</span> sum = sum + <span class="var">order</span>-netwr ).

<span class="cmt">-- REDUCE: count matching rows</span>
<span class="kw">DATA</span>(<span class="var">lv_count</span>) = <span class="kw">REDUCE</span> <span class="typ">i</span>(
  <span class="kw">INIT</span> n = <span class="num">0</span>
  <span class="kw">FOR</span> <span class="var">order</span> <span class="kw">IN</span> <span class="var">lt_std</span> <span class="kw">WHERE</span> ( netwr &gt; <span class="num">1000</span> )
  <span class="kw">NEXT</span> n = n + <span class="num">1</span> ).

<span class="cmt">-- FILTER: return a subset table (does not modify original)</span>
<span class="kw">DATA</span>(<span class="var">lt_big_orders</span>) = <span class="kw">FILTER</span> #( <span class="var">lt_sorted</span>
  <span class="kw">WHERE</span> netwr &gt; <span class="num">5000</span> ).

<span class="cmt">-- FILTER with IN operator (ABAP 7.57+)</span>
<span class="kw">DATA</span> <span class="var">lt_cust_keys</span> <span class="kw">TYPE SORTED TABLE OF</span> kunnr <span class="kw">WITH UNIQUE KEY</span> table_line.
<span class="kw">INSERT</span> <span class="str">'0000001000'</span> <span class="kw">INTO TABLE</span> <span class="var">lt_cust_keys</span>.
<span class="kw">INSERT</span> <span class="str">'0000002000'</span> <span class="kw">INTO TABLE</span> <span class="var">lt_cust_keys</span>.
<span class="kw">DATA</span>(<span class="var">lt_filtered</span>) = <span class="kw">FILTER</span> #( <span class="var">lt_std</span>
  <span class="kw">IN</span> <span class="var">lt_cust_keys</span> <span class="kw">WHERE</span> kunnr = table_line ).`}</CodeBlock>

          <CodeBlock lang="ABAP" title="CORRESPONDING with MAPPING and EXCEPT">{`<span class="kw">TYPES</span>:
  <span class="kw">BEGIN OF</span> <span class="typ">ty_src</span>,
    sales_order   <span class="kw">TYPE</span> vbeln,
    customer      <span class="kw">TYPE</span> kunnr,
    net_amount    <span class="kw">TYPE</span> netwr,
    currency      <span class="kw">TYPE</span> waerk,
  <span class="kw">END OF</span> <span class="typ">ty_src</span>,
  <span class="kw">BEGIN OF</span> <span class="typ">ty_dest</span>,
    order_id      <span class="kw">TYPE</span> vbeln,
    sold_to_party <span class="kw">TYPE</span> kunnr,
    net_amount    <span class="kw">TYPE</span> netwr,
    <span class="cmt">-- no currency field</span>
  <span class="kw">END OF</span> <span class="typ">ty_dest</span>.

<span class="kw">DATA</span> <span class="var">ls_src</span>  <span class="kw">TYPE</span> <span class="typ">ty_src</span>.
<span class="kw">DATA</span> <span class="var">ls_dest</span> <span class="kw">TYPE</span> <span class="typ">ty_dest</span>.

<span class="cmt">-- MAPPING: explicit field name mapping (src_field → dest_field)</span>
<span class="var">ls_dest</span> = <span class="kw">CORRESPONDING</span> #( <span class="var">ls_src</span>
  <span class="kw">MAPPING</span>
    order_id      = sales_order
    sold_to_party = customer ).

<span class="cmt">-- EXCEPT: copy all same-name fields EXCEPT listed ones</span>
<span class="var">ls_dest</span> = <span class="kw">CORRESPONDING</span> #( <span class="var">ls_src</span>
  <span class="kw">EXCEPT</span> currency ).   <span class="cmt">-- 'currency' not in dest, skip silently</span>

<span class="cmt">-- For tables: CORRESPONDING with table operator</span>
<span class="kw">DATA</span>(<span class="var">lt_dest</span>) = <span class="kw">CORRESPONDING</span> <span class="kw">STANDARD TABLE OF</span> <span class="typ">ty_dest</span>( <span class="var">lt_src</span>
  <span class="kw">MAPPING</span> order_id = sales_order sold_to_party = customer ).`}</CodeBlock>
        </TabWrap>

        <Callout type="danger" title="FOR ALL ENTRIES with empty driver table">
          <p>If the driver table is empty, FOR ALL ENTRIES returns ALL rows from the database — not zero rows as many developers expect. Always guard with: <code>IF lt_keys IS NOT INITIAL. SELECT ... FOR ALL ENTRIES IN @lt_keys ... ENDIF.</code></p>
        </Callout>
      </Chapter>

      {/* CH 3 — Control Structures */}
      <Chapter
        id="ch-3"
        eyebrow="Chapter 03 · ABAP"
        title="Control Structures"
        readTime="10 min read"
        {...getMarkReadProps('ch-3')}
      >
        <p>Modern ABAP provides inline conditional expressions — <code>SWITCH</code> and <code>COND</code> — that eliminate multi-line IF/CASE blocks where a single value is needed. <code>LOOP AT ... GROUP BY</code> is a powerful pattern for processing groups without manual sorting and key-change detection.</p>

        <TabWrap tabs={['SWITCH / COND', 'LOOP GROUP BY', 'CASE TYPE OF']}>
          <CodeBlock lang="ABAP" title="SWITCH and COND inline conditionals">{`<span class="cmt">-- SWITCH: value-based selection (like CASE returning a value)</span>
<span class="kw">DATA</span>(<span class="var">lv_status_text</span>) = <span class="kw">SWITCH</span> <span class="typ">string</span>( <span class="var">ls_order</span>-auart
  <span class="kw">WHEN</span> <span class="str">'OR'</span>  <span class="kw">THEN</span> <span class="str">'Standard Order'</span>
  <span class="kw">WHEN</span> <span class="str">'RO'</span>  <span class="kw">THEN</span> <span class="str">'Rush Order'</span>
  <span class="kw">WHEN</span> <span class="str">'CR'</span>  <span class="kw">THEN</span> <span class="str">'Credit Memo'</span>
  <span class="kw">ELSE</span>           <span class="str">'Unknown'</span> ).

<span class="cmt">-- COND: boolean conditions (like IF-ELSEIF returning a value)</span>
<span class="kw">DATA</span>(<span class="var">lv_discount</span>) = <span class="kw">COND</span> <span class="typ">p</span>( <span class="kw">DECIMALS</span> <span class="num">2</span>
  <span class="kw">WHEN</span> <span class="var">ls_order</span>-kzazu = <span class="str">'X'</span> <span class="kw">THEN</span> <span class="num">10</span>   <span class="cmt">-- rush: 10%</span>
  <span class="kw">WHEN</span> <span class="var">ls_customer</span>-bonus &gt; <span class="num">5</span>  <span class="kw">THEN</span> <span class="num">5</span>    <span class="cmt">-- loyal: 5%</span>
  <span class="kw">ELSE</span>                               <span class="num">0</span> ).

<span class="cmt">-- Nested SWITCH inside VALUE: build complex structure inline</span>
<span class="kw">DATA</span>(<span class="var">ls_result</span>) = <span class="kw">VALUE</span> <span class="typ">ty_result</span>(
  order_id   = <span class="var">ls_order</span>-vbeln
  criticality = <span class="kw">SWITCH</span> <span class="typ">i</span>( <span class="var">ls_order</span>-faksk
    <span class="kw">WHEN</span> <span class="str">' '</span> <span class="kw">THEN</span> <span class="num">3</span>    <span class="cmt">-- green: no block</span>
    <span class="kw">WHEN</span> <span class="str">'A'</span> <span class="kw">THEN</span> <span class="num">2</span>    <span class="cmt">-- warning: billing block</span>
    <span class="kw">ELSE</span>          <span class="num">1</span> )  <span class="cmt">-- red: credit block</span>
  net_amount = <span class="var">ls_order</span>-netwr ).`}</CodeBlock>

          <CodeBlock lang="ABAP" title="LOOP AT ... GROUP BY">{`<span class="cmt">-- GROUP BY: groups rows sharing same key without explicit sort/detect</span>
<span class="kw">LOOP AT</span> <span class="var">lt_items</span> <span class="kw">INTO</span> <span class="kw">DATA</span>(<span class="var">ls_group</span>)
  <span class="kw">GROUP BY</span> ( customer = <span class="var">ls_group</span>-kunnr  <span class="cmt">-- group key</span>
             count    = <span class="kw">GROUP SIZE</span>        <span class="cmt">-- rows in group</span>
             index    = <span class="kw">GROUP INDEX</span> )     <span class="cmt">-- group sequence number</span>
  <span class="kw">ASCENDING</span>
  <span class="kw">WITHOUT MEMBERS</span>.                        <span class="cmt">-- skip MEMBERS table (faster)</span>

  <span class="kw">DATA</span>(<span class="var">lv_group_total</span>) = <span class="kw">REDUCE</span> netwr(
    <span class="kw">INIT</span> sum = <span class="kw">CONV</span> netwr( <span class="num">0</span> )
    <span class="kw">FOR</span> <span class="var">member</span> <span class="kw">IN</span> <span class="kw">GROUP</span> <span class="var">ls_group</span>
    <span class="kw">NEXT</span> sum = sum + <span class="var">member</span>-netwr ).

  <span class="kw">WRITE</span>: / <span class="str">'Customer:'</span>, <span class="var">ls_group</span>-customer,
           <span class="str">'Orders:'</span>,   <span class="var">ls_group</span>-count,
           <span class="str">'Total:'</span>,    <span class="var">lv_group_total</span>.
<span class="kw">ENDLOOP</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="CASE TYPE OF — runtime type check">{`<span class="kw">DATA</span> <span class="var">lo_doc</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DOCUMENT</span>.  <span class="cmt">-- interface reference</span>

<span class="cmt">-- CASE TYPE OF: polymorphic dispatch without CAST</span>
<span class="kw">CASE TYPE OF</span> <span class="var">lo_doc</span>.
  <span class="kw">WHEN TYPE</span> <span class="cls">ZCL_SALES_ORDER</span> <span class="kw">INTO DATA</span>(<span class="var">lo_order</span>).
    <span class="cmt">-- lo_order is typed as ZCL_SALES_ORDER here</span>
    lo_order-&gt;<span class="meth">confirm</span>( ).
  <span class="kw">WHEN TYPE</span> <span class="cls">ZCL_CREDIT_MEMO</span> <span class="kw">INTO DATA</span>(<span class="var">lo_credit</span>).
    lo_credit-&gt;<span class="meth">post</span>( ).
  <span class="kw">WHEN OTHERS</span>.
    <span class="kw">RAISE EXCEPTION</span> <span class="kw">NEW</span> <span class="cls">cx_sy_move_cast_error</span>( ).
<span class="kw">ENDCASE</span>.`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* CH 4 — Modularization */}
      <Chapter
        id="ch-4"
        eyebrow="Chapter 04 · ABAP"
        title="Modularization"
        readTime="12 min read"
        {...getMarkReadProps('ch-4')}
      >
        <p>Function modules remain the standard for RFC-enabled remote calls and BAPIs. For new development, global ABAP classes are preferred over function groups. Method chaining with a fluent interface reduces temporary variable noise and produces readable, composable code.</p>

        <CodeBlock lang="ABAP" title="Function module with all parameter types" tags={['FM']}>{`<span class="kw">FUNCTION</span> <span class="meth">Z_GET_SALES_ORDER</span>.
<span class="cmt">*"----------------------------------------------------------------------</span>
<span class="cmt">*"*"Local Interface:</span>
<span class="cmt">*"  IMPORTING</span>
<span class="cmt">*"     VALUE(IV_VBELN)  TYPE  VBELN</span>
<span class="cmt">*"     VALUE(IV_LANGU)  TYPE  SPRAS DEFAULT SY-LANGU</span>
<span class="cmt">*"  EXPORTING</span>
<span class="cmt">*"     VALUE(ES_HEADER) TYPE  VBAK</span>
<span class="cmt">*"  CHANGING</span>
<span class="cmt">*"     REFERENCE(CT_ITEMS)  TYPE  VBAP_T</span>
<span class="cmt">*"  TABLES</span>
<span class="cmt">*"     IT_FILTERS STRUCTURE  RSDSSELOPT OPTIONAL</span>
<span class="cmt">*"  EXCEPTIONS</span>
<span class="cmt">*"     NOT_FOUND</span>
<span class="cmt">*"     INVALID_INPUT</span>
<span class="cmt">*"----------------------------------------------------------------------</span>
  <span class="kw">SELECT SINGLE</span> * <span class="kw">FROM</span> vbak <span class="kw">WHERE</span> vbeln = iv_vbeln
    <span class="kw">INTO</span> es_header.
  <span class="kw">IF</span> sy-subrc &lt;&gt; <span class="num">0</span>.
    <span class="kw">RAISE</span> not_found.
  <span class="kw">ENDIF</span>.
  <span class="kw">SELECT</span> * <span class="kw">FROM</span> vbap <span class="kw">WHERE</span> vbeln = iv_vbeln
    <span class="kw">APPENDING TABLE</span> ct_items.
<span class="kw">ENDFUNCTION</span>.`}</CodeBlock>

        <CodeBlock lang="ABAP" title="Fluent method chaining" tags={['OOP']}>{`<span class="kw">CLASS</span> <span class="cls">ZCL_ORDER_BUILDER</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">set_customer</span>  <span class="kw">IMPORTING</span> iv_kunnr <span class="kw">TYPE</span> kunnr
                  <span class="kw">RETURNING VALUE</span>(ro_self) <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_BUILDER</span>,
    <span class="meth">set_org</span>       <span class="kw">IMPORTING</span> iv_vkorg <span class="kw">TYPE</span> vkorg
                  <span class="kw">RETURNING VALUE</span>(ro_self) <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_BUILDER</span>,
    <span class="meth">add_item</span>      <span class="kw">IMPORTING</span> iv_matnr <span class="kw">TYPE</span> matnr iv_qty <span class="kw">TYPE</span> kwmeng
                  <span class="kw">RETURNING VALUE</span>(ro_self) <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_BUILDER</span>,
    <span class="meth">build</span>         <span class="kw">RETURNING VALUE</span>(rs_order) <span class="kw">TYPE</span> ty_order.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Usage: fluent chain reads left-to-right like a sentence</span>
<span class="kw">DATA</span>(<span class="var">ls_order</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_ORDER_BUILDER</span>( )
  -&gt;<span class="meth">set_customer</span>( <span class="str">'0000001000'</span> )
  -&gt;<span class="meth">set_org</span>( <span class="str">'1000'</span> )
  -&gt;<span class="meth">add_item</span>( iv_matnr = <span class="str">'MAT-001'</span> iv_qty = <span class="num">5</span> )
  -&gt;<span class="meth">add_item</span>( iv_matnr = <span class="str">'MAT-002'</span> iv_qty = <span class="num">2</span> )
  -&gt;<span class="meth">build</span>( ).`}</CodeBlock>
      </Chapter>

      {/* CH 5 — Object-Oriented ABAP */}
      <Chapter
        id="ch-5"
        eyebrow="Chapter 05 · ABAP"
        title="Object-Oriented ABAP"
        readTime="20 min read"
        {...getMarkReadProps('ch-5')}
      >
        <p>ABAP's OO model is class-based with single inheritance and multiple interface implementation. Abstract classes define partial implementations; final classes prevent inheritance. Interfaces provide the multiple-inheritance equivalent and are the foundation for testable, mockable code.</p>

        <TabWrap tabs={['Class Hierarchy', 'Events', 'RTTI']}>
          <CodeBlock lang="ABAP" title="Interface + inheritance hierarchy">{`<span class="cmt">-- Interface: the public contract</span>
<span class="kw">INTERFACE</span> <span class="cls">ZIF_DOCUMENT</span> <span class="kw">PUBLIC</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">get_id</span>       <span class="kw">RETURNING VALUE</span>(rv_id)   <span class="kw">TYPE</span> string,
    <span class="meth">get_status</span>   <span class="kw">RETURNING VALUE</span>(rv_status) <span class="kw">TYPE</span> char1,
    <span class="meth">process</span>      <span class="kw">RAISING</span> <span class="cls">ZCX_DOC_ERROR</span>.
<span class="kw">ENDINTERFACE</span>.

<span class="cmt">-- Abstract base class: partial implementation</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_SALES_DOC</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC ABSTRACT</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">ZIF_DOCUMENT</span>.
  <span class="kw">ALIASES</span>:
    <span class="meth">get_id</span>   <span class="kw">FOR</span> <span class="cls">ZIF_DOCUMENT~get_id</span>,
    <span class="meth">process</span> <span class="kw">FOR</span> <span class="cls">ZIF_DOCUMENT~process</span>.
<span class="kw">PROTECTED SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mv_id</span>     <span class="kw">TYPE</span> vbeln.
  <span class="kw">DATA</span> <span class="var">mv_status</span> <span class="kw">TYPE</span> char1.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Concrete subclass</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_SALES_ORDER</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">ZCL_SALES_DOC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">METHODS</span>:
    <span class="meth">constructor</span>  <span class="kw">IMPORTING</span> iv_vbeln <span class="kw">TYPE</span> vbeln,
    <span class="kw">OVERRIDING</span> <span class="cls">ZIF_DOCUMENT~process</span>,
    <span class="meth">confirm</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS</span> <span class="cls">ZCL_SALES_ORDER</span> <span class="kw">IMPLEMENTATION</span>.
  <span class="kw">METHOD</span> <span class="meth">constructor</span>.
    <span class="kw">super</span>-&gt;<span class="meth">constructor</span>( ).  <span class="cmt">-- always call super constructor</span>
    mv_id = iv_vbeln.
  <span class="kw">ENDMETHOD</span>.
  <span class="kw">METHOD</span> <span class="cls">ZIF_DOCUMENT~process</span>.
    <span class="cmt">-- Release to delivery</span>
    mv_status = <span class="str">'P'</span>.
  <span class="kw">ENDMETHOD</span>.
  <span class="kw">METHOD</span> <span class="meth">confirm</span>. mv_status = <span class="str">'C'</span>. <span class="kw">ENDMETHOD</span>.
<span class="kw">ENDCLASS</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="ABAP Events: EVENTS, RAISE EVENT, SET HANDLER">{`<span class="cmt">-- Publisher class: declares and raises the event</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_ORDER_PROCESSOR</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">EVENTS</span>:
    order_accepted
      <span class="kw">EXPORTING VALUE</span>(ev_order_id) <span class="kw">TYPE</span> vbeln,
    order_rejected
      <span class="kw">EXPORTING VALUE</span>(ev_order_id) <span class="kw">TYPE</span> vbeln
               <span class="kw">VALUE</span>(ev_reason)   <span class="kw">TYPE</span> string.
  <span class="kw">METHODS</span>: <span class="meth">accept_order</span> <span class="kw">IMPORTING</span> iv_vbeln <span class="kw">TYPE</span> vbeln.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">accept_order</span>.
  <span class="cmt">-- business logic...</span>
  <span class="kw">RAISE EVENT</span> order_accepted <span class="kw">EXPORTING</span> ev_order_id = iv_vbeln.
<span class="kw">ENDMETHOD</span>.

<span class="cmt">-- Subscriber class: handles the event</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_AUDIT_LOG</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">METHODS</span>: <span class="meth">on_order_accepted</span>
    <span class="kw">FOR EVENT</span> order_accepted <span class="kw">OF</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>
    <span class="kw">IMPORTING</span> ev_order_id.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Wiring the event handler at runtime</span>
<span class="kw">DATA</span>(<span class="var">lo_proc</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>( ).
<span class="kw">DATA</span>(<span class="var">lo_log</span>)  = <span class="kw">NEW</span> <span class="cls">ZCL_AUDIT_LOG</span>( ).
<span class="kw">SET HANDLER</span> <span class="var">lo_log</span>-&gt;<span class="meth">on_order_accepted</span> <span class="kw">FOR</span> <span class="var">lo_proc</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="RTTI — Runtime Type Information">{`<span class="kw">DATA</span> <span class="var">lo_obj</span>  <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_SALES_ORDER</span>.
<span class="kw">DATA</span> <span class="var">lo_any</span>  <span class="kw">TYPE REF TO</span> <span class="typ">object</span>.
<span class="var">lo_any</span> = <span class="var">lo_obj</span>.

<span class="cmt">-- Get class descriptor from object reference</span>
<span class="kw">DATA</span>(<span class="var">lo_cdesc</span>) = <span class="kw">CAST</span> <span class="cls">cl_abap_classdescr</span>(
  <span class="cls">cl_abap_typedescr</span>=&gt;<span class="meth">describe_by_object_ref</span>( <span class="var">lo_any</span> ) ).

<span class="kw">WRITE</span> lo_cdesc-&gt;absolute_name.  <span class="cmt">-- \CLASS=ZCL_SALES_ORDER</span>

<span class="cmt">-- Get all methods of the class at runtime</span>
<span class="kw">DATA</span>(<span class="var">lt_methods</span>) = lo_cdesc-&gt;methods.
<span class="kw">LOOP AT</span> <span class="var">lt_methods</span> <span class="kw">INTO DATA</span>(<span class="var">ls_meth</span>).
  <span class="kw">WRITE</span>: / ls_meth-name, ls_meth-visibility.
<span class="kw">ENDLOOP</span>.

<span class="cmt">-- Get type descriptor for a field</span>
<span class="kw">DATA</span> <span class="var">lv_amount</span> <span class="kw">TYPE</span> netwr.
<span class="kw">DATA</span>(<span class="var">lo_tdesc</span>) = <span class="cls">cl_abap_typedescr</span>=&gt;<span class="meth">describe_by_data</span>( <span class="var">lv_amount</span> ).
<span class="kw">WRITE</span> lo_tdesc-&gt;type_kind.  <span class="cmt">-- 'P' for packed</span>`}</CodeBlock>
        </TabWrap>
      </Chapter>

      {/* CH 6 — Exception Handling */}
      <Chapter
        id="ch-6"
        eyebrow="Chapter 06 · ABAP"
        title="Exception Handling"
        readTime="12 min read"
        {...getMarkReadProps('ch-6')}
      >
        <p>Class-based exceptions supersede classic ABAP exceptions. They use the CX_ROOT hierarchy: <code>CX_STATIC_CHECK</code> for exceptions that callers must handle, <code>CX_DYNAMIC_CHECK</code> for exceptions that may be raised at runtime, and <code>CX_NO_CHECK</code> for system-level exceptions that can propagate anywhere. The <code>CLEANUP</code> block runs regardless of how the TRY block exits — use it for resource cleanup.</p>

        <CodeBlock lang="ABAP" title="Custom exception class + TRY-CATCH-CLEANUP" tags={['Exceptions']}>{`<span class="cmt">-- Custom exception class (static check: callers must declare RAISING)</span>
<span class="kw">CLASS</span> <span class="cls">ZCX_SALES_ERROR</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC</span>
  <span class="kw">INHERITING FROM</span> <span class="cls">cx_static_check</span>
  <span class="kw">FINAL</span> <span class="kw">CREATE PUBLIC</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">if_t100_message</span>.
  <span class="kw">CONSTANTS</span>:
    <span class="kw">BEGIN OF</span> order_not_found,
      msgid <span class="kw">TYPE</span> symsgid  <span class="kw">VALUE</span> <span class="str">'ZSALES'</span>,
      msgno <span class="kw">TYPE</span> symsgno  <span class="kw">VALUE</span> <span class="str">'001'</span>,
      attr1 <span class="kw">TYPE</span> scx_attrname <span class="kw">VALUE</span> <span class="str">'MV_ORDER_ID'</span>,
      attr2 <span class="kw">TYPE</span> scx_attrname <span class="kw">VALUE</span> <span class="str">''</span>,
    <span class="kw">END OF</span> order_not_found.
  <span class="kw">DATA</span> <span class="var">mv_order_id</span> <span class="kw">TYPE</span> vbeln.
  <span class="kw">METHODS</span> <span class="meth">constructor</span>
    <span class="kw">IMPORTING</span>
      textid    <span class="kw">LIKE</span> <span class="cls">if_t100_message</span>~t100key <span class="kw">OPTIONAL</span>
      previous  <span class="kw">LIKE</span> previous                 <span class="kw">OPTIONAL</span>
      iv_order_id <span class="kw">TYPE</span> vbeln                  <span class="kw">OPTIONAL</span>.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Full TRY-CATCH with multiple catches and CLEANUP</span>
<span class="kw">DATA</span>(<span class="var">lo_conn</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_DB_CONN</span>( ).
<span class="kw">TRY</span>.
  lo_conn-&gt;<span class="meth">open</span>( ).

  <span class="kw">DATA</span>(<span class="var">ls_order</span>) = <span class="cls">ZCL_ORDER_DAO</span>=&gt;<span class="meth">read</span>( iv_vbeln = <span class="str">'0000000100'</span> ).
  <span class="var">ls_order</span>-status = <span class="str">'C'</span>.
  <span class="cls">ZCL_ORDER_DAO</span>=&gt;<span class="meth">save</span>( ls_order ).

<span class="kw">CATCH</span> <span class="cls">ZCX_SALES_ERROR</span> <span class="kw">INTO DATA</span>(<span class="var">lx_sales</span>).
  <span class="kw">WRITE</span>: / <span class="str">'Sales error:'</span>, lx_sales-&gt;<span class="meth">get_text</span>( ).
  <span class="cmt">-- RETRY: re-execute the TRY block from the start</span>
  <span class="cmt">-- RAISE EXCEPTION lx_sales. -- re-raise to caller</span>

<span class="kw">CATCH</span> <span class="cls">cx_sy_open_sql_error</span> <span class="kw">INTO DATA</span>(<span class="var">lx_db</span>).
  <span class="kw">WRITE</span>: / <span class="str">'DB error:'</span>, lx_db-&gt;<span class="meth">get_text</span>( ).

<span class="kw">CATCH</span> <span class="cls">cx_root</span> <span class="kw">INTO DATA</span>(<span class="var">lx_any</span>).
  <span class="kw">WRITE</span>: / <span class="str">'Unexpected:'</span>, lx_any-&gt;<span class="meth">get_text</span>( ).

<span class="kw">CLEANUP</span>.
  <span class="cmt">-- Runs whether exception was caught or re-raised</span>
  lo_conn-&gt;<span class="meth">close</span>( ).
<span class="kw">ENDTRY</span>.

<span class="cmt">-- Modern shorthand (ABAP 7.52): RAISE EXCEPTION NEW</span>
<span class="kw">RAISE EXCEPTION</span> <span class="kw">NEW</span> <span class="cls">ZCX_SALES_ERROR</span>(
  textid      = <span class="cls">ZCX_SALES_ERROR</span>=&gt;order_not_found
  iv_order_id = <span class="str">'0000000100'</span> ).`}</CodeBlock>
      </Chapter>

      {/* CH 7 — Modern ABAP SQL */}
      <Chapter
        id="ch-7"
        eyebrow="Chapter 07 · ABAP"
        title="Modern ABAP SQL"
        readTime="16 min read"
        {...getMarkReadProps('ch-7')}
      >
        <p>ABAP SQL (formerly Open SQL) has gained powerful features since ABAP 7.40: inline result declarations, Common Table Expressions (CTEs) with <code>WITH...AS</code>, explicit JOIN syntax, subqueries, and DML operations that accept internal tables. These eliminate the need for many helper loops and temporary structures.</p>

        <TabWrap tabs={['CTE (WITH)', 'FOR ALL ENTRIES', 'DML / UPSERT']}>
          <CodeBlock lang="ABAP" title="Common Table Expression — WITH...AS">{`<span class="cmt">-- CTE: define named subquery, reuse in main SELECT</span>
<span class="kw">WITH</span>
  +<span class="var">open_orders</span> <span class="kw">AS</span> (
    <span class="kw">SELECT</span> vbeln, kunnr, netwr, waerk, vkorg
      <span class="kw">FROM</span> vbak
      <span class="kw">WHERE</span> faksk = <span class="str">' '</span>        <span class="cmt">-- no billing block</span>
        <span class="kw">AND</span>   gbstk &lt;&gt; <span class="str">'C'</span>   <span class="cmt">-- not fully closed</span>
  ),
  +<span class="var">order_totals</span> <span class="kw">AS</span> (
    <span class="kw">SELECT</span> kunnr, vkorg,
           <span class="kw">SUM</span>( netwr ) <span class="kw">AS</span> total_revenue,
           <span class="kw">COUNT</span>( * )   <span class="kw">AS</span> order_count
      <span class="kw">FROM</span> +<span class="var">open_orders</span>                <span class="cmt">-- reference first CTE</span>
      <span class="kw">GROUP BY</span> kunnr, vkorg
  )
<span class="kw">SELECT</span> t~kunnr, k~name1 <span class="kw">AS</span> customer_name,
       t~total_revenue, t~order_count,
       t~vkorg
  <span class="kw">FROM</span> +<span class="var">order_totals</span> <span class="kw">AS</span> t
  <span class="kw">INNER JOIN</span> kna1 <span class="kw">AS</span> k <span class="kw">ON</span> t~kunnr = k~kunnr
  <span class="kw">WHERE</span> t~total_revenue &gt; <span class="num">100000</span>
  <span class="kw">ORDER BY</span> t~total_revenue <span class="kw">DESCENDING</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_top_customers</span>).`}</CodeBlock>

          <CodeBlock lang="ABAP" title="FOR ALL ENTRIES with mandatory empty-check guard">{`<span class="cmt">-- Safe FOR ALL ENTRIES pattern</span>
<span class="kw">SELECT</span> vbeln, kunnr, audat, netwr
  <span class="kw">FROM</span> vbak
  <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_orders</span>).

<span class="cmt">-- MANDATORY GUARD: check driver table before FAE</span>
<span class="kw">IF</span> <span class="var">lt_orders</span> <span class="kw">IS NOT INITIAL</span>.
  <span class="kw">SELECT</span> vbeln, posnr, matnr, kwmeng, netwr
    <span class="kw">FROM</span> vbap
    <span class="kw">FOR ALL ENTRIES IN</span> @<span class="var">lt_orders</span>
    <span class="kw">WHERE</span> vbeln = @<span class="var">lt_orders</span>-vbeln
    <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_items</span>).
<span class="kw">ENDIF</span>.
<span class="cmt">-- If lt_orders were empty, FAE would return ALL vbap rows!</span>

<span class="cmt">-- Better alternative (ABAP 7.55+): subquery with IN</span>
<span class="kw">SELECT</span> vbeln, posnr, matnr, kwmeng, netwr
  <span class="kw">FROM</span> vbap
  <span class="kw">WHERE</span> vbeln <span class="kw">IN</span> ( <span class="kw">SELECT</span> vbeln <span class="kw">FROM</span> vbak <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span> )
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_items2</span>).   <span class="cmt">-- no empty-table issue</span>`}</CodeBlock>

          <CodeBlock lang="ABAP" title="DML with internal tables + UPSERT">{`<span class="cmt">-- INSERT from internal table (modern: no FROM TABLE needed in ABAP 7.54+)</span>
<span class="kw">INSERT</span> zsalesorder <span class="kw">FROM TABLE</span> @<span class="var">lt_new_orders</span>
  <span class="kw">ACCEPTING DUPLICATE KEYS</span>.

<span class="cmt">-- UPDATE specific fields via internal table</span>
<span class="kw">UPDATE</span> zsalesorder
  <span class="kw">SET</span> ( status, last_changed_at ) = ( <span class="str">'C'</span>, @sy-datum )
  <span class="kw">WHERE</span> sales_order <span class="kw">IN</span> @<span class="var">lt_order_ids</span>.

<span class="cmt">-- MODIFY (UPSERT): insert-or-update, key determines which</span>
<span class="kw">MODIFY</span> zsalesorder <span class="kw">FROM TABLE</span> @<span class="var">lt_orders</span>.

<span class="cmt">-- UPSERT statement (ABAP 7.56+, S/4HANA only)</span>
<span class="kw">UPSERT</span> zsalesorder <span class="kw">FROM TABLE</span> @<span class="var">lt_upsert_data</span>.`}</CodeBlock>
        </TabWrap>

        <Callout type="warn" title="Never use SELECT * in production">
          <p>Always specify the field list: <code>SELECT vbeln, kunnr, netwr FROM vbak ...</code>. <code>SELECT *</code> transfers all columns across the network and memory-maps all fields, including those you don't use. On wide tables (VBAK has 200+ columns), this is a significant performance hit. ATC rule DB_SEL_FIELD catches SELECT * usage.</p>
        </Callout>
      </Chapter>

      {/* CH 8 — Performance Optimization */}
      <Chapter
        id="ch-8"
        eyebrow="Chapter 08 · ABAP"
        title="Performance Optimization"
        readTime="14 min read"
        {...getMarkReadProps('ch-8')}
      >
        <p>ABAP performance bottlenecks fall into two categories: database access patterns (N+1 queries, SELECT *) and in-memory processing (linear searches on large tables). Use ST05 (SQL trace) to identify expensive database operations and SM50 (process overview) to catch runaway loops.</p>

        <TabWrap tabs={['❌ N+1 Problem', '✅ JOIN Solution', 'Table Search Patterns']}>
          <CodeBlock lang="ABAP" title="Anti-pattern: SELECT inside LOOP (N+1)">{`<span class="cmt">-- BAD: 1 SELECT per order = N database round-trips</span>
<span class="kw">SELECT</span> vbeln, kunnr <span class="kw">FROM</span> vbak
  <span class="kw">WHERE</span> vkorg = <span class="str">'1000'</span>
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_orders</span>).

<span class="kw">LOOP AT</span> <span class="var">lt_orders</span> <span class="kw">INTO DATA</span>(<span class="var">ls_order</span>).
  <span class="cmt">-- 1 SELECT per loop iteration → if 10,000 orders: 10,000 DB calls!</span>
  <span class="kw">SELECT SINGLE</span> name1 <span class="kw">FROM</span> kna1
    <span class="kw">WHERE</span> kunnr = @<span class="var">ls_order</span>-kunnr
    <span class="kw">INTO</span> @<span class="kw">DATA</span>(<span class="var">lv_name</span>).
  <span class="kw">WRITE</span>: / <span class="var">ls_order</span>-vbeln, <span class="var">lv_name</span>.
<span class="kw">ENDLOOP</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="Best practice: single JOIN, 1 DB round-trip">{`<span class="cmt">-- GOOD: 1 JOIN reads everything needed in one database call</span>
<span class="kw">SELECT</span> h~vbeln, h~kunnr, k~name1 <span class="kw">AS</span> customer_name
  <span class="kw">FROM</span> vbak <span class="kw">AS</span> h
  <span class="kw">INNER JOIN</span> kna1 <span class="kw">AS</span> k <span class="kw">ON</span> h~kunnr = k~kunnr
  <span class="kw">WHERE</span> h~vkorg = <span class="str">'1000'</span>
  <span class="kw">ORDER BY</span> h~vbeln
  <span class="kw">INTO TABLE</span> @<span class="kw">DATA</span>(<span class="var">lt_result</span>).

<span class="kw">LOOP AT</span> <span class="var">lt_result</span> <span class="kw">INTO DATA</span>(<span class="var">ls_row</span>).
  <span class="kw">WRITE</span>: / <span class="var">ls_row</span>-vbeln, <span class="var">ls_row</span>-customer_name.
<span class="kw">ENDLOOP</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="BINARY SEARCH vs HASHED table">{`<span class="cmt">-- Option A: SORTED table + BINARY SEARCH (for already-sorted data)</span>
<span class="kw">DATA</span> <span class="var">lt_sorted_kna1</span> <span class="kw">TYPE SORTED TABLE OF</span> kna1
  <span class="kw">WITH UNIQUE KEY</span> kunnr.
<span class="kw">SELECT</span> * <span class="kw">FROM</span> kna1 <span class="kw">INTO TABLE</span> @<span class="var">lt_sorted_kna1</span>.  <span class="cmt">-- auto-sorted on insert</span>

<span class="kw">READ TABLE</span> <span class="var">lt_sorted_kna1</span> <span class="kw">WITH KEY</span> kunnr = <span class="str">'0000001000'</span>
  <span class="kw">INTO DATA</span>(<span class="var">ls_kna1</span>).     <span class="cmt">-- automatic binary search on SORTED table</span>

<span class="cmt">-- Option B: HASHED table (O(1), best for frequent single-key lookups)</span>
<span class="kw">DATA</span> <span class="var">lt_hash_kna1</span> <span class="kw">TYPE HASHED TABLE OF kna1</span>
  <span class="kw">WITH UNIQUE KEY</span> kunnr.
<span class="kw">SELECT</span> * <span class="kw">FROM</span> kna1 <span class="kw">INTO TABLE</span> @<span class="var">lt_hash_kna1</span>.

<span class="kw">READ TABLE</span> <span class="var">lt_hash_kna1</span> <span class="kw">WITH TABLE KEY</span> kunnr = <span class="str">'0000001000'</span>
  <span class="kw">ASSIGNING FIELD-SYMBOL</span>(&lt;kna1&gt;).  <span class="cmt">-- hash lookup, O(1)</span>`}</CodeBlock>
        </TabWrap>

        <Callout type="tip" title="ST05 — SQL Performance Trace">
          <p>Transaction ST05 (SQL Trace) captures every database statement with duration, rows fetched, and the calling ABAP stack. Activate before running the transaction, deactivate after, then analyze. Look for: (1) statements inside loops (red flag), (2) missing WHERE conditions (full table scans), (3) "Rows fetched" much larger than "Rows used" (over-fetching).</p>
        </Callout>
      </Chapter>

      {/* CH 9 — Design Patterns */}
      <Chapter
        id="ch-9"
        eyebrow="Chapter 09 · ABAP"
        title="Design Patterns in ABAP"
        readTime="14 min read"
        {...getMarkReadProps('ch-9')}
      >
        <p>OO design patterns translate directly to ABAP. The Factory and Strategy patterns are especially valuable: they separate object creation from usage and make business algorithms interchangeable at runtime. Dependency injection — passing dependencies through the constructor — is essential for writing testable code.</p>

        <CodeBlock lang="ABAP" title="Factory + Strategy Pattern" tags={['Design Pattern']}>{`<span class="cmt">-- Strategy interface</span>
<span class="kw">INTERFACE</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span> <span class="kw">PUBLIC</span>.
  <span class="kw">METHODS</span>: <span class="meth">calculate</span>
    <span class="kw">IMPORTING</span> iv_base_price  <span class="kw">TYPE</span> netwr
    <span class="kw">RETURNING VALUE</span>(rv_discount) <span class="kw">TYPE</span> netwr.
<span class="kw">ENDINTERFACE</span>.

<span class="cmt">-- Strategy A: percentage</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_PCTS_DISCOUNT</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
  <span class="kw">METHODS</span> <span class="meth">constructor</span> <span class="kw">IMPORTING</span> iv_pct <span class="kw">TYPE</span> <span class="typ">p</span> <span class="kw">DECIMALS</span> <span class="num">2</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mv_pct</span> <span class="kw">TYPE</span> <span class="typ">p</span> <span class="kw">DECIMALS</span> <span class="num">2</span>.
<span class="kw">ENDCLASS</span>.
<span class="kw">METHOD</span> <span class="cls">ZIF_DISCOUNT_STRATEGY~calculate</span>.
  rv_discount = iv_base_price * <span class="var">mv_pct</span> / <span class="num">100</span>.
<span class="kw">ENDMETHOD</span>.

<span class="cmt">-- Strategy B: fixed amount</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_FIXED_DISCOUNT</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">INTERFACES</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
  <span class="kw">METHODS</span> <span class="meth">constructor</span> <span class="kw">IMPORTING</span> iv_amount <span class="kw">TYPE</span> netwr.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mv_amount</span> <span class="kw">TYPE</span> netwr.
<span class="kw">ENDCLASS</span>.

<span class="cmt">-- Factory: creates the right strategy based on customer tier</span>
<span class="kw">CLASS</span> <span class="cls">ZCL_DISCOUNT_FACTORY</span> <span class="kw">DEFINITION</span> <span class="kw">PUBLIC FINAL</span>.
<span class="kw">PUBLIC SECTION</span>.
  <span class="kw">CLASS-METHODS</span> <span class="meth">create</span>
    <span class="kw">IMPORTING</span> iv_customer_tier <span class="kw">TYPE</span> char1
    <span class="kw">RETURNING VALUE</span>(ro_strategy) <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">CLASS-METHOD</span> <span class="meth">create</span>.
  ro_strategy = <span class="kw">SWITCH</span> <span class="typ">object</span>( iv_customer_tier
    <span class="kw">WHEN</span> <span class="str">'A'</span> <span class="kw">THEN</span> <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>( <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">15</span> ) )
    <span class="kw">WHEN</span> <span class="str">'B'</span> <span class="kw">THEN</span> <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>( <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">5</span>  ) )
    <span class="kw">ELSE</span>           <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>( <span class="kw">NEW</span> <span class="cls">ZCL_FIXED_DISCOUNT</span>( <span class="num">0</span>  ) ) ).
<span class="kw">ENDMETHOD</span>.

<span class="cmt">-- Usage: inject strategy via constructor (Dependency Injection)</span>
<span class="kw">DATA</span>(<span class="var">lo_strategy</span>) = <span class="cls">ZCL_DISCOUNT_FACTORY</span>=&gt;<span class="meth">create</span>( <span class="str">'A'</span> ).
<span class="kw">DATA</span>(<span class="var">lv_discount</span>)  = lo_strategy-&gt;<span class="meth">calculate</span>( <span class="num">1000</span> ).  <span class="cmt">-- 150</span>`}</CodeBlock>
      </Chapter>

      {/* CH 10 — ABAP Unit Testing */}
      <Chapter
        id="ch-10"
        eyebrow="Chapter 10 · ABAP"
        title="ABAP Unit Testing"
        readTime="16 min read"
        {...getMarkReadProps('ch-10')}
      >
        <p>ABAP Unit tests live in the same development package as production code, defined in local test classes with the <code>FOR TESTING</code> addition. The <code>CL_ABAP_TESTDOUBLE</code> framework generates test doubles for interfaces at runtime — no hand-written mock classes needed. This enables full isolation of the unit under test from database and external system calls.</p>

        <TabWrap tabs={['Test Class Structure', 'Test Double / Mock', 'Full Example']}>
          <CodeBlock lang="ABAP" title="Test class anatomy">{`<span class="cmt">-- Test class: local to the program, not transported separately</span>
<span class="kw">CLASS</span> <span class="cls">lcl_discount_test</span> <span class="kw">DEFINITION FINAL FOR TESTING</span>
  <span class="kw">RISK LEVEL</span>   <span class="var">HARMLESS</span>     <span class="cmt">-- HARMLESS | DANGEROUS | CRITICAL</span>
  <span class="kw">DURATION</span>     <span class="var">SHORT</span>.       <span class="cmt">-- SHORT | MEDIUM | LONG</span>
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mo_factory</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_DISCOUNT_FACTORY</span>.
  <span class="kw">DATA</span> <span class="var">mo_strategy</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.

  <span class="kw">METHODS</span>:
    <span class="meth">setup</span>,                                   <span class="cmt">-- runs before each test method</span>
    <span class="meth">teardown</span>,                                <span class="cmt">-- runs after each test method</span>
    <span class="meth">test_tier_a_discount</span>   <span class="kw">FOR TESTING</span>,
    <span class="meth">test_tier_b_discount</span>   <span class="kw">FOR TESTING</span>,
    <span class="meth">test_no_discount</span>       <span class="kw">FOR TESTING</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">setup</span>.
  <span class="var">mo_factory</span> = <span class="kw">NEW</span> <span class="cls">ZCL_DISCOUNT_FACTORY</span>( ).
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">teardown</span>.
  <span class="kw">CLEAR</span>: <span class="var">mo_factory</span>, <span class="var">mo_strategy</span>.
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_tier_a_discount</span>.
  <span class="var">mo_strategy</span> = <span class="cls">ZCL_DISCOUNT_FACTORY</span>=&gt;<span class="meth">create</span>( <span class="str">'A'</span> ).
  <span class="kw">DATA</span>(<span class="var">lv_disc</span>) = <span class="var">mo_strategy</span>-&gt;<span class="meth">calculate</span>( <span class="num">1000</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = <span class="var">lv_disc</span>   exp = <span class="num">150</span>
    msg = <span class="str">'Tier A should give 15% discount on 1000'</span> ).
<span class="kw">ENDMETHOD</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="CL_ABAP_TESTDOUBLE framework">{`<span class="cmt">-- CL_ABAP_TESTDOUBLE creates a mock for any interface at runtime</span>
<span class="kw">CLASS</span> <span class="cls">lcl_processor_test</span> <span class="kw">DEFINITION FINAL FOR TESTING</span>
  <span class="kw">RISK LEVEL HARMLESS DURATION SHORT</span>.
<span class="kw">PRIVATE SECTION</span>.
  <span class="kw">DATA</span> <span class="var">mo_discount_mock</span> <span class="kw">TYPE REF TO</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>.
  <span class="kw">DATA</span> <span class="var">mo_processor</span>    <span class="kw">TYPE REF TO</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>.
  <span class="kw">METHODS</span>: <span class="meth">setup</span>, <span class="meth">test_process_applies_discount</span> <span class="kw">FOR TESTING</span>.
<span class="kw">ENDCLASS</span>.

<span class="kw">METHOD</span> <span class="meth">setup</span>.
  <span class="cmt">-- Create mock for the discount interface</span>
  <span class="var">mo_discount_mock</span> = <span class="kw">CAST</span> <span class="cls">ZIF_DISCOUNT_STRATEGY</span>(
    <span class="cls">cl_abap_testdouble</span>=&gt;<span class="meth">create</span>( <span class="str">'ZIF_DISCOUNT_STRATEGY'</span> ) ).

  <span class="cmt">-- Configure mock: when calculate(1000) is called, return 100</span>
  <span class="cls">cl_abap_testdouble</span>=&gt;<span class="meth">configure_call</span>( <span class="var">mo_discount_mock</span> )
    -&gt;<span class="meth">returning</span>( <span class="kw">VALUE</span> netwr( <span class="num">100</span> ) ).
  <span class="var">mo_discount_mock</span>-&gt;<span class="meth">calculate</span>( <span class="num">1000</span> ).   <span class="cmt">-- "record" the configured call</span>

  <span class="cmt">-- Inject mock into the class under test (constructor injection)</span>
  <span class="var">mo_processor</span> = <span class="kw">NEW</span> <span class="cls">ZCL_ORDER_PROCESSOR</span>( io_discount = <span class="var">mo_discount_mock</span> ).
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_process_applies_discount</span>.
  <span class="kw">DATA</span>(<span class="var">lv_final</span>) = <span class="var">mo_processor</span>-&gt;<span class="meth">apply_discount</span>( <span class="num">1000</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = <span class="var">lv_final</span>   exp = <span class="num">900</span>    <span class="cmt">-- 1000 - 100 discount</span>
    msg = <span class="str">'Processor should subtract mock discount'</span> ).
  <span class="cmt">-- Verify mock was actually called</span>
  <span class="cls">cl_abap_testdouble</span>=&gt;<span class="meth">verify_expectations</span>( <span class="var">mo_discount_mock</span> ).
<span class="kw">ENDMETHOD</span>.`}</CodeBlock>

          <CodeBlock lang="ABAP" title="Full test class with assert helpers">{`<span class="kw">METHOD</span> <span class="meth">test_calculate_no_discount</span>.
  <span class="kw">DATA</span>(<span class="var">lo_fixed</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_FIXED_DISCOUNT</span>( <span class="num">0</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = lo_fixed-&gt;<span class="meth">calculate</span>( <span class="num">500</span> )
    exp = <span class="num">0</span> ).
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_exception_on_neg_price</span>.
  <span class="kw">TRY</span>.
    <span class="kw">DATA</span>(<span class="var">lo_p</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">10</span> ).
    lo_p-&gt;<span class="meth">calculate</span>( -<span class="num">100</span> ).           <span class="cmt">-- should raise exception</span>
    <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">fail</span>(
      msg = <span class="str">'Expected ZCX_SALES_ERROR but none raised'</span> ).
  <span class="kw">CATCH</span> <span class="cls">ZCX_SALES_ERROR</span>.
    <span class="cmt">-- expected — test passes</span>
  <span class="kw">ENDTRY</span>.
<span class="kw">ENDMETHOD</span>.

<span class="kw">METHOD</span> <span class="meth">test_table_result</span>.
  <span class="kw">DATA</span> <span class="var">lt_prices</span> <span class="kw">TYPE STANDARD TABLE OF</span> netwr <span class="kw">WITH EMPTY KEY</span>.
  <span class="var">lt_prices</span> = <span class="kw">VALUE</span> #( ( <span class="num">100</span> ) ( <span class="num">200</span> ) ( <span class="num">300</span> ) ).
  <span class="kw">DATA</span>(<span class="var">lo_strat</span>) = <span class="kw">NEW</span> <span class="cls">ZCL_PCTS_DISCOUNT</span>( <span class="num">10</span> ).
  <span class="kw">DATA</span>(<span class="var">lt_disc</span>) = <span class="kw">VALUE</span> #(
    <span class="kw">FOR</span> p <span class="kw">IN</span> <span class="var">lt_prices</span> ( lo_strat-&gt;<span class="meth">calculate</span>( p ) ) ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = lt_disc[ <span class="num">1</span> ]  exp = <span class="num">10</span> ).
  <span class="cls">cl_abap_unit_assert</span>=&gt;<span class="meth">assert_equals</span>(
    act = lt_disc[ <span class="num">3</span> ]  exp = <span class="num">30</span> ).
<span class="kw">ENDMETHOD</span>.`}</CodeBlock>
        </TabWrap>

        <Callout type="tip" title="RISK LEVEL and DURATION">
          <p>Use <code>RISK LEVEL HARMLESS</code> for pure unit tests with no DB modifications. <code>RISK LEVEL DANGEROUS</code> for tests that create DB content. <code>DURATION SHORT</code> for tests under 1 second — ATC enforces this limit and fails the test if exceeded. Keep each test method focused: one behavior, one assertion.</p>
        </Callout>
      </Chapter>
    </div>
  )
}
