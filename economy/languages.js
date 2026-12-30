(()=>{const s=document.createElement('script');s.src=new URL('../watermark.js',document.currentScript.src);document.head.append(s)})();
/* English revision texts and quiz equivalents in original point and QBANK order. */
(function installLanguages({notes,questions,heads,titles,pars,gloss}) {
  const $ = s => document.querySelector(s);
  const key = 'pe.v3.economy.language';
  const index = new Map(QBANK.map((q,i)=>[q,i]));
  const style = document.createElement('style');
  style.textContent = `
    html[data-econ="hi"] .econ-en,html[data-econ="en"] .econ-hi{display:none!important}
    .econ-hi,.econ-en{display:block;overflow-wrap:anywhere}
    html[data-econ="both"] .econ-hi+.econ-en{margin-top:.45em;line-height:1.55;font-size:.96em}
    html[data-econ="both"] tbody td:nth-child(3)>.econ-en{padding-top:.55em;border-top:1px solid #8498a966}
    .econ-setting{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:12px 0 0;font-size:15px;font-weight:600}
    .econ-setting select{font:inherit;color:#142c48;background:#f6fbff;border:1px solid #a7bacd;min-height:44px;max-width:100%;border-radius:10px;padding:6px 12px}
    #quizPanel #qbody :is(pre,.opt){white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6}
    @media print{.econ-setting{display:none}}
  `;
  document.head.append(style);
  const controls = [$('.hero'),$('.quizhero')].map((parent,i)=>{
    const label=document.createElement('label');
    label.className='econ-setting';
    label.textContent='Language / भाषा';
    const select=document.createElement('select');
    select.id=i?'quizLanguage':'notesLanguage';
    for(const [id,name] of [['both','हिन्दी + English'],['hi','हिन्दी'],['en','English']]) select.add(new Option(name,id));
    label.append(select);
    parent.append(label);
    select.onchange=()=>apply(select.value,true);
    return select;
  });
  const norm = node => node.textContent.trim().replace(/\s+/g,' ');
  function pair(node,en,hi) {
    if (!node || !en || norm(node)===en && !hi) return;
    const a=document.createElement('span'), b=document.createElement('span');
    a.className='econ-hi';a.lang='hi';
    b.className='econ-en';b.lang='en';
    if(hi) a.textContent=hi;
    else a.append(...node.childNodes);
    b.textContent=en;
    node.replaceChildren(a,b);
  }
  pair($('.hero h1'),'Indian Economy');
  document.querySelectorAll('main p, main summary').forEach(n=>pair(n,pars[norm(n)]));
  titles.forEach((title,i)=>{
    const name=(i?String(i).padStart(2,'0')+' ':'')+title;
    pair($('#ch'+i+' strong'),name);
    pair($('aside a[href="#ch'+i+'"]'),name);
    if(i)pair($('.chapter-index tbody tr:nth-child('+i+') td:nth-child(2)'),title);
  });
  const headers={'क्र.':'No.','मुख्य बात और उदाहरण':'Key point and example','अध्याय':'Chapter','विषय':'Topic','क्रमांक':'Points'};
  document.querySelectorAll('main th strong').forEach(n=>pair(n,headers[norm(n)]));
  document.querySelectorAll('input[data-point]').forEach(input=>{
    const i=Number(input.dataset.point)-1, cells=input.closest('tr').cells;
    pair(cells[1].querySelector('strong')||cells[1],heads[i],gloss[heads[i]]);
    pair(cells[2],notes[i]);
  });
  let language;
  const combine=(h,e)=>language==='hi'||h===e?h:language==='en'?e:h+'\n'+e;
  window.economyView=q=>{
    const data=questions[index.get(q)];
    if(!data)return q;
    const [question,options,answer]=data;
    const hiQ=q.q.split('\n').map(t=>t.replace(/^([ABC]\. )(.+)$/,(_,p,s)=>p+(gloss[s]||s))).join('\n');
    const hiO=q.o.map(o=>gloss[o]||o);
    const explanation=q.e.replace(/^सही उत्तर — .*/, 'सही उत्तर — '+hiO[q.a]);
    return {...q,q:combine(hiQ,question),o:hiO.map((t,i)=>combine(t,options[i])),e:combine(explanation,answer)};
  };
  function apply(value,save){
    language=['hi','en'].includes(value)?value:'both';
    document.documentElement.dataset.econ=language;
    document.documentElement.lang=language==='en'?'en':'hi';
    controls.forEach(n=>n.value=language);
    for(const item of $('#qchapter').options){
      const i=Number(item.value);
      item.textContent=combine(i?QCH[i]:'सभी अध्याय',i?String(i).padStart(2,'0')+' '+titles[i]:'All chapters').replace(/\n/g,' · ');
    }
    if(save)try{localStorage.setItem(key,language)}catch{}
    document.dispatchEvent(new Event('economyLanguage'));
  }
  let saved;
  try{saved=localStorage.getItem(key)}catch{}
  apply(saved,false);
}
)({
 "notes": [
  "Scarce resources have alternative uses. Opportunity cost is the value of the best alternative forgone.",
  "An economy organises production, distribution and consumption. Economics studies the choices involved.",
  "Microeconomics studies individuals, households, firms and markets. How would Tata Motors price a car?",
  "Macroeconomics studies GDP, prices, employment and aggregate demand. RBI policy can affect both the economy and your loan instalments.",
  "The official title is the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel.",
  "Private ownership, competition, demand and supply guide prices. Related concepts include Adam Smith’s invisible hand and laissez-faire.",
  "The state sets production targets and allocates resources, as in the former USSR. Trade investigations use “non-market” in a separate legal sense.",
  "India combines public and private enterprise. The Industrial Policy Resolution of 1948 defined their roles.",
  "Growing cotton and mining are primary activities. Making cloth and construction are secondary activities.",
  "Transport, banking, teaching and retail are tertiary. IT, analytics and research are quaternary. Senior policymaking is quinary.",
  "Distinguish physical products from services. End use determines classification. Flour is final for a household but intermediate for a bakery.",
  "Other things equal, a higher price generally reduces quantity demanded.",
  "When a staple becomes dearer, a poor household may give up costlier foods and buy more of the staple. Only some inferior goods behave this way.",
  "A higher price can signal prestige and increase demand for a luxury good.",
  "Ragnar Frisch and Jan Tinbergen shared the first economics prize in 1969. Frisch also helped establish the terms microeconomics and macroeconomics.",
  "Division of labour and specialisation are central to The Wealth of Nations (1776). Specialisation can raise productivity.",
  "For Bihar, compare sectoral shares of output and employment with productivity. Discuss Gati Shakti and the National Logistics Policy for logistics.",
  "GDP measures final goods and services produced within an economic territory during a period. Adding intermediate inputs again double-counts them.",
  "At each stage, GVA equals output less intermediate consumption. GDP at market prices equals total GVA at basic prices plus product taxes less product subsidies.",
  "Add employee compensation, operating surplus and mixed income. Adjust for relevant net taxes to obtain market prices.",
  "GDP = C + I + G + X − M. Add private consumption, gross investment, government purchases and exports. Deduct imports to exclude foreign production.",
  "Sum current prices times current quantities. Higher prices alone can raise nominal GDP even when output is unchanged.",
  "Sum base-year prices times current quantities. Constant prices allow comparisons of real output growth across years.",
  "GDP deflator = nominal GDP ÷ real GDP × 100. With 120 and 100, it is 120. Annual inflation also requires the previous year’s index.",
  "Traditionally, GDP at factor cost = market-price GDP − indirect taxes + subsidies. Basic prices and factor cost are distinct.",
  "Purchasing power parity adjusts for local buying power. PPP rankings can differ from rankings at market exchange rates.",
  "GNP = GDP + net factor income from abroad. Subtract domestic factor income of non-residents from foreign factor income of residents. Residence matters here.",
  "Wear on machines and buildings consumes fixed capital. NDP = GDP − depreciation. NNP = GNP − depreciation.",
  "The traditional exam definition is NNP at factor cost. Per capita income = national income ÷ population. An average conceals inequality.",
  "A common test is two consecutive quarterly declines in seasonally adjusted real GDP. The Indian FY 2020–21 example uses year-on-year declines.",
  "Informal activity, barter and hidden transactions are hard to measure. Most unpaid household care is excluded. Also consider health, education, inequality and the environment.",
  "The National Statistical Office under MoSPI compiles national accounts. The 2019 reorganisation integrated CSO and NSSO.",
  "The cited 2026 MoSPI release shifts the GDP base from 2011–12 to 2022–23. Avoid comparing raw levels across different bases.",
  "Pension transfers create no current output. A used car’s resale price is excluded, but the dealer’s current commission counts.",
  "Unsold current output counts as inventory investment. Selling it next year reduces inventory, avoiding double counting.",
  "Wheat ₹40, flour ₹65, bread ₹100. Value added is ₹40 + ₹25 + ₹35 = ₹100. Adding all sales gives an inflated ₹205.",
  "A sustained increase in the general price level reduces purchasing power. Higher prices for essentials hit low-income families especially hard.",
  "Demand outpaces capacity, for example when easy credit boosts spending. NAIRU is the unemployment rate consistent with non-accelerating inflation.",
  "More expensive fuel, wages or inputs raise production costs. A weaker rupee or dearer imported crude can transmit inflation from abroad.",
  "Storage, road and freight bottlenecks restrict supply. Bharatmala, freight corridors, Gati Shakti and logistics reforms can ease them.",
  "Interest rates affect demand. Stock measures address hoarding, while competition enforcement addresses cartels.",
  "The notes classify creeping inflation up to about 3%, walking at 3–10% and runaway at 10–30%. These ranges vary. A 30% annual rate alone does not establish hyperinflation.",
  "Deflation is a falling general price level. Reflation uses policy to revive weak demand, prices and output.",
  "Inflation and unemployment can move inversely in the short run. Stagflation combines slow growth, high unemployment and high inflation.",
  "At the same price, a smaller quantity means shrinkflation and lower quality means skimpflation. Sharp price rises confined to selected goods indicate skewflation.",
  "The Office of the Economic Adviser, DPIIT, tracks wholesale goods, excluding services. The 2011–12 basket had 697 items — 117 primary, 16 fuel and power, 564 manufactured.",
  "The revised WPI basket appeared in 2017. The Ramesh Chand group worked on rebasing. Splicing links old and new series.",
  "NSO’s earlier rural, urban and weighted combined retail indices used 2012. The Labour Bureau’s industrial workers’ CPI uses 2016.",
  "The six groups were food and beverages, pan/tobacco/intoxicants, clothing and footwear, housing, fuel and light, and miscellaneous. Headline covers all groups. Core usually excludes food and fuel.",
  "As income rises, food’s budget share falls (Engel). Diets diversify as the share of starchy staples falls (Bennett).",
  "The cited MoSPI update uses 2024 = 100 from January 2026. The old 2012 weights cannot be carried over.",
  "The cited revised DPIIT WPI uses 2022–23 and 957 items, compared with 697 under the 2011–12 base.",
  "Output PPI tracks prices received by producers. Input PPI tracks purchase costs. The notes describe a trial manufacturing input index in 2026.",
  "Inflation = (new index − old index) ÷ old index × 100. Within one series, 125 to 135 is 10 points or 8%.",
  "Price stability is pursued with growth in mind. Credit also affects employment and exchange rates. The lecture gives a 4% CPI target with a 2–6% band.",
  "The Technical Advisory Committee advised the Governor, who decided. The Urjit Patel Committee proposed CPI targeting. The statutory MPC began in 2016.",
  "The RBI and central government each supply three members. The Governor chairs the MPC and breaks ties. Decisions follow a majority vote.",
  "A dovish stance eases borrowing to support demand. A hawkish stance tightens credit to curb inflation. Neutral leaves both directions open.",
  "Net demand and time liabilities form the reserve base. Demand deposits are payable on request. Time deposits have agreed maturities.",
  "Banks hold cash with the RBI equal to NDTL × CRR (%) ÷ 100. Raising CRR reduces funds available for lending.",
  "Banks hold eligible liquid assets such as cash, gold and approved securities equal to NDTL × SLR (%) ÷ 100.",
  "Incremental CRR applies to the rise in NDTL over a specified period. It can temporarily absorb a liquidity surge.",
  "The RBI lends against eligible securities. Overnight and term repos differ in maturity. A rate rise can increase funding costs.",
  "Both absorb surplus funds. Reverse repo uses collateral. The Standing Deposit Facility is uncollateralised and forms the corridor floor.",
  "The Marginal Standing Facility provides emergency overnight funds against permitted SLR securities within limits. It sets the corridor ceiling.",
  "Outright purchases and sales of government securities change liquidity. NDS-OM matches trading orders. e-Kuber is the RBI’s core banking system.",
  "Moral suasion persuades, direct action enforces, and rationing caps credit. A higher margin reduces the loan against the same collateral.",
  "Milton Friedman’s helicopter drop illustrates direct money injection. Negative rates charge banks on some central-bank balances. Japan is a historical example.",
  "Introduced in 2000, the Liquidity Adjustment Facility helps keep overnight market rates near the policy repo rate.",
  "A repo increase can raise marginal funding and lending rates, slowing credit demand and spending after a lag.",
  "Loan limit = collateral × (1 − margin fraction). On ₹1 lakh, 20% allows ₹80,000 and 30% allows ₹70,000. This is selective credit control.",
  "The law requires at least four meetings annually. Six is the usual schedule.",
  "Money markets meet working-capital and short-term liquidity needs. Banks, the RBI, financial institutions and eligible firms use secured and unsecured transactions.",
  "The Centre’s 91-, 182- and 364-day zero-coupon bills are issued at a discount and redeemed at face value.",
  "Used in India since 2010 for temporary government cash gaps, these bills mature in under 91 days. States borrow through State Development Loans.",
  "A certificate of deposit is negotiable. Commercial paper is unsecured short-term debt. The notes give seven days to one year for bank CDs and CP.",
  "Following the Vaghul Committee, the Discount and Finance House of India was established in 1988 to improve liquidity and secondary trading.",
  "Dated government securities have fixed maturities. Coupon bonds pay periodic interest. Zero-coupon returns come from the issue–redemption price difference.",
  "Debentures are company debt. They may be fully, partly or non-convertible. Creditors and shareholders have different claims.",
  "Equity generally carries voting rights and variable dividends. Preference shares have priority for dividends and capital repayment but may have restricted votes.",
  "An IPO is the first public offer. An FPO is a subsequent offer by a listed firm. Rights issues are proportional offers to existing holders. IPO examples include LIC (2022) and Hyundai Motor India (2024).",
  "Underwriters take the agreed unsubscribed portion. A greenshoe may allow up to 15% overallotment to stabilise prices after listing.",
  "Investors trade existing securities. Demat accounts hold them electronically. Retail Direct Gilt accounts give individuals access to government securities.",
  "Amsterdam (1602) is an early example. BSE (1875) has the Sensex, NSE (1992) the Nifty 50, and India INX (2017) operates in GIFT City.",
  "Market capitalisation = price per share × outstanding shares. Blue chips are established firms. Bulls expect rises and bears declines. Insider and circular trading damage market integrity.",
  "T is trade day. T+1 settles the next business day, optional T+0 the same day. The general 25% public shareholding norm has exceptions.",
  "A ₹100 bill bought at ₹96 earns ₹4. Return = (face value − issue price) ÷ issue price × 100 ≈ 4.17%.",
  "For equal maturities, lower ratings usually require higher yields. Even government bonds carry interest-rate risk.",
  "Established in 1988, SEBI gained statutory powers in 1992 to regulate markets, disclosures and investor protection.",
  "Check the draft prospectus for operations, financials, risks and use of proceeds. SEBI review guarantees no return.",
  "Sensex tracks 30 stocks and Nifty 50 tracks 50. Individual shares may move differently.",
  "An AMC invests pooled funds. SEBI regulates mutual funds. ULIPs combine life cover with market-linked investments.",
  "ADRs access US capital, GDRs international markets and IDRs Indian capital for foreign companies.",
  "RBI oversees banks and money markets, SEBI securities and investor protection, IRDAI insurance.",
  "Bank of Hindustan (1770), Calcutta (1806, renamed Bengal in 1809), Bombay (1840) and Madras (1843).",
  "The three Presidency Banks formed Imperial Bank in 1921, which became SBI in 1955.",
  "India nationalised 14 banks in July 1969 and six in April 1980 to expand rural and priority lending. The lecture counts 12 public banks after mergers.",
  "Hilton Young Commission → RBI Act 1934 → operations on 1 April 1935 → nationalisation in 1949. RBI serves banks and government and manages currency.",
  "The government issues coins and ₹1 notes. Minimum reserves total ₹200 crore in gold and foreign securities, including at least ₹115 crore in gold.",
  "Commercial banks include public, private, foreign and rural regional banks. Scheduled banks may be commercial or cooperative.",
  "Member service is central. Cooperative law and banking rules differ. Short-term chain: state cooperative bank → district central cooperative bank → PACS.",
  "The Nachiket Mor Committee and 2014 licensing framework emphasised inclusion of small borrowers and underserved areas.",
  "Payments banks accept demand deposits and process transfers but cannot lend. The notes cite Airtel and a ₹2 lakh individual end-of-day cap.",
  "Small finance banks accept demand and term deposits and lend to small borrowers. Example: Capital Small Finance Bank.",
  "Launched 2 October 1975. RRB Act 1976. Traditional ownership is Centre 50%, sponsor bank 35%, state 15%. RRBs serve rural and vulnerable borrowers.",
  "Open-ended funds allow ongoing purchases and redemptions. Closed-ended funds mature on a fixed date. SIP means periodic investment.",
  "Infosys issued US ADRs, Reliance GDRs and Standard Chartered Indian IDRs. Identify both issuer and market.",
  "Osborne Smith was the first governor and C. D. Deshmukh the first Indian governor. RBI was nationalised in 1949.",
  "Note presses operate in Nashik, Dewas, Mysuru and Salboni. Mints operate in Mumbai, Kolkata, Hyderabad and Noida.",
  "Deposit thresholds were ₹50 crore for 14 banks in 1969 and ₹200 crore for six in 1980. These measured deposits, not capital.",
  "Early RRB districts in 1975 included Moradabad, Gorakhpur, Malda, Jaipur and Bhiwani. The first was linked to Moradabad.",
  "Ordinary term loans overdue up to 30 days fall in SMA-0, over 30 through 60 in SMA-1 and over 60 through 90 in SMA-2.",
  "An ordinary term loan becomes an NPA after more than 90 days overdue. Crop loans follow seasonal rules.",
  "Provisions cover expected losses. Deduct applicable provisions and adjustments from gross NPAs for net NPAs. High NPAs may constrain lending.",
  "Wilful default requires review of factors such as ability to pay or diversion of funds. An NPA alone is insufficient.",
  "SARFAESI enables enforcement of security interests. IBC provides for insolvency resolution.",
  "NBFCs can lend and eligible ones can accept public deposits. DICGC covers eligible bank principal and interest together up to its limit, excluding NBFC deposits.",
  "RBI and IBA promoted NPCI under the payment framework of 2007. Examples include NFS, IMPS, UPI, BHIM and NETC FASTag.",
  "RTGS settles individually in real time with a ₹2 lakh minimum. NEFT uses batches. Both operate 24×7.",
  "Instant transfer examples in the lecture are IMPS ₹5 lakh, normal UPI ₹1 lakh and IPO ₹5 lakh. Limits vary by bank and category.",
  "White-label ATMs have authorised non-bank operators. Brown-label ATMs use outsourced infrastructure and bank branding. Other colour labels are informal.",
  "Systemic risk calls for extra supervision and capital. Domestic examples include SBI, ICICI and HDFC Bank. FSB and Basel Committee assess global banks.",
  "BCBS 1974, Basel I 1988, II 2004, III 2010. CAR = eligible capital ÷ risk-weighted assets × 100. Conservation and countercyclical buffers differ.",
  "SWIFT, founded in 1973, transmits financial instructions. Banks and payment systems settle transactions.",
  "NABARD supports rural credit, SIDBI small businesses, EXIM foreign trade, NHB housing and IFCI industry.",
  "The 1969 Lead Bank Scheme followed Gadgil and Nariman recommendations. Lead banks coordinate district credit planning.",
  "General targets of 40% overall and 18% agriculture use the higher of ANBC and credit equivalent of off-balance-sheet exposure.",
  "Eligible loans include agriculture, MSMEs, exports, education, housing, social infrastructure and renewables. Criteria apply.",
  "Narasimham I (1991) addressed reserves, competition and prudential rules. II (1998) stressed capital, bad loans and governance.",
  "Under SARFAESI 2002 qualified secured creditors may enforce after due notice. ARCs such as ARCIL acquire stressed loans for recovery or restructuring.",
  "NCLT adjudicates corporate insolvency under IBC 2016. Failed resolution may lead to liquidation. Recovery is uncertain.",
  "Under the 2021–22 initiative NARCL acquires stressed assets and IDRCL supports resolution and management.",
  "The seven priorities were appointments, Bank Boards Bureau, capitalisation, de-stressing, empowerment, accountability and governance.",
  "Insured banks pay DICGC premiums. FASTag uses RFID. SWIFT BICs have 8 or 11 characters. Branch ATMs are on-site, others off-site.",
  "Taxpayers bear income tax directly. Sellers may pass GST to consumers. Consumption taxes can absorb more of poorer households’ income.",
  "Ad valorem duty = taxable value × rate ÷ 100. At 10% on ₹10 lakh this is ₹1 lakh. Specific duties charge by unit or weight.",
  "A cess funds a designated purpose. A surcharge adds to existing tax. Union cesses and surcharges generally fall outside the divisible pool.",
  "Planning uses lawful deductions, avoidance exploits loopholes subject to anti-avoidance rules, evasion conceals income or falsifies returns.",
  "The lecture uses the Income-tax Act 1961. Each marginal rate applies only within its slab. States tax agricultural income.",
  "Old rules allowed eligible 80C, 80D and HRA benefits. The new regime has fewer deductions and different slabs. Compare the same year.",
  "Section 87A grants eligible individuals a rebate. Marginal relief limits sudden tax increases just above thresholds. A standard deduction reduces taxable income.",
  "FY 2023–24 examples include 25% or 30% domestic base rates, 22% under 115BAA and 15% for qualifying new manufacturers under 115BAB, before extra levies.",
  "Minimum Alternate Tax uses book profit. The notes illustrate 15%, with exclusions under certain concessional regimes.",
  "Asset type and holding period determine short or long-term gains. Budget 2024 illustrated 12.5% above ₹1.25 lakh in eligible annual equity LTCG.",
  "STT applies to specified securities transactions from 2004–05. After DDT abolition, dividends generally enter the recipient’s taxable income.",
  "Equalisation levy targeted certain cross-border digital receipts. Windfall taxes target extraordinary gains. Budget 2024 announced angel tax abolition.",
  "Buoyancy = percentage growth in tax receipts ÷ percentage growth in nominal GDP. The Laffer curve illustrates a nonlinear rate–revenue relationship.",
  "Seventh Schedule State List entry 46 concerns agricultural income. Union List entry 82 covers other income.",
  "FY 2025–26 new regime thresholds were ₹4, 8, 12, 16, 20 and 24 lakh with successive rates of 0%, 5%, 10%, 15%, 20%, 25% and 30%.",
  "For eligible residents, ₹12.75 lakh salary less ₹75,000 leaves ₹12 lakh. Rebate could eliminate ordinary slab tax. Special-rate income requires separate treatment.",
  "Tax-to-GDP = tax receipts ÷ nominal GDP × 100. Buoyancy measures growth instead. 12% tax growth ÷ 10% GDP growth = 1.2.",
  "DTAAs reduce taxation of the same income in two jurisdictions. Example: India–Mauritius agreement of 1982.",
  "Shome headed the 2013 reform commission. Vivad se Vishwas 2020 addressed disputes and Transparent Taxation 2020 promoted faceless processes.",
  "Pigouvian taxes price external costs such as pollution. Tobin proposed a small levy on currency transactions.",
  "France was an early adopter. India followed the Kelkar proposals, 122nd Amendment Bill, 101st Amendment Act 2016 and rollout on 1 July 2017.",
  "GST taxes value added at destination. Net GST = output tax less eligible input credit. ₹180 − ₹120 = ₹60, reducing cascading.",
  "Article 279A establishes the GST Council. The Union Finance Minister chairs the Council. Centre weight is 1/3 and states together 2/3. Decisions need at least 3/4 of weighted votes cast.",
  "Alcohol for human consumption is excluded. Levy on five petroleum products is deferred. Exemption is distinct. The notes cite historical 5/12/18/28% slabs.",
  "The original transition framework compensated states for eligible revenue shortfalls for five years.",
  "BoP records transactions between residents and non-residents over a period. Accounts balance including reserves and errors or omissions.",
  "Goods exports minus goods imports yields a surplus if positive and deficit if negative. Services and remittances are excluded.",
  "Goods, services, primary income such as interest and dividends, and transfers such as remittances count here. Oil imports cost forex and IT exports earn it.",
  "FDI, FPI, loans and NRI deposits belong here. The lecture uses capital account broadly. Strict classification separates capital transfers.",
  "India faced a crisis in 1991. A forex shortage can threaten essential imports and payments. Reserves and IMF financing can help. SDRs are international reserve assets.",
  "India broadly allows current transactions with some restrictions. Capital controls remain. Tarapore committees examined fuller convertibility.",
  "Intra-state supplies attract CGST plus SGST or UTGST. Interstate supplies attract IGST. Destination means place of consumption.",
  "Import duty raises landed cost, protecting domestic suppliers but potentially raising input costs for other producers.",
  "Current balance = net goods + net services + net primary income + net transfers = −100 + 60 − 5 + 30 = −₹15.",
  "A weaker rupee raises dollar import costs. Exporters may benefit depending on imported inputs and demand.",
  "A shift from ₹80 to ₹70 per dollar means rupee appreciation. Imports may cheapen and inflation ease while exports lose competitiveness.",
  "Markets determine clean floats. Authorities defend pegs. Official downward adjustment under a fixed regime is devaluation.",
  "RBI dollar purchases inject rupees. Dollar sales absorb rupees.",
  "Sterilisation offsets domestic liquidity effects of forex operations. Market Stabilisation Scheme securities can absorb liquidity.",
  "Lasting foreign investment can bring technology, employment and skills. Consider profit repatriation and competition for local firms.",
  "Building a factory is greenfield. Buying or expanding an existing enterprise is brownfield. The notes cite Walmart–Flipkart.",
  "Automatic entry requires compliance with sector limits and conditions. The government route requires prior approval.",
  "Portfolio investment is relatively liquid and reversible. Rapid hot-money exits can destabilise markets and exchange rates.",
  "Registered FPIs issue offshore participatory notes subject to disclosure rules. FII and QFI are older categories.",
  "GATT operated from 1948. WTO began in 1995. The Ministerial Conference is its highest decision body. Agriculture rules cover access, domestic support and export competition.",
  "Trade-distorting support has general de minimis thresholds of 5% for developed and 10% for developing members. Product-specific tests use that product’s output value.",
  "Blue Box covers qualifying production-limiting payments. Green Box covers conditional minimal-distortion measures such as public research.",
  "MSP procurement and public stocks support farmers and food security. WTO calculations and support limits are contentious.",
  "Tariffs raise prices, quotas restrict quantity and SPS measures safeguard food, plant and animal health. Standards can be lawful.",
  "WTO operations began in 1995. Singapore hosted the first ministerial in 1996, Doha launched development talks in 2001 and Abu Dhabi hosted MC13 in 2024. Comoros and Timor-Leste joined as members 165 and 166.",
  "Peter Sutherland was first WTO Director-General. Ngozi Okonjo-Iweala became its first woman and first African chief.",
  "The Foreign Investment Facilitation Portal processes government-route proposals through one window. Sector rules apply.",
  "The Agriculture Census normally runs every five years. Average holdings fell from 2.28 ha in 1970–71 to 1.08 in 2015–16, complicating mechanisation.",
  "Seasonal gaps separate sowing and harvest. Disguised unemployment means some workers can leave without reducing output. Migration can increase women’s farm roles.",
  "Subsistence farming, weak irrigation, monsoon dependence, Bihar floods and weather shocks threaten income. Diversification spreads risk.",
  "Information gaps, storage, technology and transport constrain marketing. Land reforms include zamindari abolition, ceilings and consolidation.",
  "The 1965 Agricultural Prices Commission became CACP in 1985. It recommends MSPs, announced by the Centre after CCEA approval.",
  "Distinguish 22 MSP crops from sugarcane FRP. Announcement does not guarantee full procurement.",
  "A2 covers paid costs. FL values unpaid family labour. C2 adds imputed rent and interest on owned fixed capital to A2+FL.",
  "Benchmark ≥ 1.5 × national weighted A2+FL. C2 plus 50% uses a wider base. ₹1,000 and ₹1,300 yield ₹1,500 and ₹1,950.",
  "Weigh income security and bargaining power against fiscal costs, storage, crop bias, water and WTO rules. Treat the cited 6% access estimate cautiously.",
  "FRP has been the central minimum since 2009–10. Mills pay growers. Some states set a higher SAP.",
  "1960s shortages and PL-480 imports encouraged HYV seeds, irrigation, fertilisers, pesticides and procurement. Borlaug led globally and Swaminathan in India.",
  "Wheat, rice, self-sufficiency and rural non-farm activity grew. Punjab, Haryana and western UP gained early while capital-poor farmers lagged.",
  "The Evergreen Revolution seeks sustainable productivity amid groundwater and soil stress. BGREI targeted eastern India.",
  "In hectares: marginal <1, small 1–<2, semi-medium 2–<4, medium 4–<10 and large ≥10. Exactly 2 is semi-medium.",
  "Marginal 68.52% plus small 17.69% equals 86.21% of holdings by count. Land area shares differ.",
  "Migration may increase women’s farm responsibilities without equivalent increases in ownership or formal credit.",
  "APMCs regulate markets under state law. e-NAM connects markets for electronic trading. AGMARKNET reports prices and arrivals.",
  "Gramin Agricultural Markets improve rural access. The 10,000 FPO initiative pools produce and strengthens bargaining and market access.",
  "APEDA supports agricultural and processed food exports, MPEDA marine exports and NIAM agricultural marketing training.",
  "Extension examples include Kisan Call Centres (2004), Kisan Sabha, Seednet, AGRISNET, e-governance and TCS mKRISHI.",
  "Sensors monitor soils and drones target inputs. Forecasts, digital credit and prices aid decisions. Connectivity and literacy remain barriers.",
  "Food must be available, affordable, accessible, nutritious and usable, with stable access over time.",
  "Wartime rationing 1939 → revamped PDS 1992 → targeted PDS 1997 → Antyodaya 2000 → NFSA 2013.",
  "Universal PDS offers broad access. TPDS identifies beneficiaries. Revamped PDS focused on disadvantaged and remote areas.",
  "Centre and FCI handle procurement, storage, transport and allocation. States identify families and distribute through fair price shops.",
  "NFSA covers up to 75% rural and 50% urban population, roughly two-thirds overall.",
  "Priority households receive 5 kg per person monthly. Four members get 20 kg and six get 30 kg.",
  "Antyodaya provides 35 kg per household monthly, including a family of four.",
  "One Nation One Ration Card allows migrants to use participating shops elsewhere. Families can split their balance across locations.",
  "IM-PDS supports interstate and Annavitran intrastate portability. Electronic authentication reduces duplication but failures can exclude beneficiaries.",
  "MPEDA Act 1972 concerns marine exports, APEDA Act 1985 scheduled farm products. e-NAM connects domestic markets.",
  "From a four-person priority entitlement of 20 kg, a migrant taking 5 kg leaves 15 kg. Portability creates no additional entitlement.",
  "Adequate calories can coexist with malnutrition where protein, micronutrients, clean water or sanitation are lacking. Access and outcomes differ.",
  "PSL directs formal credit to underserved activities. The notes highlight 1972 and the 18% agriculture subtarget for applicable banks.",
  "RRBs lend locally. NABARD was established in 1982 following the Sivaraman Committee to support rural refinancing, development and supervision.",
  "KCC (1998), linked to R. V. Gupta, provides revolving seasonal farm credit, later extended to livestock and fisheries.",
  "The MISS example gives eligible short-term credit at 7% with 3 percentage points off for prompt repayment, effectively 4%.",
  "Budget 2025–26 announced raising the KCC interest subsidy limit from ₹3 to ₹5 lakh. Check implementation separately.",
  "The notes show farm credit rising from ₹8.5 lakh crore in 2014–15 to ₹25.4 lakh crore in 2023–24.",
  "PM-KISAN transfers cash and waivers relieve debt directly. Fertiliser, power and irrigation support lower costs indirectly.",
  "PMFBY covers crop risks. PM Krishi Sinchayee Yojana supports irrigation and water efficiency.",
  "Urea subsidy differs from nutrient-based support. PM-PRANAM rewards states for reducing chemical fertiliser use.",
  "Poor targeting increases fiscal stress, groundwater depletion, nutrient imbalance and WTO concerns.",
  "DBT targets benefits. One Nation One Fertilizer uses common Bharat branding under PM Bharatiya Janurvarak Pariyojana.",
  "Grading, processing, packaging and cold storage reduce waste and extend the selling window.",
  "PM Kisan SAMPADA builds processing infrastructure, PLISFPI incentivises production and PMFME formalises micro food businesses. The notes cite 100% automatic-route FDI in food manufacturing.",
  "Mithila Makhana received GI recognition in 2022. The notes attribute about 90% to Bihar. Budget 2025–26 announced a board and food technology institute. Finance and marketing remain challenges.",
  "Key districts include Darbhanga, Madhubani, Purnia, Katihar, Saharsa, Supaul, Araria, Kishanganj and Sitamarhi.",
  "Local grading, popping, storage, packaging and marketing let farmers capture more value, depending on costs and bargaining power.",
  "PM Dhan-Dhaanya proposed improving productivity, diversification, storage, irrigation and credit in 100 districts for about 1.7 crore farmers.",
  "The six-year pulses mission focuses on tur, urad and masur with procurement by NAFED and NCCF.",
  "Grameen Credit Score targets rural and SHG borrowers. Eligible PM-KISAN families receive ₹6,000 annually in three equal instalments.",
  "PLISFPI had a ₹10,900 crore outlay for 2021–22 through 2026–27, including ready-to-eat products.",
  "PM Krishi Sinchayee supports irrigation. PM Kisan SAMPADA supports food processing and supply chains.",
  "Manufacturing is part of industry. The notes estimate industry at about 28% of output including manufacturing at 17%. The reference year is unspecified.",
  "Indian services grew faster than manufacturing. IT and BPO absorb skilled workers but offer fewer opportunities to unskilled labour.",
  "Land, capital intensity, infrastructure gaps, skill mismatches, finance and approvals can impede industrial expansion.",
  "Colonial raw material exports and British manufactured imports undermined traditional Indian handicrafts.",
  "Resolutions of 1948 and 1956 shaped state-led development. Mahalanobis prioritised heavy industry and capital goods. The Second Plan ran in 1956–61.",
  "Replacing imports through domestic production builds capacity but protection can weaken competition.",
  "Licensing controlled entry and capacity. SICA 1985 and BIFR 1987 addressed industrial sickness.",
  "P. V. Narasimha Rao and Manmohan Singh advanced liberalisation, privatisation and globalisation in 1991.",
  "Liberalisation eases entry restrictions. Privatisation expands private ownership or control. Minority stake sales may leave control unchanged.",
  "Trade, investment and technology integrate economies. Disinvestment Commission 1996 and DIPAM 2016 concern public assets.",
  "SEZ Act 2005 promotes export zones. National Manufacturing Policy 2011 proposed integrated manufacturing zones.",
  "Make in India began in 2014 to attract investment and build manufacturing capacity. The lecture lists 27 sectors under 2.0.",
  "PLI began in 2020, rewarding qualifying incremental production or sales against scheme thresholds.",
  "PM Gati Shakti (2021) integrates multimodal planning. National Logistics Policy (2022) improves logistics efficiency.",
  "In 1956 Schedule A assigned state responsibility, B progressively expanded it and C covered remaining industries.",
  "Competition reform → Raghavan, banking → Narasimham, tax → Chelliah.",
  "DIPAM stands for Department of Investment and Public Asset Management. Selling shares need not transfer control.",
  "Miniratna and Navratna date to 1997 and Maharatna to 2009. Higher autonomy permits investment within delegated limits.",
  "Requires listed Navratna status and significant global presence. Three-year average turnover, net worth and profit must exceed ₹25,000, ₹15,000 and ₹5,000 crore respectively.",
  "Schedule A and Miniratna I status, excellent or very good ratings in three of five years and the prescribed composite score matter.",
  "Single venture caps use the lower of 15% of net worth and ₹5,000 crore for Maharatna or ₹1,000 crore for Navratna. Aggregate limits apply.",
  "Both require three profitable years and positive net worth. Category I also needs at least ₹30 crore pre-tax profit in one year.",
  "Category I cap is the lower of ₹500 crore and net worth. Category II uses the lower of ₹300 crore and half of net worth.",
  "MSMED Act 2006 preceded the 2020 dual investment and turnover test. The 2025 revision raised investment caps 2.5 times and turnover caps twice.",
  "Micro enterprises invest up to ₹2.5 crore in plant or equipment with turnover up to ₹10 crore.",
  "Above micro limits, small enterprises have investment up to ₹25 crore and turnover up to ₹100 crore.",
  "Above small limits, medium enterprises have investment up to ₹125 crore and turnover up to ₹500 crore.",
  "₹2 crore investment and ₹12 crore turnover means small because turnover exceeds the micro limit.",
  "Udyam (2020) registers MSMEs. Budget 2025–26 proposed tailored ₹5 lakh credit cards for registered micro businesses.",
  "CLCSS supported technology upgrades. SCLCSS offers eligible SC/ST enterprises 25% equipment subsidy capped at ₹25 lakh.",
  "SFURTI (2005) develops traditional clusters. ASPIRE (2015) promotes rural entrepreneurship, innovation and incubation.",
  "World Bank-supported RAMP (2022) strengthens MSME institutions, markets, finance and performance.",
  "From 1 April 2025 the medium turnover ceiling rose from ₹250 crore to ₹500 crore.",
  "KVIC supports khadi and village industries, NSIC marketing and procurement, and Coir Board the coir sector.",
  "IDBI began in 1964 for industrial finance, EXIM Bank Act 1981 addressed trade finance and SIDBI began in 1990 for small industry.",
  "PM Vishwakarma provides artisans training, tools, credit and marketing. ESDP develops enterprise skills.",
  "Delayed buyer payments lock up working capital. Formal finance, technology, certification and market access help MSMEs.",
  "Article 112 covers Union estimates of receipts and expenditure. Article 202 covers states.",
  "Budget 2025–26 compares its estimates with revised figures for 2024–25 and actuals for 2023–24.",
  "James Wilson presented the 1860 colonial budget. R. K. Shanmukham Chetty presented independent India’s first on 26 November 1947. The 1927 date in lecture 23 is a typo.",
  "Rail finances separated in 1924 after Acworth and merged with the Union Budget from 2017–18. Presentation moved to 1 February and the Plan distinction ended.",
  "Revenue receipts neither increase liabilities nor reduce assets. Examples include taxes, dividends, interest and fees.",
  "Borrowing increases liabilities. Disinvestment and loan recoveries reduce assets and are non-debt capital receipts.",
  "Salaries, pensions, subsidies, interest and grants are revenue expenditure even if recipients create assets.",
  "Highways, equipment, equity investments and loans create assets. Defence includes both capital and recurring expenses.",
  "Zero-based budgets justify activities afresh without automatically carrying forward past allocations.",
  "₹10 crore spent is an input, 20 clinics opened an output and better vaccination coverage an outcome.",
  "Gender budgeting assesses programme effects on women and girls. India introduced its statement in 2005–06.",
  "Revenue deficit = revenue expenditure − revenue receipts. A positive gap signals insufficient current receipts.",
  "Effective revenue deficit subtracts only grants for capital asset creation from revenue deficit.",
  "Fiscal deficit = total spending − revenue receipts − non-debt capital receipts. Borrowing finances this gap.",
  "Primary deficit = fiscal deficit − interest payments. It is zero when the two are equal.",
  "Net taxes ₹28,37,409 + non-tax ₹5,83,000 = ₹34,20,409. Lecture 22 misprinted ₹58,300.",
  "Revenue ₹39,44,255 + capital ₹11,21,090 = ₹50,65,345. Revenue deficit is ₹5,23,846.",
  "Fiscal deficit = ₹50,65,345 − ₹34,20,409 − ₹76,000 = ₹15,68,936. Capital receipts total ₹16,44,936.",
  "Deficits as shares of GDP were fiscal 4.4%, revenue 1.5%, primary 0.8% and effective revenue 0.3%.",
  "FRBM Act 2003 promotes fiscal discipline, transparency and medium-term targets. Implementation began in 2004 and the N. K. Singh review in 2016.",
  "Direct central bank financing can expand base money. A deficit need not be monetised.",
  "Ways and Means Advances replaced ad hoc Treasury bills on 1 April 1997 for temporary cash mismatches. Repayment is generally within 90 days.",
  "RBI transitioned from July–June via the nine months of July 2020–March 2021 to the government’s April–March year in 2021–22.",
  "Under Article 280 the President constitutes a chair and four members every five years or earlier if needed.",
  "The Commission recommends tax distribution, grants and measures to strengthen panchayat and municipal finances.",
  "K. C. Neogy chaired the first Commission in 1951. It is constitutional, whereas NITI Aayog arose by executive resolution.",
  "N. K. Singh chaired the 15th Commission. Interim award 2020–21, final award 2021–26. States received 41% of the divisible pool.",
  "The 14th Commission’s 42% share was adjusted to 41% after J&K reorganisation to account for central funding of J&K and Ladakh as Union Territories.",
  "Income distance reflects relative fiscal capacity and carries 45%. Population (2011) and area each carry 15%.",
  "Forest and ecology 10%, demographic performance 12.5% and tax and fiscal effort 2.5% complete the six criteria.",
  "For a hypothetical 10% state share, ₹100 × 41% × 10% = ₹4.10. This is only an illustration.",
  "Constituted on 31 December 2023 under Arvind Panagariya for 2026–31. Check weights independently of the previous award.",
  "B. N. Srikrishna’s financial legislation commission reported in 2013. Forward Markets Commission merged with SEBI in 2015.",
  "Distinguish the proposed debt agency from the 2016 Public Debt Management Cell. Debt managers balance costs and risks.",
  "Absolute poverty uses a minimum threshold. Relative poverty compares living standards with those typical in society.",
  "Chronic poverty persists. Churning households repeatedly cross the line. Occasional poverty follows shocks such as drought.",
  "Naoroji’s Poverty and Un-British Rule in India, the 1938 National Planning Committee and Bombay Plan (1944) shaped early debate.",
  "Historical daily calorie references were 2,400 rural and 2,100 urban per person.",
  "Lakdawala used state-specific poverty lines and separate rural and urban price indices.",
  "The 2005 committee reported in 2009, incorporating health and education. For 2011–12 thresholds were about ₹27 rural and ₹33 urban daily, with 21.9% poverty.",
  "The 2012 committee reported in 2014. Revised 2011–12 baskets yielded about ₹32 rural and ₹47 urban per person daily.",
  "The World Bank shifted in June 2025 from $2.15 at 2017 PPP to $3 at 2021 PPP. Market exchange rates do not measure purchasing power.",
  "UNDP and OPHI use ten indicators across equally weighted health, education and living standards.",
  "NITI Aayog’s 12 indicators include maternal health and bank accounts alongside nutrition, mortality and schooling.",
  "Living standards cover fuel, sanitation, water, power, housing, assets and banking. At least one-third weighted deprivation identifies MPI poverty.",
  "MPI = incidence × intensity. With 20 of 100 poor and 40% average deprivation, 0.20 × 0.40 = 0.08.",
  "Under the 2005 MGNREGA framework 100 days applied per rural household. NRLM supports rural groups and NULM urban livelihoods.",
  "PM-JAY covers hospitalisation, JSY institutional deliveries, RTE ages 6–14 and Sarva Shiksha Abhiyan elementary education.",
  "PMAY supports housing, PMGSY rural roads, PMJDY bank access, MUDRA microcredit and PMGKAY grain support.",
  "Real growth = change in real GDP ÷ previous real GDP × 100. With 6% growth and 2% population growth, per capita growth ≈ 3.92%.",
  "Potential GDP measures sustainable output with available resources and technology, below the absolute physical limit.",
  "Output gap = (actual − potential) ÷ potential × 100. 95 against 100 gives −5% slack. Positive gaps may raise inflation.",
  "UNDP’s first Human Development Report appeared in 1990 with Mahbub ul Haq central to it. HDI uses the geometric mean of three dimension indices.",
  "Indicators include life expectancy at birth, mean and expected schooling and PPP-adjusted GNI per capita.",
  "The Brundtland Report (1987) defines development that meets present needs while safeguarding future generations’ ability to meet theirs.",
  "Green GDP deducts estimated depletion and environmental damage from output. Gross National Happiness is a different concept.",
  "Plot cumulative population from poorest to richest horizontally and cumulative income vertically. The 45° diagonal represents equality.",
  "Gini ranges from zero for equality to one for maximum inequality, also expressed on a 0–100 scale.",
  "Doubling every income leaves relative shares and Gini unchanged while absolute poverty may fall.",
  "The inverted-U hypothesis suggests inequality rises and later falls during development. It is no universal rule.",
  "Small plots, floods and few non-farm jobs foster seasonal and disguised unemployment in Bihar.",
  "Low wages → low savings → limited investment → low productivity. Affordable credit, skills, health and roads can break the cycle.",
  "Processing and cold storage create rural jobs. Evaluate farmers’ share of prices, spoilage and employment.",
  "Plans pursued growth, jobs, self-reliance, modernisation, poverty reduction and regional balance.",
  "Visvesvaraya published Planned Economy for India in 1934. Under Bose in 1938, Nehru chaired the National Planning Committee.",
  "Bombay Plan (1944) came from industrialists, Gandhian Plan from S. N. Agarwal, People’s Plan from M. N. Roy and Sarvodaya (1950) from Jayaprakash Narayan.",
  "The Planning Commission was established by executive resolution on 15 March 1950. India retained a mixed economy despite Soviet influence.",
  "Harrod–Domar approach, agriculture, irrigation and food. The lecture cites a 2.1% target and 3.6% actual growth.",
  "Mahalanobis prioritised heavy industry, capital goods and the public sector alongside the 1956 industrial resolution.",
  "Agriculture and self-reliance suffered from wars in 1962 and 1965 and drought. Annual plans followed in 1966–69.",
  "Growth with stability and progressive self-reliance emphasised agriculture and stable prices.",
  "Poverty removal and self-reliance. Ended in 1978, followed by the annually adjustable rolling plan until 1980.",
  "Poverty reduction, employment, technology and modernisation followed the rolling plan.",
  "Food, work and productivity. Instability and external pressures led to annual plans in 1990–91 and 1991–92.",
  "The first plan following 1991 reforms stressed human development, employment and markets. LPG reforms preceded it.",
  "Growth with social justice and equity prioritised agriculture, rural development and productive work.",
  "An 8% growth target accompanied measurable goals for poverty, literacy and health.",
  "Faster and more inclusive growth aimed to reach underserved groups.",
  "Faster, more inclusive and sustainable growth marked the final plan. NITI Aayog emerged in 2015.",
  "A Cabinet resolution created the National Institution for Transforming India on 1 January 2015 with the Prime Minister as chair.",
  "The Planning Commission prepared plans and allocated plan funds. NITI focuses on advice, research, coordination and monitoring.",
  "Cooperative federalism sets joint priorities. Competitive federalism encourages comparison and learning among states.",
  "Planning advanced industry, infrastructure and food security. Regional gaps, delays and jobless growth remain concerns."
 ],
 "questions": [
  [
   "Choose the economic concept described below\nStudy of a firm's pricing decision",
   [
    "Microeconomics",
    "Public finance",
    "International economics",
    "Macroeconomics"
   ],
   "Correct answer — Microeconomics\nMicroeconomics studies individuals, households, firms and markets. How would Tata Motors price a car?"
  ],
  [
   "Which statements are correct?\n1. Opportunity cost counts the best alternative forgone\n2. Private and public production cannot coexist in a mixed economy",
   [
    "2 only",
    "Neither",
    "Both",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nScarce resources have alternative uses. Opportunity cost is the value of the best alternative forgone.\nIndia combines public and private enterprise. The Industrial Policy Resolution of 1948 defined their roles."
  ],
  [
   "Which statements are correct?\n1. A firm's production decision belongs to macroeconomics\n2. Banking belongs to the tertiary sector",
   [
    "2 only",
    "Neither",
    "Both",
    "1 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nMicroeconomics studies individuals, households, firms and markets. How would Tata Motors price a car?\nTransport, banking, teaching and retail are tertiary. IT, analytics and research are quaternary. Senior policymaking is quinary."
  ],
  [
   "Choose the economic concept described below\nIdeal system based on private competition and price signals",
   [
    "Mixed economy",
    "Traditional subsistence system",
    "Market economy",
    "Planned economy"
   ],
   "Correct answer — Market economy\nPrivate ownership, competition, demand and supply guide prices. Related concepts include Adam Smith’s invisible hand and laissez-faire."
  ],
  [
   "A family buys rice to eat and a hotel buys it to prepare meals for sale. Classify the rice respectively",
   [
    "Intermediate then final",
    "Both final",
    "Final then intermediate",
    "Both intermediate"
   ],
   "Correct answer — Final then intermediate\nThe family consumes rice directly. The hotel transforms it into a meal for sale."
  ],
  [
   "Identify the correct answer\nWinners of the 1969 economics prize — ____",
   [
    "Frisch and Tinbergen",
    "Sen and Stiglitz",
    "Hicks and Arrow",
    "Samuelson and Solow"
   ],
   "Correct answer — Frisch and Tinbergen\nRagnar Frisch and Jan Tinbergen shared the first economics prize in 1969. Frisch also helped establish the terms microeconomics and macroeconomics."
  ],
  [
   "Identify the correct answer\nBank that established the economics memorial prize — ____",
   [
    "Federal Reserve",
    "Sveriges Riksbank",
    "Bank of Canada",
    "Bank of England"
   ],
   "Correct answer — Sveriges Riksbank\nThe official title is the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel."
  ],
  [
   "Choose the economic concept described below\nCentral authority sets production targets and allocates resources",
   [
    "Traditional subsistence system",
    "Market economy",
    "Planned economy",
    "Mixed economy"
   ],
   "Correct answer — Planned economy\nThe state sets production targets and allocates resources, as in the former USSR. Trade investigations use “non-market” in a separate legal sense."
  ],
  [
   "Choose the economic concept described below\nInferior good whose negative income effect outweighs substitution",
   [
    "Veblen good",
    "Giffen good",
    "Normal good",
    "Public good"
   ],
   "Correct answer — Giffen good\nWhen a staple becomes dearer, a poor household may give up costlier foods and buy more of the staple. Only some inferior goods behave this way."
  ],
  [
   "Match List I with List II\n\nA. Tertiary sector\nB. Veblen good\nC. Labour productivity\n\n1. Banking and transport\n2. Goods that gain appeal as higher prices signal prestige\n3. Real sector output per worker",
   [
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–1   B–2   C–3\nTertiary sector — Banking and transport\nVeblen good — Goods that gain appeal as higher prices signal prestige\nLabour productivity — Real sector output per worker"
  ],
  [
   "Which statements are correct?\n1. Mining belongs to the primary sector\n2. Higher price signals prestige in the Veblen effect",
   [
    "Neither",
    "1 only",
    "Both",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nGrowing cotton and mining are primary activities. Making cloth and construction are secondary activities.\nA higher price can signal prestige and increase demand for a luxury good."
  ],
  [
   "What changes from A to B?",
   [
    "Both increased",
    "Both decreased",
    "Price rose and quantity fell",
    "Price fell and quantity rose"
   ],
   "Correct answer — Price fell and quantity rose\nA to B moves down the same curve. Price falls and quantity demanded rises."
  ],
  [
   "A brand loses prestige after a price cut. Existing customers buy less despite unchanged quality and income. Which effect fits?",
   [
    "Veblen effect",
    "Economies of production",
    "Money illusion",
    "Giffen effect"
   ],
   "Correct answer — Veblen effect\nThe status signal weakens as price falls."
  ],
  [
   "Choose the correct option\nAuthor of The Wealth of Nations — ____",
   [
    "Keynes",
    "Marshall",
    "Ricardo",
    "Adam Smith"
   ],
   "Correct answer — Adam Smith\nDivision of labour and specialisation are central to The Wealth of Nations (1776). Specialisation can raise productivity."
  ],
  [
   "Match List I with List II\n\nA. Law of demand\nB. Secondary sector\nC. Economy\n\n1. Usual inverse price–quantity demanded relationship, other things equal\n2. Turning cotton into cloth\n3. Actual system of production, distribution and consumption",
   [
    "A–1   B–3   C–2",
    "A–3   B–1   C–2",
    "A–1   B–2   C–3",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–1   B–2   C–3\nLaw of demand — Usual inverse price–quantity demanded relationship, other things equal\nSecondary sector — Turning cotton into cloth\nEconomy — Actual system of production, distribution and consumption"
  ],
  [
   "Which statements are correct?\n1. Every inferior good must be a Giffen good\n2. Aggregate national demand is studied at the micro level",
   [
    "Both",
    "Neither",
    "1 only",
    "2 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nWhen a staple becomes dearer, a poor household may give up costlier foods and buy more of the staple. Only some inferior goods behave this way.\nMacroeconomics studies GDP, prices, employment and aggregate demand. RBI policy can affect both the economy and your loan instalments."
  ],
  [
   "Income rises for a normal good at the price shown at A. Where is the new point relative to A?",
   [
    "Directly below A",
    "Exactly at B",
    "Right at the same height",
    "Left at the same height"
   ],
   "Correct answer — Right at the same height\nHigher income shifts normal demand right at the same price."
  ],
  [
   "Assertion (A) — Milk is always a final good\nReason (R) — A sweet shop can use milk as an input\nChoose the correct option",
   [
    "Both true and R explains A",
    "A true, R false",
    "A false, R true",
    "Both true but R does not explain A"
   ],
   "Correct answer — A false, R true\nA sweet shop uses milk as an intermediate input."
  ],
  [
   "How does the consumer respond from B to A?",
   [
    "Expansion in quantity",
    "Contraction in quantity demanded",
    "Rightward demand shift",
    "Quantity unchanged"
   ],
   "Correct answer — Contraction in quantity demanded\nThe higher price at A reduces quantity demanded."
  ],
  [
   "Match List I with List II\n\nA. Macroeconomics\nB. Opportunity cost\nC. Final use\n\n1. Study of aggregate employment and national income\n2. Value of the best alternative forgone\n3. Criterion for classifying flour as final or intermediate",
   [
    "A–2   B–1   C–3",
    "A–2   B–3   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–1   B–2   C–3\nMacroeconomics — Study of aggregate employment and national income\nOpportunity cost — Value of the best alternative forgone\nFinal use — Criterion for classifying flour as final or intermediate"
  ],
  [
   "Assertion (A) — Opportunity cost can arise without cash expenditure\nReason (R) — Using limited time one way may exclude another use\nChoose the correct option",
   [
    "A false, R true",
    "Both true and R explains A",
    "Both true but R does not explain A",
    "A true, R false"
   ],
   "Correct answer — Both true and R explains A\nThe next best use of time has value even without cash expenditure."
  ],
  [
   "Reena can study, tutor for ₹400 or work for ₹250 in two hours. What is the monetary opportunity cost of studying?",
   [
    "₹150",
    "₹250",
    "₹400",
    "₹650"
   ],
   "Correct answer — ₹400\nThe best alternative pays max(400, 250) = ₹400. Only one can be chosen."
  ],
  [
   "Which statements are correct?\n1. Division of labour promotes specialisation\n2. Flour bought by a bakery for bread is intermediate",
   [
    "Neither",
    "Both",
    "1 only",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nDivision of labour and specialisation are central to The Wealth of Nations (1776). Specialisation can raise productivity.\nDistinguish physical products from services. End use determines classification. Flour is final for a household but intermediate for a bakery."
  ],
  [
   "Choose the economic concept described below\nCoexistence of public and private enterprises in India",
   [
    "Planned economy",
    "Mixed economy",
    "Market economy",
    "Traditional subsistence system"
   ],
   "Correct answer — Mixed economy\nIndia combines public and private enterprise. The Industrial Policy Resolution of 1948 defined their roles."
  ],
  [
   "Assertion (A) — Not every inferior good is Giffen\nReason (R) — Substitution effect is always zero for inferior goods\nChoose the correct option",
   [
    "Both true and R explains A",
    "A true, R false",
    "A false, R true",
    "Both true but R does not explain A"
   ],
   "Correct answer — A true, R false\nFor a Giffen good the income effect must outweigh substitution."
  ],
  [
   "What is the move from A to B called?",
   [
    "Expansion in quantity demanded",
    "Leftward demand shift",
    "Expansion of supply",
    "Rightward shift of demand curve"
   ],
   "Correct answer — Expansion in quantity demanded\nMoving down the same curve as price falls is an extension of demand."
  ],
  [
   "Match List I with List II\n\nA. Technical recession\nB. Limitation of welfare measurement\nC. Double counting\n\n1. Overlooking income distribution despite GDP growth\n2. Common term for two consecutive quarterly declines in seasonally adjusted real GDP\n3. Error of adding full wheat value to full final bread value",
   [
    "A–2   B–1   C–3",
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–2   B–1   C–3\nTechnical recession — Common term for two consecutive quarterly declines in seasonally adjusted real GDP\nLimitation of welfare measurement — Overlooking income distribution despite GDP growth\nDouble counting — Error of adding full wheat value to full final bread value"
  ],
  [
   "Choose the economic concept described below\nAverage obtained by dividing national income by population",
   [
    "Depreciation",
    "Per capita income",
    "PPP",
    "Inventory investment"
   ],
   "Correct answer — Per capita income\nThe traditional exam definition is NNP at factor cost. Per capita income = national income ÷ population. An average conceals inequality."
  ],
  [
   "GNP is 1260 and depreciation 85. Find NNP",
   [
    "1185",
    "1165",
    "1345",
    "1175"
   ],
   "Correct answer — 1175\n1260 − 85 = 1175"
  ],
  [
   "Which statements are correct?\n1. GDP refers to domestic economic territory\n2. With total income fixed, population growth raises per capita income",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nGDP measures final goods and services produced within an economic territory during a period. Adding intermediate inputs again double-counts them.\nThe traditional exam definition is NNP at factor cost. Per capita income = national income ÷ population. An average conceals inequality."
  ],
  [
   "Which statements are correct?\n1. Add intermediate consumption to derive gross value added\n2. Positive net primary income from abroad makes GNI smaller than GDP",
   [
    "1 only",
    "Both",
    "2 only",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nAt each stage, GVA equals output less intermediate consumption. GDP at market prices equals total GVA at basic prices plus product taxes less product subsidies.\nGNP = GDP + net factor income from abroad. Subtract domestic factor income of non-residents from foreign factor income of residents. Residence matters here."
  ],
  [
   "Choose the economic concept described below\nSum value added after deducting intermediate inputs at each stage",
   [
    "Production method",
    "Expenditure method",
    "Asset revaluation",
    "Income method"
   ],
   "Correct answer — Production method\nAt each stage, GVA equals output less intermediate consumption. GDP at market prices equals total GVA at basic prices plus product taxes less product subsidies."
  ],
  [
   "Choose the economic concept described below\nConsumption, investment, government purchases and net exports",
   [
    "Income method",
    "Expenditure method",
    "Production method",
    "Asset revaluation"
   ],
   "Correct answer — Expenditure method\nGDP = C + I + G + X − M. Add private consumption, gross investment, government purchases and exports. Deduct imports to exclude foreign production."
  ],
  [
   "C=500, I=120, G=180, X=90, M=130. Find GDP",
   [
    "840",
    "760",
    "800",
    "1020"
   ],
   "Correct answer — 760\n500 + 120 + 180 + 90 − 130 = 760"
  ],
  [
   "Choose the economic concept described below\nGDP plus net primary income from abroad",
   [
    "GDP",
    "Nominal GDP",
    "Real GDP",
    "GNI"
   ],
   "Correct answer — GNI\nGNP = GDP + net factor income from abroad. Subtract domestic factor income of non-residents from foreign factor income of residents. Residence matters here."
  ],
  [
   "Current quantity is 350, base price 8 and current price 10. Find real GDP",
   [
    "3500",
    "700",
    "280",
    "2800"
   ],
   "Correct answer — 2800\n350 × 8 = 2800"
  ],
  [
   "GVA at basic prices is 800, product taxes 120 and subsidies 30. Find GDP at market prices",
   [
    "950",
    "920",
    "890",
    "710"
   ],
   "Correct answer — 890\n800 + 120 − 30 = 890"
  ],
  [
   "A machine made in March remains in stock until sold in April. How is it recorded for the year ending March?",
   [
    "Increase in inventory",
    "Government transfer",
    "Sale of an old asset",
    "Zero output"
   ],
   "Correct answer — Increase in inventory\nMarch production enters closing inventories until sold."
  ],
  [
   "Which statements are correct?\n1. Higher prices alone can raise nominal GDP\n2. Constant-price GDP mainly reflects current price changes",
   [
    "1 only",
    "Both",
    "2 only",
    "Neither"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nSum current prices times current quantities. Higher prices alone can raise nominal GDP even when output is unchanged.\nSum base-year prices times current quantities. Constant prices allow comparisons of real output growth across years."
  ],
  [
   "Fill in the blank\nStatistical office preparing India’s official national accounts estimates — ____",
   [
    "NSO",
    "DPIIT",
    "RBI",
    "NITI Aayog"
   ],
   "Correct answer — NSO\nThe National Statistical Office under MoSPI compiles national accounts. The 2019 reorganisation integrated CSO and NSSO."
  ],
  [
   "Assertion (A) — Intermediate inputs are not counted again alongside final output\nReason (R) — Final product value already includes inputs\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A true, R false",
    "Both true and R explains A",
    "A false, R true"
   ],
   "Correct answer — Both true and R explains A\nFinal value already includes intermediate inputs."
  ],
  [
   "Which statements are correct?\n1. PPP compares import tariffs on the same basket\n2. Imports are added to total spending in the expenditure method",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nPurchasing power parity adjusts for local buying power. PPP rankings can differ from rankings at market exchange rates.\nGDP = C + I + G + X − M. Add private consumption, gross investment, government purchases and exports. Deduct imports to exclude foreign production."
  ],
  [
   "Assertion (A) — New brokerage on an old house sale is current production\nReason (R) — Deduct depreciation from gross output to get net output\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "Both true and R explains A",
    "A true, R false",
    "A false, R true"
   ],
   "Correct answer — Both true but R does not explain A\nBrokerage is a new service. Depreciation concerns a separate calculation."
  ],
  [
   "Repairs boosted GDP after floods destroyed family assets. What can we safely conclude?",
   [
    "GDP alone cannot establish net welfare",
    "Asset losses and GDP growth are incompatible",
    "Repairs are not production",
    "Household assets must have increased"
   ],
   "Correct answer — GDP alone cannot establish net welfare\nGDP records repair work but does not net out all lost wealth."
  ],
  [
   "Match List I with List II\n\nA. Factor cost\nB. Inventory investment\nC. Depreciation\n\n1. Traditional measure obtained by deducting net indirect taxes from market price\n2. Finished goods produced this year but unsold\n3. Normal wear of fixed capital in production",
   [
    "A–3   B–2   C–1",
    "A–1   B–3   C–2",
    "A–3   B–1   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–1   B–2   C–3\nFactor cost — Traditional measure obtained by deducting net indirect taxes from market price\nInventory investment — Finished goods produced this year but unsold\nDepreciation — Normal wear of fixed capital in production"
  ],
  [
   "Which statements are correct?\n1. This year’s commission on resale of an old car never enters GDP\n2. New unsold production counts as inventory investment",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nPension transfers create no current output. A used car’s resale price is excluded, but the dealer’s current commission counts.\nUnsold current output counts as inventory investment. Selling it next year reduces inventory, avoiding double counting."
  ],
  [
   "Choose the economic concept described below\nEmployee compensation, operating surplus, mixed income and relevant tax adjustments",
   [
    "Asset revaluation",
    "Production method",
    "Income method",
    "Expenditure method"
   ],
   "Correct answer — Income method\nAdd employee compensation, operating surplus and mixed income. Adjust for relevant net taxes to obtain market prices."
  ],
  [
   "Match List I with List II\n\nA. Base year\nB. Nominal GDP\nC. Real GDP\n\n1. Domestic output at constant prices\n2. Domestic output at current prices\n3. Reference period chosen for constant prices",
   [
    "A–2   B–3   C–1",
    "A–3   B–1   C–2",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–3   B–2   C–1\nBase year — Reference period chosen for constant prices\nNominal GDP — Domestic output at current prices\nReal GDP — Domestic output at constant prices"
  ],
  [
   "GDP 1500, primary income received from abroad 90 and paid abroad 140. Find GNI",
   [
    "1550",
    "1450",
    "1270",
    "1730"
   ],
   "Correct answer — 1450\n1500 + 90 − 140 = 1450"
  ],
  [
   "Assertion (A) — Nominal GDP may rise with unchanged output\nReason (R) — Nominal GDP uses base-year prices\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A false, R true",
    "A true, R false",
    "Both true and R explains A"
   ],
   "Correct answer — A true, R false\nNominal output uses current prices, which can rise independently of quantity."
  ],
  [
   "Other inputs cost zero. Wheat sells for 50, flour 80 and bread 125. Find total value added",
   [
    "45",
    "255",
    "125",
    "205"
   ],
   "Correct answer — 125\n50 + (80 − 50) + (125 − 80) = 125"
  ],
  [
   "National income ₹7200 crore, population 3 crore. Find per capita income",
   [
    "2400",
    "240",
    "21600",
    "720"
   ],
   "Correct answer — 2400\n7200 ÷ 3 = ₹2400"
  ],
  [
   "Output 900, intermediate consumption 340. Find GVA",
   [
    "340",
    "1240",
    "660",
    "560"
   ],
   "Correct answer — 560\n900 − 340 = 560"
  ],
  [
   "Which statements are correct?\n1. Real GDP is the denominator in the GDP deflator\n2. Subtract depreciation from GDP for NDP",
   [
    "Neither",
    "2 only",
    "1 only",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nGDP deflator = nominal GDP ÷ real GDP × 100. With 120 and 100, it is 120. Annual inflation also requires the previous year’s index.\nWear on machines and buildings consumes fixed capital. NDP = GDP − depreciation. NNP = GNP − depreciation."
  ],
  [
   "Current quantity 240, price 15 and base price 12. Find nominal GDP",
   [
    "3000",
    "2880",
    "3600",
    "720"
   ],
   "Correct answer — 3600\n240 × 15 = 3600"
  ],
  [
   "Which measure covers final domestic output excluding residents’ income abroad?",
   [
    "NNP",
    "GNI",
    "NDP",
    "GDP"
   ],
   "Correct answer — GDP\nGDP measures final goods and services produced within an economic territory during a period. Adding intermediate inputs again double-counts them."
  ],
  [
   "Nominal GDP 960, real GDP 800. Find the GDP deflator",
   [
    "20",
    "160",
    "120",
    "80"
   ],
   "Correct answer — 120\n960 ÷ 800 × 100 = 120"
  ],
  [
   "Abundant tomatoes rot in transit, keeping city prices high. Which remedy is most direct?",
   [
    "Raise CRR",
    "Improve cold chains",
    "Raise repo rate",
    "Stop share issues"
   ],
   "Correct answer — Improve cold chains\nBetter refrigerated transport reduces spoilage before produce reaches the city."
  ],
  [
   "Which statements are correct?\n1. Excess spending against fixed supply creates demand pressure\n2. The 2024-base CPI has a base-year average of 2024",
   [
    "Neither",
    "1 only",
    "2 only",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nDemand outpaces capacity, for example when easy credit boosts spending. NAIRU is the unemployment rate consistent with non-accelerating inflation.\nThe cited MoSPI update uses 2024 = 100 from January 2026. The old 2012 weights cannot be carried over."
  ],
  [
   "Which statements are correct?\n1. Engel’s law predicts food budget share falls as income rises\n2. Costlier imported fuel can trigger cost-push inflation",
   [
    "Both",
    "2 only",
    "1 only",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nAs income rises, food’s budget share falls (Engel). Diets diversify as the share of starchy staples falls (Bennett).\nMore expensive fuel, wages or inputs raise production costs. A weaker rupee or dearer imported crude can transmit inflation from abroad."
  ],
  [
   "Match List I with List II\n\nA. PPI\nB. Inflation\nC. WPI\n\n1. Index tracking prices received by producers\n2. Indian wholesale goods price index\n3. Sustained rise in general prices",
   [
    "A–1   B–3   C–2",
    "A–3   B–1   C–2",
    "A–3   B–2   C–1",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–1   B–3   C–2\nPPI — Index tracking prices received by producers\nInflation — Sustained rise in general prices\nWPI — Indian wholesale goods price index"
  ],
  [
   "Assertion (A) — Prices fall when inflation slows from 8% to 4%\nReason (R) — Positive inflation raises the general price level\nChoose the correct option",
   [
    "A false, R true",
    "A true, R false",
    "Both true and R explains A",
    "Both true but R does not explain A"
   ],
   "Correct answer — A false, R true\nPrices still rise at 4%, just more slowly."
  ],
  [
   "Which statements are correct?\n1. Smaller packets at the same price mean deflation\n2. The basic short-run Phillips relationship between unemployment and inflation is positive",
   [
    "Both",
    "2 only",
    "Neither",
    "1 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nAt the same price, a smaller quantity means shrinkflation and lower quality means skimpflation. Sharp price rises confined to selected goods indicate skewflation.\nInflation and unemployment can move inversely in the short run. Stagflation combines slow growth, high unemployment and high inflation."
  ],
  [
   "Choose the economic concept described below\nPossible short-run inverse link between unemployment and inflation",
   [
    "Laffer curve",
    "Phillips curve",
    "Kuznets curve",
    "Lorenz curve"
   ],
   "Correct answer — Phillips curve\nInflation and unemployment can move inversely in the short run. Stagflation combines slow growth, high unemployment and high inflation."
  ],
  [
   "With expectations fixed, what may expansion from B to A cost on this curve?",
   [
    "Higher inflation",
    "Zero output",
    "Unchanged inflation",
    "Higher unemployment"
   ],
   "Correct answer — Higher inflation\nMoving towards A trades lower unemployment for higher inflation."
  ],
  [
   "Soap still costs ₹40 but weight drops from 100 to 80 g. How should prices be compared?",
   [
    "Check packet colour only",
    "Call it deflation directly",
    "Compare price per gram",
    "Check packet price only"
   ],
   "Correct answer — Compare price per gram\n₹40/100 g = ₹0.40/g versus ₹40/80 g = ₹0.50/g."
  ],
  [
   "Choose the economic concept described below\nSustained fall in general prices",
   [
    "Deflation",
    "Creeping inflation",
    "Technical recession",
    "Cost-push inflation"
   ],
   "Correct answer — Deflation\nDeflation is a falling general price level. Reflation uses policy to revive weak demand, prices and output."
  ],
  [
   "Choose the economic concept described below\nLinking old and new index series with different bases",
   [
    "Seasonal adjustment",
    "Weighting",
    "Splicing",
    "Deflation"
   ],
   "Correct answer — Splicing\nThe revised WPI basket appeared in 2017. The Ramesh Chand group worked on rebasing. Splicing links old and new series."
  ],
  [
   "Identify the concept described\nIndian wholesale goods price index",
   [
    "GDP deflator",
    "PPI",
    "CPI",
    "WPI"
   ],
   "Correct answer — WPI\nThe Office of the Economic Adviser, DPIIT, tracks wholesale goods, excluding services. The 2011–12 basket had 697 items — 117 primary, 16 fuel and power, 564 manufactured."
  ],
  [
   "Choose the economic concept described below\nMeasure of retail price changes in a household basket",
   [
    "GDP deflator",
    "CPI",
    "WPI",
    "PPI"
   ],
   "Correct answer — CPI\nNSO’s earlier rural, urban and weighted combined retail indices used 2012. The Labour Bureau’s industrial workers’ CPI uses 2016."
  ],
  [
   "Index rises from 160 to 172. Find inflation (%)",
   [
    "7.5",
    "12",
    "107.5",
    "6.98"
   ],
   "Correct answer — 7.5\n(172 − 160) ÷ 160 × 100 = 7.5%"
  ],
  [
   "Choose the economic concept described below\nPolicy direction raising rates to restrain excess demand",
   [
    "Monetary tightening",
    "Accommodative stance",
    "Moral suasion",
    "Helicopter money"
   ],
   "Correct answer — Monetary tightening\nInterest rates affect demand. Stock measures address hoarding, while competition enforcement addresses cartels."
  ],
  [
   "Which statements are correct?\n1. Indian WPI directly covers services\n2. Deflation lowers general prices",
   [
    "Both",
    "2 only",
    "1 only",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nThe Office of the Economic Adviser, DPIIT, tracks wholesale goods, excluding services. The 2011–12 basket had 697 items — 117 primary, 16 fuel and power, 564 manufactured.\nDeflation is a falling general price level. Reflation uses policy to revive weak demand, prices and output."
  ],
  [
   "Fill in the blank\nLargest weight in the 2012-base combined CPI — ____",
   [
    "Food and beverages",
    "Housing",
    "Fuel and light",
    "Clothing and footwear"
   ],
   "Correct answer — Food and beverages\nThe six groups were food and beverages, pan/tobacco/intoxicants, clothing and footwear, housing, fuel and light, and miscellaneous. Headline covers all groups. Core usually excludes food and fuel."
  ],
  [
   "Match List I with List II\n\nA. Cost-push inflation\nB. Creeping inflation\nC. Structural inflation\n\n1. Price pressure from persistent storage and transport bottlenecks\n2. Price pressure from costlier crude oil\n3. Lecture term for slow inflation up to about 3% annually",
   [
    "A–2   B–3   C–1",
    "A–3   B–1   C–2",
    "A–1   B–2   C–3",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–2   B–3   C–1\nCost-push inflation — Price pressure from costlier crude oil\nCreeping inflation — Lecture term for slow inflation up to about 3% annually\nStructural inflation — Price pressure from persistent storage and transport bottlenecks"
  ],
  [
   "Which combination describes A to B?",
   [
    "Both lower",
    "Higher unemployment and lower inflation",
    "Both higher",
    "Lower unemployment and higher inflation"
   ],
   "Correct answer — Higher unemployment and lower inflation\nMoving right to B increases unemployment and lowers inflation."
  ],
  [
   "Which statements are correct?\n1. A rise from 100 to 105 equals 5%\n2. Inflation need not raise every individual price",
   [
    "1 only",
    "Both",
    "Neither",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nInflation = (new index − old index) ÷ old index × 100. Within one series, 125 to 135 is 10 points or 8%.\nA sustained increase in the general price level reduces purchasing power. Higher prices for essentials hit low-income families especially hard."
  ],
  [
   "At unemployment equal to A, where does the short-run curve shift when expected inflation rises?",
   [
    "Above A",
    "On horizontal axis",
    "Exactly at B only",
    "Below A"
   ],
   "Correct answer — Above A\nHigher expectations shift the curve up at given unemployment."
  ],
  [
   "Choose the correct option\nItem count in 2011–12 WPI basket — ____",
   [
    "957",
    "676",
    "697",
    "448"
   ],
   "Correct answer — 697\nThe cited revised DPIIT WPI uses 2022–23 and 957 items, compared with 697 under the 2011–12 base."
  ],
  [
   "Choose the economic concept described below\nLaw predicting declining food expenditure share as income rises",
   [
    "Gresham’s law",
    "Engel’s law",
    "Say’s law",
    "Bennett’s law"
   ],
   "Correct answer — Engel’s law\nAs income rises, food’s budget share falls (Engel). Diets diversify as the share of starchy staples falls (Bennett)."
  ],
  [
   "Assertion (A) — Food expenditure share may fall with rising income\nReason (R) — A falling share implies lower rupee spending too\nChoose the correct option",
   [
    "A false, R true",
    "Both true and R explains A",
    "Both true but R does not explain A",
    "A true, R false"
   ],
   "Correct answer — A true, R false\n₹40/₹100 = 40%, but ₹60/₹200 = 30%. Spending rose while its share fell."
  ],
  [
   "Choose the economic concept described below\nPressure as aggregate spending grows faster than capacity",
   [
    "Structural inflation",
    "Demand-pull inflation",
    "Technical recession",
    "Cost-push inflation"
   ],
   "Correct answer — Demand-pull inflation\nDemand outpaces capacity, for example when easy credit boosts spending. NAIRU is the unemployment rate consistent with non-accelerating inflation."
  ],
  [
   "Choose the economic concept described below\nReducing packet contents at unchanged price",
   [
    "Shrinkflation",
    "Skimpflation",
    "Reflation",
    "Deflation"
   ],
   "Correct answer — Shrinkflation\nAt the same price, a smaller quantity means shrinkflation and lower quality means skimpflation. Sharp price rises confined to selected goods indicate skewflation."
  ],
  [
   "Base year of MoSPI’s revised CPI series?",
   [
    "2027",
    "2024",
    "2025",
    "2021"
   ],
   "Correct answer — 2024\nThe cited MoSPI update uses 2024 = 100 from January 2026. The old 2012 weights cannot be carried over."
  ],
  [
   "Assertion (A) — Costlier diesel may raise retail vegetable prices\nReason (R) — Higher diesel prices can raise freight costs to market\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A false, R true",
    "Both true and R explains A",
    "A true, R false"
   ],
   "Correct answer — Both true and R explains A\nHigher freight charges can be passed into retail prices."
  ],
  [
   "Choose the economic concept described below\nDenominator in annual inflation calculation",
   [
    "Current year GDP",
    "Average of both",
    "Comparable previous year index",
    "Current index"
   ],
   "Correct answer — Comparable previous year index\nInflation = (new index − old index) ÷ old index × 100. Within one series, 125 to 135 is 10 points or 8%."
  ],
  [
   "Which curve shows this traditional short-run relationship?",
   [
    "Phillips",
    "Kuznets",
    "Laffer",
    "Lorenz"
   ],
   "Correct answer — Phillips\nThe axes are inflation and unemployment."
  ],
  [
   "Which statements are correct?\n1. Poor cold storage is an obstacle to currency issuance\n2. CPI measures consumer prices at wholesale level",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nStorage, road and freight bottlenecks restrict supply. Bharatmala, freight corridors, Gati Shakti and logistics reforms can ease them.\nNSO’s earlier rural, urban and weighted combined retail indices used 2012. The Labour Bureau’s industrial workers’ CPI uses 2016."
  ],
  [
   "Which statements are correct?\n1. Monetary policy can take time to have its full effect\n2. SDF does not require collateral for banks",
   [
    "2 only",
    "1 only",
    "Both",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nA repo increase can raise marginal funding and lending rates, slowing credit demand and spending after a lag.\nBoth absorb surplus funds. Reverse repo uses collateral. The Standing Deposit Facility is uncollateralised and forms the corridor floor."
  ],
  [
   "NDTL ₹2500 crore, assumed SLR 18%. Find required liquid assets",
   [
    "500",
    "2050",
    "45",
    "450"
   ],
   "Correct answer — 450\n2500 × 18% = ₹450 crore"
  ],
  [
   "Choose the economic concept described below\nWho has the casting vote in a tied MPC decision?",
   [
    "Finance Minister",
    "Finance Secretary",
    "RBI Governor",
    "Chief Economic Adviser"
   ],
   "Correct answer — RBI Governor\nThe RBI and central government each supply three members. The Governor chairs the MPC and breaks ties. Decisions follow a majority vote."
  ],
  [
   "Which statements are correct?\n1. NDTL includes both time and demand liabilities\n2. RBI open market purchases reduce banking liquidity",
   [
    "Neither",
    "1 only",
    "Both",
    "2 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nNet demand and time liabilities form the reserve base. Demand deposits are payable on request. Time deposits have agreed maturities.\nOutright purchases and sales of government securities change liquidity. NDS-OM matches trading orders. e-Kuber is the RBI’s core banking system."
  ],
  [
   "Which statements are correct?\n1. MPC must meet at least six times annually by law\n2. CRR cash is kept with SEBI",
   [
    "2 only",
    "Both",
    "1 only",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nThe law requires at least four meetings annually. Six is the usual schedule.\nBanks hold cash with the RBI equal to NDTL × CRR (%) ÷ 100. Raising CRR reduces funds available for lending."
  ],
  [
   "Under which arrangement does a bank sell securities to RBI and agree to repurchase on fixed terms?",
   [
    "Repo",
    "Outright OMO sale",
    "CRR",
    "SDF"
   ],
   "Correct answer — Repo\nThe RBI lends against eligible securities. Overnight and term repos differ in maturity. A rate rise can increase funding costs."
  ],
  [
   "Assertion (A) — RBI open market sales immediately increase liquidity\nReason (R) — Buyers pay RBI from their funds\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A true, R false",
    "Both true and R explains A",
    "A false, R true"
   ],
   "Correct answer — A false, R true\nBuyers pay RBI, draining liquidity."
  ],
  [
   "Choose the economic concept described below\nInfluencing banks through persuasion instead of orders",
   [
    "Monetary tightening",
    "Moral suasion",
    "Monetary transmission",
    "Margin"
   ],
   "Correct answer — Moral suasion\nMoral suasion persuades, direct action enforces, and rationing caps credit. A higher margin reduces the loan against the same collateral."
  ],
  [
   "Choose the economic concept described below\nMilton Friedman’s direct money distribution thought experiment",
   [
    "Margin",
    "Moral suasion",
    "Accommodative stance",
    "Helicopter money"
   ],
   "Correct answer — Helicopter money\nMilton Friedman’s helicopter drop illustrates direct money injection. Negative rates charge banks on some central-bank balances. Japan is a historical example."
  ],
  [
   "Choose the economic concept described below\nRBI outright purchases or sales of government securities",
   [
    "LAF",
    "Repo",
    "SDF",
    "OMO"
   ],
   "Correct answer — OMO\nOutright purchases and sales of government securities change liquidity. NDS-OM matches trading orders. e-Kuber is the RBI’s core banking system."
  ],
  [
   "Which operation durably absorbs surplus cash from the market?",
   [
    "Sell government bonds",
    "Buy foreign currency with rupees",
    "Lend more to banks",
    "Buy government bonds"
   ],
   "Correct answer — Sell government bonds\nBuyers pay the central bank for bonds, withdrawing surplus funds."
  ],
  [
   "Assertion (A) — Governor has no casting vote in a tie\nReason (R) — MPC must meet at least four times annually\nChoose the correct option",
   [
    "A false, R true",
    "Both true and R explains A",
    "A true, R false",
    "Both true but R does not explain A"
   ],
   "Correct answer — Both true but R does not explain A\nThe meeting minimum does not explain the casting vote."
  ],
  [
   "Choose the correct option\nCash reserve against additional liabilities over a specified period — ____",
   [
    "CAR",
    "I-CRR",
    "CRR",
    "NDTL"
   ],
   "Correct answer — I-CRR\nIncremental CRR applies to the rise in NDTL over a specified period. It can temporarily absorb a liquidity surge."
  ],
  [
   "Identify the correct answer\nSpecial overnight marginal borrowing window for eligible banks — ____",
   [
    "MSF",
    "LAF",
    "Repo",
    "SDF"
   ],
   "Correct answer — MSF\nThe Marginal Standing Facility provides emergency overnight funds against permitted SLR securities within limits. It sets the corridor ceiling."
  ],
  [
   "Which statements are correct?\n1. Higher margin lowers loan limit at fixed collateral value\n2. Eligible government securities are prohibited under SLR",
   [
    "Neither",
    "2 only",
    "Both",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nLoan limit = collateral × (1 − margin fraction). On ₹1 lakh, 20% allows ₹80,000 and 30% allows ₹70,000. This is selective credit control.\nBanks hold eligible liquid assets such as cash, gold and approved securities equal to NDTL × SLR (%) ÷ 100."
  ],
  [
   "Abbreviation for net demand and time liabilities?",
   [
    "SLR",
    "I-CRR",
    "NDTL",
    "CRR"
   ],
   "Correct answer — NDTL\nNet demand and time liabilities form the reserve base. Demand deposits are payable on request. Time deposits have agreed maturities."
  ],
  [
   "Which statements are correct?\n1. Moral suasion is qualitative\n2. Governor casts the deciding vote in a tie",
   [
    "Both",
    "1 only",
    "Neither",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nMoral suasion persuades, direct action enforces, and rationing caps credit. A higher margin reduces the loan against the same collateral.\nThe RBI and central government each supply three members. The Governor chairs the MPC and breaks ties. Decisions follow a majority vote."
  ],
  [
   "NDTL ₹6000 crore, assumed CRR 4%. Find cash reserves in crore",
   [
    "24",
    "240",
    "1500",
    "5760"
   ],
   "Correct answer — 240\n6000 × 4% = ₹240 crore"
  ],
  [
   "Choose the correct answer\nAbbreviation for Liquidity Adjustment Facility — ____",
   [
    "Repo",
    "OMO",
    "SDF",
    "LAF"
   ],
   "Correct answer — LAF\nIntroduced in 2000, the Liquidity Adjustment Facility helps keep overnight market rates near the policy repo rate."
  ],
  [
   "Identify the correct answer\nMinimum annual MPC meetings under RBI Act — ____",
   [
    "4",
    "8",
    "12",
    "6"
   ],
   "Correct answer — 4\nThe law requires at least four meetings annually. Six is the usual schedule."
  ],
  [
   "Choose the correct option\nRBI absorbs surplus bank liquidity without collateral — ____",
   [
    "SDF",
    "LAF",
    "Repo",
    "MSF"
   ],
   "Correct answer — SDF\nBoth absorb surplus funds. Reverse repo uses collateral. The Standing Deposit Facility is uncollateralised and forms the corridor floor."
  ],
  [
   "Match List I with List II\n\nA. Monetary transmission\nB. Margin\nC. Accommodative stance\n\n1. Share of collateral value excluded from borrowing\n2. Bias towards monetary easing to support growth\n3. Passage of repo changes into lending rates and spending",
   [
    "A–2   B–1   C–3",
    "A–3   B–2   C–1",
    "A–1   B–2   C–3",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–3   B–1   C–2\nMonetary transmission — Passage of repo changes into lending rates and spending\nMargin — Share of collateral value excluded from borrowing\nAccommodative stance — Bias towards monetary easing to support growth"
  ],
  [
   "Choose the economic concept described below\nPrimary monetary policy objective considering growth",
   [
    "Stable exchange rate",
    "Tax collection",
    "Price stability",
    "Export growth"
   ],
   "Correct answer — Price stability\nPrice stability is pursued with growth in mind. Credit also affects employment and exchange rates. The lecture gives a 4% CPI target with a 2–6% band."
  ],
  [
   "Identify the concept described\nStatutory share of liquid assets maintained by banks themselves",
   [
    "SLR",
    "CAR",
    "CRR",
    "NDTL"
   ],
   "Correct answer — SLR\nBanks hold eligible liquid assets such as cash, gold and approved securities equal to NDTL × SLR (%) ÷ 100."
  ],
  [
   "Choose the economic concept described below\nBias towards monetary easing to support growth",
   [
    "Accommodative stance",
    "Monetary tightening",
    "Margin",
    "Moral suasion"
   ],
   "Correct answer — Accommodative stance\nA dovish stance eases borrowing to support demand. A hawkish stance tightens credit to curb inflation. Neutral leaves both directions open."
  ],
  [
   "Match List I with List II\n\nA. Monetary transmission\nB. Moral suasion\nC. Accommodative stance\n\n1. Bias towards monetary easing to support growth\n2. Passage of repo changes into lending rates and spending\n3. Influencing banks through persuasion instead of orders",
   [
    "A–2   B–3   C–1",
    "A–2   B–1   C–3",
    "A–3   B–1   C–2",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–2   B–3   C–1\nMonetary transmission — Passage of repo changes into lending rates and spending\nMoral suasion — Influencing banks through persuasion instead of orders\nAccommodative stance — Bias towards monetary easing to support growth"
  ],
  [
   "Identify the concept described\nMandatory cash balance ratio with RBI",
   [
    "I-CRR",
    "CRR",
    "CAR",
    "SLR"
   ],
   "Correct answer — CRR\nBanks hold cash with the RBI equal to NDTL × CRR (%) ÷ 100. Raising CRR reduces funds available for lending."
  ],
  [
   "Collateral ₹8 lakh, margin 25%. Find maximum loan in lakh",
   [
    "8",
    "6",
    "10",
    "2"
   ],
   "Correct answer — 6\n₹8 lakh × (1 − 0.25) = ₹6 lakh"
  ],
  [
   "Which statements are correct?\n1. Price stability is RBI’s primary monetary objective\n2. MPC determines policy repo rate",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nPrice stability is pursued with growth in mind. Credit also affects employment and exchange rates. The lecture gives a 4% CPI target with a 2–6% band.\nThe Technical Advisory Committee advised the Governor, who decided. The Urjit Patel Committee proposed CPI targeting. The statutory MPC began in 2016."
  ],
  [
   "Assertion (A) — Higher CRR may reduce lendable funds, other things equal\nReason (R) — Banks must keep more cash with RBI at unchanged NDTL\nChoose the correct option",
   [
    "A false, R true",
    "A true, R false",
    "Both true and R explains A",
    "Both true but R does not explain A"
   ],
   "Correct answer — Both true and R explains A\nAt fixed liabilities more cash must be reserved."
  ],
  [
   "Identify the correct answer\nStatutory committee determining India’s repo rate — ____",
   [
    "Bank board",
    "Finance Commission",
    "SEBI",
    "MPC"
   ],
   "Correct answer — MPC\nThe Technical Advisory Committee advised the Governor, who decided. The Urjit Patel Committee proposed CPI targeting. The statutory MPC began in 2016."
  ],
  [
   "Fill in the blank\nStatutory regulator of Indian securities markets — ____",
   [
    "SEBI",
    "RBI",
    "PFRDA",
    "IRDAI"
   ],
   "Correct answer — SEBI\nEstablished in 1988, SEBI gained statutory powers in 1992 to regulate markets, disclosures and investor protection."
  ],
  [
   "Which statements are correct?\n1. Ordinary debenture holders are equity shareholders\n2. IRDAI is India’s principal stock market regulator",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nDebentures are company debt. They may be fully, partly or non-convertible. Creditors and shareholders have different claims.\nEstablished in 1988, SEBI gained statutory powers in 1992 to regulate markets, disclosures and investor protection."
  ],
  [
   "Choose the economic concept described below\nMarket for short-term funds up to one year",
   [
    "Long-term bond market",
    "Money market",
    "Commodity market",
    "Capital market"
   ],
   "Correct answer — Money market\nMoney markets meet working-capital and short-term liquidity needs. Banks, the RBI, financial institutions and eligible firms use secured and unsecured transactions."
  ],
  [
   "Choose the economic concept described below\nGain at maturity on a T-bill bought below face value",
   [
    "Bonus shares",
    "Dividend",
    "Coupon payments",
    "Discount gain"
   ],
   "Correct answer — Discount gain\nA ₹100 bill bought at ₹96 earns ₹4. Return = (face value − issue price) ÷ issue price × 100 ≈ 4.17%."
  ],
  [
   "Bill bought for ₹120 pays ₹126. Find holding-period return (%)",
   [
    "4.76",
    "6",
    "5",
    "105"
   ],
   "Correct answer — 5\n(126 − 120) ÷ 120 × 100 = 5%"
  ],
  [
   "Fill in the blank\nSettlement on the next working settlement day after trade — ____",
   [
    "T+1",
    "T+3",
    "T+2",
    "T+0"
   ],
   "Correct answer — T+1\nT is trade day. T+1 settles the next business day, optional T+0 the same day. The general 25% public shareholding norm has exceptions."
  ],
  [
   "Which statements are correct?\n1. Only the stock market can meet short-term working capital needs\n2. Cash Management Bills mature in under 91 days",
   [
    "Both",
    "2 only",
    "Neither",
    "1 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nMoney markets meet working-capital and short-term liquidity needs. Banks, the RBI, financial institutions and eligible firms use secured and unsecured transactions.\nUsed in India since 2010 for temporary government cash gaps, these bills mature in under 91 days. States borrow through State Development Loans."
  ],
  [
   "Choose the correct option\nUnsecured short-term instrument issued by eligible companies — ____",
   [
    "Treasury bills",
    "Cash Management Bills",
    "Certificate of Deposit",
    "Commercial paper"
   ],
   "Correct answer — Commercial paper\nA certificate of deposit is negotiable. Commercial paper is unsecured short-term debt. The notes give seven days to one year for bank CDs and CP."
  ],
  [
   "Fill in the blank\nDraft offer document submitted for review before a public issue — ____",
   [
    "DRHP",
    "Final prospectus",
    "Credit rating letter",
    "Annual report"
   ],
   "Correct answer — DRHP\nCheck the draft prospectus for operations, financials, risks and use of proceeds. SEBI review guarantees no return."
  ],
  [
   "Choose the economic concept described below\nInstrument representing a creditor’s claim on a company",
   [
    "Preference share",
    "Ordinary share",
    "Warrant",
    "Debenture"
   ],
   "Correct answer — Debenture\nDebentures are company debt. They may be fully, partly or non-convertible. Creditors and shareholders have different claims."
  ],
  [
   "Match List I with List II\n\nA. Underwriting\nB. DFHI\nC. Secondary market\n\n1. Contractual commitment to take unsubscribed securities\n2. Trading existing shares between investors\n3. Discount house established in 1988 to develop money markets",
   [
    "A–1   B–2   C–3",
    "A–1   B–3   C–2",
    "A–2   B–1   C–3",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–1   B–3   C–2\nUnderwriting — Contractual commitment to take unsubscribed securities\nDFHI — Discount house established in 1988 to develop money markets\nSecondary market — Trading existing shares between investors"
  ],
  [
   "Which statements are correct?\n1. Market capitalisation uses outstanding shares\n2. T+1 means next working settlement day",
   [
    "2 only",
    "Both",
    "1 only",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nMarket capitalisation = price per share × outstanding shares. Blue chips are established firms. Bulls expect rises and bears declines. Insider and circular trading damage market integrity.\nT is trade day. T+1 settles the next business day, optional T+0 the same day. The general 25% public shareholding norm has exceptions."
  ],
  [
   "Fill in the blank\nBSE’s flagship 30-stock index — ____",
   [
    "BSE 100",
    "Nifty Bank",
    "Nifty 50",
    "Sensex"
   ],
   "Correct answer — Sensex\nSensex tracks 30 stocks and Nifty 50 tracks 50. Individual shares may move differently."
  ],
  [
   "12 crore shares outstanding at ₹45 each. Find market cap in crore",
   [
    "540",
    "57",
    "450",
    "54"
   ],
   "Correct answer — 540\n12 crore × ₹45 = ₹540 crore"
  ],
  [
   "Market rates are stable but the issuer lacks funds for its next payment. Which risk arises?",
   [
    "Exchange risk",
    "Default risk",
    "Reinvestment risk",
    "Inflation risk only"
   ],
   "Correct answer — Default risk\nThe risk is missed payment despite stable market rates."
  ],
  [
   "Identify the correct answer\nZero-coupon Indian government securities normally lasting 91, 182 or 364 days — ____",
   [
    "Treasury bills",
    "Cash Management Bills",
    "Certificate of Deposit",
    "Commercial paper"
   ],
   "Correct answer — Treasury bills\nThe Centre’s 91-, 182- and 364-day zero-coupon bills are issued at a discount and redeemed at face value."
  ],
  [
   "Fill in the blank\nSpecial bill for temporary government cash shortages under 91 days — ____",
   [
    "Treasury bills",
    "Cash Management Bills",
    "Commercial paper",
    "Certificate of Deposit"
   ],
   "Correct answer — Cash Management Bills\nUsed in India since 2010 for temporary government cash gaps, these bills mature in under 91 days. States borrow through State Development Loans."
  ],
  [
   "Assertion (A) — A coupon-free treasury bill can earn income\nReason (R) — It can be bought below face value and redeemed at face value\nChoose the correct option",
   [
    "A true, R false",
    "Both true but R does not explain A",
    "A false, R true",
    "Both true and R explains A"
   ],
   "Correct answer — Both true and R explains A\nRedemption at face value generates the discount gain."
  ],
  [
   "Which statements are correct?\n1. Commercial paper must generally be secured by real estate\n2. T-bills usually pay regular coupons",
   [
    "Both",
    "1 only",
    "Neither",
    "2 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nA certificate of deposit is negotiable. Commercial paper is unsecured short-term debt. The notes give seven days to one year for bank CDs and CP.\nThe Centre’s 91-, 182- and 364-day zero-coupon bills are issued at a discount and redeemed at face value."
  ],
  [
   "Assertion (A) — SEBI review rules out IPO losses\nReason (R) — Market price may fall below issue price\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A false, R true",
    "A true, R false",
    "Both true and R explains A"
   ],
   "Correct answer — A false, R true\nMarket prices can fall below issue price even after review."
  ],
  [
   "Choose the economic concept described below\nRisk that the issuer fails to pay",
   [
    "Currency risk",
    "Credit risk",
    "Interest rate risk",
    "Reinvestment risk"
   ],
   "Correct answer — Credit risk\nFor equal maturities, lower ratings usually require higher yields. Even government bonds carry interest-rate risk."
  ],
  [
   "Match List I with List II\n\nA. T+1\nB. Preference share\nC. Discount gain\n\n1. Gain at maturity on a T-bill bought below face value\n2. Capital with dividend priority over ordinary shares\n3. Settlement on the next working settlement day after trade",
   [
    "A–3   B–2   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–3   B–2   C–1\nT+1 — Settlement on the next working settlement day after trade\nPreference share — Capital with dividend priority over ordinary shares\nDiscount gain — Gain at maturity on a T-bill bought below face value"
  ],
  [
   "Choose the economic concept described below\nCapital with dividend priority over ordinary shares",
   [
    "Preference share",
    "Debenture",
    "Ordinary share",
    "Warrant"
   ],
   "Correct answer — Preference share\nEquity generally carries voting rights and variable dividends. Preference shares have priority for dividends and capital repayment but may have restricted votes."
  ],
  [
   "Which statements are correct?\n1. SEBI review guarantees investment profit\n2. The issuer receives proceeds from resale of existing shares",
   [
    "Neither",
    "1 only",
    "2 only",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nCheck the draft prospectus for operations, financials, risks and use of proceeds. SEBI review guarantees no return.\nInvestors trade existing securities. Demat accounts hold them electronically. Retail Direct Gilt accounts give individuals access to government securities."
  ],
  [
   "Choose the economic concept described below\nOrganised platform trading listed shares",
   [
    "Depository",
    "Stock exchange",
    "Primary issue",
    "Clearing corporation"
   ],
   "Correct answer — Stock exchange\nAmsterdam (1602) is an early example. BSE (1875) has the Sensex, NSE (1992) the Nifty 50, and India INX (2017) operates in GIFT City."
  ],
  [
   "Match List I with List II\n\nA. Government securities\nB. Market capitalisation\nC. Primary market\n\n1. General category of dated central government debt\n2. Market for newly issued securities\n3. Share price multiplied by outstanding shares",
   [
    "A–1   B–3   C–2",
    "A–1   B–2   C–3",
    "A–2   B–3   C–1",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–1   B–3   C–2\nGovernment securities — General category of dated central government debt\nMarket capitalisation — Share price multiplied by outstanding shares\nPrimary market — Market for newly issued securities"
  ],
  [
   "Kiran buys existing shares on an exchange. Ignoring fees, who receives payment?",
   [
    "Issue underwriter",
    "Company as fresh capital",
    "Selling investor",
    "SEBI"
   ],
   "Correct answer — Selling investor\nExisting shares change hands between investors. The issuer receives no new funds."
  ],
  [
   "Which statements are correct?\n1. New shares are issued in the primary market\n2. Preference shares have dividend priority over ordinary shares",
   [
    "2 only",
    "Both",
    "1 only",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nAn IPO is the first public offer. An FPO is a subsequent offer by a listed firm. Rights issues are proportional offers to existing holders. IPO examples include LIC (2022) and Hyundai Motor India (2024).\nEquity generally carries voting rights and variable dividends. Preference shares have priority for dividends and capital repayment but may have restricted votes."
  ],
  [
   "Assertion (A) — With unchanged share count a price fall lowers market cap\nReason (R) — Market cap uses face value\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A true, R false",
    "A false, R true",
    "Both true and R explains A"
   ],
   "Correct answer — A true, R false\nMarket price, not face value, enters market capitalisation."
  ],
  [
   "Choose the economic concept described below\nAccepts deposits and payments but cannot lend on its own account",
   [
    "Cooperative bank",
    "RRB",
    "Small finance bank",
    "Payments bank"
   ],
   "Correct answer — Payments bank\nPayments banks accept demand deposits and process transfers but cannot lend. The notes cite Airtel and a ₹2 lakh individual end-of-day cap."
  ],
  [
   "Match List I with List II\n\nA. ULIP\nB. Bank of Bengal\nC. Taking deposits and lending\n\n1. Unit-linked insurance with market investment\n2. Main intermediation functions of commercial banks\n3. Bank of Calcutta’s new name in 1809",
   [
    "A–2   B–1   C–3",
    "A–1   B–2   C–3",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–1   B–3   C–2\nULIP — Unit-linked insurance with market investment\nBank of Bengal — Bank of Calcutta’s new name in 1809\nTaking deposits and lending — Main intermediation functions of commercial banks"
  ],
  [
   "Which statements are correct?\n1. Osborne Smith was RBI’s first Indian governor\n2. Bank of Calcutta became Bank of Bombay",
   [
    "Both",
    "2 only",
    "Neither",
    "1 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nOsborne Smith was the first governor and C. D. Deshmukh the first Indian governor. RBI was nationalised in 1949.\nBank of Hindustan (1770), Calcutta (1806, renamed Bengal in 1809), Bombay (1840) and Madras (1843)."
  ],
  [
   "Identify the correct answer\nRural bank jointly funded by Centre, state and sponsor bank — ____",
   [
    "RRB",
    "Small finance bank",
    "Payments bank",
    "Foreign bank"
   ],
   "Correct answer — RRB\nLaunched 2 October 1975. RRB Act 1976. Traditional ownership is Centre 50%, sponsor bank 35%, state 15%. RRBs serve rural and vulnerable borrowers."
  ],
  [
   "Identify the correct answer\nProcess of making coins — ____",
   [
    "Clearing",
    "Printing",
    "Settlement",
    "Minting"
   ],
   "Correct answer — Minting\nNote presses operate in Nashik, Dewas, Mysuru and Salboni. Mints operate in Mumbai, Kolkata, Hyderabad and Noida."
  ],
  [
   "Choose the correct answer\nFirst Indian governor of RBI — ____",
   [
    "Benegal Rama Rau",
    "Osborne Smith",
    "Manmohan Singh",
    "C. D. Deshmukh"
   ],
   "Correct answer — C. D. Deshmukh\nOsborne Smith was the first governor and C. D. Deshmukh the first Indian governor. RBI was nationalised in 1949."
  ],
  [
   "Choose the correct option\nDepositary receipt issued in India by a foreign firm — ____",
   [
    "IDR",
    "GDR",
    "ADR",
    "P-note"
   ],
   "Correct answer — IDR\nInfosys issued US ADRs, Reliance GDRs and Standard Chartered Indian IDRs. Identify both issuer and market."
  ],
  [
   "Choose the economic concept described below\nMember-owned bank based on cooperation",
   [
    "Small finance bank",
    "RRB",
    "Payments bank",
    "Cooperative bank"
   ],
   "Correct answer — Cooperative bank\nMember service is central. Cooperative law and banking rules differ. Short-term chain: state cooperative bank → district central cooperative bank → PACS."
  ],
  [
   "Choose the correct option\nNumber of major banks nationalised in July 1969 — ____",
   [
    "20",
    "12",
    "14",
    "6"
   ],
   "Correct answer — 14\nIndia nationalised 14 banks in July 1969 and six in April 1980 to expand rural and priority lending. The lecture counts 12 public banks after mergers."
  ],
  [
   "Match List I with List II\n\nA. 1935\nB. Differentiated banking\nC. Open-ended fund\n\n1. Bank licensing model with limited scope\n2. Mutual fund normally allowing ongoing purchase and redemption\n3. Year RBI began operations",
   [
    "A–1   B–2   C–3",
    "A–1   B–3   C–2",
    "A–3   B–1   C–2",
    "A–3   B–2   C–1"
   ],
   "Correct answer — A–3   B–1   C–2\n1935 — Year RBI began operations\nDifferentiated banking — Bank licensing model with limited scope\nOpen-ended fund — Mutual fund normally allowing ongoing purchase and redemption"
  ],
  [
   "Fill in the blank\nDeposit threshold for nationalisation in 1980 — ____",
   [
    "₹50 crore",
    "₹100 crore",
    "₹200 crore",
    "₹500 crore"
   ],
   "Correct answer — ₹200 crore\nDeposit thresholds were ₹50 crore for 14 banks in 1969 and ₹200 crore for six in 1980. These measured deposits, not capital."
  ],
  [
   "Assertion (A) — Payments banks cannot lend directly\nReason (R) — SBI was formed in 1955\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A false, R true",
    "Both true and R explains A",
    "A true, R false"
   ],
   "Correct answer — Both true but R does not explain A\nSBI’s founding year is unrelated to payments bank licensing."
  ],
  [
   "Identify the correct answer\nBank taking over Imperial Bank business in 1955 — ____",
   [
    "PNB",
    "SBI",
    "RBI",
    "Bank of India"
   ],
   "Correct answer — SBI\nThe three Presidency Banks formed Imperial Bank in 1921, which became SBI in 1955."
  ],
  [
   "Which statements are correct?\n1. Sponsor banks hold no RRB capital\n2. The first RRB was established in 1975",
   [
    "2 only",
    "1 only",
    "Both",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nLaunched 2 October 1975. RRB Act 1976. Traditional ownership is Centre 50%, sponsor bank 35%, state 15%. RRBs serve rural and vulnerable borrowers.\nEarly RRB districts in 1975 included Moradabad, Gorakhpur, Malda, Jaipur and Bhiwani. The first was linked to Moradabad."
  ],
  [
   "Which statements are correct?\n1. RBI nationalisation occurred in 1935\n2. Six major banks were nationalised in 1980",
   [
    "2 only",
    "Neither",
    "Both",
    "1 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nHilton Young Commission → RBI Act 1934 → operations on 1 April 1935 → nationalisation in 1949. RBI serves banks and government and manages currency.\nIndia nationalised 14 banks in July 1969 and six in April 1980 to expand rural and priority lending. The lecture counts 12 public banks after mergers."
  ],
  [
   "Which statements are correct?\n1. A cooperative bank cannot be scheduled\n2. The ₹1 note carries the RBI governor’s signature",
   [
    "1 only",
    "2 only",
    "Both",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nCommercial banks include public, private, foreign and rural regional banks. Scheduled banks may be commercial or cooperative.\nThe government issues coins and ₹1 notes. Minimum reserves total ₹200 crore in gold and foreign securities, including at least ₹115 crore in gold."
  ],
  [
   "Choose the correct option\nReceipt representing foreign shares in US markets — ____",
   [
    "IDR",
    "GDR",
    "ADR",
    "P-note"
   ],
   "Correct answer — ADR\nADRs access US capital, GDRs international markets and IDRs Indian capital for foreign companies."
  ],
  [
   "Identify the correct answer\nAuthority issuing India’s ₹1 note — ____",
   [
    "RBI",
    "SBI",
    "Finance Commission",
    "Government of India"
   ],
   "Correct answer — Government of India\nThe government issues coins and ₹1 notes. Minimum reserves total ₹200 crore in gold and foreign securities, including at least ₹115 crore in gold."
  ],
  [
   "Which statements are correct?\n1. SBI was formed in 1969\n2. Open-ended funds usually prohibit continuous redemption",
   [
    "Both",
    "1 only",
    "Neither",
    "2 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nThe three Presidency Banks formed Imperial Bank in 1921, which became SBI in 1955.\nOpen-ended funds allow ongoing purchases and redemptions. Closed-ended funds mature on a fixed date. SIP means periodic investment."
  ],
  [
   "Identify the correct answer\nYear the first five RRBs began — ____",
   [
    "1975",
    "1980",
    "1970",
    "1978"
   ],
   "Correct answer — 1975\nEarly RRB districts in 1975 included Moradabad, Gorakhpur, Malda, Jaipur and Bhiwani. The first was linked to Moradabad."
  ],
  [
   "Identify the correct answer\nIndian insurance regulator — ____",
   [
    "SEBI",
    "IRDAI",
    "PFRDA",
    "RBI"
   ],
   "Correct answer — IRDAI\nRBI oversees banks and money markets, SEBI securities and investor protection, IRDAI insurance."
  ],
  [
   "Which statements are correct?\n1. Small finance banks can lend to eligible clients\n2. Payments banks may lend on their own account",
   [
    "1 only",
    "Both",
    "2 only",
    "Neither"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nSmall finance banks accept demand and term deposits and lend to small borrowers. Example: Capital Small Finance Bank.\nPayments banks accept demand deposits and process transfers but cannot lend. The notes cite Airtel and a ₹2 lakh individual end-of-day cap."
  ],
  [
   "Match List I with List II\n\nA. IBC\nB. NARCL\nC. SMA\n\n1. 2016 code for time-bound insolvency resolution\n2. National ARC for acquiring major stressed loans from banks\n3. Early warning category before NPA classification",
   [
    "A–2   B–3   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–1   B–2   C–3\nIBC — 2016 code for time-bound insolvency resolution\nNARCL — National ARC for acquiring major stressed loans from banks\nSMA — Early warning category before NPA classification"
  ],
  [
   "Choose the correct option\nSeven-point public bank reform programme of 2015 — ____",
   [
    "Indradhanush",
    "Jan Dhan",
    "Mudra",
    "EASE"
   ],
   "Correct answer — Indradhanush\nThe seven priorities were appointments, Bank Boards Bureau, capitalisation, de-stressing, empowerment, accountability and governance."
  ],
  [
   "Choose the correct option\nBanks critical to the domestic financial system — ____",
   [
    "RRB",
    "G-SIB",
    "NBFC",
    "D-SIB"
   ],
   "Correct answer — D-SIB\nSystemic risk calls for extra supervision and capital. Domestic examples include SBI, ICICI and HDFC Bank. FSB and Basel Committee assess global banks."
  ],
  [
   "One depositor holds ₹3 lakh and ₹4 lakh at two branches of the same insured bank in the same capacity. What amount is insured?",
   [
    "₹7 lakh",
    "₹3 lakh",
    "₹4 lakh",
    "₹5 lakh"
   ],
   "Correct answer — ₹5 lakh\nThe two deposits are aggregated. Cover including interest is capped at ₹5 lakh."
  ],
  [
   "Choose the economic concept described below\nDeliberate nonpayment despite ability to repay",
   [
    "Wilful default",
    "NPA",
    "Provisioning",
    "SMA"
   ],
   "Correct answer — Wilful default\nWilful default requires review of factors such as ability to pay or diversion of funds. An NPA alone is insufficient."
  ],
  [
   "Choose the economic concept described below\nATM owned and operated by a non-bank",
   [
    "Brown label ATM",
    "Bank-owned ATM",
    "Micro ATM",
    "White label ATM"
   ],
   "Correct answer — White label ATM\nWhite-label ATMs have authorised non-bank operators. Brown-label ATMs use outsourced infrastructure and bank branding. Other colour labels are informal."
  ],
  [
   "Identify the concept described\nIndividual gross settlement in real time",
   [
    "UPI",
    "RTGS",
    "IMPS",
    "NEFT"
   ],
   "Correct answer — RTGS\nRTGS settles individually in real time with a ₹2 lakh minimum. NEFT uses batches. Both operate 24×7."
  ],
  [
   "Identify the correct answer\nBank reform committee of 1991 and 1998 — ____",
   [
    "Chelliah Committee",
    "Raghavan Committee",
    "Narasimham Committee",
    "Parthasarathi Shome"
   ],
   "Correct answer — Narasimham Committee\nNarasimham I (1991) addressed reserves, competition and prudential rules. II (1998) stressed capital, bad loans and governance."
  ],
  [
   "Choose the economic concept described below\nInstant bank payments using virtual payment addresses",
   [
    "IMPS",
    "NEFT",
    "RTGS",
    "UPI"
   ],
   "Correct answer — UPI\nInstant transfer examples in the lecture are IMPS ₹5 lakh, normal UPI ₹1 lakh and IPO ₹5 lakh. Limits vary by bank and category."
  ],
  [
   "Which statements are correct?\n1. SMA identifies distress before NPA classification\n2. Unconditional loan waiver is central to SARFAESI",
   [
    "2 only",
    "Neither",
    "1 only",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nOrdinary term loans overdue up to 30 days fall in SMA-0, over 30 through 60 in SMA-1 and over 60 through 90 in SMA-2.\nUnder SARFAESI 2002 qualified secured creditors may enforce after due notice. ARCs such as ARCIL acquire stressed loans for recovery or restructuring."
  ],
  [
   "Choose the economic concept described below\nOrdinary term loan overdue for more than 90 days",
   [
    "SMA",
    "Provisioning",
    "Wilful default",
    "NPA"
   ],
   "Correct answer — NPA\nAn ordinary term loan becomes an NPA after more than 90 days overdue. Crop loans follow seasonal rules."
  ],
  [
   "Fill in the blank\nInstitution insuring eligible deposits — ____",
   [
    "IRDAI",
    "SEBI",
    "DICGC",
    "NABARD"
   ],
   "Correct answer — DICGC\nNBFCs can lend and eligible ones can accept public deposits. DICGC covers eligible bank principal and interest together up to its limit, excluding NBFC deposits."
  ],
  [
   "Choose the economic concept described below\nBanks setting funds aside for possible loan losses",
   [
    "Wilful default",
    "Provisioning",
    "SMA",
    "NPA"
   ],
   "Correct answer — Provisioning\nProvisions cover expected losses. Deduct applicable provisions and adjustments from gross NPAs for net NPAs. High NPAs may constrain lending."
  ],
  [
   "Fill in the blank\nIdentification technology used by FASTag — ____",
   [
    "RFID",
    "GPS",
    "QR code",
    "Bluetooth"
   ],
   "Correct answer — RFID\nInsured banks pay DICGC premiums. FASTag uses RFID. SWIFT BICs have 8 or 11 characters. Branch ATMs are on-site, others off-site."
  ],
  [
   "Which statements are correct?\n1. SIDBI specialises in marine export inspection\n2. Increasing risk-weighted assets with fixed capital raises CAR",
   [
    "Neither",
    "Both",
    "2 only",
    "1 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nNABARD supports rural credit, SIDBI small businesses, EXIM foreign trade, NHB housing and IFCI industry.\nBCBS 1974, Basel I 1988, II 2004, III 2010. CAR = eligible capital ÷ risk-weighted assets × 100. Conservation and countercyclical buffers differ."
  ],
  [
   "Which statements are correct?\n1. GST Council adjudicates corporate insolvency\n2. An ordinary term loan 95 days overdue usually remains standard",
   [
    "Neither",
    "2 only",
    "Both",
    "1 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nNCLT adjudicates corporate insolvency under IBC 2016. Failed resolution may lead to liquidation. Recovery is uncertain.\nAn ordinary term loan becomes an NPA after more than 90 days overdue. Crop loans follow seasonal rules."
  ],
  [
   "Identify the correct answer\nNational ARC for acquiring major stressed loans from banks — ____",
   [
    "NARCL",
    "NABARD",
    "IBBI",
    "DICGC"
   ],
   "Correct answer — NARCL\nUnder the 2021–22 initiative NARCL acquires stressed assets and IDRCL supports resolution and management."
  ],
  [
   "Match List I with List II\n\nA. NCLT\nB. PSL\nC. Lead Bank Scheme\n\n1. Corporate insolvency adjudicator under IBC\n2. District coordination of bank credit plans\n3. Policy directing bank credit to designated priority sectors",
   [
    "A–2   B–3   C–1",
    "A–1   B–3   C–2",
    "A–3   B–2   C–1",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–1   B–3   C–2\nNCLT — Corporate insolvency adjudicator under IBC\nPSL — Policy directing bank credit to designated priority sectors\nLead Bank Scheme — District coordination of bank credit plans"
  ],
  [
   "Which statements are correct?\n1. Provisions address potential loan losses\n2. It is wrong to classify every default as wilful",
   [
    "1 only",
    "2 only",
    "Both",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nProvisions cover expected losses. Deduct applicable provisions and adjustments from gross NPAs for net NPAs. High NPAs may constrain lending.\nWilful default requires review of factors such as ability to pay or diversion of funds. An NPA alone is insufficient."
  ],
  [
   "Fill in the blank\nNational bank promoting housing finance — ____",
   [
    "NHB",
    "SIDBI",
    "NABARD",
    "EXIM Bank"
   ],
   "Correct answer — NHB\nNABARD supports rural credit, SIDBI small businesses, EXIM foreign trade, NHB housing and IFCI industry."
  ],
  [
   "Which statements are correct?\n1. A white-label ATM must belong to a government bank\n2. NPCI operates UPI",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nWhite-label ATMs have authorised non-bank operators. Brown-label ATMs use outsourced infrastructure and bank branding. Other colour labels are informal.\nRBI and IBA promoted NPCI under the payment framework of 2007. Examples include NFS, IMPS, UPI, BHIM and NETC FASTag."
  ],
  [
   "Assertion (A) — Rising risk-weighted assets reduce CAR at fixed eligible capital\nReason (R) — Eligible capital is the denominator of CAR\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A true, R false",
    "A false, R true",
    "Both true and R explains A"
   ],
   "Correct answer — A true, R false\nCapital is the numerator. A larger denominator lowers the ratio."
  ],
  [
   "Choose the correct option\nInternational network for standardised interbank messages — ____",
   [
    "UPI",
    "SWIFT",
    "NPCI",
    "RTGS"
   ],
   "Correct answer — SWIFT\nSWIFT, founded in 1973, transmits financial instructions. Banks and payment systems settle transactions."
  ],
  [
   "Which system settles ₹12 lakh individually and immediately without waiting for a batch?",
   [
    "NEFT",
    "Demand draft",
    "Ordinary cheque",
    "RTGS"
   ],
   "Correct answer — RTGS\n₹12 lakh exceeds the RTGS minimum and requires no batching."
  ],
  [
   "Identify the concept described\nEarly warning category before NPA classification",
   [
    "SMA",
    "NPA",
    "Wilful default",
    "Provisioning"
   ],
   "Correct answer — SMA\nOrdinary term loans overdue up to 30 days fall in SMA-0, over 30 through 60 in SMA-1 and over 60 through 90 in SMA-2."
  ],
  [
   "Choose the economic concept described below\nPriority category for seasonal crop loans",
   [
    "Micro industry",
    "Education",
    "Export credit",
    "Agriculture"
   ],
   "Correct answer — Agriculture\nEligible loans include agriculture, MSMEs, exports, education, housing, social infrastructure and renewables. Criteria apply."
  ],
  [
   "Which statements are correct?\n1. SWIFT primarily prints currency\n2. Narasimham Committee concerned banking",
   [
    "Both",
    "1 only",
    "2 only",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nSWIFT, founded in 1973, transmits financial instructions. Banks and payment systems settle transactions.\nNarasimham I (1991) addressed reserves, competition and prudential rules. II (1998) stressed capital, bad loans and governance."
  ],
  [
   "Identify the concept described\nEligible capital relative to risk-weighted assets",
   [
    "CRR",
    "CAR",
    "SLR",
    "NDTL"
   ],
   "Correct answer — CAR\nBCBS 1974, Basel I 1988, II 2004, III 2010. CAR = eligible capital ÷ risk-weighted assets × 100. Conservation and countercyclical buffers differ."
  ],
  [
   "Which statements are correct?\n1. RTGS settles gross\n2. Depositors directly pay deposit insurance premiums",
   [
    "Both",
    "Neither",
    "2 only",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nRTGS settles individually in real time with a ₹2 lakh minimum. NEFT uses batches. Both operate 24×7.\nNBFCs can lend and eligible ones can accept public deposits. DICGC covers eligible bank principal and interest together up to its limit, excluding NBFC deposits."
  ],
  [
   "Choose the correct option\nYear UPI launched in India — ____",
   [
    "SEBI",
    "NPCI",
    "RBI",
    "IBA"
   ],
   "Correct answer — NPCI\nRBI and IBA promoted NPCI under the payment framework of 2007. Examples include NFS, IMPS, UPI, BHIM and NETC FASTag."
  ],
  [
   "Assertion (A) — Not every default is wilful\nReason (R) — Real financial distress can reduce repayment capacity\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A true, R false",
    "A false, R true",
    "Both true and R explains A"
   ],
   "Correct answer — Both true and R explains A\nDistress can remove the ability to pay even where willingness remains."
  ],
  [
   "Identify the correct answer\n2002 law allowing eligible secured creditors to enforce security following due process — ____",
   [
    "RBI Act",
    "SARFAESI",
    "IBC",
    "Banking Regulation Act"
   ],
   "Correct answer — SARFAESI\nUnder SARFAESI 2002 qualified secured creditors may enforce after due notice. ARCs such as ARCIL acquire stressed loans for recovery or restructuring."
  ],
  [
   "Match List I with List II\n\nA. IBC\nB. NHB\nC. NPA\n\n1. 2016 code for time-bound insolvency resolution\n2. National bank promoting housing finance\n3. Ordinary term loan overdue for more than 90 days",
   [
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–2   B–3   C–1",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–1   B–2   C–3\nIBC — 2016 code for time-bound insolvency resolution\nNHB — National bank promoting housing finance\nNPA — Ordinary term loan overdue for more than 90 days"
  ],
  [
   "Eligible capital 180 and risk-weighted assets 1500. Find CAR (%)",
   [
    "12",
    "18",
    "1.2",
    "8.33"
   ],
   "Correct answer — 12\n180 ÷ 1500 × 100 = 12%"
  ],
  [
   "Match List I with List II\n\nA. Tax buoyancy\nB. STT\nC. Progressive tax\n\n1. Tax revenue growth rate divided by nominal GDP growth rate\n2. Higher marginal rates as taxable income rises\n3. Tax on specified securities transactions",
   [
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–1   B–3   C–2",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–1   B–3   C–2\nTax buoyancy — Tax revenue growth rate divided by nominal GDP growth rate\nSTT — Tax on specified securities transactions\nProgressive tax — Higher marginal rates as taxable income rises"
  ],
  [
   "Choose the economic concept described below\nClassification of personal income tax by incidence",
   [
    "Indirect tax",
    "Direct tax",
    "Specific excise duty",
    "Import duty"
   ],
   "Correct answer — Direct tax\nTaxpayers bear income tax directly. Sellers may pass GST to consumers. Consumption taxes can absorb more of poorer households’ income."
  ],
  [
   "Choose the correct option\nUpper limit of first zero-rate slab for ordinary income under FY 2025–26 new regime — ____",
   [
    "₹5 lakh",
    "₹2.5 lakh",
    "₹4 lakh",
    "₹3 lakh"
   ],
   "Correct answer — ₹4 lakh\nFY 2025–26 new regime thresholds were ₹4, 8, 12, 16, 20 and 24 lakh with successive rates of 0%, 5%, 10%, 15%, 20%, 25% and 30%."
  ],
  [
   "Choose the economic concept described below\nTotal taxes as a percentage of nominal GDP",
   [
    "Marginal tax rate",
    "Tax-to-GDP ratio",
    "Tax buoyancy",
    "Tax elasticity"
   ],
   "Correct answer — Tax-to-GDP ratio\nTax-to-GDP = tax receipts ÷ nominal GDP × 100. Buoyancy measures growth instead. 12% tax growth ÷ 10% GDP growth = 1.2."
  ],
  [
   "Choose the correct option\nMinimum alternate levy on eligible company book profits — ____",
   [
    "DDT",
    "GST",
    "STT",
    "MAT"
   ],
   "Correct answer — MAT\nMinimum Alternate Tax uses book profit. The notes illustrate 15%, with exclusions under certain concessional regimes."
  ],
  [
   "Choose the correct answer\nSeventh Schedule list covering agricultural income tax — ____",
   [
    "Union List",
    "Concurrent List",
    "State List",
    "Residuary subject"
   ],
   "Correct answer — State List\nSeventh Schedule State List entry 46 concerns agricultural income. Union List entry 82 covers other income."
  ],
  [
   "Which statements are correct?\n1. Rebate directly reduces tax due\n2. Tax growth is compared with nominal GDP growth",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nSection 87A grants eligible individuals a rebate. Marginal relief limits sudden tax increases just above thresholds. A standard deduction reduces taxable income.\nBuoyancy = percentage growth in tax receipts ÷ percentage growth in nominal GDP. The Laffer curve illustrates a nonlinear rate–revenue relationship."
  ],
  [
   "Choose the economic concept described below\nTax on company taxable income",
   [
    "Personal income tax",
    "Corporate tax",
    "GST",
    "Customs duty"
   ],
   "Correct answer — Corporate tax\nFY 2023–24 examples include 25% or 30% domestic base rates, 22% under 115BAA and 15% for qualifying new manufacturers under 115BAB, before extra levies."
  ],
  [
   "Which statements are correct?\n1. A cess must fund unspecified general spending\n2. Hiding income is lawful tax planning",
   [
    "2 only",
    "Neither",
    "1 only",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nA cess funds a designated purpose. A surcharge adds to existing tax. Union cesses and surcharges generally fall outside the divisible pool.\nPlanning uses lawful deductions, avoidance exploits loopholes subject to anti-avoidance rules, evasion conceals income or falsifies returns."
  ],
  [
   "Where is tax revenue highest?",
   [
    "A",
    "M",
    "Both A and B",
    "B"
   ],
   "Correct answer — M\nM is the highest point on the revenue curve."
  ],
  [
   "Choose the correct option\nMaximum salary standard deduction in FY 2025–26 new regime — ____",
   [
    "₹1,00,000",
    "₹50,000",
    "₹60,000",
    "₹75,000"
   ],
   "Correct answer — ₹75,000\nFor eligible residents, ₹12.75 lakh salary less ₹75,000 leaves ₹12 lakh. Rebate could eliminate ordinary slab tax. Special-rate income requires separate treatment."
  ],
  [
   "How does revenue change from A to M as the rate rises?",
   [
    "Falls",
    "Becomes zero",
    "Remains stable",
    "Rises"
   ],
   "Correct answer — Rises\nA to M rises towards peak revenue."
  ],
  [
   "Fill in the blank\nTax on specified securities transactions — ____",
   [
    "Customs duty",
    "MAT",
    "DDT",
    "STT"
   ],
   "Correct answer — STT\nSTT applies to specified securities transactions from 2004–05. After DDT abolition, dividends generally enter the recipient’s taxable income."
  ],
  [
   "What happens as the rate falls from B towards M?",
   [
    "Revenue unchanged",
    "Revenue increases",
    "Revenue decreases",
    "Tax base necessarily becomes zero"
   ],
   "Correct answer — Revenue increases\nMoving left from B towards M raises revenue as the rate falls."
  ],
  [
   "Sugar duty is ₹2 per kg. If price doubles and quantity stays fixed, what happens to duty?",
   [
    "Half",
    "Double",
    "Four times",
    "Unchanged"
   ],
   "Correct answer — Unchanged\n₹2 times the unchanged number of kilograms gives the same duty."
  ],
  [
   "Choose the economic concept described below\nDuty proportional to value",
   [
    "Specific duty",
    "Ad valorem",
    "Lump sum duty",
    "Fixed charge per unit"
   ],
   "Correct answer — Ad valorem\nAd valorem duty = taxable value × rate ÷ 100. At 10% on ₹10 lakh this is ₹1 lakh. Specific duties charge by unit or weight."
  ],
  [
   "Choose the economic concept described below\nExceptional unexpected profits",
   [
    "STT",
    "Cess",
    "Pigouvian tax",
    "Windfall tax"
   ],
   "Correct answer — Windfall tax\nEqualisation levy targeted certain cross-border digital receipts. Windfall taxes target extraordinary gains. Budget 2024 announced angel tax abolition."
  ],
  [
   "Assertion (A) — Specific duties always rise proportionally with price\nReason (R) — Specific duty may be fixed per unit\nChoose the correct option",
   [
    "A false, R true",
    "Both true but R does not explain A",
    "Both true and R explains A",
    "A true, R false"
   ],
   "Correct answer — A false, R true\nFixed duty per unit is independent of price."
  ],
  [
   "Which statements are correct?\n1. Income tax is direct\n2. The full sale price of an asset is capital gain",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nTaxpayers bear income tax directly. Sellers may pass GST to consumers. Consumption taxes can absorb more of poorer households’ income.\nAsset type and holding period determine short or long-term gains. Budget 2024 illustrated 12.5% above ₹1.25 lakh in eligible annual equity LTCG."
  ],
  [
   "Choose the correct answer\nIncome-tax Act 1961 provision for eligible individual rebates — ____",
   [
    "Section 80D",
    "Section 87A",
    "Section 80C",
    "Section 10"
   ],
   "Correct answer — Section 87A\nSection 87A grants eligible individuals a rebate. Marginal relief limits sudden tax increases just above thresholds. A standard deduction reduces taxable income."
  ],
  [
   "Why do A and B at equal height matter?",
   [
    "Two rates can yield equal revenue",
    "Tax is zero at both",
    "Both rates are equal",
    "Both maximise revenue"
   ],
   "Correct answer — Two rates can yield equal revenue\nA and B have the same vertical coordinate at different tax rates."
  ],
  [
   "Which statements are correct?\n1. A higher marginal rate generally applies within its slab\n2. Tax-to-GDP compares levels",
   [
    "1 only",
    "Both",
    "2 only",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nThe lecture uses the Income-tax Act 1961. Each marginal rate applies only within its slab. States tax agricultural income.\nTax-to-GDP = tax receipts ÷ nominal GDP × 100. Buoyancy measures growth instead. 12% tax growth ÷ 10% GDP growth = 1.2."
  ],
  [
   "Match List I with List II\n\nA. Cess\nB. Capital gains\nC. Tax evasion\n\n1. Deliberate income concealment\n2. Income head for gains from capital asset transfers\n3. Levy for an earmarked purpose",
   [
    "A–1   B–2   C–3",
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–3   B–2   C–1\nCess — Levy for an earmarked purpose\nCapital gains — Income head for gains from capital asset transfers\nTax evasion — Deliberate income concealment"
  ],
  [
   "Which statements are correct?\n1. Agricultural income tax falls under the Union List\n2. Specific duty can only be price-based",
   [
    "Both",
    "Neither",
    "2 only",
    "1 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nSeventh Schedule State List entry 46 concerns agricultural income. Union List entry 82 covers other income.\nAd valorem duty = taxable value × rate ÷ 100. At 10% on ₹10 lakh this is ₹1 lakh. Specific duties charge by unit or weight."
  ],
  [
   "Taxable value ₹75000 at 8%. Find duty",
   [
    "69000",
    "7500",
    "6000",
    "600"
   ],
   "Correct answer — 6000\n₹75,000 × 8% = ₹6,000"
  ],
  [
   "Choose the economic concept described below\nHigher marginal rates as taxable income rises",
   [
    "Progressive tax",
    "Regressive tax",
    "Proportional tax",
    "Lump sum tax"
   ],
   "Correct answer — Progressive tax\nThe lecture uses the Income-tax Act 1961. Each marginal rate applies only within its slab. States tax agricultural income."
  ],
  [
   "Tax receipts rise 15% and nominal GDP 12%. Find buoyancy",
   [
    "3",
    "0.8",
    "1.5",
    "1.25"
   ],
   "Correct answer — 1.25\n15 ÷ 12 = 1.25"
  ],
  [
   "Tax revenue ₹18 lakh crore, nominal GDP ₹150 lakh crore. Find tax-to-GDP (%)",
   [
    "18",
    "1.2",
    "12",
    "8.33"
   ],
   "Correct answer — 12\n18 ÷ 150 × 100 = 12%"
  ],
  [
   "Choose the correct option\nOld-regime provision for eligible life insurance premiums under the 1961 Act — ____",
   [
    "Section 87A",
    "Section 80C",
    "Section 10",
    "Section 80D"
   ],
   "Correct answer — Section 80C\nOld rules allowed eligible 80C, 80D and HRA benefits. The new regime has fewer deductions and different slabs. Compare the same year."
  ],
  [
   "Output GST ₹9200 and eligible credit ₹5700. Find net GST in rupees",
   [
    "5700",
    "3500",
    "14900",
    "4500"
   ],
   "Correct answer — 3500\n₹9200 − ₹5700 = ₹3500"
  ],
  [
   "Match List I with List II\n\nA. DTAA\nB. Current account\nC. Balance of trade\n\n1. Goods exports less goods imports\n2. External account recording services, primary income and private transfers\n3. Treaty reducing international double taxation of the same income",
   [
    "A–2   B–1   C–3",
    "A–3   B–1   C–2",
    "A–2   B–3   C–1",
    "A–3   B–2   C–1"
   ],
   "Correct answer — A–3   B–2   C–1\nDTAA — Treaty reducing international double taxation of the same income\nCurrent account — External account recording services, primary income and private transfers\nBalance of trade — Goods exports less goods imports"
  ],
  [
   "Which statements are correct?\n1. BPM6 classifies FDI in the current account\n2. Software services are excluded from merchandise trade",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nFDI, FPI, loans and NRI deposits belong here. The lecture uses capital account broadly. Strict classification separates capital transfers.\nGoods exports minus goods imports yields a surplus if positive and deficit if negative. Services and remittances are excluded."
  ],
  [
   "Choose the economic concept described below\nGoods exports less goods imports",
   [
    "Balance of trade",
    "Balance of payments",
    "Secondary income",
    "Current account"
   ],
   "Correct answer — Balance of trade\nGoods exports minus goods imports yields a surplus if positive and deficit if negative. Services and remittances are excluded."
  ],
  [
   "Identify the correct answer\nOriginal state compensation period for GST revenue losses — ____",
   [
    "5 years",
    "7 years",
    "10 years",
    "3 years"
   ],
   "Correct answer — 5 years\nThe original transition framework compensated states for eligible revenue shortfalls for five years."
  ],
  [
   "Choose the economic concept described below\nOffset against GST liability for eligible purchases",
   [
    "Tax deduction at source",
    "Output liability",
    "GST compensation",
    "Input tax credit"
   ],
   "Correct answer — Input tax credit\nGST taxes value added at destination. Net GST = output tax less eligible input credit. ₹180 − ₹120 = ₹60, reducing cascading."
  ],
  [
   "Match List I with List II\n\nA. Current account\nB. Secondary income\nC. 1991\n\n1. Year of India’s forex crisis and major reforms\n2. Personal remittance from a non-resident worker to family\n3. External account recording services, primary income and private transfers",
   [
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–3   B–2   C–1\nCurrent account — External account recording services, primary income and private transfers\nSecondary income — Personal remittance from a non-resident worker to family\n1991 — Year of India’s forex crisis and major reforms"
  ],
  [
   "Assertion (A) — Input credits reduce tax cascading\nReason (R) — Tax paid on eligible inputs offsets output liability\nChoose the correct option",
   [
    "A true, R false",
    "Both true but R does not explain A",
    "Both true and R explains A",
    "A false, R true"
   ],
   "Correct answer — Both true and R explains A\nCrediting tax already paid prevents tax on tax."
  ],
  [
   "Which statements are correct?\n1. BoP is based solely on citizenship\n2. Eligible input credit increases tax cascading",
   [
    "Both",
    "1 only",
    "2 only",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nBoP records transactions between residents and non-residents over a period. Accounts balance including reserves and errors or omissions.\nGST taxes value added at destination. Net GST = output tax less eligible input credit. ₹180 − ₹120 = ₹60, reducing cascading."
  ],
  [
   "Which statements are correct?\n1. Only SGST applies to ordinary interstate taxable supplies\n2. Basic customs duty on imports is indirect",
   [
    "Both",
    "1 only",
    "Neither",
    "2 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nIntra-state supplies attract CGST plus SGST or UTGST. Interstate supplies attract IGST. Destination means place of consumption.\nImport duty raises landed cost, protecting domestic suppliers but potentially raising input costs for other producers."
  ],
  [
   "Which statements are correct?\n1. The 42nd Amendment established GST\n2. Alcoholic liquor for human consumption is outside GST",
   [
    "Both",
    "1 only",
    "2 only",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nFrance was an early adopter. India followed the Kelkar proposals, 122nd Amendment Bill, 101st Amendment Act 2016 and rollout on 1 July 2017.\nAlcohol for human consumption is excluded. Levy on five petroleum products is deferred. Exemption is distinct. The notes cite historical 5/12/18/28% slabs."
  ],
  [
   "Assertion (A) — A current surplus can coexist with a goods deficit\nReason (R) — Article 279A establishes the GST Council\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A false, R true",
    "A true, R false",
    "Both true and R explains A"
   ],
   "Correct answer — Both true but R does not explain A\nServices and transfers can offset goods deficits. Article 279A is unrelated."
  ],
  [
   "Identify the correct answer\nChair of the Tax Administration Reform Commission — ____",
   [
    "Chelliah Committee",
    "Narasimham Committee",
    "Raghavan Committee",
    "Parthasarathi Shome"
   ],
   "Correct answer — Parthasarathi Shome\nShome headed the 2013 reform commission. Vivad se Vishwas 2020 addressed disputes and Transparent Taxation 2020 promoted faceless processes."
  ],
  [
   "Match List I with List II\n\nA. Financial account\nB. Current account\nC. Current account convertibility\n\n1. External account recording services, primary income and private transfers\n2. Freedom to exchange currency for permitted trade payments\n3. BPM6 account for direct and portfolio investment",
   [
    "A–1   B–3   C–2",
    "A–2   B–1   C–3",
    "A–3   B–1   C–2",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–3   B–1   C–2\nFinancial account — BPM6 account for direct and portfolio investment\nCurrent account — External account recording services, primary income and private transfers\nCurrent account convertibility — Freedom to exchange currency for permitted trade payments"
  ],
  [
   "Choose the economic concept described below\nPeriodic record of all resident–nonresident economic transactions",
   [
    "Balance of trade",
    "Financial account",
    "Current account",
    "Balance of payments"
   ],
   "Correct answer — Balance of payments\nBoP records transactions between residents and non-residents over a period. Accounts balance including reserves and errors or omissions."
  ],
  [
   "Fill in the blank\nTreaty reducing international double taxation of the same income — ____",
   [
    "BIT",
    "CEPA",
    "DTAA",
    "FTA"
   ],
   "Correct answer — DTAA\nDTAAs reduce taxation of the same income in two jurisdictions. Example: India–Mauritius agreement of 1982."
  ],
  [
   "Identify the correct answer\nArticle establishing GST Council — ____",
   [
    "280",
    "279A",
    "112",
    "246A"
   ],
   "Correct answer — 279A\nArticle 279A establishes the GST Council. The Union Finance Minister chairs the Council. Centre weight is 1/3 and states together 2/3. Decisions need at least 3/4 of weighted votes cast."
  ],
  [
   "Fill in the blank\nYear of India’s forex crisis and major reforms — ____",
   [
    "1994",
    "1990",
    "1991",
    "1988"
   ],
   "Correct answer — 1991\nIndia faced a crisis in 1991. A forex shortage can threaten essential imports and payments. Reserves and IMF financing can help. SDRs are international reserve assets."
  ],
  [
   "Goods −90, services +50, primary income −15, transfers +40. Find current balance",
   [
    "15",
    "-95",
    "-15",
    "-55"
   ],
   "Correct answer — -15\n−90 + 50 − 15 + 40 = −15"
  ],
  [
   "Identify the correct answer\nConstitutional amendment enabling GST — ____",
   [
    "103rd",
    "42nd",
    "73rd",
    "101st"
   ],
   "Correct answer — 101st\nFrance was an early adopter. India followed the Kelkar proposals, 122nd Amendment Bill, 101st Amendment Act 2016 and rollout on 1 July 2017."
  ],
  [
   "Fill in the blank\nComponent applying to ordinary interstate taxable supplies — ____",
   [
    "UTGST",
    "IGST",
    "CGST",
    "SGST"
   ],
   "Correct answer — IGST\nIntra-state supplies attract CGST plus SGST or UTGST. Interstate supplies attract IGST. Destination means place of consumption."
  ],
  [
   "Identify the correct answer\nHuman consumption product constitutionally excluded from GST — ____",
   [
    "Tea",
    "Alcoholic liquor",
    "Sugar",
    "Coffee"
   ],
   "Correct answer — Alcoholic liquor\nAlcohol for human consumption is excluded. Levy on five petroleum products is deferred. Exemption is distinct. The notes cite historical 5/12/18/28% slabs."
  ],
  [
   "A nonresident sends family money without consideration. Which current account subcategory applies?",
   [
    "Primary income",
    "Service export",
    "Goods export",
    "Secondary income"
   ],
   "Correct answer — Secondary income\nCurrent balance = net goods + net services + net primary income + net transfers = −100 + 60 − 5 + 30 = −₹15."
  ],
  [
   "Where is an Indian company’s software service export first recorded?",
   [
    "Goods import debit",
    "Current account service credit",
    "Private transfer",
    "Direct investment inflow"
   ],
   "Correct answer — Current account service credit\nProviding services abroad earns current account receipts."
  ],
  [
   "Choose the economic concept described below\nSocial costs of negative externalities such as pollution",
   [
    "Pigouvian tax",
    "Ad valorem",
    "MAT",
    "Corporate tax"
   ],
   "Correct answer — Pigouvian tax\nPigouvian taxes price external costs such as pollution. Tobin proposed a small levy on currency transactions."
  ],
  [
   "Choose the economic concept described below\nEnglish term for basic duty on imported goods",
   [
    "Basic customs duty",
    "Excise duty",
    "Stamp duty",
    "Export duty"
   ],
   "Correct answer — Basic customs duty\nImport duty raises landed cost, protecting domestic suppliers but potentially raising input costs for other producers."
  ],
  [
   "Which statements are correct?\n1. Article 279A underpins the GST Council\n2. Private remittances from abroad enter the current account",
   [
    "2 only",
    "1 only",
    "Both",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nArticle 279A establishes the GST Council. The Union Finance Minister chairs the Council. Centre weight is 1/3 and states together 2/3. Decisions need at least 3/4 of weighted votes cast.\nGoods, services, primary income such as interest and dividends, and transfers such as remittances count here. Oil imports cost forex and IT exports earn it."
  ],
  [
   "Exports $410 billion and imports $495 billion. Find trade balance in billions",
   [
    "-85",
    "905",
    "85",
    "-905"
   ],
   "Correct answer — -85\n410 − 495 = −85 billion dollars"
  ],
  [
   "Choose the economic concept described below\nWhat happens to the rupee when the market dollar price rises from ₹80 to ₹90?",
   [
    "Devaluation",
    "Appreciation",
    "Depreciation",
    "Revaluation"
   ],
   "Correct answer — Depreciation\nA weaker rupee raises dollar import costs. Exporters may benefit depending on imported inputs and demand."
  ],
  [
   "Choose the economic concept described below\nTrade-distorting farm support subject to WTO reduction commitments",
   [
    "Red Box",
    "Blue Box",
    "Amber Box",
    "Green Box"
   ],
   "Correct answer — Amber Box\nTrade-distorting support has general de minimis thresholds of 5% for developed and 10% for developing members. Product-specific tests use that product’s output value."
  ],
  [
   "Assertion (A) — A weaker rupee can raise imported inflation\nReason (R) — The same dollar invoice requires more rupees\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "A false, R true",
    "Both true and R explains A",
    "A true, R false"
   ],
   "Correct answer — Both true and R explains A\nMore rupees are needed to buy each dollar of imports."
  ],
  [
   "Match List I with List II\n\nA. Managed float\nB. Greenfield investment\nC. Automatic route\n\n1. FDI route dispensing with prior government approval subject to conditions\n2. Market rate with occasional central bank intervention\n3. Foreign investor builds a new factory",
   [
    "A–1   B–2   C–3",
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–2   B–3   C–1\nManaged float — Market rate with occasional central bank intervention\nGreenfield investment — Foreign investor builds a new factory\nAutomatic route — FDI route dispensing with prior government approval subject to conditions"
  ],
  [
   "Choose the economic concept described below\nNon-price restriction on import volume",
   [
    "Import duty",
    "Anti-dumping duty",
    "Quota",
    "Export subsidy"
   ],
   "Correct answer — Quota\nTariffs raise prices, quotas restrict quantity and SPS measures safeguard food, plant and animal health. Standards can be lawful."
  ],
  [
   "Which statements are correct?\n1. FDI only involves one-day currency exchange\n2. A stronger rupee raises import cost at unchanged dollar price",
   [
    "Both",
    "2 only",
    "1 only",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nLasting foreign investment can bring technology, employment and skills. Consider profit repatriation and competition for local firms.\nA shift from ₹80 to ₹70 per dollar means rupee appreciation. Imports may cheapen and inflation ease while exports lose competitiveness."
  ],
  [
   "Match List I with List II\n\nA. Peg\nB. Sterilisation\nC. FIFP\n\n1. Indian portal facilitating government-route investment proposals\n2. Fixing the exchange rate against another currency\n3. Offsetting domestic liquidity effects of forex intervention",
   [
    "A–2   B–1   C–3",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–2   B–3   C–1\nPeg — Fixing the exchange rate against another currency\nSterilisation — Offsetting domestic liquidity effects of forex intervention\nFIFP — Indian portal facilitating government-route investment proposals"
  ],
  [
   "Choose the correct option\nCommon term for offshore derivatives issued by foreign portfolio investors against domestic securities — ____",
   [
    "GDR",
    "P-note",
    "IDR",
    "ADR"
   ],
   "Correct answer — P-note\nRegistered FPIs issue offshore participatory notes subject to disclosure rules. FII and QFI are older categories."
  ],
  [
   "Choose the economic concept described below\nConditional interim protection in food security stockholding disputes",
   [
    "Peace clause",
    "Safeguard duty",
    "Most favoured nation",
    "National treatment"
   ],
   "Correct answer — Peace clause\nMSP procurement and public stocks support farmers and food security. WTO calculations and support limits are contentious."
  ],
  [
   "Choose the economic concept described below\nInvestment implying lasting interest and significant influence in a foreign enterprise",
   [
    "FPI",
    "FDI",
    "NRI deposit",
    "ECB"
   ],
   "Correct answer — FDI\nLasting foreign investment can bring technology, employment and skills. Consider profit repatriation and competition for local firms."
  ],
  [
   "A foreign automaker buys and expands an existing Indian factory. Classify the investment",
   [
    "Portfolio investment only",
    "Brownfield",
    "Trade credit",
    "Greenfield"
   ],
   "Correct answer — Brownfield\nThe plant already exists before the investment."
  ],
  [
   "Which statements are correct?\n1. Managed floating prohibits all intervention\n2. Amber Box covers only basic research",
   [
    "1 only",
    "Both",
    "2 only",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nRBI dollar purchases inject rupees. Dollar sales absorb rupees.\nTrade-distorting support has general de minimis thresholds of 5% for developed and 10% for developing members. Product-specific tests use that product’s output value."
  ],
  [
   "Which statements are correct?\n1. WTO started in 1948\n2. Sterilisation neutralises domestic liquidity effects",
   [
    "Neither",
    "1 only",
    "Both",
    "2 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nWTO operations began in 1995. Singapore hosted the first ministerial in 1996, Doha launched development talks in 2001 and Abu Dhabi hosted MC13 in 2024. Comoros and Timor-Leste joined as members 165 and 166.\nSterilisation offsets domestic liquidity effects of forex operations. Market Stabilisation Scheme securities can absorb liquidity."
  ],
  [
   "Identify the correct answer\nFirst woman Director-General of WTO — ____",
   [
    "Peter Sutherland",
    "Pascal Lamy",
    "Ngozi Okonjo-Iweala",
    "Roberto Azevêdo"
   ],
   "Correct answer — Ngozi Okonjo-Iweala\nPeter Sutherland was first WTO Director-General. Ngozi Okonjo-Iweala became its first woman and first African chief."
  ],
  [
   "Choose the economic concept described below\nSmall foreign investment in listed securities without management control",
   [
    "FPI",
    "NRI deposit",
    "ECB",
    "FDI"
   ],
   "Correct answer — FPI\nPortfolio investment is relatively liquid and reversible. Rapid hot-money exits can destabilise markets and exchange rates."
  ],
  [
   "Assertion (A) — Liquidity from foreign currency purchases can be neutralised\nReason (R) — This necessarily requires purchases of domestic securities\nChoose the correct option",
   [
    "A false, R true",
    "A true, R false",
    "Both true and R explains A",
    "Both true but R does not explain A"
   ],
   "Correct answer — A true, R false\nSelling domestic securities can absorb additional rupees."
  ],
  [
   "Which statements are correct?\n1. The Secretariat is WTO’s highest decision body\n2. A move from ₹80 to ₹90 per dollar raises the same dollar import bill in rupees",
   [
    "Neither",
    "Both",
    "2 only",
    "1 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nGATT operated from 1948. WTO began in 1995. The Ministerial Conference is its highest decision body. Agriculture rules cover access, domestic support and export competition.\nA weaker rupee raises dollar import costs. Exporters may benefit depending on imported inputs and demand."
  ],
  [
   "Choose the economic concept described below\nWhat happens to the rupee when the market dollar price falls from ₹80 to ₹70?",
   [
    "Revaluation",
    "Depreciation",
    "Appreciation",
    "Devaluation"
   ],
   "Correct answer — Appreciation\nA shift from ₹80 to ₹70 per dollar means rupee appreciation. Imports may cheapen and inflation ease while exports lose competitiveness."
  ],
  [
   "Which statements are correct?\n1. Automatic entry dispenses with prior government approval under specified conditions\n2. A foreign factory built from scratch is brownfield",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nAutomatic entry requires compliance with sector limits and conditions. The government route requires prior approval.\nBuilding a factory is greenfield. Buying or expanding an existing enterprise is brownfield. The notes cite Walmart–Flipkart."
  ],
  [
   "Fill in the blank\nYear WTO began operations — ____",
   [
    "1995",
    "1993",
    "1990",
    "1997"
   ],
   "Correct answer — 1995\nWTO operations began in 1995. Singapore hosted the first ministerial in 1996, Doha launched development talks in 2001 and Abu Dhabi hosted MC13 in 2024. Comoros and Timor-Leste joined as members 165 and 166."
  ],
  [
   "Identify the correct answer\nEligible direct payments under production-limiting programmes — ____",
   [
    "Red Box",
    "Blue Box",
    "Amber Box",
    "Green Box"
   ],
   "Correct answer — Blue Box\nBlue Box covers qualifying production-limiting payments. Green Box covers conditional minimal-distortion measures such as public research."
  ],
  [
   "Which statements are correct?\n1. CACP recommends MSPs\n2. Average holdings declined between 1970–71 and 2015–16",
   [
    "Both",
    "Neither",
    "2 only",
    "1 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nThe 1965 Agricultural Prices Commission became CACP in 1985. It recommends MSPs, announced by the Centre after CCEA approval.\nThe Agriculture Census normally runs every five years. Average holdings fell from 2.28 ha in 1970–71 to 1.08 in 2015–16, complicating mechanisation."
  ],
  [
   "A2+FL is ₹1640 per quintal. Find price including 50% return in rupees",
   [
    "820",
    "2460",
    "3280",
    "2160"
   ],
   "Correct answer — 2460\n₹1640 × 1.50 = ₹2460"
  ],
  [
   "Choose the correct option\nCombined numerical share of marginal and small holdings in 2015–16 — ____",
   [
    "47.34%",
    "68.52%",
    "17.69%",
    "86.21%"
   ],
   "Correct answer — 86.21%\nMarginal 68.52% plus small 17.69% equals 86.21% of holdings by count. Land area shares differ."
  ],
  [
   "Which statements are correct?\n1. Removing some workers may leave output unchanged under disguised unemployment\n2. FRP is the central sugarcane price benchmark",
   [
    "Neither",
    "1 only",
    "Both",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nSeasonal gaps separate sowing and harvest. Disguised unemployment means some workers can leave without reducing output. Migration can increase women’s farm roles.\nFRP has been the central minimum since 2009–10. Mills pay growers. Some states set a higher SAP."
  ],
  [
   "Choose the economic concept described below\nHistorical expansion of high-yield seeds, irrigation and fertiliser",
   [
    "Yellow Revolution",
    "Green Revolution",
    "Blue Revolution",
    "White Revolution"
   ],
   "Correct answer — Green Revolution\n1960s shortages and PL-480 imports encouraged HYV seeds, irrigation, fertilisers, pesticides and procurement. Borlaug led globally and Swaminathan in India."
  ],
  [
   "Match List I with List II\n\nA. Crop diversification\nB. A2 + FL\nC. 1.08 hectares\n\n1. Paid costs plus imputed family labour\n2. Average Indian operational holding in Agriculture Census 2015–16\n3. Growing different crops to spread crop failure risk",
   [
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–3   B–1   C–2",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–3   B–1   C–2\nCrop diversification — Growing different crops to spread crop failure risk\nA2 + FL — Paid costs plus imputed family labour\n1.08 hectares — Average Indian operational holding in Agriculture Census 2015–16"
  ],
  [
   "Which statements are correct?\n1. C2 excludes imputed rent on owned land\n2. Pricing at 1.5 times cost yields 50% on cost",
   [
    "2 only",
    "1 only",
    "Both",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nA2 covers paid costs. FL values unpaid family labour. C2 adds imputed rent and interest on owned fixed capital to A2+FL.\nBenchmark ≥ 1.5 × national weighted A2+FL. C2 plus 50% uses a wider base. ₹1,000 and ₹1,300 yield ₹1,500 and ₹1,950."
  ],
  [
   "Assertion (A) — A2 always equals C2\nReason (R) — C2 includes imputed rent on owned land\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "Both true and R explains A",
    "A true, R false",
    "A false, R true"
   ],
   "Correct answer — A false, R true\nC2 adds imputed rent and interest to the narrower measure."
  ],
  [
   "Choose the economic concept described below\nDirect effect of pumping groundwater faster than recharge",
   [
    "Unchanged groundwater reserves",
    "Watershed expansion",
    "Falling groundwater table",
    "Rising groundwater table"
   ],
   "Correct answer — Falling groundwater table\nThe Evergreen Revolution seeks sustainable productivity amid groundwater and soil stress. BGREI targeted eastern India."
  ],
  [
   "Choose the economic concept described below\nPaid costs plus imputed family labour",
   [
    "A2 + FL",
    "A2",
    "C3",
    "C2"
   ],
   "Correct answer — A2 + FL\nA2 covers paid costs. FL values unpaid family labour. C2 adds imputed rent and interest on owned fixed capital to A2+FL."
  ],
  [
   "Identify the correct answer\nCentral fair and remunerative price for sugarcane — ____",
   [
    "FRP",
    "MSP",
    "MRP",
    "CIP"
   ],
   "Correct answer — FRP\nFRP has been the central minimum since 2009–10. Mills pay growers. Some states set a higher SAP."
  ],
  [
   "Identify the correct answer\nHolding class for exactly two hectares — ____",
   [
    "Marginal",
    "Semi-medium",
    "Medium",
    "Small"
   ],
   "Correct answer — Semi-medium\nIn hectares: marginal <1, small 1–<2, semi-medium 2–<4, medium 4–<10 and large ≥10. Exactly 2 is semi-medium."
  ],
  [
   "Fill in the blank\nCommission recommending minimum support prices to the Centre — ____",
   [
    "CACP",
    "APEDA",
    "FCI",
    "NABARD"
   ],
   "Correct answer — CACP\nThe 1965 Agricultural Prices Commission became CACP in 1985. It recommends MSPs, announced by the Centre after CCEA approval."
  ],
  [
   "Fill in the blank\nCost multiplier yielding a 50% return — ____",
   [
    "1.5",
    "2",
    "0.5",
    "1.25"
   ],
   "Correct answer — 1.5\nBenchmark ≥ 1.5 × national weighted A2+FL. C2 plus 50% uses a wider base. ₹1,000 and ₹1,300 yield ₹1,500 and ₹1,950."
  ],
  [
   "Match List I with List II\n\nA. Disguised unemployment\nB. Distress sale\nC. Feminisation of agriculture\n\n1. Increasing relative participation of women in farming\n2. Forced low-price sale due to storage shortage or urgent cash needs\n3. Removing a worker leaves output unchanged",
   [
    "A–3   B–1   C–2",
    "A–3   B–2   C–1",
    "A–1   B–2   C–3",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–3   B–2   C–1\nDisguised unemployment — Removing a worker leaves output unchanged\nDistress sale — Forced low-price sale due to storage shortage or urgent cash needs\nFeminisation of agriculture — Increasing relative participation of women in farming"
  ],
  [
   "An operational holding rises from 1.99 to 2.00 hectares. How does its class change?",
   [
    "Small to semi-medium",
    "Semi-medium to medium",
    "Unchanged class",
    "Marginal to small"
   ],
   "Correct answer — Small to semi-medium\n1.99 ha is small. Exactly 2.00 ha starts the semi-medium class."
  ],
  [
   "Fill in the blank\nAverage Indian operational holding in Agriculture Census 2015–16 — ____",
   [
    "0.68 hectares",
    "2.28 hectares",
    "1.15 hectares",
    "1.08 hectares"
   ],
   "Correct answer — 1.08 hectares\nThe Agriculture Census normally runs every five years. Average holdings fell from 2.28 ha in 1970–71 to 1.08 in 2015–16, complicating mechanisation."
  ],
  [
   "Which statements are correct?\n1. One hectare is marginal\n2. Lack of storage reduces distress sale risk",
   [
    "1 only",
    "Both",
    "Neither",
    "2 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nIn hectares: marginal <1, small 1–<2, semi-medium 2–<4, medium 4–<10 and large ≥10. Exactly 2 is semi-medium.\nInformation gaps, storage, technology and transport constrain marketing. Land reforms include zamindari abolition, ceilings and consolidation."
  ],
  [
   "Which statements are correct?\n1. Diversification reduces dependence on one crop\n2. Excess extraction always raises groundwater levels",
   [
    "Both",
    "Neither",
    "1 only",
    "2 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nSubsistence farming, weak irrigation, monsoon dependence, Bihar floods and weather shocks threaten income. Diversification spreads risk.\nThe Evergreen Revolution seeks sustainable productivity amid groundwater and soil stress. BGREI targeted eastern India."
  ],
  [
   "Match List I with List II\n\nA. Legal MSP guarantee\nB. 22\nC. Regional inequality\n\n1. Concentration of early Green Revolution gains in selected regions\n2. Proposal to make support prices legally binding\n3. Number of mandated MSP crops excluding sugarcane FRP",
   [
    "A–1   B–3   C–2",
    "A–3   B–1   C–2",
    "A–2   B–1   C–3",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–2   B–3   C–1\nLegal MSP guarantee — Proposal to make support prices legally binding\n22 — Number of mandated MSP crops excluding sugarcane FRP\nRegional inequality — Concentration of early Green Revolution gains in selected regions"
  ],
  [
   "Choose the correct option\nNational electronic trading platform connecting agricultural markets — ____",
   [
    "e-Shram",
    "e-PoS",
    "e-NAM",
    "GeM"
   ],
   "Correct answer — e-NAM\nAPMCs regulate markets under state law. e-NAM connects markets for electronic trading. AGMARKNET reports prices and arrivals."
  ],
  [
   "Which statements are correct?\n1. TPDS began in 1992\n2. FPOs necessarily eliminate collective bargaining",
   [
    "Neither",
    "2 only",
    "Both",
    "1 only"
   ],
   "Correct answer — Neither\n1. False\n2. False\nWartime rationing 1939 → revamped PDS 1992 → targeted PDS 1997 → Antyodaya 2000 → NFSA 2013.\nGramin Agricultural Markets improve rural access. The 10,000 FPO initiative pools produce and strengthens bargaining and market access."
  ],
  [
   "Fill in the blank\nCentral corporation for food procurement, storage and movement — ____",
   [
    "CACP",
    "APEDA",
    "NABARD",
    "FCI"
   ],
   "Correct answer — FCI\nCentre and FCI handle procurement, storage, transport and allocation. States identify families and distribute through fair price shops."
  ],
  [
   "Match List I with List II\n\nA. Economic access\nB. FPO\nC. CCS NIAM\n\n1. Household purchasing power for food\n2. Agricultural marketing training institute in Jaipur\n3. Producers’ collective for marketing and bargaining",
   [
    "A–1   B–3   C–2",
    "A–1   B–2   C–3",
    "A–3   B–2   C–1",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–1   B–3   C–2\nEconomic access — Household purchasing power for food\nFPO — Producers’ collective for marketing and bargaining\nCCS NIAM — Agricultural marketing training institute in Jaipur"
  ],
  [
   "Monthly NFSA grain in kg for six eligible priority members?",
   [
    "35",
    "25",
    "60",
    "30"
   ],
   "Correct answer — 30\n6 × 5 kg = 30 kg"
  ],
  [
   "Which facility lets a Bihar migrant draw rations in Delhi using the existing NFSA card?",
   [
    "PMFBY",
    "KCC",
    "e-NAM",
    "ONORC"
   ],
   "Correct answer — ONORC\nPortability allows eligible ration collection away from home."
  ],
  [
   "Choose the economic concept described below\nBroad distribution without targeted identification",
   [
    "Universal PDS",
    "Antyodaya Anna Yojana",
    "Revamped PDS",
    "TPDS"
   ],
   "Correct answer — Universal PDS\nUniversal PDS offers broad access. TPDS identifies beneficiaries. Revamped PDS focused on disadvantaged and remote areas."
  ],
  [
   "Choose the economic concept described below\nProducers’ collective for marketing and bargaining",
   [
    "CACP",
    "APEDA",
    "FPO",
    "FCI"
   ],
   "Correct answer — FPO\nGramin Agricultural Markets improve rural access. The 10,000 FPO initiative pools produce and strengthens bargaining and market access."
  ],
  [
   "Which statements are correct?\n1. ONORC enables ration portability\n2. APEDA exclusively handles marine products",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nOne Nation One Ration Card allows migrants to use participating shops elsewhere. Families can split their balance across locations.\nAPEDA supports agricultural and processed food exports, MPEDA marine exports and NIAM agricultural marketing training."
  ],
  [
   "Fill in the blank\nMonthly NFSA grain per priority household member — ____",
   [
    "7 kg",
    "35 kg",
    "5 kg",
    "10 kg"
   ],
   "Correct answer — 5 kg\nPriority households receive 5 kg per person monthly. Four members get 20 kg and six get 30 kg."
  ],
  [
   "Match List I with List II\n\nA. 35 kg\nB. Nutrition security\nC. Interstate portability\n\n1. Adequate protein and micronutrients alongside calories\n2. Receiving eligible rations in another state using a home-state card\n3. Monthly family entitlement under Antyodaya",
   [
    "A–2   B–3   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–3   B–1   C–2\n35 kg — Monthly family entitlement under Antyodaya\nNutrition security — Adequate protein and micronutrients alongside calories\nInterstate portability — Receiving eligible rations in another state using a home-state card"
  ],
  [
   "Choose the correct option\nMarine product export promotion authority — ____",
   [
    "MPEDA",
    "CCS NIAM",
    "NABARD",
    "APEDA"
   ],
   "Correct answer — MPEDA\nMPEDA Act 1972 concerns marine exports, APEDA Act 1985 scheduled farm products. e-NAM connects domestic markets."
  ],
  [
   "Which statements are correct?\n1. Antyodaya provides 35 kg per household monthly\n2. Adequate calories alone do not establish adequate nutrition",
   [
    "Both",
    "Neither",
    "1 only",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nAntyodaya provides 35 kg per household monthly, including a family of four.\nAdequate calories can coexist with malnutrition where protein, micronutrients, clean water or sanitation are lacking. Access and outcomes differ."
  ],
  [
   "Fill in the blank\nYear India launched targeted PDS — ____",
   [
    "2000",
    "1994",
    "1997",
    "1996"
   ],
   "Correct answer — 1997\nWartime rationing 1939 → revamped PDS 1992 → targeted PDS 1997 → Antyodaya 2000 → NFSA 2013."
  ],
  [
   "Fill in the blank\nNational ration card portability programme — ____",
   [
    "PMFME",
    "PM-KISAN",
    "e-NAM",
    "ONORC"
   ],
   "Correct answer — ONORC\nOne Nation One Ration Card allows migrants to use participating shops elsewhere. Families can split their balance across locations."
  ],
  [
   "Which statements are correct?\n1. Precision farming adjusts inputs to local needs\n2. e-NAM is a bank insurance platform",
   [
    "1 only",
    "Both",
    "Neither",
    "2 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nSensors monitor soils and drones target inputs. Forecasts, digital credit and prices aid decisions. Connectivity and literacy remain barriers.\nAPMCs regulate markets under state law. e-NAM connects markets for electronic trading. AGMARKNET reports prices and arrivals."
  ],
  [
   "Assertion (A) — ONORC assists migrant families\nReason (R) — Nutritional quality matters for food security\nChoose the correct option",
   [
    "A false, R true",
    "Both true and R explains A",
    "Both true but R does not explain A",
    "A true, R false"
   ],
   "Correct answer — Both true but R does not explain A\nPortability helps migrants. Nutritional quality is a separate concern."
  ],
  [
   "Fill in the blank\nElectronic point-of-sale authentication at ration shops — ____",
   [
    "Soil Health Card",
    "e-PoS",
    "RFID toll tag",
    "KCC"
   ],
   "Correct answer — e-PoS\nIM-PDS supports interstate and Annavitran intrastate portability. Electronic authentication reduces duplication but failures can exclude beneficiaries."
  ],
  [
   "Choose the correct answer\nOriginal NFSA rural population coverage ceiling — ____",
   [
    "75%",
    "50%",
    "90%",
    "67%"
   ],
   "Correct answer — 75%\nNFSA covers up to 75% rural and 50% urban population, roughly two-thirds overall."
  ],
  [
   "Choose the economic concept described below\nVarying inputs across field sections using location data",
   [
    "Precision farming",
    "Shifting cultivation",
    "Mixed farming",
    "Subsistence farming"
   ],
   "Correct answer — Precision farming\nSensors monitor soils and drones target inputs. Forecasts, digital credit and prices aid decisions. Connectivity and literacy remain barriers."
  ],
  [
   "Identify the correct answer\nAgricultural marketing training institute in Jaipur — ____",
   [
    "MPEDA",
    "NABARD",
    "CCS NIAM",
    "APEDA"
   ],
   "Correct answer — CCS NIAM\nAPEDA supports agricultural and processed food exports, MPEDA marine exports and NIAM agricultural marketing training."
  ],
  [
   "Which statements are correct?\n1. Original NFSA urban limit was 75%\n2. The entire family is the PHH entitlement unit",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nNFSA covers up to 75% rural and 50% urban population, roughly two-thirds overall.\nPriority households receive 5 kg per person monthly. Four members get 20 kg and six get 30 kg."
  ],
  [
   "Identify the correct answer\nYear Kisan Call Centres began — ____",
   [
    "2003",
    "2004",
    "2001",
    "2006"
   ],
   "Correct answer — 2004\nExtension examples include Kisan Call Centres (2004), Kisan Sabha, Seednet, AGRISNET, e-governance and TCS mKRISHI."
  ],
  [
   "Choose the economic concept described below\nRaising economic value by processing milk into paneer",
   [
    "Currency devaluation",
    "Storage alone",
    "Value addition",
    "Direct marketing"
   ],
   "Correct answer — Value addition\nGrading, processing, packaging and cold storage reduce waste and extend the selling window."
  ],
  [
   "Choose the correct option\nNorth Bihar district known for Mithila Makhana — ____",
   [
    "Rohtas",
    "Aurangabad",
    "Darbhanga",
    "Gaya"
   ],
   "Correct answer — Darbhanga\nKey districts include Darbhanga, Madhubani, Purnia, Katihar, Saharsa, Supaul, Araria, Kishanganj and Sitamarhi."
  ],
  [
   "Which statements are correct?\n1. Processing can increase local value\n2. PMFBY provides crop insurance",
   [
    "Neither",
    "2 only",
    "1 only",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nGrading, processing, packaging and cold storage reduce waste and extend the selling window.\nPMFBY covers crop risks. PM Krishi Sinchayee Yojana supports irrigation and water efficiency."
  ],
  [
   "Retail price ₹80, farmer receives ₹32. Find farmer’s percentage share",
   [
    "32",
    "60",
    "40",
    "48"
   ],
   "Correct answer — 40\n32 ÷ 80 × 100 = 40%"
  ],
  [
   "Choose the economic concept described below\nGovernment bears part of interest costs",
   [
    "Loan restructuring",
    "Credit guarantee",
    "Loan waiver",
    "Interest subvention"
   ],
   "Correct answer — Interest subvention\nThe MISS example gives eligible short-term credit at 7% with 3 percentage points off for prompt repayment, effectively 4%."
  ],
  [
   "Match List I with List II\n\nA. Grameen Credit Score\nB. Tur, urad and masur\nC. Institutional agricultural credit flow\n\n1. Total formal agricultural loans disbursed during the year\n2. Proposed assessment tool for rural and SHG borrowers\n3. Three main crops of the pulses self-reliance mission",
   [
    "A–3   B–1   C–2",
    "A–2   B–1   C–3",
    "A–2   B–3   C–1",
    "A–3   B–2   C–1"
   ],
   "Correct answer — A–2   B–3   C–1\nGrameen Credit Score — Proposed assessment tool for rural and SHG borrowers\nTur, urad and masur — Three main crops of the pulses self-reliance mission\nInstitutional agricultural credit flow — Total formal agricultural loans disbursed during the year"
  ],
  [
   "Which statements are correct?\n1. KCC concerns health insurance\n2. PSL includes agriculture",
   [
    "Both",
    "Neither",
    "2 only",
    "1 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nKCC (1998), linked to R. V. Gupta, provides revolving seasonal farm credit, later extended to livestock and fisheries.\nPSL directs formal credit to underserved activities. The notes highlight 1972 and the 18% agriculture subtarget for applicable banks."
  ],
  [
   "Choose the correct option\nIntellectual property indication identifying Mithila Makhana’s geographical origin — ____",
   [
    "GI",
    "Industrial design",
    "Patent",
    "Housing"
   ],
   "Correct answer — GI\nMithila Makhana received GI recognition in 2022. The notes attribute about 90% to Bihar. Budget 2025–26 announced a board and food technology institute. Finance and marketing remain challenges."
  ],
  [
   "Which statements are correct?\n1. Water efficiency is central to Krishi Sinchayee Yojana\n2. NABARD mainly handles stock listings",
   [
    "Neither",
    "Both",
    "2 only",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nPM Krishi Sinchayee supports irrigation. PM Kisan SAMPADA supports food processing and supply chains.\nRRBs lend locally. NABARD was established in 1982 following the Sivaraman Committee to support rural refinancing, development and supervision."
  ],
  [
   "Choose the correct option\nRevised MISS KCC limit proposed in Budget 2025–26 — ____",
   [
    "₹10 lakh",
    "₹3 lakh",
    "₹7 lakh",
    "₹5 lakh"
   ],
   "Correct answer — ₹5 lakh\nBudget 2025–26 announced raising the KCC interest subsidy limit from ₹3 to ₹5 lakh. Check implementation separately."
  ],
  [
   "Choose the correct option\nMain focus of PM Kisan SAMPADA — ____",
   [
    "Crop insurance",
    "Micro-irrigation",
    "Food processing infrastructure",
    "Soil testing"
   ],
   "Correct answer — Food processing infrastructure\nPM Krishi Sinchayee supports irrigation. PM Kisan SAMPADA supports food processing and supply chains."
  ],
  [
   "Fill in the blank\nDirect income support for eligible farm families — ____",
   [
    "PMFME",
    "PM-KISAN",
    "PMFBY",
    "PM Vishwakarma"
   ],
   "Correct answer — PM-KISAN\nPM-KISAN transfers cash and waivers relieve debt directly. Fertiliser, power and irrigation support lower costs indirectly."
  ],
  [
   "Choose the correct option\nProduction incentive programme for food processing — ____",
   [
    "PM-KISAN",
    "PM Vishwakarma",
    "PLISFPI",
    "PMFME"
   ],
   "Correct answer — PLISFPI\nPLISFPI had a ₹10,900 crore outlay for 2021–22 through 2026–27, including ready-to-eat products."
  ],
  [
   "Which statements are correct?\n1. PM-KISAN is a repayable crop loan\n2. Interest assistance reduces eligible borrowers’ effective cost",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nPM-KISAN transfers cash and waivers relieve debt directly. Fertiliser, power and irrigation support lower costs indirectly.\nThe MISS example gives eligible short-term credit at 7% with 3 percentage points off for prompt repayment, effectively 4%."
  ],
  [
   "Which statements are correct?\n1. PMFME seeks to nationalise micro food businesses\n2. GI relates to geographical origin",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nPM Kisan SAMPADA builds processing infrastructure, PLISFPI incentivises production and PMFME formalises micro food businesses. The notes cite 100% automatic-route FDI in food manufacturing.\nMithila Makhana received GI recognition in 2022. The notes attribute about 90% to Bihar. Budget 2025–26 announced a board and food technology institute. Finance and marketing remain challenges."
  ],
  [
   "Match List I with List II\n\nA. NABARD\nB. Nutrient imbalance\nC. Farmer’s price share\n\n1. Apex refinance institution for rural development and agriculture\n2. Producer’s proportion of consumer price\n3. Soil problem from unbalanced fertiliser application",
   [
    "A–2   B–3   C–1",
    "A–3   B–1   C–2",
    "A–2   B–1   C–3",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–1   B–3   C–2\nNABARD — Apex refinance institution for rural development and agriculture\nNutrient imbalance — Soil problem from unbalanced fertiliser application\nFarmer’s price share — Producer’s proportion of consumer price"
  ],
  [
   "Choose the correct option\nInitial district target under Dhan-Dhaanya scheme — ____",
   [
    "150",
    "100",
    "200",
    "50"
   ],
   "Correct answer — 100\nPM Dhan-Dhaanya proposed improving productivity, diversification, storage, irrigation and credit in 100 districts for about 1.7 crore farmers."
  ],
  [
   "Identify the correct answer\nCommon brand under One Nation One Fertilizer — ____",
   [
    "Bharat",
    "Kisan",
    "Annadata",
    "Unnati"
   ],
   "Correct answer — Bharat\nDBT targets benefits. One Nation One Fertilizer uses common Bharat branding under PM Bharatiya Janurvarak Pariyojana."
  ],
  [
   "Assertion (A) — Processing fruit can reduce spoilage\nReason (R) — Processing may extend shelf life\nChoose the correct option",
   [
    "A true, R false",
    "Both true and R explains A",
    "Both true but R does not explain A",
    "A false, R true"
   ],
   "Correct answer — Both true and R explains A\nLonger shelf life reduces spoilage."
  ],
  [
   "Fill in the blank\nAgriculture subtarget for ordinary domestic commercial banks under PSL — ____",
   [
    "40%",
    "10%",
    "18%",
    "12%"
   ],
   "Correct answer — 18%\nPSL directs formal credit to underserved activities. The notes highlight 1972 and the 18% agriculture subtarget for applicable banks."
  ],
  [
   "Identify the correct answer\nSubsidy linked to nutrient content of phosphatic and potassic fertilisers — ____",
   [
    "FRP",
    "MSS",
    "MSP",
    "NBS"
   ],
   "Correct answer — NBS\nUrea subsidy differs from nutrient-based support. PM-PRANAM rewards states for reducing chemical fertiliser use."
  ],
  [
   "Identify the correct answer\nCard for recurring crop credit — ____",
   [
    "KVP",
    "Soil Health Card",
    "RuPay prepaid card",
    "KCC"
   ],
   "Correct answer — KCC\nKCC (1998), linked to R. V. Gupta, provides revolving seasonal farm credit, later extended to livestock and fisheries."
  ],
  [
   "Choose the economic concept described below\nPrime Minister’s crop loss insurance scheme",
   [
    "PMFME",
    "PMKSY",
    "PMFBY",
    "PM-KISAN"
   ],
   "Correct answer — PMFBY\nPMFBY covers crop risks. PM Krishi Sinchayee Yojana supports irrigation and water efficiency."
  ],
  [
   "Fill in the blank\nScheme formalising micro food processing enterprises — ____",
   [
    "PLISFPI",
    "PM Vishwakarma",
    "PMFME",
    "PMFBY"
   ],
   "Correct answer — PMFME\nPM Kisan SAMPADA builds processing infrastructure, PLISFPI incentivises production and PMFME formalises micro food businesses. The notes cite 100% automatic-route FDI in food manufacturing."
  ],
  [
   "Identify the correct answer\nIntegrated planning for multimodal transport infrastructure — ____",
   [
    "SEZ",
    "Make in India",
    "PLI",
    "PM Gati Shakti"
   ],
   "Correct answer — PM Gati Shakti\nPM Gati Shakti (2021) integrates multimodal planning. National Logistics Policy (2022) improves logistics efficiency."
  ],
  [
   "Choose the economic concept described below\nRelative decline of traditional handicrafts under colonialism",
   [
    "Deindustrialisation",
    "Import substitution",
    "Liberalisation",
    "Disinvestment"
   ],
   "Correct answer — Deindustrialisation\nColonial raw material exports and British manufactured imports undermined traditional Indian handicrafts."
  ],
  [
   "Identify the correct answer\nExport promotion zone with special customs arrangements — ____",
   [
    "NIMZ",
    "EOU",
    "SEZ",
    "DTA"
   ],
   "Correct answer — SEZ\nSEZ Act 2005 promotes export zones. National Manufacturing Policy 2011 proposed integrated manufacturing zones."
  ],
  [
   "Match List I with List II\n\nA. PLI\nB. Public sector\nC. Globalisation\n\n1. Industrial incentives for qualifying incremental sales or production\n2. Government enterprise sector leading large industry expansion after independence before 1991\n3. Global integration through trade, investment and technology",
   [
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–3   B–2   C–1",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–1   B–2   C–3\nPLI — Industrial incentives for qualifying incremental sales or production\nPublic sector — Government enterprise sector leading large industry expansion after independence before 1991\nGlobalisation — Global integration through trade, investment and technology"
  ],
  [
   "Choose the economic concept described below\nExtensive prior permissions for industry entry and expansion",
   [
    "Complete privatisation",
    "Automatic route",
    "Licence Raj",
    "Free entry"
   ],
   "Correct answer — Licence Raj\nLicensing controlled entry and capacity. SICA 1985 and BIFR 1987 addressed industrial sickness."
  ],
  [
   "Choose the correct option\nHigh-level committee on competition policy — ____",
   [
    "Chelliah Committee",
    "Narasimham Committee",
    "Parthasarathi Shome",
    "Raghavan Committee"
   ],
   "Correct answer — Raghavan Committee\nCompetition reform → Raghavan, banking → Narasimham, tax → Chelliah."
  ],
  [
   "Identify the correct answer\nYear of extensive industrial delicensing — ____",
   [
    "1993",
    "1991",
    "1996",
    "1994"
   ],
   "Correct answer — 1991\nP. V. Narasimha Rao and Manmohan Singh advanced liberalisation, privatisation and globalisation in 1991."
  ],
  [
   "Choose the economic concept described below\nShift from agriculture towards industry and services",
   [
    "Globalisation",
    "Structural change",
    "Liberalisation",
    "Import substitution"
   ],
   "Correct answer — Structural change\nIndian services grew faster than manufacturing. IT and BPO absorb skilled workers but offer fewer opportunities to unskilled labour."
  ],
  [
   "Which statements are correct?\n1. Import substitution promotes domestic production\n2. Changing sectoral employment shares may reflect price changes alone",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nReplacing imports through domestic production builds capacity but protection can weaken competition.\nIndian services grew faster than manufacturing. IT and BPO absorb skilled workers but offer fewer opportunities to unskilled labour."
  ],
  [
   "Which statements are correct?\n1. Globalisation increases cross-border economic ties\n2. Gati Shakti concerns CRR",
   [
    "2 only",
    "Neither",
    "Both",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nTrade, investment and technology integrate economies. Disinvestment Commission 1996 and DIPAM 2016 concern public assets.\nPM Gati Shakti (2021) integrates multimodal planning. National Logistics Policy (2022) improves logistics efficiency."
  ],
  [
   "Which statements are correct?\n1. PLI rewards eligible incremental production or sales\n2. 1991 reforms narrowed industrial licensing",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nPLI began in 2020, rewarding qualifying incremental production or sales against scheme thresholds.\nP. V. Narasimha Rao and Manmohan Singh advanced liberalisation, privatisation and globalisation in 1991."
  ],
  [
   "Match List I with List II\n\nA. 1991\nB. Manufacturing\nC. Disinvestment\n\n1. Transforming raw materials into new physical goods\n2. Year of extensive industrial delicensing\n3. Sale of government shares in a public enterprise",
   [
    "A–2   B–1   C–3",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–2   B–1   C–3\n1991 — Year of extensive industrial delicensing\nManufacturing — Transforming raw materials into new physical goods\nDisinvestment — Sale of government shares in a public enterprise"
  ],
  [
   "Choose the economic concept described below\nIndustrial bottleneck from insufficient electricity and transport",
   [
    "Labour dispute",
    "Infrastructure constraint",
    "Exchange risk",
    "Demand shortage"
   ],
   "Correct answer — Infrastructure constraint\nLand, capital intensity, infrastructure gaps, skill mismatches, finance and approvals can impede industrial expansion."
  ],
  [
   "Choose the correct option\nNumber of industry schedules under the 1956 industrial resolution — ____",
   [
    "5",
    "3",
    "2",
    "4"
   ],
   "Correct answer — 3\nIn 1956 Schedule A assigned state responsibility, B progressively expanded it and C covered remaining industries."
  ],
  [
   "Assertion (A) — Government may retain control after disinvestment\nReason (R) — Every disinvestment requires private management control\nChoose the correct option",
   [
    "A false, R true",
    "A true, R false",
    "Both true but R does not explain A",
    "Both true and R explains A"
   ],
   "Correct answer — A true, R false\nA minority share sale can leave management control intact."
  ],
  [
   "Choose the economic concept described below\nGlobal integration through trade, investment and technology",
   [
    "Import substitution",
    "Globalisation",
    "Disinvestment",
    "Deindustrialisation"
   ],
   "Correct answer — Globalisation\nTrade, investment and technology integrate economies. Disinvestment Commission 1996 and DIPAM 2016 concern public assets."
  ],
  [
   "Choose the economic concept described below\nDomestic production replacing imported goods",
   [
    "Disinvestment",
    "Globalisation",
    "Deindustrialisation",
    "Import substitution"
   ],
   "Correct answer — Import substitution\nReplacing imports through domestic production builds capacity but protection can weaken competition."
  ],
  [
   "Choose the economic concept described below\nEasing restrictions on economic entry and operations",
   [
    "Globalisation",
    "Liberalisation",
    "Deindustrialisation",
    "Structural change"
   ],
   "Correct answer — Liberalisation\nLiberalisation eases entry restrictions. Privatisation expands private ownership or control. Minority stake sales may leave control unchanged."
  ],
  [
   "Choose the economic concept described below\nTransforming raw materials into new physical goods",
   [
    "Wholesale trade",
    "Financial intermediation",
    "Mining",
    "Manufacturing"
   ],
   "Correct answer — Manufacturing\nManufacturing is part of industry. The notes estimate industry at about 28% of output including manufacturing at 17%. The reference year is unspecified."
  ],
  [
   "Which statements are correct?\n1. Make in India began in 2020\n2. Minority stake sales may preserve government control",
   [
    "2 only",
    "1 only",
    "Both",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nMake in India began in 2014 to attract investment and build manufacturing capacity. The lecture lists 27 sectors under 2.0.\nDIPAM stands for Department of Investment and Public Asset Management. Selling shares need not transfer control."
  ],
  [
   "Identify the correct answer\nNational manufacturing initiative launched in 2014 — ____",
   [
    "PLI",
    "SEZ",
    "Make in India",
    "PM Gati Shakti"
   ],
   "Correct answer — Make in India\nMake in India began in 2014 to attract investment and build manufacturing capacity. The lecture lists 27 sectors under 2.0."
  ],
  [
   "Choose the economic concept described below\nSale of government shares in a public enterprise",
   [
    "Deindustrialisation",
    "Structural change",
    "Disinvestment",
    "Liberalisation"
   ],
   "Correct answer — Disinvestment\nDIPAM stands for Department of Investment and Public Asset Management. Selling shares need not transfer control."
  ],
  [
   "Which statements are correct?\n1. Lower entry barriers mean liberalisation\n2. Construction belongs to industry",
   [
    "2 only",
    "Both",
    "1 only",
    "Neither"
   ],
   "Correct answer — Both\n1. True\n2. True\nLiberalisation eases entry restrictions. Privatisation expands private ownership or control. Minority stake sales may leave control unchanged.\nManufacturing is part of industry. The notes estimate industry at about 28% of output including manufacturing at 17%. The reference year is unspecified."
  ],
  [
   "Identify the correct answer\nRaising and Accelerating MSME Performance — ____",
   [
    "RAMP",
    "PLISFPI",
    "CLCSS",
    "SFURTI"
   ],
   "Correct answer — RAMP\nWorld Bank-supported RAMP (2022) strengthens MSME institutions, markets, finance and performance."
  ],
  [
   "Which statements are correct?\n1. From April 2025 micro investment limit is ₹25 crore\n2. KVIC concerns village industries",
   [
    "Both",
    "1 only",
    "Neither",
    "2 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nMicro enterprises invest up to ₹2.5 crore in plant or equipment with turnover up to ₹10 crore.\nKVIC supports khadi and village industries, NSIC marketing and procurement, and Coir Board the coir sector."
  ],
  [
   "Which statements are correct?\n1. From April 2025 small turnover limit is ₹500 crore\n2. Udyam registers MSMEs",
   [
    "1 only",
    "Both",
    "Neither",
    "2 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nAbove micro limits, small enterprises have investment up to ₹25 crore and turnover up to ₹100 crore.\nUdyam (2020) registers MSMEs. Budget 2025–26 proposed tailored ₹5 lakh credit cards for registered micro businesses."
  ],
  [
   "Identify the correct answer\nAbbreviation for Khadi and Village Industries Commission — ____",
   [
    "KVIC",
    "PLISFPI",
    "SFURTI",
    "RAMP"
   ],
   "Correct answer — KVIC\nKVIC supports khadi and village industries, NSIC marketing and procurement, and Coir Board the coir sector."
  ],
  [
   "Choose the economic concept described below\nMain managerial benefit of Ratna status for central enterprises",
   [
    "Private ownership",
    "Full tax exemption",
    "Government monopoly",
    "Decision autonomy"
   ],
   "Correct answer — Decision autonomy\nMiniratna and Navratna date to 1997 and Maharatna to 2009. Higher autonomy permits investment within delegated limits."
  ],
  [
   "Which statements are correct?\n1. The 2020 composite MSME test used employment alone\n2. From April 2025 medium investment limit is ₹125 crore",
   [
    "2 only",
    "Both",
    "Neither",
    "1 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nMSMED Act 2006 preceded the 2020 dual investment and turnover test. The 2025 revision raised investment caps 2.5 times and turnover caps twice.\nAbove small limits, medium enterprises have investment up to ₹125 crore and turnover up to ₹500 crore."
  ],
  [
   "Match List I with List II\n\nA. PM Vishwakarma\nB. Small enterprise\nC. SFURTI\n\n1. Central toolkit, training and credit scheme for traditional artisans\n2. Fund scheme reviving traditional industry clusters\n3. April 2025 classification for ₹2 crore investment and ₹12 crore turnover",
   [
    "A–1   B–2   C–3",
    "A–2   B–3   C–1",
    "A–2   B–1   C–3",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–1   B–3   C–2\nPM Vishwakarma — Central toolkit, training and credit scheme for traditional artisans\nSmall enterprise — April 2025 classification for ₹2 crore investment and ₹12 crore turnover\nSFURTI — Fund scheme reviving traditional industry clusters"
  ],
  [
   "Identify the correct answer\nStatus divided into categories I and II — ____",
   [
    "Navratna",
    "Maharatna",
    "Schedule A",
    "Miniratna"
   ],
   "Correct answer — Miniratna\nBoth require three profitable years and positive net worth. Category I also needs at least ₹30 crore pre-tax profit in one year."
  ],
  [
   "Identify the correct answer\nYear of MSME Development Act — ____",
   [
    "2005",
    "2011",
    "2004",
    "2006"
   ],
   "Correct answer — 2006\nMSMED Act 2006 preceded the 2020 dual investment and turnover test. The 2025 revision raised investment caps 2.5 times and turnover caps twice."
  ],
  [
   "Identify the correct answer\nMedium annual turnover ceiling from April 2025 — ____",
   [
    "₹100 crore",
    "₹50 crore",
    "₹250 crore",
    "₹500 crore"
   ],
   "Correct answer — ₹500 crore\nFrom 1 April 2025 the medium turnover ceiling rose from ₹250 crore to ₹500 crore."
  ],
  [
   "Under April 2025 rules classify ₹2 crore investment and ₹14 crore turnover",
   [
    "Medium",
    "Micro",
    "Outside MSME",
    "Small"
   ],
   "Correct answer — Small\n₹14 crore turnover exceeds the micro ceiling while both values meet small limits."
  ],
  [
   "Which statements are correct?\n1. Miniratna has two subcategories\n2. Maharatna applies to central public enterprises",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nBoth require three profitable years and positive net worth. Category I also needs at least ₹30 crore pre-tax profit in one year.\nRequires listed Navratna status and significant global presence. Three-year average turnover, net worth and profit must exceed ₹25,000, ₹15,000 and ₹5,000 crore respectively."
  ],
  [
   "Which statements are correct?\n1. Ratna status chiefly concerns autonomy\n2. PM Vishwakarma assists artisans",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nMiniratna and Navratna date to 1997 and Maharatna to 2009. Higher autonomy permits investment within delegated limits.\nPM Vishwakarma provides artisans training, tools, credit and marketing. ESDP develops enterprise skills."
  ],
  [
   "Choose the economic concept described below\nSpending category for a new long-lived production machine",
   [
    "Regular maintenance",
    "Interest expense",
    "Capital expenditure",
    "Operating expenditure"
   ],
   "Correct answer — Capital expenditure\nCategory I cap is the lower of ₹500 crore and net worth. Category II uses the lower of ₹300 crore and half of net worth."
  ],
  [
   "Match List I with List II\n\nA. Miniratna\nB. CLCSS\nC. Udyam\n\n1. Credit-linked capital subsidy for technology upgrades\n2. Status divided into categories I and II\n3. Government online MSME registration platform",
   [
    "A–2   B–1   C–3",
    "A–1   B–2   C–3",
    "A–3   B–2   C–1",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–2   B–1   C–3\nMiniratna — Status divided into categories I and II\nCLCSS — Credit-linked capital subsidy for technology upgrades\nUdyam — Government online MSME registration platform"
  ],
  [
   "Fill in the blank\nMedium investment ceiling from April 2025 — ____",
   [
    "₹2.5 crore",
    "₹10 crore",
    "₹25 crore",
    "₹125 crore"
   ],
   "Correct answer — ₹125 crore\nAbove small limits, medium enterprises have investment up to ₹125 crore and turnover up to ₹500 crore."
  ],
  [
   "Choose the correct option\nYear SIDBI was established — ____",
   [
    "1987",
    "1991",
    "1990",
    "1992"
   ],
   "Correct answer — 1990\nIDBI began in 1964 for industrial finance, EXIM Bank Act 1981 addressed trade finance and SIDBI began in 1990 for small industry."
  ],
  [
   "Ratna status allowing greatest investment autonomy for a large central enterprise",
   [
    "Miniratna I",
    "Navratna",
    "Miniratna II",
    "Maharatna"
   ],
   "Correct answer — Maharatna\nRequires listed Navratna status and significant global presence. Three-year average turnover, net worth and profit must exceed ₹25,000, ₹15,000 and ₹5,000 crore respectively."
  ],
  [
   "Fill in the blank\nNext Ratna class after satisfying criteria including Miniratna I — ____",
   [
    "Miniratna II",
    "Maharatna",
    "Schedule B",
    "Navratna"
   ],
   "Correct answer — Navratna\nSchedule A and Miniratna I status, excellent or very good ratings in three of five years and the prescribed composite score matter."
  ],
  [
   "Match List I with List II\n\nA. Working capital shortage\nB. Investment autonomy\nC. KVIC\n\n1. Abbreviation for Khadi and Village Industries Commission\n2. Immediate operating pressure from late buyer payments\n3. Power to approve project spending within limits without prior government consent",
   [
    "A–3   B–2   C–1",
    "A–3   B–1   C–2",
    "A–2   B–3   C–1",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–2   B–3   C–1\nWorking capital shortage — Immediate operating pressure from late buyer payments\nInvestment autonomy — Power to approve project spending within limits without prior government consent\nKVIC — Abbreviation for Khadi and Village Industries Commission"
  ],
  [
   "Identify the correct answer\nMicro investment ceiling from April 2025 — ____",
   [
    "₹125 crore",
    "₹2.5 crore",
    "₹10 crore",
    "₹25 crore"
   ],
   "Correct answer — ₹2.5 crore\nMicro enterprises invest up to ₹2.5 crore in plant or equipment with turnover up to ₹10 crore."
  ],
  [
   "Fill in the blank\nCredit-linked capital subsidy for technology upgrades — ____",
   [
    "PLISFPI",
    "CLCSS",
    "KVIC",
    "RAMP"
   ],
   "Correct answer — CLCSS\nCLCSS supported technology upgrades. SCLCSS offers eligible SC/ST enterprises 25% equipment subsidy capped at ₹25 lakh."
  ],
  [
   "Fill in the blank\nSmall investment ceiling from April 2025 — ____",
   [
    "₹25 crore",
    "₹125 crore",
    "₹2.5 crore",
    "₹10 crore"
   ],
   "Correct answer — ₹25 crore\nAbove micro limits, small enterprises have investment up to ₹25 crore and turnover up to ₹100 crore."
  ],
  [
   "Choose the correct option\nGovernment online MSME registration platform — ____",
   [
    "GeM",
    "e-NAM",
    "Udyam",
    "Shram Suvidha"
   ],
   "Correct answer — Udyam\nUdyam (2020) registers MSMEs. Budget 2025–26 proposed tailored ₹5 lakh credit cards for registered micro businesses."
  ],
  [
   "Choose the economic concept described below\nJustifying each item afresh without automatically carrying forward earlier allocations",
   [
    "Traditional incremental budget",
    "Gender budget",
    "Zero-based budget",
    "Outcome budget"
   ],
   "Correct answer — Zero-based budget\nZero-based budgets justify activities afresh without automatically carrying forward past allocations."
  ],
  [
   "Which statements are correct?\n1. Loan principal recovery is revenue income\n2. Interest payment is capital spending",
   [
    "Both",
    "2 only",
    "1 only",
    "Neither"
   ],
   "Correct answer — Neither\n1. False\n2. False\nBorrowing increases liabilities. Disinvestment and loan recoveries reduce assets and are non-debt capital receipts.\nSalaries, pensions, subsidies, interest and grants are revenue expenditure even if recipients create assets."
  ],
  [
   "Which statements are correct?\n1. A new government building is capital spending\n2. Taxes are capital receipts",
   [
    "2 only",
    "Both",
    "Neither",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nHighways, equipment, equity investments and loans create assets. Defence includes both capital and recurring expenses.\nRevenue receipts neither increase liabilities nor reduce assets. Examples include taxes, dividends, interest and fees."
  ],
  [
   "Which statements are correct?\n1. Rail Budget merged in 2014–15\n2. Article 112 governs the Union Annual Financial Statement",
   [
    "Neither",
    "1 only",
    "2 only",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nRail finances separated in 1924 after Acworth and merged with the Union Budget from 2017–18. Presentation moved to 1 February and the Plan distinction ended.\nArticle 112 covers Union estimates of receipts and expenditure. Article 202 covers states."
  ],
  [
   "Match List I with List II\n\nA. Gender budget\nB. RE\nC. Capital expenditure\n\n1. Abbreviation for updated current-year budget estimates\n2. Examining differential spending effects on women and men\n3. Budget category for a new government-owned bridge",
   [
    "A–1   B–3   C–2",
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–2   B–1   C–3\nGender budget — Examining differential spending effects on women and men\nRE — Abbreviation for updated current-year budget estimates\nCapital expenditure — Budget category for a new government-owned bridge"
  ],
  [
   "Fill in the blank\nArticle covering Union Annual Financial Statement — ____",
   [
    "266",
    "110",
    "112",
    "280"
   ],
   "Correct answer — 112\nArticle 112 covers Union estimates of receipts and expenditure. Article 202 covers states."
  ],
  [
   "Beyond spending and classroom counts, which measure shows actual reading improvement?",
   [
    "Tables purchased",
    "Rooms constructed",
    "Approved amount",
    "Percentage reading at grade level"
   ],
   "Correct answer — Percentage reading at grade level\nReading ability measures learning. Spending and classrooms measure resources and outputs."
  ],
  [
   "Choose the correct option\nFinance Minister presenting independent India’s first budget — ____",
   [
    "R. K. Shanmukham Chetty",
    "C. D. Deshmukh",
    "James Wilson",
    "Morarji Desai"
   ],
   "Correct answer — R. K. Shanmukham Chetty\nJames Wilson presented the 1860 colonial budget. R. K. Shanmukham Chetty presented independent India’s first on 26 November 1947. The 1927 date in lecture 23 is a typo."
  ],
  [
   "Choose the economic concept described below\nBudget category of government interest payments",
   [
    "Capital receipts",
    "Capital expenditure",
    "Revenue expenditure",
    "Revenue receipts"
   ],
   "Correct answer — Revenue expenditure\nSalaries, pensions, subsidies, interest and grants are revenue expenditure even if recipients create assets."
  ],
  [
   "Which statements are correct?\n1. Independent India’s first budget came in 1950\n2. RE means Revised Estimates",
   [
    "Both",
    "1 only",
    "Neither",
    "2 only"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nJames Wilson presented the 1860 colonial budget. R. K. Shanmukham Chetty presented independent India’s first on 26 November 1947. The 1927 date in lecture 23 is a typo.\nBudget 2025–26 compares its estimates with revised figures for 2024–25 and actuals for 2023–24."
  ],
  [
   "Fill in the blank\nFirst fiscal year of merged rail and general budgets — ____",
   [
    "2017–18",
    "2018–19",
    "2019–20",
    "2016–17"
   ],
   "Correct answer — 2017–18\nRail finances separated in 1924 after Acworth and merged with the Union Budget from 2017–18. Presentation moved to 1 February and the Plan distinction ended."
  ],
  [
   "Choose the economic concept described below\nReceipts neither increasing liabilities nor reducing assets",
   [
    "Revenue expenditure",
    "Capital expenditure",
    "Capital receipts",
    "Revenue receipts"
   ],
   "Correct answer — Revenue receipts\nRevenue receipts neither increase liabilities nor reduce assets. Examples include taxes, dividends, interest and fees."
  ],
  [
   "Match List I with List II\n\nA. Outcome budget\nB. Capital receipts\nC. 112\n\n1. Budgeting focused on learning beyond school building counts\n2. Article covering Union Annual Financial Statement\n3. Common category for government borrowing and loan principal recovery",
   [
    "A–2   B–3   C–1",
    "A–1   B–2   C–3",
    "A–1   B–3   C–2",
    "A–3   B–2   C–1"
   ],
   "Correct answer — A–1   B–3   C–2\nOutcome budget — Budgeting focused on learning beyond school building counts\nCapital receipts — Common category for government borrowing and loan principal recovery\n112 — Article covering Union Annual Financial Statement"
  ],
  [
   "Choose the correct option\nUnion fiscal deficit in 2025–26 budget estimates — ____",
   [
    "₹39,44,255 crore",
    "₹50,65,345 crore",
    "₹34,20,409 crore",
    "₹15,68,936 crore"
   ],
   "Correct answer — ₹15,68,936 crore\nFiscal deficit = ₹50,65,345 − ₹34,20,409 − ₹76,000 = ₹15,68,936. Capital receipts total ₹16,44,936."
  ],
  [
   "Fill in the blank\nSum of Union net taxes and non-tax receipts in 2025–26 estimates — ____",
   [
    "₹34,20,409 crore",
    "₹50,65,345 crore",
    "₹39,44,255 crore",
    "₹15,68,936 crore"
   ],
   "Correct answer — ₹34,20,409 crore\nNet taxes ₹28,37,409 + non-tax ₹5,83,000 = ₹34,20,409. Lecture 22 misprinted ₹58,300."
  ],
  [
   "Which statements are correct?\n1. Borrowing is treated as non-debt in fiscal deficit calculation\n2. Effective revenue deficit deducts grants creating capital assets",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nFiscal deficit = total spending − revenue receipts − non-debt capital receipts. Borrowing finances this gap.\nEffective revenue deficit subtracts only grants for capital asset creation from revenue deficit."
  ],
  [
   "Identify the correct answer\nYear of Fiscal Responsibility and Budget Management Act — ____",
   [
    "1998",
    "2003",
    "2002",
    "2008"
   ],
   "Correct answer — 2003\nFRBM Act 2003 promotes fiscal discipline, transparency and medium-term targets. Implementation began in 2004 and the N. K. Singh review in 2016."
  ],
  [
   "Fiscal deficit 320, interest 275. Find primary deficit",
   [
    "595",
    "45",
    "55",
    "-45"
   ],
   "Correct answer — 45\n320 − 275 = 45"
  ],
  [
   "Choose the economic concept described below\nFinancing deficits with newly created central bank money",
   [
    "Deficit monetisation",
    "External commercial borrowing",
    "Disinvestment",
    "Tax financing"
   ],
   "Correct answer — Deficit monetisation\nDirect central bank financing can expand base money. A deficit need not be monetised."
  ],
  [
   "Choose the economic concept described below\nFiscal deficit less interest payments",
   [
    "Fiscal deficit",
    "Effective revenue deficit",
    "Primary deficit",
    "Revenue deficit"
   ],
   "Correct answer — Primary deficit\nPrimary deficit = fiscal deficit − interest payments. It is zero when the two are equal."
  ],
  [
   "Which statements are correct?\n1. Revenue deficit deducts revenue receipts from revenue spending\n2. WMA provides permanent grants",
   [
    "Neither",
    "Both",
    "2 only",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nRevenue deficit = revenue expenditure − revenue receipts. A positive gap signals insufficient current receipts.\nWays and Means Advances replaced ad hoc Treasury bills on 1 April 1997 for temporary cash mismatches. Repayment is generally within 90 days."
  ],
  [
   "Match List I with List II\n\nA. Revenue deficit\nB. WMA\nC. Effective revenue deficit\n\n1. Revenue deficit less grants for capital asset creation\n2. Revenue expenditure less revenue receipts\n3. RBI advances bridging temporary government cash mismatches",
   [
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–3   B–1   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–2   B–3   C–1\nRevenue deficit — Revenue expenditure less revenue receipts\nWMA — RBI advances bridging temporary government cash mismatches\nEffective revenue deficit — Revenue deficit less grants for capital asset creation"
  ],
  [
   "Identify the correct answer\nOriginal Union spending estimate for 2025–26 — ____",
   [
    "₹50,65,345 crore",
    "₹39,44,255 crore",
    "₹34,20,409 crore",
    "₹15,68,936 crore"
   ],
   "Correct answer — ₹50,65,345 crore\nRevenue ₹39,44,255 + capital ₹11,21,090 = ₹50,65,345. Revenue deficit is ₹5,23,846."
  ],
  [
   "How long was RBI’s transition period to April–March accounting from July 2020 through March 2021?",
   [
    "12 months",
    "9 months",
    "6 months",
    "15 months"
   ],
   "Correct answer — 9 months\nRBI transitioned from July–June via the nine months of July 2020–March 2021 to the government’s April–March year in 2021–22."
  ],
  [
   "Which statements are correct?\n1. FRBM Act dates to 2003\n2. Interest payments are added to calculate primary deficit",
   [
    "Both",
    "2 only",
    "Neither",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nFRBM Act 2003 promotes fiscal discipline, transparency and medium-term targets. Implementation began in 2004 and the N. K. Singh review in 2016.\nPrimary deficit = fiscal deficit − interest payments. It is zero when the two are equal."
  ],
  [
   "Choose the economic concept described below\nRevenue deficit less grants for capital asset creation",
   [
    "Fiscal deficit",
    "Effective revenue deficit",
    "Revenue deficit",
    "Primary deficit"
   ],
   "Correct answer — Effective revenue deficit\nEffective revenue deficit subtracts only grants for capital asset creation from revenue deficit."
  ],
  [
   "Identify the correct answer\nRBI advances bridging temporary government cash mismatches — ____",
   [
    "MSF",
    "OMO",
    "Repo",
    "WMA"
   ],
   "Correct answer — WMA\nWays and Means Advances replaced ad hoc Treasury bills on 1 April 1997 for temporary cash mismatches. Repayment is generally within 90 days."
  ],
  [
   "Expenditure 970, revenue receipts 650, non-debt capital receipts 70. Find fiscal deficit",
   [
    "320",
    "720",
    "250",
    "390"
   ],
   "Correct answer — 250\n970 − 650 − 70 = 250"
  ],
  [
   "Revenue deficit 450, grants 150 including 90 for capital assets. Find effective revenue deficit",
   [
    "390",
    "300",
    "360",
    "540"
   ],
   "Correct answer — 360\n450 − 90 = 360. Only capital creation grants qualify."
  ],
  [
   "Choose the economic concept described below\nTotal expenditure less total non-debt receipts",
   [
    "Effective revenue deficit",
    "Primary deficit",
    "Fiscal deficit",
    "Revenue deficit"
   ],
   "Correct answer — Fiscal deficit\nFiscal deficit = total spending − revenue receipts − non-debt capital receipts. Borrowing finances this gap."
  ],
  [
   "Identify the correct answer\nUnion fiscal deficit as GDP percentage in 2025–26 estimates — ____",
   [
    "0.3%",
    "1.5%",
    "4.4%",
    "0.8%"
   ],
   "Correct answer — 4.4%\nDeficits as shares of GDP were fiscal 4.4%, revenue 1.5%, primary 0.8% and effective revenue 0.3%."
  ],
  [
   "Match List I with List II\n\nA. Effective revenue deficit\nB. Primary deficit\nC. 4.4%\n\n1. Revenue deficit less grants for capital asset creation\n2. Union fiscal deficit as GDP percentage in 2025–26 estimates\n3. Fiscal deficit less interest payments",
   [
    "A–1   B–2   C–3",
    "A–1   B–3   C–2",
    "A–3   B–1   C–2",
    "A–3   B–2   C–1"
   ],
   "Correct answer — A–1   B–3   C–2\nEffective revenue deficit — Revenue deficit less grants for capital asset creation\nPrimary deficit — Fiscal deficit less interest payments\n4.4% — Union fiscal deficit as GDP percentage in 2025–26 estimates"
  ],
  [
   "Assertion (A) — Zero primary deficit implies zero interest payments\nReason (R) — Subtracting interest from fiscal deficit gives primary deficit\nChoose the correct option",
   [
    "Both true but R does not explain A",
    "Both true and R explains A",
    "A false, R true",
    "A true, R false"
   ],
   "Correct answer — A false, R true\nA zero primary deficit means fiscal deficit equals interest, which can be positive."
  ],
  [
   "Which statements are correct?\n1. Arvind Panagariya chaired the 16th Commission\n2. Area had the largest 15th Commission weight",
   [
    "1 only",
    "Neither",
    "2 only",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nConstituted on 31 December 2023 under Arvind Panagariya for 2026–31. Check weights independently of the previous award.\nIncome distance reflects relative fiscal capacity and carries 45%. Population (2011) and area each carry 15%."
  ],
  [
   "Match List I with List II\n\nA. B. N. Srikrishna\nB. Horizontal distribution\nC. Refinancing risk\n\n1. Dividing states’ collective share among individual states\n2. Chair of Financial Sector Legislative Reforms Commission\n3. Uncertainty in raising new funds when public debt matures",
   [
    "A–3   B–1   C–2",
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–2   B–1   C–3\nB. N. Srikrishna — Chair of Financial Sector Legislative Reforms Commission\nHorizontal distribution — Dividing states’ collective share among individual states\nRefinancing risk — Uncertainty in raising new funds when public debt matures"
  ],
  [
   "Fill in the blank\nDemographic performance weight under 15th Commission — ____",
   [
    "12.5%",
    "15%",
    "2.5%",
    "10%"
   ],
   "Correct answer — 12.5%\nForest and ecology 10%, demographic performance 12.5% and tax and fiscal effort 2.5% complete the six criteria."
  ],
  [
   "Fill in the blank\nChair of 16th Finance Commission — ____",
   [
    "K. C. Neogy",
    "B. N. Srikrishna",
    "N. K. Singh",
    "Arvind Panagariya"
   ],
   "Correct answer — Arvind Panagariya\nConstituted on 31 December 2023 under Arvind Panagariya for 2026–31. Check weights independently of the previous award."
  ],
  [
   "Match List I with List II\n\nA. Vertical distribution\nB. Income distance\nC. Horizontal distribution\n\n1. Highest-weight horizontal criterion under 15th Commission\n2. Dividing states’ collective share among individual states\n3. Dividing the pool between Centre and states collectively",
   [
    "A–3   B–1   C–2",
    "A–1   B–2   C–3",
    "A–2   B–1   C–3",
    "A–3   B–2   C–1"
   ],
   "Correct answer — A–3   B–1   C–2\nVertical distribution — Dividing the pool between Centre and states collectively\nIncome distance — Highest-weight horizontal criterion under 15th Commission\nHorizontal distribution — Dividing states’ collective share among individual states"
  ],
  [
   "Which statements are correct?\n1. Centre–state sharing is vertical\n2. 15th Commission gave states 42%",
   [
    "1 only",
    "Neither",
    "Both",
    "2 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nThe Commission recommends tax distribution, grants and measures to strengthen panchayat and municipal finances.\nThe 14th Commission’s 42% share was adjusted to 41% after J&K reorganisation to account for central funding of J&K and Ladakh as Union Territories."
  ],
  [
   "Identify the correct answer\nFirst Finance Commission chair — ____",
   [
    "Arvind Panagariya",
    "K. C. Neogy",
    "B. N. Srikrishna",
    "N. K. Singh"
   ],
   "Correct answer — K. C. Neogy\nK. C. Neogy chaired the first Commission in 1951. It is constitutional, whereas NITI Aayog arose by executive resolution."
  ],
  [
   "Choose the correct option\nStates’ recommended share of divisible pool under 15th Commission — ____",
   [
    "40%",
    "41%",
    "32%",
    "42%"
   ],
   "Correct answer — 41%\nThe 14th Commission’s 42% share was adjusted to 41% after J&K reorganisation to account for central funding of J&K and Ladakh as Union Territories."
  ],
  [
   "Choose the correct option\nHighest-weight horizontal criterion under 15th Commission — ____",
   [
    "Income distance",
    "Area",
    "Forest and ecology",
    "Population"
   ],
   "Correct answer — Income distance\nIncome distance reflects relative fiscal capacity and carries 45%. Population (2011) and area each carry 15%."
  ],
  [
   "Which statements are correct?\n1. Sharing among states is vertical\n2. Article 112 establishes the Finance Commission",
   [
    "2 only",
    "Neither",
    "1 only",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nFor a hypothetical 10% state share, ₹100 × 41% × 10% = ₹4.10. This is only an illustration.\nUnder Article 280 the President constitutes a chair and four members every five years or earlier if needed."
  ],
  [
   "Choose the correct option\nConstitutional article establishing Finance Commission — ____",
   [
    "282",
    "280",
    "275",
    "112"
   ],
   "Correct answer — 280\nUnder Article 280 the President constitutes a chair and four members every five years or earlier if needed."
  ],
  [
   "Choose the correct option\n15th Finance Commission chair — ____",
   [
    "Arvind Panagariya",
    "N. K. Singh",
    "K. C. Neogy",
    "B. N. Srikrishna"
   ],
   "Correct answer — N. K. Singh\nN. K. Singh chaired the 15th Commission. Interim award 2020–21, final award 2021–26. States received 41% of the divisible pool."
  ],
  [
   "Choose the correct option\n1993 expert group on state-specific poverty lines — ____",
   [
    "Rangarajan Committee",
    "Tendulkar Committee",
    "Lakdawala Group",
    "Alagh Task Force"
   ],
   "Correct answer — Lakdawala Group\nLakdawala used state-specific poverty lines and separate rural and urban price indices."
  ],
  [
   "Choose the correct option\nNumber of national MPI indicators in India — ____",
   [
    "8",
    "10",
    "12",
    "15"
   ],
   "Correct answer — 12\nNITI Aayog’s 12 indicators include maternal health and bank accounts alongside nutrition, mortality and schooling."
  ],
  [
   "Choose the economic concept described below\nRemaining below poverty line long term",
   [
    "Transient poverty",
    "Cyclical poverty",
    "Chronic poverty",
    "Seasonal poverty"
   ],
   "Correct answer — Chronic poverty\nChronic poverty persists. Churning households repeatedly cross the line. Occasional poverty follows shocks such as drought."
  ],
  [
   "Assertion (A) — MPI can fall at fixed poverty incidence\nReason (R) — Average deprivation intensity among poor people can fall\nChoose the correct option",
   [
    "Both true and R explains A",
    "A true, R false",
    "A false, R true",
    "Both true but R does not explain A"
   ],
   "Correct answer — Both true and R explains A\nAt fixed H a fall in A reduces H × A."
  ],
  [
   "Identify the correct answer\n1979 calorie-based poverty task force — ____",
   [
    "Alagh Task Force",
    "Tendulkar Committee",
    "Rangarajan Committee",
    "Lakdawala Group"
   ],
   "Correct answer — Alagh Task Force\nHistorical daily calorie references were 2,400 rural and 2,100 urban per person."
  ],
  [
   "Incidence 30%, intensity 40%. Find MPI on a 0–1 scale",
   [
    "0.7",
    "0.12",
    "0.10",
    "0.35"
   ],
   "Correct answer — 0.12\n0.30 × 0.40 = 0.12"
  ],
  [
   "Identify the correct answer\nCommittee reporting in 2009 emphasising private education and health spending in poverty estimates — ____",
   [
    "Lakdawala Group",
    "Rangarajan Committee",
    "Alagh Task Force",
    "Tendulkar Committee"
   ],
   "Correct answer — Tendulkar Committee\nThe 2005 committee reported in 2009, incorporating health and education. For 2011–12 thresholds were about ₹27 rural and ₹33 urban daily, with 21.9% poverty."
  ],
  [
   "Which statements are correct?\n1. MPI multiplies H and A\n2. Relative poverty uses only a biological minimum",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nMPI = incidence × intensity. With 20 of 100 poor and 40% average deprivation, 0.20 × 0.40 = 0.08.\nAbsolute poverty uses a minimum threshold. Relative poverty compares living standards with those typical in society."
  ],
  [
   "Which statements are correct?\n1. Right to education covers ages 6–14\n2. National MPI has 12 indicators",
   [
    "2 only",
    "1 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Both\n1. True\n2. True\nPM-JAY covers hospitalisation, JSY institutional deliveries, RTE ages 6–14 and Sarva Shiksha Abhiyan elementary education.\nNITI Aayog’s 12 indicators include maternal health and bank accounts alongside nutrition, mortality and schooling."
  ],
  [
   "Choose the correct option\nInstitutions producing global MPI — ____",
   [
    "IMF and WTO",
    "UNDP and OPHI",
    "WHO and FAO",
    "World Bank and IMF"
   ],
   "Correct answer — UNDP and OPHI\nUNDP and OPHI use ten indicators across equally weighted health, education and living standards."
  ],
  [
   "Fill in the blank\nPrime Minister’s rural road connectivity scheme — ____",
   [
    "PMKVY",
    "PMAY",
    "PMJDY",
    "PMGSY"
   ],
   "Correct answer — PMGSY\nPMAY supports housing, PMGSY rural roads, PMJDY bank access, MUDRA microcredit and PMGKAY grain support."
  ],
  [
   "Which statements are correct?\n1. The June 2025 World Bank extreme poverty line used 2017 PPP\n2. Global MPI has ten dimensions",
   [
    "1 only",
    "2 only",
    "Neither",
    "Both"
   ],
   "Correct answer — Neither\n1. False\n2. False\nThe World Bank shifted in June 2025 from $2.15 at 2017 PPP to $3 at 2021 PPP. Market exchange rates do not measure purchasing power.\nUNDP and OPHI use ten indicators across equally weighted health, education and living standards."
  ],
  [
   "Identify the correct answer\nCommittee proposing an alternative poverty benchmark in 2014 — ____",
   [
    "Alagh Task Force",
    "Tendulkar Committee",
    "Rangarajan Committee",
    "Lakdawala Group"
   ],
   "Correct answer — Rangarajan Committee\nThe 2012 committee reported in 2014. Revised 2011–12 baskets yielded about ₹32 rural and ₹47 urban per person daily."
  ],
  [
   "Match List I with List II\n\nA. Alagh Task Force\nB. 12\nC. Dadabhai Naoroji\n\n1. Author of Poverty and Un-British Rule in India\n2. Number of national MPI indicators in India\n3. 1979 calorie-based poverty task force",
   [
    "A–1   B–3   C–2",
    "A–2   B–3   C–1",
    "A–3   B–2   C–1",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–3   B–2   C–1\nAlagh Task Force — 1979 calorie-based poverty task force\n12 — Number of national MPI indicators in India\nDadabhai Naoroji — Author of Poverty and Un-British Rule in India"
  ],
  [
   "Fill in the blank\nJune 2025 World Bank extreme poverty line per person daily at 2021 PPP — ____",
   [
    "8.30 international dollars",
    "4.20 international dollars",
    "2.15 international dollars",
    "3 international dollars"
   ],
   "Correct answer — 3 international dollars\nThe World Bank shifted in June 2025 from $2.15 at 2017 PPP to $3 at 2021 PPP. Market exchange rates do not measure purchasing power."
  ],
  [
   "Identify the correct answer\nAge range for free compulsory education under RTE — ____",
   [
    "14–18 years",
    "6–14 years",
    "3–6 years",
    "6–18 years"
   ],
   "Correct answer — 6–14 years\nPM-JAY covers hospitalisation, JSY institutional deliveries, RTE ages 6–14 and Sarva Shiksha Abhiyan elementary education."
  ],
  [
   "Identify the correct answer\nAuthor of Poverty and Un-British Rule in India — ____",
   [
    "M. N. Roy",
    "M. Visvesvaraya",
    "Dadabhai Naoroji",
    "R. C. Dutt"
   ],
   "Correct answer — Dadabhai Naoroji\nNaoroji’s Poverty and Un-British Rule in India, the 1938 National Planning Committee and Bombay Plan (1944) shaped early debate."
  ],
  [
   "Fill in the blank\nUnit of 100-day guarantee under MGNREGA 2005 — ____",
   [
    "District",
    "Rural household",
    "Gram Panchayat",
    "Each adult"
   ],
   "Correct answer — Rural household\nUnder the 2005 MGNREGA framework 100 days applied per rural household. NRLM supports rural groups and NULM urban livelihoods."
  ],
  [
   "Match List I with List II\n\nA. Relative poverty\nB. Living standards\nC. MPI\n\n1. Poverty relative to society’s median income\n2. Multidimensional poverty incidence times average deprivation intensity\n3. MPI dimension including cooking fuel and sanitation",
   [
    "A–1   B–2   C–3",
    "A–3   B–1   C–2",
    "A–2   B–3   C–1",
    "A–1   B–3   C–2"
   ],
   "Correct answer — A–1   B–3   C–2\nRelative poverty — Poverty relative to society’s median income\nLiving standards — MPI dimension including cooking fuel and sanitation\nMPI — Multidimensional poverty incidence times average deprivation intensity"
  ],
  [
   "Which hypothesis fits the axes and inverted U?",
   [
    "Phillips",
    "Kuznets",
    "Laffer",
    "Engel"
   ],
   "Correct answer — Kuznets\nThe inverted U relates inequality to development."
  ],
  [
   "Assertion (A) — Doubling all incomes leaves relative Gini unchanged\nReason (R) — Education is an HDI dimension\nChoose the correct option",
   [
    "A true, R false",
    "Both true and R explains A",
    "Both true but R does not explain A",
    "A false, R true"
   ],
   "Correct answer — Both true but R does not explain A\nEqual proportional changes preserve income shares. HDI education is unrelated."
  ],
  [
   "Which statements are correct?\n1. Doubling each income leaves standard relative Gini unchanged\n2. Real growth removes price effects",
   [
    "1 only",
    "Both",
    "Neither",
    "2 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nDoubling every income leaves relative shares and Gini unchanged while absolute poverty may fall.\nReal growth = change in real GDP ÷ previous real GDP × 100. With 6% growth and 2% population growth, per capita growth ≈ 3.92%."
  ],
  [
   "Choose the economic concept described below\nActual minus potential GDP as percentage of potential",
   [
    "Green GDP",
    "Output gap",
    "Potential GDP",
    "Real economic growth"
   ],
   "Correct answer — Output gap\nOutput gap = (actual − potential) ÷ potential × 100. 95 against 100 gives −5% slack. Positive gaps may raise inflation."
  ],
  [
   "Choose the economic concept described below\nOutput possible under sustainable normal resource use",
   [
    "Output gap",
    "Potential GDP",
    "Real economic growth",
    "Green GDP"
   ],
   "Correct answer — Potential GDP\nPotential GDP measures sustainable output with available resources and technology, below the absolute physical limit."
  ],
  [
   "What changes from M to B?",
   [
    "Income rises and inequality falls",
    "Both stable",
    "Both rise",
    "Income falls and inequality rises"
   ],
   "Correct answer — Income rises and inequality falls\nBeyond M the curve slopes down as income increases."
  ],
  [
   "Match List I with List II\n\nA. HDI\nB. Gini coefficient\nC. Green GDP\n\n1. Domestic output adjusted for environmental damage and resource depletion\n2. Geometric mean of health, education and income indices\n3. Relative inequality measure derived from area between equality line and distribution curve",
   [
    "A–1   B–3   C–2",
    "A–2   B–3   C–1",
    "A–3   B–1   C–2",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–2   B–3   C–1\nHDI — Geometric mean of health, education and income indices\nGini coefficient — Relative inequality measure derived from area between equality line and distribution curve\nGreen GDP — Domestic output adjusted for environmental damage and resource depletion"
  ],
  [
   "What follows from equal heights at A and B?",
   [
    "Same average income",
    "Equal inequality at different incomes",
    "Zero poverty at both",
    "Highest income at both"
   ],
   "Correct answer — Equal inequality at different incomes\nA and B share the same inequality coordinate at different incomes."
  ],
  [
   "Which statements are correct?\n1. Sustainable development considers future generations\n2. Output gap is positive when actual output falls below potential",
   [
    "1 only",
    "Both",
    "2 only",
    "Neither"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nThe Brundtland Report (1987) defines development that meets present needs while safeguarding future generations’ ability to meet theirs.\nOutput gap = (actual − potential) ÷ potential × 100. 95 against 100 gives −5% slack. Positive gaps may raise inflation."
  ],
  [
   "Processing and packaging local raw makhana increases its sale price. What is this called?",
   [
    "Crop cycle",
    "Financial inclusion",
    "Import substitution",
    "Local value addition"
   ],
   "Correct answer — Local value addition\nProcessing and cold storage create rural jobs. Evaluate farmers’ share of prices, spoilage and employment."
  ],
  [
   "What happens to Gini if the solid curve moves closer to equality throughout?",
   [
    "Decreases",
    "Always 1",
    "Unchanged",
    "Increases"
   ],
   "Correct answer — Decreases\nA smaller area between the curves means a lower Gini."
  ],
  [
   "At P what income share goes to the poorer half?",
   [
    "100%",
    "75%",
    "25%",
    "50%"
   ],
   "Correct answer — 25%\nAt 50% of population the curve reads 25% of income."
  ],
  [
   "What does the dashed diagonal represent?",
   [
    "Perfect inequality",
    "Perfect equality",
    "Constant poverty rate",
    "Zero national income"
   ],
   "Correct answer — Perfect equality\nOn the diagonal every population share receives an equal income share."
  ],
  [
   "How do development and inequality move from A to M?",
   [
    "Both rise",
    "Both fall",
    "Constant income",
    "Income rises and inequality falls"
   ],
   "Correct answer — Both rise\nFrom A to M both coordinates rise."
  ],
  [
   "Choose the economic concept described below\nHypothesis that inequality first rises then falls with per capita income",
   [
    "Phillips curve",
    "Lorenz curve",
    "Laffer curve",
    "Kuznets curve"
   ],
   "Correct answer — Kuznets curve\nThe inverted-U hypothesis suggests inequality rises and later falls during development. It is no universal rule."
  ],
  [
   "According to P what income share goes to the richer half?",
   [
    "50%",
    "25%",
    "75%",
    "12.5%"
   ],
   "Correct answer — 75%\nThe remaining half receives 100% − 25% = 75%."
  ],
  [
   "Choose the correct option\nHealth indicator in HDI — ____",
   [
    "GNI per capita",
    "Infant mortality",
    "Mean years of schooling",
    "Life expectancy at birth"
   ],
   "Correct answer — Life expectancy at birth\nIndicators include life expectancy at birth, mean and expected schooling and PPP-adjusted GNI per capita."
  ],
  [
   "Match List I with List II\n\nA. Low output per worker\nB. Vicious circle of poverty\nC. Lorenz curve\n\n1. Curve plotting cumulative income against cumulative population\n2. Farm labour productivity relative to national average if agriculture’s employment share exceeds output share\n3. Low income, low saving, low investment and low income again",
   [
    "A–1   B–2   C–3",
    "A–1   B–3   C–2",
    "A–2   B–3   C–1",
    "A–2   B–1   C–3"
   ],
   "Correct answer — A–2   B–3   C–1\nLow output per worker — Farm labour productivity relative to national average if agriculture’s employment share exceeds output share\nVicious circle of poverty — Low income, low saving, low investment and low income again\nLorenz curve — Curve plotting cumulative income against cumulative population"
  ],
  [
   "Identify the correct answer\nRegular plan immediately following the 1978–80 rolling plan — ____",
   [
    "Sixth Plan",
    "Eleventh Plan",
    "Ninth Plan",
    "Twelfth Plan"
   ],
   "Correct answer — Sixth Plan\nPoverty reduction, employment, technology and modernisation followed the rolling plan."
  ],
  [
   "Choose the correct option\nPlan before the 1966–69 holiday — ____",
   [
    "Eighth Plan",
    "Fifth Plan",
    "Third Plan",
    "Tenth Plan"
   ],
   "Correct answer — Third Plan\nAgriculture and self-reliance suffered from wars in 1962 and 1965 and drought. Annual plans followed in 1966–69."
  ],
  [
   "Identify the correct answer\nPlan for faster, more inclusive and sustainable growth — ____",
   [
    "Eighth Plan",
    "Twelfth Plan",
    "Tenth Plan",
    "Third Plan"
   ],
   "Correct answer — Twelfth Plan\nFaster, more inclusive and sustainable growth marked the final plan. NITI Aayog emerged in 2015."
  ],
  [
   "Match List I with List II\n\nA. Sixth Plan\nB. Twelfth Plan\nC. Eighth Plan\n\n1. Regular plan immediately following the 1978–80 rolling plan\n2. Plan for faster, more inclusive and sustainable growth\n3. First plan starting after 1991 reforms",
   [
    "A–2   B–3   C–1",
    "A–2   B–1   C–3",
    "A–3   B–2   C–1",
    "A–1   B–2   C–3"
   ],
   "Correct answer — A–1   B–2   C–3\nSixth Plan — Regular plan immediately following the 1978–80 rolling plan\nTwelfth Plan — Plan for faster, more inclusive and sustainable growth\nEighth Plan — First plan starting after 1991 reforms"
  ],
  [
   "Which statements are correct?\n1. Setting joint priorities is cooperative federalism\n2. A full five-year plan ran in 1966–69",
   [
    "Neither",
    "Both",
    "2 only",
    "1 only"
   ],
   "Correct answer — 1 only\n1. True\n2. False\nCooperative federalism sets joint priorities. Competitive federalism encourages comparison and learning among states.\nAgriculture and self-reliance suffered from wars in 1962 and 1965 and drought. Annual plans followed in 1966–69."
  ],
  [
   "Match List I with List II\n\nA. Bottom-up planning\nB. Self-reliance\nC. Policy analysis and evaluation\n\n1. Planning objective of reducing excessive import dependence\n2. Bringing local needs into district plans through panchayat participation\n3. NITI Aayog’s advisory role replacing plan allocation",
   [
    "A–2   B–1   C–3",
    "A–1   B–2   C–3",
    "A–1   B–3   C–2",
    "A–3   B–1   C–2"
   ],
   "Correct answer — A–2   B–1   C–3\nBottom-up planning — Bringing local needs into district plans through panchayat participation\nSelf-reliance — Planning objective of reducing excessive import dependence\nPolicy analysis and evaluation — NITI Aayog’s advisory role replacing plan allocation"
  ],
  [
   "Centre and several states jointly set water management priorities. Which principle applies?",
   [
    "Privatisation",
    "Cooperative federalism",
    "Complete centralisation",
    "Competitive federalism alone"
   ],
   "Correct answer — Cooperative federalism\nJoint priority setting reflects cooperation between governments."
  ],
  [
   "Fill in the blank\nPlan for faster and more inclusive growth — ____",
   [
    "Seventh Plan",
    "Eleventh Plan",
    "Fourth Plan",
    "Second Plan"
   ],
   "Correct answer — Eleventh Plan\nFaster and more inclusive growth aimed to reach underserved groups."
  ],
  [
   "Fill in the blank\nPlan starting in 1997 for growth with social justice and equity — ____",
   [
    "Second Plan",
    "Ninth Plan",
    "Sixth Plan",
    "Tenth Plan"
   ],
   "Correct answer — Ninth Plan\nGrowth with social justice and equity prioritised agriculture, rural development and productive work."
  ],
  [
   "Choose the correct option\nPolicy think tank created by Cabinet resolution on 1 January 2015 — ____",
   [
    "Planning Commission",
    "NITI Aayog",
    "National Development Council",
    "Finance Commission"
   ],
   "Correct answer — NITI Aayog\nA Cabinet resolution created the National Institution for Transforming India on 1 January 2015 with the Prime Minister as chair."
  ],
  [
   "Identify the correct answer\nPoverty removal plan ended early — ____",
   [
    "Eleventh Plan",
    "Fourth Plan",
    "Fifth Plan",
    "Sixth Plan"
   ],
   "Correct answer — Fifth Plan\nPoverty removal and self-reliance. Ended in 1978, followed by the annually adjustable rolling plan until 1980."
  ],
  [
   "Identify the correct answer\nPlanning institution formed by executive resolution in 1950 — ____",
   [
    "NITI Aayog",
    "National Development Council",
    "Planning Commission",
    "Finance Commission"
   ],
   "Correct answer — Planning Commission\nThe Planning Commission was established by executive resolution on 15 March 1950. India retained a mixed economy despite Soviet influence."
  ],
  [
   "Which statements are correct?\n1. Second Plan stressed heavy industry\n2. Eighth Plan was first new plan after 1991 reforms",
   [
    "Both",
    "2 only",
    "Neither",
    "1 only"
   ],
   "Correct answer — Both\n1. True\n2. True\nMahalanobis prioritised heavy industry, capital goods and the public sector alongside the 1956 industrial resolution.\nThe first plan following 1991 reforms stressed human development, employment and markets. LPG reforms preceded it."
  ],
  [
   "Choose the economic concept described below\nCentre and states jointly determine priorities",
   [
    "Unitary government",
    "Competitive federalism",
    "Cooperative federalism",
    "Centralised planning"
   ],
   "Correct answer — Cooperative federalism\nCooperative federalism sets joint priorities. Competitive federalism encourages comparison and learning among states."
  ],
  [
   "Identify the correct answer\nProponent of People’s Plan — ____",
   [
    "Dadabhai Naoroji",
    "M. Visvesvaraya",
    "R. C. Dutt",
    "M. N. Roy"
   ],
   "Correct answer — M. N. Roy\nBombay Plan (1944) came from industrialists, Gandhian Plan from S. N. Agarwal, People’s Plan from M. N. Roy and Sarvodaya (1950) from Jayaprakash Narayan."
  ],
  [
   "Match List I with List II\n\nA. Eighth Plan\nB. Second Plan\nC. M. N. Roy\n\n1. Proponent of People’s Plan\n2. First plan starting after 1991 reforms\n3. Plan based on Mahalanobis strategy",
   [
    "A–1   B–3   C–2",
    "A–3   B–2   C–1",
    "A–3   B–1   C–2",
    "A–2   B–3   C–1"
   ],
   "Correct answer — A–2   B–3   C–1\nEighth Plan — First plan starting after 1991 reforms\nSecond Plan — Plan based on Mahalanobis strategy\nM. N. Roy — Proponent of People’s Plan"
  ],
  [
   "Identify the correct answer\nPlan beginning in 2002 with 8% growth target — ____",
   [
    "Fourth Plan",
    "Tenth Plan",
    "Fifth Plan",
    "Eighth Plan"
   ],
   "Correct answer — Tenth Plan\nAn 8% growth target accompanied measurable goals for poverty, literacy and health."
  ],
  [
   "Choose the correct option\nAuthor of Planned Economy for India — ____",
   [
    "M. Visvesvaraya",
    "M. N. Roy",
    "R. C. Dutt",
    "Dadabhai Naoroji"
   ],
   "Correct answer — M. Visvesvaraya\nVisvesvaraya published Planned Economy for India in 1934. Under Bose in 1938, Nehru chaired the National Planning Committee."
  ],
  [
   "Identify the correct answer\nPlan starting in 1951 focused on agriculture, irrigation and food — ____",
   [
    "Ninth Plan",
    "Fourth Plan",
    "First Plan",
    "Tenth Plan"
   ],
   "Correct answer — First Plan\nHarrod–Domar approach, agriculture, irrigation and food. The lecture cites a 2.1% target and 3.6% actual growth."
  ],
  [
   "Which statements are correct?\n1. NITI Aayog was created by constitutional amendment\n2. Planning Commission was formed in 1950",
   [
    "Both",
    "2 only",
    "1 only",
    "Neither"
   ],
   "Correct answer — 2 only\n1. False\n2. True\nA Cabinet resolution created the National Institution for Transforming India on 1 January 2015 with the Prime Minister as chair.\nThe Planning Commission was established by executive resolution on 15 March 1950. India retained a mixed economy despite Soviet influence."
  ],
  [
   "Identify the correct answer\nPlan targeting growth with stability and progressive self-reliance — ____",
   [
    "First Plan",
    "Seventh Plan",
    "Fourth Plan",
    "Eleventh Plan"
   ],
   "Correct answer — Fourth Plan\nGrowth with stability and progressive self-reliance emphasised agriculture and stable prices."
  ],
  [
   "Choose the correct option\nPlan beginning in 1985 stressing food, work and productivity — ____",
   [
    "Tenth Plan",
    "Second Plan",
    "Twelfth Plan",
    "Seventh Plan"
   ],
   "Correct answer — Seventh Plan\nFood, work and productivity. Instability and external pressures led to annual plans in 1990–91 and 1991–92."
  ]
 ],
 "heads": [
  "Economics",
  "Economy",
  "Microeconomics",
  "Macroeconomics",
  "Economics prize",
  "Market economy",
  "Planned economy",
  "Mixed economy",
  "Primary → secondary",
  "Tertiary",
  "Goods and services",
  "Law of demand",
  "Giffen good",
  "Veblen good",
  "Ragnar Frisch and Jan Tinbergen",
  "Adam Smith",
  "BPSC Mains",
  "GDP",
  "Production method",
  "Income method",
  "Expenditure method",
  "Nominal GDP",
  "Real GDP",
  "GDP deflator",
  "Factor cost",
  "PPP",
  "GNP / GNI",
  "Depreciation",
  "National income",
  "Technical recession",
  "Limits of GDP",
  "NSO",
  "Base year update",
  "Transfers and resale",
  "Inventory",
  "Value-added example",
  "Inflation",
  "Demand-pull",
  "Cost-push",
  "Structural",
  "Policy response",
  "Speed",
  "Deflation and reflation",
  "Phillips curve",
  "Shrink, skimp, skew",
  "WPI",
  "Revision",
  "CPI",
  "Six groups in the old CPI series",
  "Engel and Bennett",
  "Retail series",
  "Wholesale series",
  "PPI",
  "Inflation calculation",
  "Objective",
  "TAC to MPC",
  "Voting",
  "Stance",
  "NDTL",
  "CRR",
  "SLR",
  "I-CRR",
  "Repo",
  "Reverse repo and SDF",
  "MSF",
  "OMO",
  "Qualitative tools",
  "Unusual measures",
  "LAF",
  "Transmission",
  "Margin example",
  "MPC frequency",
  "Purpose",
  "T-bills",
  "Cash Management Bills",
  "CD and CP",
  "DFHI",
  "G-secs",
  "Debentures",
  "Equity vs preference",
  "Primary market",
  "Underwriting and greenshoe",
  "Secondary market",
  "Exchanges",
  "Market cap",
  "Settlement",
  "Discount yield",
  "Credit risk",
  "SEBI",
  "DRHP",
  "Indices",
  "Mutual fund vs ULIP",
  "Depositary receipts",
  "Regulatory roles",
  "Early banks",
  "SBI",
  "Nationalisation",
  "RBI",
  "Currency",
  "Commercial banks",
  "Cooperatives",
  "Differentiated banks",
  "Payments bank",
  "Small finance bank",
  "RRBs",
  "Funds",
  "Receipt matching",
  "RBI Governors",
  "Printing vs minting",
  "Nationalisation criteria",
  "First RRBs",
  "SMA",
  "NPA",
  "Provisioning",
  "Wilful default",
  "Recovery",
  "NBFC and DICGC",
  "NPCI",
  "RTGS vs NEFT",
  "IMPS and UPI",
  "ATM types",
  "D-SIB and G-SIB",
  "Basel norms",
  "SWIFT",
  "Development finance",
  "Lead Bank Scheme",
  "PSL",
  "Priority categories",
  "Narasimham I and II",
  "SARFAESI 2002",
  "IBC 2016",
  "NARCL and IDRCL",
  "Indradhanush 2015",
  "Payment details",
  "Direct vs indirect",
  "Ad valorem vs specific",
  "Cess vs surcharge",
  "Planning, avoidance, evasion",
  "Personal income tax",
  "Old vs new",
  "Section 87A",
  "Corporate tax",
  "MAT",
  "Capital gains",
  "STT and DDT",
  "Special taxes",
  "Buoyancy and Laffer",
  "Agricultural income",
  "FY 2025–26 new regime",
  "Rebate example",
  "Tax-to-GDP",
  "DTAA",
  "Reforms",
  "Pigou and Tobin",
  "GST milestones",
  "Input tax credit",
  "Council",
  "Scope",
  "Compensation",
  "BoP",
  "Balance of Trade",
  "Current account",
  "Financial account",
  "BoP crisis",
  "Convertibility",
  "GST routing",
  "Customs duty",
  "BoP example",
  "Depreciation",
  "Appreciation",
  "Float vs peg",
  "Managed float",
  "Sterilisation",
  "FDI",
  "Greenfield vs brownfield",
  "Entry routes",
  "FPI",
  "P-notes",
  "Timeline",
  "Amber Box",
  "Blue vs Green",
  "India’s concern",
  "Tariff vs non-tariff",
  "WTO timeline",
  "WTO leadership",
  "FIFP",
  "Holding size",
  "Employment",
  "Production risk",
  "Market barriers",
  "MSP process",
  "Coverage",
  "Cost ladder",
  "50% margin",
  "Legal guarantee debate",
  "Sugarcane",
  "Origins",
  "Results",
  "Sustainability",
  "Holding classes",
  "Number vs area",
  "Feminisation",
  "APMC and e-NAM",
  "GrAMs and FPOs",
  "Institutions",
  "Digital services",
  "Precision farming",
  "Food security",
  "Timeline",
  "Universal vs targeted",
  "Responsibilities",
  "NFSA reach",
  "Priority households",
  "Antyodaya",
  "ONORC",
  "Technology",
  "Export institutions",
  "Portability example",
  "Food vs nutrition",
  "PSL",
  "Rural institutions",
  "Kisan Credit Card",
  "Interest subvention",
  "Budget 2025–26",
  "Trend",
  "Direct vs indirect",
  "Scheme matching",
  "Fertiliser policy",
  "Benefits and costs",
  "Reform tools",
  "Value addition",
  "Schemes",
  "Mithila Makhana",
  "Makhana belt",
  "Farmer value share",
  "PM Dhan-Dhaanya",
  "Pulses mission",
  "Rural finance",
  "Processing incentives",
  "PMKSY confusion",
  "Industry vs manufacturing",
  "Structural shift",
  "Constraints",
  "Pre-1947",
  "1947–1991",
  "Import substitution",
  "Licence Raj",
  "1991 reforms",
  "Liberalisation",
  "Globalisation",
  "SEZ vs NIMZ",
  "Make in India",
  "PLI",
  "Gati Shakti vs NLP",
  "IPR 1956",
  "Reforms matching",
  "Disinvestment",
  "Ratna status",
  "Maharatna",
  "Navratna",
  "Investment powers",
  "Miniratna",
  "Capital expenditure",
  "Evolution",
  "Micro",
  "Small",
  "Medium",
  "Example",
  "Udyam",
  "CLCSS and SCLCSS",
  "SFURTI and ASPIRE",
  "RAMP",
  "Threshold correction",
  "Institution matching",
  "Finance timeline",
  "Enterprise support",
  "MSME constraints",
  "Article 112",
  "BE, RE and Actuals",
  "History",
  "Rail Budget",
  "Revenue receipts",
  "Capital receipts",
  "Revenue expenditure",
  "Capital expenditure",
  "Zero-based budgeting",
  "Performance vs outcome",
  "Gender budgeting",
  "Revenue deficit",
  "Effective revenue deficit",
  "Fiscal deficit",
  "Primary deficit",
  "Receipts check",
  "Expenditure check",
  "Financing gap",
  "Ratios",
  "FRBM",
  "Monetisation",
  "WMA",
  "RBI year",
  "Article 280",
  "Functions",
  "First Commission",
  "15th Commission",
  "42 to 41",
  "Capacity and need",
  "Other criteria",
  "Hypothetical example",
  "16th Commission",
  "FSLRC",
  "Debt management",
  "Absolute vs relative",
  "Duration",
  "Historical estimates",
  "Alagh 1979",
  "Lakdawala 1993",
  "Tendulkar",
  "Rangarajan",
  "International line",
  "Global MPI",
  "National MPI",
  "Living standards",
  "Calculation",
  "Employment",
  "Health and education",
  "Assets and access",
  "Real growth rate",
  "Potential GDP",
  "Output gap",
  "HDI",
  "HDI indicators",
  "Sustainable development",
  "Green GDP",
  "Lorenz curve",
  "Gini coefficient",
  "Limit of Gini",
  "Kuznets hypothesis",
  "Farm dependency",
  "Low-income cycle",
  "Local value addition",
  "Objectives",
  "1934 and 1938",
  "Alternative plans",
  "Planning Commission",
  "I • 1951–56",
  "II • 1956–61",
  "III • 1961–66",
  "IV • 1969–74",
  "V • 1974–79",
  "VI • 1980–85",
  "VII • 1985–90",
  "VIII • 1992–97",
  "IX • 1997–2002",
  "X • 2002–07",
  "XI • 2007–12",
  "XII • 2012–17",
  "Formation",
  "Comparison",
  "Federalism",
  "Assessment"
 ],
 "titles": [
  "Contents",
  "Economic foundations",
  "GDP and national income",
  "Inflation and price indices",
  "RBI and monetary policy",
  "Money and capital markets",
  "Banking in India",
  "Banking risk and digital payments",
  "Direct taxes and reforms",
  "GST and balance of payments",
  "Foreign exchange, investment and WTO",
  "Agriculture, MSP and land reforms",
  "Farm markets and food security",
  "Farm credit and food processing",
  "Industry and economic reforms",
  "Public enterprises and MSMEs",
  "Union budget and receipts",
  "Budget deficits, FRBM and WMA",
  "Finance Commission and federalism",
  "Poverty and social protection",
  "Development, inequality and Bihar",
  "Economic planning and NITI Aayog"
 ],
 "pars": {
  "Original PDF में दी गई index series": "Index series in the original PDF",
  "BPSC Preliems · 33 Lectures · 21 अध्याय · 360 Revision Points": "BPSC Prelims · 33 lectures · 21 chapters · 360 revision points",
  "हर अध्याय में पहले मुख्य अंतर पढ़ें। फिर तालिका के उदाहरण और सूत्र देखें। अंत में सवाल का जवाब खुद दें और उसके बाद नीचे दिया उत्तर पढ़ें। E का अंक संबंधित व्याख्यान की फ़ाइल बताता है। दरों और योजनाओं के लिए साथ दिया गया वर्ष देखें।": "Read the key distinction, review examples and formulas, then try the quick check before revealing the answer. E identifies the lecture file. Check reference years for rates and schemes.",
  "याद रखें · एक कंपनी की कीमत तय करने का निर्णय Microeconomics है। पूरी अर्थव्यवस्था का मूल्य स्तर Macroeconomics का विषय है।": "Remember · A firm’s pricing decision is microeconomics. Economy-wide price levels are macroeconomics.",
  "Scarcity और choice": "Scarcity and choice",
  "Ownership और economic systems": "Ownership and economic systems",
  "Production को कैसे classify करें?": "Classifying production",
  "Demand के exceptions": "Exceptions to demand theory",
  "Economists और examples": "Economists and examples",
  "Quick Check · एक ही वस्तु कब Final और कब Intermediate होगी?": "Quick check · When is the same good final or intermediate?",
  "घर के लिए खरीदा गया आटा Final है। बेकरी में ब्रेड बनाने के लिए वही आटा Intermediate है।": "Flour is final for a family but intermediate for a bakery making bread.",
  "याद रखें · Domestic का आधार उत्पादन का स्थान है। National का आधार आर्थिक निवास है। Gross से Depreciation घटाने पर Net मिलता है।": "Remember · Domestic refers to location, national to economic residence. Net = gross less depreciation.",
  "Output को तीन तरीकों से देखें": "Three ways to measure output",
  "Price बढ़ा या production?": "Higher prices or higher output?",
  "Gross, net और per capita": "Gross, net and per capita",
  "Growth को interpret करना": "Interpreting growth",
  "National accounts के tricky cases": "Tricky cases in national accounts",
  "Quick Check · Nominal GDP बढ़े तो क्या उत्पादन भी बढ़ा है?": "Quick check · Does higher nominal GDP imply higher output?",
  "ज़रूरी नहीं। उत्पादन स्थिर रहने पर केवल कीमतें बढ़ने से भी Nominal GDP बढ़ सकता है।": "No. Prices alone can raise nominal GDP.",
  "याद रखें · महँगाई की दर 8% से 5% होने पर कीमतें अब भी बढ़ती हैं। बढ़ने की रफ़्तार कम होने को Disinflation कहते हैं।": "Remember · A slowdown from 8% to 5% still means rising prices. Slower inflation is disinflation.",
  "Prices क्यों बढ़ती हैं?": "Why prices rise",
  "2026 में क्या बदला?": "What changed in 2026?",
  "Quick Check · सूचकांक 125 से 135 हुआ। क्या महँगाई 10% है?": "Quick check · An index moves from 125 to 135. Is inflation 10%?",
  "नहीं। 10 अंक की वृद्धि को पुराने आधार 125 से भाग देने पर 8% मिलता है।": "No. Divide 10 by 125 to obtain 8%.",
  "याद रखें · RBI की सरकारी प्रतिभूतियों की खरीद से बैंकिंग व्यवस्था में नकदी बढ़ती है। बिक्री से नकदी घटती है।": "Remember · RBI purchases of government securities add liquidity. Sales absorb it.",
  "Mandate और decision-making": "Mandate and decision-making",
  "Reserves और liquidity": "Reserves and liquidity",
  "Selective और unconventional tools": "Selective and unconventional tools",
  "Policy का transmission": "Policy transmission",
  "Quick Check · RBI सरकारी प्रतिभूतियाँ बेचता है तो क्या होगा?": "Quick check · What if RBI sells government securities?",
  "खरीदार RBI को भुगतान करते हैं। इससे बैंकिंग व्यवस्था में नकदी घटती है।": "Buyers pay RBI and banking liquidity falls.",
  "याद रखें · T-bill केंद्र सरकार का, CD बैंक का और CP पात्र कंपनियों का अल्पकालीन साधन है।": "Remember · Treasury bills are short-term government instruments. Shares represent ownership.",
  "Money market • आम तौर पर 1 साल तक": "Money market · normally up to one year",
  "Capital market • long-term funds और ownership": "Capital market • long-term funds and ownership",
  "Trading और regulation": "Trading and regulation",
  "Instruments और returns": "Instruments and returns",
  "Quick Check · T-bill और Commercial Paper में मुख्य अंतर क्या है?": "Quick check · How do treasury bills and commercial paper differ?",
  "T-bill केंद्र सरकार जारी करती है। CP पात्र संस्थाओं का असुरक्षित ऋणपत्र है।": "The Centre issues T-bills. Eligible companies issue unsecured commercial paper.",
  "याद रखें · Scheduled होने का आधार RBI Act की Second Schedule है। मालिक कौन है, यह अलग प्रश्न है।": "Remember · Scheduled status depends on the Second Schedule of the RBI Act, independently of ownership.",
  "Investment channels और regulators": "Investment channels and regulators",
  "कौन क्या कर सकता है?": "Permitted activities",
  "Investment और currency के उदाहरण": "Investment and currency examples",
  "Quick Check · क्या Payments Bank अपने खाते से ऋण दे सकता है?": "Quick check · Can a payments bank lend on its own account?",
  "नहीं। Small Finance Bank जमा स्वीकार करने के साथ ऋण भी दे सकता है।": "No. Small finance banks can both accept deposits and lend.",
  "याद रखें · ₹5 लाख की सीमा प्रति जमाकर्ता प्रति बीमित बैंक है। एक ही अधिकार और क्षमता वाले खाते साथ गिने जाते हैं।": "Remember · The ₹5 lakh limit applies per depositor per insured bank across accounts in the same capacity and right.",
  "Stress को कैसे identify करें?": "Identifying financial stress",
  "Reforms और stressed assets": "Reforms and stressed assets",
  "Quick Check · एक ही बैंक की दो शाखाओं में समान अधिकार से जमा रकम का बीमा कितना होगा?": "Quick check · How much cover applies to deposits in the same capacity at two branches of one bank?",
  "दोनों शाखाओं के मूलधन और ब्याज को जोड़कर अधिकतम ₹5 लाख तक की सुरक्षा मिलती है।": "Combine principal and interest across branches up to ₹5 lakh.",
  "याद रखें · Deduction कर योग्य आय घटाती है। Rebate गणना के बाद देय कर घटाती है। दर और सीमा के साथ वित्त वर्ष देखें।": "Remember · Deductions reduce taxable income. Rebates reduce tax due.",
  "Tax का burden": "Tax incidence",
  "Income और profits": "Income and profits",
  "Investment income और special levies": "Investment income and special levies",
  "Tax questions में year और base": "Year and base in tax questions",
  "Quick Check · Deduction और Rebate में क्या अंतर है?": "Quick check · How does a deduction differ from a rebate?",
  "Deduction कर योग्य आय को घटाती है। Rebate उस आय पर बने कर को घटाती है।": "A deduction reduces taxable income, a rebate reduces the tax on it.",
  "याद रखें · माल व्यापार में घाटे के बावजूद सेवाओं के निर्यात और विदेश से प्राप्त प्रेषण से चालू खाते का घाटा कम हो सकता है।": "Remember · Goods trade excludes service exports and inward remittances. The current account includes both.",
  "Tax administration और GST": "Tax administration and GST",
  "Indirect tax और trade": "Indirect tax and trade",
  "Quick Check · क्या माल व्यापार में घाटे का अर्थ हमेशा Current Account में घाटा है?": "Quick check · Does a goods deficit always imply a current deficit?",
  "नहीं। सेवाओं, आय और प्रेषण से मिलने वाली शुद्ध राशि उस घाटे को भर सकती है।": "No. Net services, income and transfers can offset it.",
  "याद रखें · ₹80 से ₹90 प्रति डॉलर होने का अर्थ रुपये का मूल्यह्रास है। अब एक डॉलर खरीदने के लिए ₹10 अधिक चाहिए।": "Remember · A move from ₹80 to ₹90 per dollar is rupee depreciation.",
  "Quick Check · एक डॉलर की कीमत ₹80 से ₹90 हो गई। रुपया मज़बूत हुआ या कमज़ोर?": "Quick check · The dollar moves from ₹80 to ₹90. What happens to the rupee?",
  "रुपया कमज़ोर हुआ। अब उसी डॉलर के लिए ₹10 अधिक देने होंगे।": "It weakens. Each dollar now costs ₹10 more.",
  "याद रखें · A2 + FL में पारिवारिक श्रम शामिल है। C2 में अपनी भूमि का अनुमानित किराया और स्थायी पूँजी का ब्याज भी जुड़ता है।": "Remember · A2+FL values family labour. C2 also includes imputed land rent and interest on owned fixed capital.",
  "Green से Evergreen Revolution": "From Green to Evergreen Revolution",
  "Quick Check · क्या MSP घोषित होते ही पूरी फसल की खरीद तय हो जाती है?": "Quick check · Does an MSP announcement guarantee full procurement?",
  "नहीं। घोषणा और वास्तविक सरकारी खरीद दो अलग प्रक्रियाएँ हैं।": "No. Announcement and actual purchases are distinct.",
  "याद रखें · NFSA में प्राथमिकता वाले परिवार का राशन प्रति व्यक्ति तय होता है। अंत्योदय अन्न योजना में इकाई पूरा परिवार है।": "Remember · NFSA priority entitlements are per person. Antyodaya entitlement is per household.",
  "Farm gate से market तक": "Farm gate to market",
  "Food security और public distribution": "Food security and public distribution",
  "Agricultural marketing और portability": "Agricultural marketing and portability",
  "Quick Check · चार सदस्यों वाले PHH और AAY परिवार का मासिक अनाज कितना होगा?": "Quick check · How much grain does a four-member family receive monthly under PHH and AAY?",
  "PHH में 4 × 5 = 20 किलो। AAY में पूरे परिवार के लिए 35 किलो।": "PHH gives 4 × 5 = 20 kg. AAY provides 35 kg per family.",
  "याद रखें · KCC ऋण देता है, PM-KISAN आय सहायता देता है और PMFBY फसल के जोखिम का बीमा करता है।": "Remember · KCC provides credit, PM-KISAN income support and PMFBY crop insurance.",
  "Subsidies और incentives": "Subsidies and incentives",
  "Food processing और बिहार": "Food processing and Bihar",
  "बिहार और Union Budget 2025–26": "Bihar and Union Budget 2025–26",
  "Quick Check · बिहार में मखाना उत्पादन के साथ स्थानीय प्रसंस्करण क्यों ज़रूरी है?": "Quick check · Why process Bihar’s makhana locally?",
  "छँटाई, भुनाई और पैकिंग से जुड़ी आय और रोज़गार का बड़ा हिस्सा स्थानीय स्तर पर रह सकता है।": "Local grading, popping and packaging retain jobs and value in the region.",
  "याद रखें · उत्पादन के अनुपात में रोज़गार न बढ़ना Jobless Growth है। इसमें कुल नौकरियाँ घटना आवश्यक नहीं है।": "Remember · Employment need not increase as quickly as output.",
  "Growth और employment": "Growth and employment",
  "तीन phases": "Three phases",
  "LPG को अलग पहचानें": "Distinguishing the three LPG reforms",
  "Manufacturing और infrastructure": "Manufacturing and infrastructure",
  "Industrial policy के connections": "Industrial policy connections",
  "Quick Check · क्या Jobless Growth में नौकरियाँ घटना अनिवार्य है?": "Quick check · Does jobless growth require employment to fall?",
  "नहीं। यदि उत्पादन की तुलना में रोज़गार बहुत धीमे बढ़े तो भी यह स्थिति बन सकती है।": "No. Employment may rise much more slowly than output.",
  "याद रखें · Micro, Small और Medium की निवेश सीमाएँ क्रमशः ₹2.5, ₹25 और ₹125 करोड़ हैं। कारोबार की सीमाएँ ₹10, ₹100 और ₹500 करोड़ हैं।": "Remember · Micro, small and medium investment limits are ₹2.5, 25 and 125 crore. Turnover limits are ₹10, 100 and 500 crore respectively.",
  "Quick Check · निवेश ₹2 करोड़ और कारोबार ₹12 करोड़ हो तो श्रेणी क्या है?": "Quick check · Investment ₹2 crore and turnover ₹12 crore. Which class?",
  "Small. कारोबार Micro की ₹10 करोड़ सीमा से अधिक है। दोनों मानदंड देखना ज़रूरी है।": "Small. Turnover exceeds the ₹10 crore micro limit. Both tests apply.",
  "याद रखें · ऋण लेना पूँजीगत प्राप्ति, ब्याज देना राजस्व व्यय और मूलधन लौटाना पूँजीगत व्यय है।": "Remember · Borrowing is a capital receipt. Interest is revenue spending and principal repayment is capital spending.",
  "Budget को कैसे पढ़ें?": "Reading the budget",
  "Receipts और expenditure": "Receipts and expenditure",
  "Quick Check · मूलधन और ब्याज भुगतान एक ही खाते में आते हैं?": "Quick check · Do principal and interest payments share a category?",
  "नहीं। मूलधन की वापसी पूँजीगत व्यय है। ब्याज भुगतान राजस्व व्यय है।": "No. Principal repayment is capital spending and interest is revenue spending.",
  "याद रखें · Fiscal Deficit पूरे वर्ष की वित्तीय कमी है। Public Debt किसी एक तारीख पर कुल बकाया ऋण है।": "Remember · Fiscal deficit measures the financing gap. Primary deficit excludes interest.",
  "चार formulas": "Four formulas",
  "Union Budget 2025–26 • BE • सभी amounts ₹ करोड़": "Union Budget 2025–26 · BE · ₹ crore",
  "Quick Check · Primary Deficit शून्य हो तो Fiscal Deficit कितना होगा?": "Quick check · What if primary deficit is zero?",
  "Fiscal Deficit उस वर्ष के ब्याज भुगतान के बराबर होगा।": "Fiscal deficit equals interest payments.",
  "याद रखें · केंद्र से राज्यों में वितरण Vertical है। राज्यों के बीच वितरण Horizontal है।": "Remember · Centre–state distribution is vertical. Distribution among states is horizontal.",
  "15th Commission का horizontal formula": "15th Commission horizontal formula",
  "Quick Check · राज्यों के बीच कर का हिस्सा बाँटना किस तरह का वितरण है?": "Quick check · What is tax sharing among states called?",
  "Horizontal devolution. केंद्र और राज्यों के बीच बँटवारा Vertical devolution है।": "Horizontal devolution. Vertical sharing divides funds between Centre and states.",
  "याद रखें · Headcount Ratio गरीबी का अनुपात बताता है। Poverty Gap गरीबी रेखा से आय या उपभोग की कमी को मापता है।": "Remember · Headcount measures poverty incidence. The poverty gap measures shortfall.",
  "Types और committees": "Types and committees",
  "Quick Check · क्या Headcount Ratio गरीबी की गहराई भी बताता है?": "Quick check · Does headcount show poverty depth?",
  "नहीं। यह गरीब आबादी का अनुपात है। गरीबी रेखा से दूरी जानने के लिए Poverty Gap देखें।": "No. Look at the poverty gap to assess depth.",
  "याद रखें · GDP Growth उत्पादन में बदलाव दिखाती है। मानव विकास के लिए स्वास्थ्य, शिक्षा और जीवन स्तर को भी देखना पड़ता है।": "Remember · GDP growth tracks output. Human development includes health, education and income.",
  "Growth और development": "Growth and development",
  "बिहार के लिए answer points": "Answer points for Bihar",
  "Quick Check · सबकी आय दोगुनी हो जाए तो क्या Gini बदलता है?": "Quick check · Does Gini change if every income doubles?",
  "आय के सापेक्ष हिस्से समान रहने पर Gini नहीं बदलता। फिर भी गरीबी घट सकती है।": "No. Relative income shares remain unchanged.",
  "याद रखें · 1966–69 और 1990–92 में वार्षिक योजनाएँ थीं। 1978–80 में Rolling Plan चला।": "Remember · Annual plans ran in 1966–69 and 1990–92. The Twelfth was the last five-year plan.",
  "Planning की शुरुआत": "Origins of planning",
  "Five-Year Plans का sequence": "Five-year plan sequence",
  "NITI आयोग": "NITI Aayog",
  "Quick Check · क्या 2015 में नीति आयोग बनते ही बारहवीं योजना समाप्त हो गई थी?": "Quick check · Did the Twelfth Plan end when NITI Aayog began in 2015?",
  "नहीं। बारहवीं योजना 2012 से 2017 तक चली। उसके बाद तेरहवीं पंचवर्षीय योजना नहीं बनी।": "No. It ran from 2012 to 2017. No Thirteenth Plan followed."
 },
 "gloss": {
  "Microeconomics": "व्यष्टि अर्थशास्त्र",
  "Public finance": "लोक वित्त",
  "International economics": "अंतरराष्ट्रीय अर्थशास्त्र",
  "Macroeconomics": "समष्टि अर्थशास्त्र",
  "Federal Reserve": "फेडरल रिज़र्व",
  "Sveriges Riksbank": "स्वेरिजेस रिक्सबैंक",
  "Bank of Canada": "बैंक ऑफ कनाडा",
  "Bank of England": "बैंक ऑफ इंग्लैंड",
  "Nominal GDP": "नाममात्र GDP",
  "Real GDP": "वास्तविक GDP",
  "NITI Aayog": "नीति आयोग",
  "Phillips curve": "फिलिप्स वक्र",
  "Deflation": "अपस्फीति",
  "Creeping inflation": "रेंगती मुद्रास्फीति",
  "Splicing": "श्रृंखला संयोजन",
  "GDP deflator": "GDP अपस्फीतिकारक",
  "Accommodative stance": "उदार रुख",
  "Helicopter money": "हेलिकॉप्टर मनी",
  "Shrinkflation": "मात्रा घटाकर मूल्य वृद्धि",
  "Skimpflation": "गुणवत्ता घटाकर मूल्य वृद्धि",
  "Reflation": "पुनर्स्फीति",
  "Repo": "रेपो",
  "Treasury bills": "राजकोषीय बिल",
  "Cash Management Bills": "नकदी प्रबंधन बिल",
  "Certificate of Deposit": "जमा प्रमाणपत्र",
  "Commercial paper": "वाणिज्यिक पत्र",
  "Nifty Bank": "निफ्टी बैंक",
  "Nifty 50": "निफ्टी 50",
  "Sensex": "सेंसेक्स",
  "Small finance bank": "लघु वित्त बैंक",
  "Payments bank": "भुगतान बैंक",
  "Clearing": "समाशोधन",
  "Printing": "मुद्रण",
  "Settlement": "निपटान",
  "Minting": "सिक्का ढलाई",
  "P-note": "सहभागिता पत्र",
  "Bank of India": "बैंक ऑफ इंडिया",
  "Wilful default": "जानबूझकर चूक",
  "Provisioning": "प्रावधान",
  "Brown label ATM": "ब्राउन लेबल ATM",
  "White label ATM": "व्हाइट लेबल ATM",
  "QR code": "QR कोड",
  "Bluetooth": "ब्लूटूथ",
  "EXIM Bank": "एक्ज़िम बैंक",
  "RBI Act": "RBI अधिनियम",
  "Banking Regulation Act": "बैंकिंग विनियमन अधिनियम",
  "Tax-to-GDP ratio": "कर-GDP अनुपात",
  "Tax buoyancy": "कर उत्प्लावकता",
  "Tax elasticity": "कर लोच",
  "Specific duty": "विशिष्ट शुल्क",
  "Ad valorem": "मूल्यानुसार शुल्क",
  "Cess": "उपकर",
  "Pigouvian tax": "पिगू कर",
  "Windfall tax": "अप्रत्याशित लाभ कर",
  "Tax deduction at source": "स्रोत पर कर कटौती",
  "Output liability": "निर्गत कर देयता",
  "GST compensation": "GST क्षतिपूर्ति",
  "Input tax credit": "इनपुट कर क्रेडिट",
  "Basic customs duty": "मूल सीमा शुल्क",
  "Excise duty": "उत्पाद शुल्क",
  "Stamp duty": "स्टाम्प शुल्क",
  "Export duty": "निर्यात शुल्क",
  "Red Box": "लाल बॉक्स",
  "Blue Box": "नीला बॉक्स",
  "Amber Box": "एम्बर बॉक्स",
  "Green Box": "हरा बॉक्स",
  "Peace clause": "शांति खंड",
  "Safeguard duty": "रक्षोपाय शुल्क",
  "Most favoured nation": "सर्वाधिक अनुकूल राष्ट्र",
  "National treatment": "राष्ट्रीय व्यवहार",
  "e-Shram": "ई-श्रम",
  "e-PoS": "ई-पीओएस",
  "e-NAM": "ई-नाम",
  "GeM": "जेम",
  "Revamped PDS": "पुनर्गठित PDS",
  "Precision farming": "परिशुद्ध खेती",
  "Loan restructuring": "ऋण पुनर्गठन",
  "Credit guarantee": "ऋण गारंटी",
  "Loan waiver": "ऋण माफी",
  "Interest subvention": "ब्याज सहायता",
  "Make in India": "मेक इन इंडिया",
  "Udyam": "उद्यम",
  "Green GDP": "हरित GDP",
  "Output gap": "उत्पादन अंतराल",
  "Lorenz curve": "लॉरेंज वक्र",
  "Laffer curve": "लाफर वक्र",
  "Kuznets curve": "कुज़नेट्स वक्र",
  "Underwriting": "अभिगोपन",
  "Opportunity cost": "अवसर लागत",
  "Distress sale": "मजबूरी में बिक्री",
  "Greenfield investment": "नई परियोजना में निवेश",
  "Automatic route": "स्वचालित मार्ग",
  "Capital gains": "पूँजीगत लाभ",
  "Bank of Bengal": "बैंक ऑफ बंगाल",
  "Gini coefficient": "गिनी गुणांक",
  "Sterilisation": "बंध्याकरण",
  "Open-ended fund": "खुली अवधि की निधि",
  "Tax evasion": "कर चोरी",
  "Government securities": "सरकारी प्रतिभूतियाँ",
  "Economy": "अर्थव्यवस्था",
  "Managed float": "प्रबंधित तैरती दर",
  "Lead Bank Scheme": "अग्रणी बैंक योजना",
  "Economics": "अर्थशास्त्र",
  "Law of demand": "माँग का नियम",
  "Giffen good": "गिफेन वस्तु",
  "Veblen good": "वेब्लेन वस्तु",
  "Mixed economy": "मिश्रित अर्थव्यवस्था",
  "Planned economy": "नियोजित अर्थव्यवस्था",
  "Market economy": "बाज़ार अर्थव्यवस्था"
 }
});


(()=>{
 const visible=node=>[...node.querySelectorAll('.econ-hi,.econ-en')].filter(n=>getComputedStyle(n).display!=='none').map(n=>n.textContent.trim()).join('\n')||node.textContent.trim();
 const title=i=>visible(document.getElementById('ch'+i)).replaceAll('\n',' · ');
 async function cards(ch){
  const fc=await import('../flashcards.js?v=2');
  const collections={'Study notes':()=>[...document.querySelectorAll('input[data-point]')].map(input=>{
   const tr=input.closest('tr'),id=input.dataset.point,n=+tr.closest('.chapter').querySelector('h2[id]').id.slice(2);
   const prev=tr.closest('.tablewrap')?.previousElementSibling;
   const hint=prev?.matches('p:not(.remember)')?visible(prev):'';
   return {group:'Economy',part:title(n),id,label:'Point '+id+(hint&&hint.length<135?' · '+hint:''),go:()=>tr.scrollIntoView({block:'center'}),get:()=>({front:visible(tr.cells[1]),answer:visible(tr.cells[2])})}
  }),'Economy practice':()=>QBANK.map((raw,j)=>{
   const q=window.economyView?.(raw)||raw;
   return {group:'Economy',part:title(q.ch),id:j,label:'Practice · '+(j+1),get:()=>fc.indexed(q.q,q.o,q.a,q.e)}
  })};
  fc.open({name:'Economy',collections,initial:'Study notes',chapter:ch?title(ch):null})
 }
 function link(host,n){const b=document.createElement('button');b.type='button';b.textContent='Flashcards';b.onclick=()=>cards(n);host.append(b)}
 link(document.querySelector('.hero .ec3'));
 const host=document.querySelector('main');
 const tools=document.createElement('button');tools.textContent='Reader tools';tools.onclick=async()=>{(await import('../readerPlus.js?v=2')).reader({host,text:()=>[...host.querySelectorAll('input[data-point]')].map(x=>x.closest('tr')).filter(r=>r.getBoundingClientRect().bottom>0&&r.getBoundingClientRect().top<innerHeight).map(r=>r.innerText).join(' ')})};
 document.querySelector('.hero .ec3').append(tools);
 document.querySelectorAll('.chapter h2[id]').forEach(h=>{if(h.id!=='ch0')link(h.nextElementSibling,+h.id.slice(2))});
})();

// Quiz references are exact Edutech revision points, not external endorsements.
(()=>{
 const points=new Map(),terms=new Map()
 const normalize=s=>s.trim().toLowerCase().replace(/\s+/g,' ')
 const text=(cell,lang)=>cell.querySelector('.econ-'+lang)?.textContent.trim()||cell.textContent.trim()
 for(const input of document.querySelectorAll('main input[data-point]')){
  const n=Number(input.dataset.point),tr=input.closest('tr')
  if(!n||!tr||tr.cells.length<3)continue
  const chapter=Number(tr.closest('.chapter').querySelector('h2[id]').id.slice(2))
  tr.id='revision-point-'+n
  tr.style.scrollMarginTop='105px'
  points.set(n,{tr,chapter})
  for(const term of new Set(['hi','en'].map(lang=>normalize(text(tr.cells[1],lang))))){
   if(term.length<3)continue
   const key=chapter+'|'+term
   terms.set(key,terms.has(key)?null:n)
  }
 }
 const style=document.createElement('style')
 style.textContent='tr[id^="revision-point-"]:target{outline:3px solid #0ca892;outline-offset:-3px}.eco-source{border-inline-start:3px solid #0ca892;padding:6px 12px;margin:10px 0;overflow-wrap:anywhere;line-height:1.6}.eco-source a{color:inherit;text-decoration:underline;display:block;padding:8px 0}.eco-source summary{cursor:pointer;padding-block:6px}'
 document.head.append(style)
 function jump(){
  if(!/^#revision-point-\d+$/.test(location.hash))return
  const r=document.getElementById(location.hash.slice(1))
  if(r){const p=r.closest('details');if(p)p.open=true;r.scrollIntoView({block:'center'})}
 }
 window.addEventListener('hashchange',jump)
 window.addEventListener('load',()=>requestAnimationFrame(jump))
 const base=window.economyView
 window.economyView=q=>{
  const shown=base(q)
  queueMicrotask(()=>augment(q,shown))
  return shown
 }
 function augment(q,shown){
  const body=document.getElementById('qbody')
  if(!body||body.querySelector('.eco-source')||!body.querySelector('.opt.right'))return
  if(body.querySelector('pre')?.textContent!==shown.q||!body.lastElementChild?.textContent.startsWith('Explanation: '+shown.e+'\nRevision point: '))return
  const selected=[...body.querySelectorAll('.opt')].findIndex(el=>el.classList.contains('wrong'))
  const lang=document.documentElement.dataset.econ
  const label=(hi,en)=>lang==='hi'?hi:lang==='en'?en:hi+' / '+en
  const box=document.createElement('section');box.className='eco-source'
  const show=(n,alt)=>{
   const entry=points.get(n)
   if(!entry||entry.chapter!==q.ch)return
   const row=entry.tr,part=document.createElement('details'),title=document.createElement('summary')
   const value=cell=>[...new Set((lang==='both'?['hi','en']:[lang]).map(l=>text(cell,l)))].join(' · ')
   title.textContent=(alt?label('दूसरे विकल्प से अंतर','Compare another option'):label('नोट्स में पढ़ें','Review the concept'))+' · '+value(row.cells[1])
   part.append(title)
   const explanation=document.createElement('div');explanation.textContent=value(row.cells[2]);part.append(explanation)
   const link=document.createElement('a');link.href='#'+row.id;link.target='_blank';link.rel='noopener noreferrer'
   link.textContent=label('स्रोत','Source')+' · Edutech Economy · '+q.ch+' / '+n+' ↗'
   box.append(part,link)
  }
  q.ref.forEach(n=>show(n,false))
  const ids=q.o.map((o,i)=>i===q.a?null:terms.get(q.ch+'|'+normalize(o)))
  const alt=[ids[selected],...ids].find(n=>n&&!q.ref.includes(n))
  if(alt)show(alt,true)
  if(box.childNodes.length)document.getElementById('qbody').append(box)
 }
})()
