import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download, Printer, Mail, ChevronDown, FileText, Layers,
  GitPullRequest, ShieldCheck, User, Clock, ArrowRight,
  BarChart3, Package, ShoppingCart, TrendingUp,
  Crown, Briefcase, Calculator, CheckCircle2, ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table';

/* ═══════════════════════════════════════════════
   Constants & Animation
   ═══════════════════════════════════════════════ */
const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease } },
};

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

/* ═══════════════════════════════════════════════
   Constants
   ═══════════════════════════════════════════════ */
const CLIENT = 'Acme Corp';
const PREPARED = 'Solution ERP';
const VERSION = '2.1';
const DATE = 'December 15, 2024';

const EXEC_SUM =
  'Acme Corp is a leading manufacturer of industrial components with operations spanning 3 facilities across the region. This operational manual defines the standardized processes for their DNA ERP implementation, covering financial management, inventory and warehouse operations, procurement, sales and customer relationship management, human resources, and manufacturing operations. The manual serves as the authoritative reference for all system users and provides step-by-step guidance for executing business transactions with full compliance to internal controls and approval policies.';

/* ═══════════════════════════════════════════════
   Use Case Data (shared constants)
   ═══════════════════════════════════════════════ */
const UC1 = { id:'uc-1',name:'Monthly Closing Entries',scenario:'End-of-month financial closing process to finalize accounting period results.',prereq:['Open accounting period','All sub-ledger entries posted','Bank reconciliation completed'],steps:[{s:1,a:'Verify all sub-ledger postings',d:'Check AP, AR, and inventory modules for completeness'},{s:2,a:'Run depreciation calculation',d:'Fixed asset module integration with monthly depreciation'},{s:3,a:'Post adjusting entries',d:'Accruals, prepayments, and period-end adjustments'},{s:4,a:'Generate trial balance',d:'Validate that debits equal credits across all accounts'},{s:5,a:'Close accounting period',d:'Lock period from further changes after review'}],inputs:['Sub-ledger summaries','Depreciation schedules','Accrual worksheets','Bank statements'],outputs:['Closed accounting period','Trial balance report','Financial statements','Audit trail'],appr:true,role:'Finance Manager',dur:'2-3 business days'};
const UC2 = { id:'uc-2',name:'Journal Voucher Creation',scenario:'Create manual journal entries for non-standard or adjustment transactions.',prereq:['Supporting documentation prepared','Approval memo from department head'],steps:[{s:1,a:'Prepare journal voucher',d:'Enter debit and credit line items with cost center allocation'},{s:2,a:'Attach supporting documents',d:'Upload scanned invoices, memos, or calculations'},{s:3,a:'Submit for approval',d:'Route to Finance Manager for authorization'},{s:4,a:'Post to general ledger',d:'Record in GL after approval is obtained'}],inputs:['Supporting documents','Journal entry form','Cost center details'],outputs:['Posted journal voucher','GL entry with audit trail'],appr:true,role:'Accountant',dur:'1 business day'};
const UC3 = { id:'uc-3',name:'Vendor Invoice Processing',scenario:'Receive, verify, and process vendor invoices for timely and accurate payment.',prereq:['Purchase order issued and approved','Goods receipt recorded in system'],steps:[{s:1,a:'Receive and scan invoice',d:'Digitize vendor invoice upon receipt'},{s:2,a:'Match to PO and GR',d:'Three-way matching: PO, GR, and invoice quantities/prices'},{s:3,a:'Code to GL accounts',d:'Assign appropriate expense or asset account codes'},{s:4,a:'Apply payment terms',d:'Schedule payment per vendor agreement terms'},{s:5,a:'Approve for payment',d:'Finance Manager authorization for payment run'}],inputs:['Vendor invoice','Purchase order','Goods receipt note','Contract terms'],outputs:['Posted AP invoice','Payment schedule entry','Audit trail'],appr:true,role:'Finance Manager',dur:'2-5 business days'};
const UC4 = { id:'uc-4',name:'Purchase Goods Receipt',scenario:'Receive purchased materials into warehouse with quality and quantity verification.',prereq:['Purchase order approved and sent','Delivery scheduled with warehouse'],steps:[{s:1,a:'Inspect delivery',d:'Check physical quantities and condition against delivery note'},{s:2,a:'Record receipt in system',d:'Enter goods receipt with batch/lot numbers if applicable'},{s:3,a:'Update stock levels',d:'Real-time inventory update across all locations'},{s:4,a:'Put away stock',d:'Move to designated bin location and confirm in system'}],inputs:['Delivery note','Purchase order','Quality checklist'],outputs:['Goods receipt note','Updated stock levels','Bin location assignment'],appr:false,role:'Storekeeper',dur:'Same day'};
const UC5 = { id:'uc-5',name:'Inter-Warehouse Transfer',scenario:'Move stock between facility locations to balance inventory levels.',prereq:['Transfer request approved by GM','Source warehouse has sufficient stock'],steps:[{s:1,a:'Create transfer order',d:'Specify source, destination, items, quantities, and reason'},{s:2,a:'Pick stock at source',d:'Collect items from source location and verify'},{s:3,a:'Ship to destination',d:'Update in-transit status and record shipment details'},{s:4,a:'Receive at destination',d:'Confirm receipt, inspect, and put away at destination'}],inputs:['Transfer request form','Stock availability report'],outputs:['Transfer order','Updated stock in both locations','Transfer receipt'],appr:true,role:'Storekeeper',dur:'1-3 business days'};
const UC6 = { id:'uc-6',name:'Direct Material PO',scenario:'Procure raw materials for production based on MRP requirements.',prereq:['Material requisition approved by production','Vendor selected and contracted'],steps:[{s:1,a:'Create PO from requisition',d:'Auto-populate line items from approved material req'},{s:2,a:'Verify pricing',d:'Check contract rates or request updated quotation'},{s:3,a:'Submit for approval',d:'Route based on amount thresholds'},{s:4,a:'Send PO to vendor',d:'Email or EDI transmission to supplier'},{s:5,a:'Record vendor acknowledgment',d:'Confirm acceptance and expected delivery date'}],inputs:['Material requisition','Vendor quote or contract','Delivery schedule'],outputs:['Purchase order (PDF)','Vendor acknowledgment','Expected delivery date'],appr:true,role:'Purchase Officer',dur:'1-2 business days'};
const UC7 = { id:'uc-7',name:'Standard Sales Order',scenario:'Process a typical customer sales order from receipt through fulfillment.',prereq:['Customer account is active','Credit limit check passed','Price list is current'],steps:[{s:1,a:'Receive customer PO',d:'Enter customer purchase order details into system'},{s:2,a:'Check availability (ATP)',d:'Available-to-promise check against current inventory'},{s:3,a:'Confirm pricing',d:'Apply pricing rules, volume discounts, and promotions'},{s:4,a:'Approve order',d:'Manager approval if value exceeds 50K or special terms'},{s:5,a:'Create delivery schedule',d:'Plan shipment based on availability and customer request'},{s:6,a:'Generate invoice',d:'Bill customer upon goods issue or per agreed terms'}],inputs:['Customer purchase order','Price list','Credit check result'],outputs:['Sales order confirmation','Delivery note','Invoice','Packing list'],appr:true,role:'Sales Executive',dur:'1-3 business days'};
const UC8 = { id:'uc-8',name:'New Hire Onboarding',scenario:'Complete the onboarding process for a newly hired employee across all systems.',prereq:['Hiring approval documented','Offer letter signed and accepted','Start date confirmed'],steps:[{s:1,a:'Create employee master record',d:'Enter personal information, job details, and reporting structure'},{s:2,a:'Assign organizational structure',d:'Set department, cost center, manager, and business unit'},{s:3,a:'Configure payroll',d:'Enter salary, bank account, tax withholding, and statutory details'},{s:4,a:'Set up benefits',d:'Configure health insurance, allowances, and leave entitlements'},{s:5,a:'Provision system access',d:'Create user accounts for ERP, email, and other systems'}],inputs:['Hiring documents','Signed offer letter','Employee information form','Bank details'],outputs:['Complete employee record','System access credentials','Payroll setup confirmation'],appr:true,role:'General Manager',dur:'3-5 business days'};
const UC9 = { id:'uc-9',name:'Make-to-Order Production',scenario:'Manufacture products specifically to fulfill a confirmed customer sales order.',prereq:['Sales order confirmed by customer','BOM verified and current','Materials available or on order','Capacity confirmed'],steps:[{s:1,a:'Create production order',d:'Generate from sales order or manually for make-to-stock'},{s:2,a:'Reserve materials',d:'Allocate raw materials and components to production order'},{s:3,a:'Issue materials to floor',d:'Move reserved stock to production floor location'},{s:4,a:'Record labor and operations',d:'Track operator time and machine usage per operation'},{s:5,a:'Quality inspection',d:'QC checkpoint: dimensional checks and visual inspection'},{s:6,a:'Goods receipt to inventory',d:'Record finished goods production and update stock'}],inputs:['Sales order','Bill of materials','Material availability report','Routing sheet'],outputs:['Production order','Finished goods receipt','QC report','Labor time records'],appr:true,role:'General Manager',dur:'5-10 business days'};

/* ═══════════════════════════════════════════════
   Module Data
   ═══════════════════════════════════════════════ */
const MODULES = [
  { id:'mod-1',name:'Financial Management',color:'#059669',desc:'Core financial operations including general ledger, accounts payable, accounts receivable, and financial reporting.',tx:[{id:'trx-1',code:'GL-001',name:'General Ledger Entry',desc:'Record and manage all financial journal entries across business units with automated validation and audit trail.',ucs:[UC1,UC2]},{id:'trx-2',code:'AP-001',name:'Accounts Payable Processing',desc:'Manage vendor invoices, payment processing, and reconciliation of supplier accounts.',ucs:[UC3]}]},
  { id:'mod-2',name:'Inventory & Warehouse',color:'#3B82F6',desc:'Stock management, warehouse operations, inventory tracking, and cycle counting processes.',tx:[{id:'trx-3',code:'INV-001',name:'Goods Receipt',desc:'Record incoming inventory from vendors or production and update stock levels in real-time.',ucs:[UC4]},{id:'trx-4',code:'INV-002',name:'Stock Transfer',desc:'Transfer inventory between warehouses or bin locations with full traceability.',ucs:[UC5]}]},
  { id:'mod-3',name:'Purchase & Procurement',color:'#F59E0B',desc:'Procurement workflows, vendor management, purchase orders, and strategic sourcing processes.',tx:[{id:'trx-5',code:'PO-001',name:'Purchase Order Creation',desc:'Create and manage purchase orders from requisition through vendor delivery.',ucs:[UC6]}]},
  { id:'mod-4',name:'Sales & CRM',color:'#8B5CF6',desc:'Sales order processing, customer relationship management, quotations, invoicing, and collections.',tx:[{id:'trx-6',code:'SO-001',name:'Sales Order Processing',desc:'Process customer orders from initial quotation through to delivery and invoicing.',ucs:[UC7]}]},
  { id:'mod-5',name:'HR & Payroll',color:'#EC4899',desc:'Human resources management, employee records, attendance tracking, payroll processing, and benefits administration.',tx:[{id:'trx-7',code:'HR-001',name:'Employee Onboarding',desc:'Process new employee setup from hire confirmation through system provisioning.',ucs:[UC8]}]},
  { id:'mod-6',name:'Manufacturing',color:'#F3350C',desc:'Production planning, work orders, bill of materials management, quality control, and shop floor operations.',tx:[{id:'trx-8',code:'MFG-001',name:'Production Order',desc:'Create and manage manufacturing work orders from planning through completion and goods receipt.',ucs:[UC9]}]},
];

/* ═══════════════════════════════════════════════
   Roles Data
   ═══════════════════════════════════════════════ */
const ROLES = [
  { id:'r1',name:'Owner',dept:'Executive',resp:['Strategic oversight of ERP implementation','Final approval authority for policy changes','Budget allocation and resource decisions'],icon:Crown,mods:['All Modules']},
  { id:'r2',name:'General Manager',dept:'Management',resp:['Day-to-day operations oversight','Cross-department coordination and escalation','Approval of high-value transactions and exceptions'],icon:Briefcase,mods:['Manufacturing','HR & Payroll','Purchase & Procurement']},
  { id:'r3',name:'Finance Manager',dept:'Finance',resp:['Financial reporting and compliance oversight','Accounts payable and receivable management','Month-end and year-end closing procedures'],icon:BarChart3,mods:['Financial Management']},
  { id:'r4',name:'Accountant',dept:'Finance',resp:['Daily journal entries and GL postings','Bank reconciliations','Tax compliance and statutory reporting'],icon:Calculator,mods:['Financial Management']},
  { id:'r5',name:'Purchase Officer',dept:'Procurement',resp:['Vendor relationship management','Purchase order processing and follow-up','Price negotiation and contract administration'],icon:ShoppingCart,mods:['Purchase & Procurement']},
  { id:'r6',name:'Storekeeper',dept:'Warehouse',resp:['Inventory accuracy and stock management','Goods receipt and goods issue processing','Cycle counting and stock reconciliation'],icon:Package,mods:['Inventory & Warehouse']},
  { id:'r7',name:'Sales Executive',dept:'Sales',resp:['Sales order processing from quote to cash','Customer relationship and inquiry management','Sales reporting and pipeline tracking'],icon:TrendingUp,mods:['Sales & CRM']},
];

/* ═══════════════════════════════════════════════
   Approval Workflows Data
   ═══════════════════════════════════════════════ */
const APPROVALS = [
  { id:'a1',uc:'Monthly Closing Entries',tx:'GL Entry',lv:1,appr:'Finance Manager',sla:'24h',st:'Active'},{id:'a2',uc:'Journal Voucher Creation',tx:'GL Entry',lv:1,appr:'Finance Manager',sla:'12h',st:'Active'},
  { id:'a3',uc:'Vendor Invoice Processing',tx:'AP Processing',lv:1,appr:'Finance Manager',sla:'24h',st:'Active'},{id:'a4',uc:'Vendor Invoice Processing',tx:'AP Processing',lv:2,appr:'General Manager',sla:'48h',st:'Active'},
  { id:'a5',uc:'Inter-Warehouse Transfer',tx:'Stock Transfer',lv:1,appr:'Storekeeper',sla:'6h',st:'Active'},{id:'a6',uc:'Direct Material PO',tx:'PO Creation',lv:1,appr:'Purchase Officer',sla:'12h',st:'Active'},
  { id:'a7',uc:'Direct Material PO',tx:'PO Creation',lv:2,appr:'General Manager',sla:'24h',st:'Active'},{id:'a8',uc:'Standard Sales Order',tx:'Sales Order',lv:1,appr:'Sales Executive',sla:'12h',st:'Active'},
  { id:'a9',uc:'New Hire Onboarding',tx:'Employee Onboarding',lv:1,appr:'General Manager',sla:'48h',st:'Active'},{id:'a10',uc:'Make-to-Order Production',tx:'Production Order',lv:1,appr:'General Manager',sla:'24h',st:'Active'},
  { id:'a11',uc:'Purchase Goods Receipt',tx:'Goods Receipt',lv:1,appr:'Storekeeper',sla:'4h',st:'Active'},{id:'a12',uc:'Standard Sales Order',tx:'Sales Order',lv:2,appr:'Finance Manager',sla:'24h',st:'Active'},
];

/* ═══════════════════════════════════════════════
   Table of Contents Items
   ═══════════════════════════════════════════════ */
const TOC_ITEMS = [
  { id:'cover',label:'Cover',num:''},
  { id:'toc-section',label:'Table of Contents',num:''},
  { id:'exec-summary',label:'Executive Summary',num:'01'},
  { id:'mod-1',label:'Financial Management',num:'02'},
  { id:'mod-2',label:'Inventory & Warehouse',num:'03'},
  { id:'mod-3',label:'Purchase & Procurement',num:'04'},
  { id:'mod-4',label:'Sales & CRM',num:'05'},
  { id:'mod-5',label:'HR & Payroll',num:'06'},
  { id:'mod-6',label:'Manufacturing',num:'07'},
  { id:'approval-workflows',label:'Approval Workflows',num:'08'},
  { id:'role-definitions',label:'Role Definitions',num:'09'},
];

/* ═══════════════════════════════════════════════
   MAIN COMPONENT — SharedManual
   Client-facing read-only manual accessed via
   secure link with cover page and scroll-spy.
   ═══════════════════════════════════════════════ */
export default function SharedManual() {
  const { token } = useParams<{ token: string }>();

  /* ── State ── */
  const [activeSection, setActiveSection] = useState('cover');
  const [navVisible, setNavVisible] = useState(false);

  /* ── Refs ── */
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  /* ── Scroll spy via IntersectionObserver ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            setNavVisible(entry.target.id !== 'cover');
          }
        });
      },
      { rootMargin: '-10% 0px -75% 0px', threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* ── Smooth scroll handler ── */
  const scrollTo = useCallback((id: string) => {
    const el = sectionRefs.current[id];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - (id === 'cover' ? 0 : 56);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  /* ── Print handler ── */
  const handlePrint = () => window.print();

  /* ── Stats ── */
  const modCount = MODULES.length;
  const trxCount = MODULES.reduce((s, m) => s + m.tx.length, 0);
  const ucCount = MODULES.reduce((s, m) => s + m.tx.reduce((ts, t) => ts + t.ucs.length, 0), 0);

  /* ═══════ RENDER ═══════ */
  return (
    <div className="min-h-screen bg-white print:bg-white">
      {/* ═══════════════════════════════════════════
          Top Navigation Bar (fixed, 56px)
          ═══════════════════════════════════════════ */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-[56px] bg-white/90 backdrop-blur-md border-b border-dna-mercury',
          'flex items-center justify-between px-6 transition-all duration-300 print:hidden'
        )}
        style={{
          opacity: navVisible ? 1 : 0,
          transform: navVisible ? 'translateY(0)' : 'translateY(-100%)',
          pointerEvents: navVisible ? 'auto' : 'none',
        }}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="text-base font-bold text-dna-pomegranate shrink-0">
            DNA
          </span>
          <span className="text-base font-bold text-black shrink-0">
            ERP
          </span>
          <span className="text-dna-silver">|</span>
          <span className="text-sm text-dna-tundora truncate">
            {CLIENT} — Operational Manual
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            className="text-dna-tundora"
            onClick={handlePrint}
          >
            <Printer className="w-4 h-4 mr-1.5" />
            Print
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-dna-tundora"
          >
            <Download className="w-4 h-4 mr-1.5" />
            Download PDF
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-dna-mercury text-dna-tundora"
          >
            <Mail className="w-4 h-4 mr-1.5" />
            Contact Consultant
          </Button>
        </div>
      </header>

      {/* ═══════════════════════════════════════════
          Cover Page (full viewport)
          ═══════════════════════════════════════════ */}
      <section
        id="cover"
        ref={(el) => {
          sectionRefs.current['cover'] = el;
        }}
        className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden print:min-h-auto print:py-16"
      >
        {/* Decorative orange glow */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full pointer-events-none print:hidden"
          style={{
            background:
              'radial-gradient(circle, rgba(243,53,12,0.25) 0%, transparent 70%)',
            top: '10%',
            right: '15%',
          }}
        />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <motion.p
            variants={fadeInUp}
            className="text-[13px] font-medium text-dna-pomegranate uppercase tracking-[0.25em] mb-6"
          >
            Operational Manual
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="text-[60px] font-bold text-white leading-tight mb-4"
          >
            {CLIENT}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl font-normal text-white/70 mb-8"
          >
            Powered by DNA ERP
          </motion.p>

          <motion.div
            variants={fadeIn}
            className="w-[60px] h-[2px] bg-dna-pomegranate mx-auto mb-8"
          />

          <motion.div
            variants={fadeInUp}
            className="space-y-2 text-sm text-white/60"
          >
            <p>Prepared by {PREPARED}</p>
            <p>
              {DATE} &middot; Version {VERSION}
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 print:hidden cursor-pointer"
          onClick={() => scrollTo('toc-section')}
        >
          <span className="text-xs text-white/50 uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5 text-white/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Table of Contents
          ═══════════════════════════════════════════ */}
      <section
        id="toc-section"
        ref={(el) => {
          sectionRefs.current['toc-section'] = el;
        }}
        className="bg-white py-20 px-10 print:py-10"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold text-black mb-12"
          >
            Contents
          </motion.h2>

          <nav className="space-y-1">
            {TOC_ITEMS.filter((item) => item.id !== 'cover').map((item) => (
              <motion.button
                key={item.id}
                variants={fadeInUp}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  'w-full flex items-center gap-4 py-3 px-4 rounded-lg text-left transition-colors duration-200 group',
                  activeSection === item.id
                    ? 'bg-dna-pampas text-dna-pomegranate'
                    : 'text-black hover:bg-dna-pampas/50 hover:text-dna-pomegranate'
                )}
              >
                <span
                  className={cn(
                    'text-sm font-semibold w-8 shrink-0',
                    activeSection === item.id
                      ? 'text-dna-pomegranate'
                      : 'text-dna-silver group-hover:text-dna-pomegranate'
                  )}
                >
                  {item.num}
                </span>
                {!item.num && <span className="w-8 shrink-0" />}
                <span className="text-base font-medium">{item.label}</span>
                <ChevronRight
                  className={cn(
                    'w-4 h-4 ml-auto shrink-0 transition-colors',
                    activeSection === item.id
                      ? 'text-dna-pomegranate'
                      : 'text-dna-silver group-hover:text-dna-pomegranate'
                  )}
                />
              </motion.button>
            ))}
          </nav>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Executive Summary
          ═══════════════════════════════════════════ */}
      <section
        id="exec-summary"
        ref={(el) => {
          sectionRefs.current['exec-summary'] = el;
        }}
        className="bg-white py-20 px-10 border-t border-dna-mercury print:py-10"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeInUp}
            className="text-sm font-semibold text-dna-pomegranate uppercase tracking-widest mb-4"
          >
            01
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold text-black mb-8"
          >
            Executive Summary
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-base font-normal text-dna-tundora leading-[1.8] mb-10"
          >
            {EXEC_SUM}
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-8 py-6 border-t border-dna-mercury"
          >
            {[
              { v: modCount, l: 'Modules' },
              { v: trxCount, l: 'Transactions' },
              { v: ucCount, l: 'Use Cases' },
              { v: ROLES.length, l: 'Roles' },
            ].map((s, i, a) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-3xl font-bold text-black">{s.v}</span>
                <span className="text-sm text-dna-silver">{s.l}</span>
                {i < a.length - 1 && (
                  <span className="text-dna-mercury ml-4">|</span>
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Module Sections
          ═══════════════════════════════════════════ */}
      {MODULES.map((mod, mi) => (
        <div key={mod.id}>
          {/* Module Header */}
          <section
            id={mod.id}
            ref={(el) => {
              sectionRefs.current[mod.id] = el;
            }}
            style={{ backgroundColor: mod.color }}
            className="py-16 px-10 text-white print:py-8"
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={staggerContainer}
              className="max-w-3xl mx-auto"
            >
              <motion.p
                variants={fadeInUp}
                className="text-[13px] font-medium text-white/70 uppercase tracking-widest mb-3"
              >
                Module {String(mi + 1).padStart(2, '0')}
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="text-4xl font-bold mb-3"
              >
                {mod.name}
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-base text-white/80 leading-relaxed"
              >
                {mod.desc}
              </motion.p>
            </motion.div>
          </section>

          {/* Transactions */}
          {mod.tx.map((trx) => (
            <div
              key={trx.id}
              className="border-l-4 py-12 px-10 print:py-6"
              style={{ borderLeftColor: mod.color }}
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={staggerContainer}
                className="max-w-3xl mx-auto"
              >
                <motion.p
                  variants={fadeInUp}
                  className="text-[13px] font-mono text-dna-tundora mb-1"
                >
                  {trx.code}
                </motion.p>
                <motion.h3
                  variants={fadeInUp}
                  className="text-2xl font-semibold text-black mb-2"
                >
                  {trx.name}
                </motion.h3>
                <motion.p
                  variants={fadeInUp}
                  className="text-base text-dna-tundora mb-10"
                >
                  {trx.desc}
                </motion.p>

                {/* Use Case Documentation */}
                {trx.ucs.map((uc) => (
                  <motion.div
                    key={uc.id}
                    variants={fadeInUp}
                    className="border border-dna-mercury rounded-xl p-8 mb-6 last:mb-0 print:break-inside-avoid"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                      <h4 className="text-xl font-semibold text-black">
                        {uc.name}
                      </h4>
                      <div className="flex items-center gap-2">
                        {uc.appr && (
                          <Badge
                            variant="outline"
                            className="border-dna-pomegranate text-dna-pomegranate"
                          >
                            <ShieldCheck className="w-3 h-3 mr-1" />
                            Approval Required
                          </Badge>
                        )}
                        <Badge
                          variant="secondary"
                          className="bg-dna-cream text-dna-tundora"
                        >
                          <User className="w-3 h-3 mr-1" />
                          {uc.role}
                        </Badge>
                      </div>
                    </div>

                    {/* Module & Duration meta */}
                    <div className="flex items-center gap-4 mb-6 text-xs text-dna-tundora">
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        {mod.name}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {uc.dur}
                      </span>
                    </div>

                    {/* Documentation Fields */}
                    <div className="space-y-6">
                      {/* Business Scenario */}
                      <div>
                        <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1.5">
                          Business Scenario
                        </p>
                        <p className="text-[15px] text-dna-tundora leading-relaxed">
                          {uc.scenario}
                        </p>
                      </div>

                      {/* Prerequisites & Duration */}
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1.5">
                            Prerequisites
                          </p>
                          <ul className="space-y-1">
                            {uc.prereq.map((p, pi) => (
                              <li
                                key={pi}
                                className="text-[15px] text-dna-tundora flex items-start gap-2"
                              >
                                <CheckCircle2 className="w-4 h-4 text-status-green shrink-0 mt-0.5" />
                                {p}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1.5">
                            Estimated Duration
                          </p>
                          <p className="text-[15px] text-dna-tundora">
                            {uc.dur}
                          </p>
                        </div>
                      </div>

                      {/* Process Steps */}
                      <div>
                        <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-3">
                          Process Steps
                        </p>
                        <div className="space-y-2">
                          {uc.steps.map((st) => (
                            <div
                              key={st.s}
                              className="flex items-start gap-3 text-sm py-2 px-3 bg-[#FAFAFA] rounded-lg"
                            >
                              <span
                                className="w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5"
                                style={{ backgroundColor: mod.color }}
                              >
                                {st.s}
                              </span>
                              <div className="leading-relaxed">
                                <span className="font-medium text-black">
                                  {st.a}
                                </span>
                                {st.d && (
                                  <span className="text-dna-tundora ml-2">
                                    — {st.d}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Required Inputs */}
                      <div>
                        <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1.5">
                          Required Inputs
                        </p>
                        <ul className="space-y-1">
                          {uc.inputs.map((inp, ii) => (
                            <li
                              key={ii}
                              className="text-[15px] text-dna-tundora flex items-start gap-2"
                            >
                              <FileText className="w-4 h-4 text-dna-silver shrink-0 mt-0.5" />
                              {inp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Expected Outputs */}
                      <div>
                        <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1.5">
                          Expected Outputs
                        </p>
                        <ul className="space-y-1">
                          {uc.outputs.map((out, oi) => (
                            <li
                              key={oi}
                              className="text-[15px] text-dna-tundora flex items-start gap-2"
                            >
                              <CheckCircle2 className="w-4 h-4 text-status-green shrink-0 mt-0.5" />
                              {out}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Approval & Role footer */}
                      <div className="flex items-center gap-4 pt-4 border-t border-dna-mercury">
                        {uc.appr && (
                          <div>
                            <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1">
                              Approval Required
                            </p>
                            <p className="text-sm text-dna-tundora">
                              Yes — routed automatically
                            </p>
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1">
                            Responsible Role
                          </p>
                          <p className="text-sm text-dna-tundora">{uc.role}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      ))}

      {/* ═══════════════════════════════════════════
          Approval Workflows
          ═══════════════════════════════════════════ */}
      <section
        id="approval-workflows"
        ref={(el) => {
          sectionRefs.current['approval-workflows'] = el;
        }}
        className="bg-[#FAFAFA] py-20 px-10 print:py-10"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-3 mb-10"
          >
            <GitPullRequest className="w-7 h-7 text-dna-pomegranate" />
            <h2 className="text-4xl font-bold text-black">
              Approval Workflows
            </h2>
          </motion.div>

          {/* Approval cards */}
          <div className="space-y-4 mb-10">
            {APPROVALS.slice(0, 6).map((a) => (
              <motion.div
                key={a.id}
                variants={fadeInUp}
                className="bg-white border border-dna-mercury rounded-xl p-6 print:break-inside-avoid"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-medium text-black">
                    {a.appr}
                  </span>
                  <ArrowRight className="w-4 h-4 text-dna-silver" />
                  <span className="text-sm text-dna-tundora">
                    Level {a.lv}
                  </span>
                  <Badge
                    variant="outline"
                    className="ml-auto border-status-green text-status-green"
                  >
                    {a.st}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1">
                      Use Case
                    </p>
                    <p className="text-dna-tundora">{a.uc}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1">
                      Transaction
                    </p>
                    <p className="text-dna-tundora">{a.tx}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-1">
                      SLA
                    </p>
                    <p className="text-dna-tundora flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {a.sla}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Full approval table */}
          <motion.div
            variants={fadeInUp}
            className="bg-white border border-dna-mercury rounded-xl overflow-hidden"
          >
            <Table>
              <TableHeader>
                <TableRow className="border-b border-dna-mercury">
                  {[
                    '#',
                    'Use Case',
                    'Transaction',
                    'Level',
                    'Approver',
                    'SLA',
                    'Status',
                  ].map((h) => (
                    <TableHead
                      key={h}
                      className="text-xs font-semibold text-dna-tundora uppercase tracking-wide"
                    >
                      {h}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {APPROVALS.map((a, idx) => (
                  <TableRow
                    key={a.id}
                    className="border-b border-dna-mercury last:border-0"
                  >
                    <TableCell className="text-sm text-dna-tundora">
                      {idx + 1}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-black">
                      {a.uc}
                    </TableCell>
                    <TableCell className="text-sm text-dna-tundora">
                      {a.tx}
                    </TableCell>
                    <TableCell className="text-sm text-dna-tundora">
                      L{a.lv}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-black">
                      {a.appr}
                    </TableCell>
                    <TableCell className="text-sm text-dna-tundora">
                      {a.sla}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-status-green text-status-green text-xs"
                      >
                        {a.st}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Role Definitions
          ═══════════════════════════════════════════ */}
      <section
        id="role-definitions"
        ref={(el) => {
          sectionRefs.current['role-definitions'] = el;
        }}
        className="bg-white py-20 px-10 border-t border-dna-mercury print:py-10"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold text-black mb-10"
          >
            Your Team&apos;s Roles
          </motion.h2>

          <div className="space-y-4">
            {ROLES.map((role) => {
              const RI = role.icon;
              return (
                <motion.div
                  key={role.id}
                  variants={fadeInUp}
                  className="border border-dna-mercury rounded-xl p-6 flex items-start gap-5 print:break-inside-avoid"
                >
                  {/* Left: Icon + Name */}
                  <div className="shrink-0 flex flex-col items-center gap-2 w-[80px]">
                    <div className="w-12 h-12 rounded-full bg-dna-pampas border border-dna-mercury flex items-center justify-center">
                      <RI className="w-6 h-6 text-dna-tundora" />
                    </div>
                    <p className="text-sm font-semibold text-black text-center">
                      {role.name}
                    </p>
                    <p className="text-xs text-dna-silver text-center">
                      {role.dept}
                    </p>
                  </div>

                  {/* Separator */}
                  <div className="w-px bg-dna-mercury self-stretch" />

                  {/* Right: Responsibilities + Modules */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-dna-pomegranate uppercase tracking-wide mb-2">
                      Responsibilities
                    </p>
                    <ul className="space-y-1.5 mb-4">
                      {role.resp.map((r, ri) => (
                        <li
                          key={ri}
                          className="text-sm text-dna-tundora flex items-start gap-2"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-dna-silver mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {role.mods.map((m, mi) => (
                        <Badge
                          key={mi}
                          variant="secondary"
                          className="bg-dna-cream text-dna-tundora text-xs font-normal"
                        >
                          {m}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          Floating TOC Nav (scroll spy dots)
          ═══════════════════════════════════════════ */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden 2xl:block print:hidden">
        <div className="bg-white/90 backdrop-blur-md border border-dna-mercury rounded-full py-3 px-1.5 shadow-sm">
          <ul className="space-y-1">
            {TOC_ITEMS.filter((i) => i.id !== 'cover').map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  title={item.label}
                  className={cn(
                    'relative w-2 h-2 rounded-full transition-all duration-200 block mx-auto',
                    activeSection === item.id
                      ? 'bg-dna-pomegranate scale-125'
                      : 'bg-dna-silver hover:bg-dna-tundora'
                  )}
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════
          Footer
          ═══════════════════════════════════════════ */}
      <footer className="bg-black py-16 px-10 text-center print:py-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeInUp}
            className="text-lg font-semibold text-white mb-2"
          >
            Powered by DNA ERP
          </motion.p>
          <motion.p
            variants={fadeInUp}
            className="text-sm font-normal text-white/60 mb-8"
          >
            Redefining Enterprise Intelligence
          </motion.p>
          <motion.div
            variants={fadeIn}
            className="w-[40px] h-[1px] bg-dna-pomegranate mx-auto mb-6"
          />
          <motion.p
            variants={fadeInUp}
            className="text-xs text-white/40"
          >
            &copy; 2024 {PREPARED}. All rights reserved.
          </motion.p>
          <motion.p
            variants={fadeInUp}
            className="text-xs text-white/30 mt-1"
          >
            Secure token: {token?.slice(0, 8)}...
          </motion.p>
        </motion.div>
      </footer>

      {/* ═══════════════════════════════════════════
          Print Styles
          ═══════════════════════════════════════════ */}
      <style>{`@media print {
        header, nav { display: none !important; }
        .print\\:hidden { display: none !important; }
        .print\\:min-h-auto { min-height: auto !important; }
        .print\\:py-10 { padding-top: 2.5rem !important; padding-bottom: 2.5rem !important; }
        .print\\:py-6 { padding-top: 1.5rem !important; padding-bottom: 1.5rem !important; }
        .print\\:break-inside-avoid { break-inside: avoid !important; }
        section { page-break-inside: avoid; }
      }`}</style>
    </div>
  );
}
