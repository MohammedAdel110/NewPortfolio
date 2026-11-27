import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Clock,
  Lock,
  MapPin,
  Mic,
  MonitorUp,
  Navigation,
  PackageCheck,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';
import { toast } from 'sonner';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { useTheme } from '../../context/ThemeContext';

/* 1. ROHETTA — Interactive Live Prescription Bidding App UI */
function RohettaMockup() {
  const [selectedBid, setSelectedBid] = useState<number>(1);
  const [accepted, setAccepted] = useState(false);

  const bids = [
    {
      id: 0,
      name: 'El-Ezaby Pharmacy',
      dist: '0.8 km',
      eta: '18 min',
      stock: '3/3 items in stock',
      price: '415 EGP',
      badge: 'Fastest',
    },
    {
      id: 1,
      name: 'Seif Pharmacy — Nasr City',
      dist: '1.3 km',
      eta: '24 min',
      stock: '3/3 · Verified generic',
      price: '385 EGP',
      badge: 'Best Price',
    },
    {
      id: 2,
      name: 'Care Pharmacy 24/7',
      dist: '2.0 km',
      eta: '29 min',
      stock: '3/3 items in stock',
      price: '430 EGP',
      badge: '4.9 ★',
    },
  ];

  const handleDispatch = () => {
    const next = !accepted;
    setAccepted(next);
    if (next) {
      toast.success(`Accepted quote (${bids[selectedBid].price})`, {
        description: `${bids[selectedBid].name} notified via SignalR hub.`,
      });
    }
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mockup-stage rounded-2xl p-4 sm:p-6 text-left select-none"
    >
      {/* App Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[15px] font-bold text-ink">Prescription #RX-4092</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-[12.5px] text-emerald-700 dark:text-emerald-300 font-semibold inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              3 Live Bids
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Augmentin 1g', 'Concor 5mg', 'Panadol Extra'].map((med) => (
              <span
                key={med}
                className="px-2.5 py-0.5 rounded-md bg-surface border border-line text-[12.5px] font-medium text-ink-secondary"
              >
                {med}
              </span>
            ))}
          </div>
        </div>
        <span className="font-mono text-[12.5px] font-medium text-ink-muted hidden sm:inline">
          CQRS · SignalR
        </span>
      </div>

      {/* Interactive Pharmacy Quote List */}
      <div className="mt-4 space-y-2.5">
        {bids.map((bid) => {
          const active = selectedBid === bid.id;
          return (
            <button
              key={bid.id}
              type="button"
              onClick={() => {
                setSelectedBid(bid.id);
                setAccepted(false);
              }}
              className={`relative w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                active
                  ? 'bg-surface border-accent ring-1 ring-accent/30 shadow-sm'
                  : 'bg-surface/65 border-line hover:bg-surface'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      active
                        ? 'border-accent bg-accent text-white'
                        : 'border-line-strong bg-surface'
                    }`}
                  >
                    {active && <Check className="w-3 h-3" strokeWidth={3} />}
                  </span>
                  <span className="text-[14.5px] font-semibold text-ink truncate">
                    {bid.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-surface-muted text-[12px] font-medium text-ink-secondary shrink-0">
                    {bid.badge}
                  </span>
                </div>
                <span className="font-mono text-[14.5px] font-bold text-ink shrink-0">
                  {bid.price}
                </span>
              </div>
              <div className="mt-1 pl-6.5 flex items-center gap-2.5 text-[13px] text-ink-muted">
                <span>{bid.stock}</span>
                <span>·</span>
                <span>
                  {bid.dist} ({bid.eta})
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Dispatch Action */}
      <div className="mt-4 pt-3.5 border-t border-line flex items-center justify-between gap-3">
        <span className="text-[13px] text-ink-muted">Select any quote to compare or accept</span>
        <button
          type="button"
          onClick={handleDispatch}
          className={`px-4 py-2 rounded-xl text-[13.5px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
            accepted
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
              : 'bg-ink text-canvas hover:opacity-90'
          }`}
        >
          {accepted ? 'Order Dispatched ✓' : `Accept ${bids[selectedBid].price}`}
        </button>
      </div>
    </div>
  );
}

/* 2. NAWLY — Adaptive Light/Dark Geospatial Delivery Map & RBAC Console */
function NawlyMockup() {
  const [role, setRole] = useState<'courier' | 'merchant' | 'admin'>('courier');
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const roleMeta = {
    courier: {
      badge: 'Courier HUD · Active Route',
      title: 'Order #NW-814 · Fresh Mart → Street 14',
      sub: '1.4 km remaining · Geofence verified · COD 320 EGP',
      status: 'En Route (6m)',
    },
    merchant: {
      badge: 'Merchant Prep Queue · Branch #03',
      title: '4 Orders Preparing · Avg Prep 7m 20s',
      sub: 'Courier Karim M. arriving in 90s for pickup handoff',
      status: 'Ready Soon',
    },
    admin: {
      badge: 'Operations RBAC · Zone Nawa-East',
      title: '18 Active Couriers · 98.4% On-Time SLA',
      sub: 'Policy guard active: Zone tariff 25 EGP verified',
      status: 'Zone Healthy',
    },
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mockup-stage rounded-2xl p-4 sm:p-6 text-left select-none overflow-hidden"
    >
      {/* Role Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="inline-flex items-center gap-2 text-[14.5px] font-bold text-ink">
          <Navigation className="w-4 h-4 text-accent" strokeWidth={2} />
          <span>Nawly Live Dispatch</span>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-surface border border-line">
          {(['courier', 'merchant', 'admin'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRole(tab)}
              className={`relative px-3 py-1 rounded-lg text-[13px] capitalize transition-colors cursor-pointer ${
                role === tab ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {role === tab && (
                <motion.span
                  layoutId="nawly-role-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-surface-muted border border-line-strong"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Adaptive Light / Dark Vector Street Map */}
      <div
        className={`relative h-[182px] rounded-xl border border-line overflow-hidden ${
          isDark ? 'bg-[#121722]' : 'bg-[#E9EEF5]'
        }`}
      >
        <svg
          viewBox="0 0 480 185"
          className="w-full h-full object-cover"
          fill="none"
          aria-hidden="true"
        >
          {/* Street Grid */}
          <g stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)'} strokeWidth="1.2">
            <path d="M0 36H480M0 78H480M0 124H480M0 158H480" />
            <path d="M68 0V185M145 0V185M232 0V185M325 0V185M412 0V185" />
          </g>
          {/* Major Roads */}
          <path
            d="M-10 142 C 110 130, 190 65, 490 42"
            stroke={isDark ? 'rgba(255,255,255,0.12)' : '#FFFFFF'}
            strokeWidth="8"
          />
          <path
            d="M160 -10 L 210 195"
            stroke={isDark ? 'rgba(255,255,255,0.09)' : '#FFFFFF'}
            strokeWidth="6"
          />

          {/* Delivery Zone Geofence Polygon */}
          <polygon
            points="85,32 375,24 410,142 115,154"
            fill={isDark ? 'rgba(96, 165, 250, 0.08)' : 'rgba(37, 99, 235, 0.07)'}
            stroke={isDark ? 'rgba(96, 165, 250, 0.4)' : 'rgba(37, 99, 235, 0.35)'}
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          {/* Active Route Polyline */}
          <path
            d="M125 124 C 185 118, 225 68, 348 56"
            stroke={isDark ? '#60A5FA' : '#2563EB'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Merchant Origin Node */}
          <circle
            cx="125"
            cy="124"
            r="6"
            fill={isDark ? '#181D27' : '#FFFFFF'}
            stroke={isDark ? '#F8FAFC' : '#0F172A'}
            strokeWidth="2.5"
          />

          {/* Customer Dropoff Node */}
          <circle cx="348" cy="56" r="8" fill="rgba(37, 99, 235, 0.22)" />
          <circle cx="348" cy="56" r="4.5" fill={isDark ? '#60A5FA' : '#2563EB'} />

          {/* Live Moving Courier Marker */}
          <motion.g
            animate={{
              x: role === 'merchant' ? -55 : role === 'admin' ? 25 : 0,
              y: role === 'merchant' ? 22 : role === 'admin' ? -8 : 0,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          >
            <circle cx="242" cy="82" r="13" fill="rgba(16, 185, 129, 0.22)" />
            <circle cx="242" cy="82" r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          </motion.g>
        </svg>

        {/* Map Coordinate Pill */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-surface/90 backdrop-blur-md border border-line font-mono text-[12px] font-medium text-ink-secondary flex items-center gap-1.5 shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span>Mapbox GL · RBAC</span>
        </div>
      </div>

      {/* Dynamic Role Status Card */}
      <motion.div
        key={role}
        initial={{ opacity: 0.5, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="mt-3.5 p-3.5 rounded-xl bg-surface border border-line flex items-center justify-between gap-3 shadow-2xs"
      >
        <div className="min-w-0">
          <div className="text-[12px] font-semibold text-accent">{roleMeta[role].badge}</div>
          <div className="mt-0.5 text-[14.5px] font-semibold text-ink truncate">
            {roleMeta[role].title}
          </div>
          <div className="text-[13px] text-ink-muted truncate">{roleMeta[role].sub}</div>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-[12.5px] text-emerald-700 dark:text-emerald-300 font-semibold shrink-0">
          {roleMeta[role].status}
        </span>
      </motion.div>
    </div>
  );
}

/* 3. MEETVERSE — Interactive Video Room & Deepgram Live AI Transcript UI */
function MeetVerseMockup() {
  const [activeSpeaker, setActiveSpeaker] = useState<number>(0);

  const participants = [
    {
      id: 0,
      name: 'Mohamed Adel',
      role: 'Host · Backend',
      initials: 'MA',
      utterance: 'Strongly-typed SignalR hubs keep SDP signaling under 40ms.',
      time: '14:02',
    },
    {
      id: 1,
      name: 'Nouran T.',
      role: 'Product Design',
      initials: 'NT',
      utterance: 'Docking live Deepgram captions beside screen-share feels clean.',
      time: '14:03',
    },
  ];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mockup-stage rounded-2xl p-4 sm:p-6 text-left select-none"
    >
      {/* Top Room Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-line">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-[15px] font-bold text-ink">Architecture Sync · Room #402</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-line text-[12.5px] font-semibold text-ink-secondary">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Deepgram Live AI
        </span>
      </div>

      {/* Split Stage: Speaker Tiles + Live Transcript */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3.5">
        {/* Video Tiles */}
        <div className="sm:col-span-5 grid grid-cols-1 gap-2.5">
          {participants.map((p) => {
            const speaking = activeSpeaker === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveSpeaker(p.id)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                  speaking
                    ? 'bg-surface border-emerald-500 ring-1 ring-emerald-500/25 shadow-sm'
                    : 'bg-surface/65 border-line hover:bg-surface'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-surface-muted border border-line-strong flex items-center justify-center text-[12.5px] font-bold text-ink shrink-0">
                    {p.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-ink truncate">{p.name}</div>
                    <div className="text-[12.5px] text-ink-muted truncate">{p.role}</div>
                  </div>
                </div>

                {/* Voice Waveform Bars */}
                <div className="flex items-center gap-1 h-4 shrink-0 pl-2">
                  {[0.5, 1, 0.7, 0.9].map((h, idx) => (
                    <motion.span
                      key={idx}
                      animate={{
                        scaleY: speaking ? [0.35, h, 0.4] : 0.25,
                      }}
                      transition={{
                        repeat: speaking ? Infinity : 0,
                        duration: 0.65 + idx * 0.1,
                        ease: 'easeInOut',
                      }}
                      className={`w-1 h-4 rounded-full origin-center ${
                        speaking ? 'bg-emerald-500' : 'bg-line-strong'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Diarized Transcript Stream */}
        <div className="sm:col-span-7 rounded-xl bg-surface border border-line p-3.5 flex flex-col justify-between">
          <div className="text-[11.5px] font-mono font-semibold uppercase tracking-wider text-ink-muted mb-2">
            Live Diarized Transcript
          </div>
          <div className="space-y-2">
            {participants.map((p) => (
              <div
                key={p.id}
                className={`p-2.5 rounded-lg text-[13.5px] leading-[1.5] transition-colors ${
                  activeSpeaker === p.id
                    ? 'bg-surface-muted text-ink font-medium'
                    : 'text-ink-muted'
                }`}
              >
                <span className="font-bold text-ink">{p.initials}</span>{' '}
                <span className="font-mono text-[11.5px] opacity-75">{p.time}</span>
                <p className="mt-0.5">{p.utterance}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal Call Control Bar */}
      <div className="mt-4 pt-3 border-t border-line flex items-center justify-between gap-2">
        <span className="text-[13px] text-ink-muted">Click speaker tile to focus live stream</span>
        <div className="flex items-center gap-1.5">
          <span className="p-2 rounded-lg bg-surface border border-line text-ink-secondary">
            <Mic className="w-4 h-4" />
          </span>
          <span className="p-2 rounded-lg bg-surface border border-line text-ink-secondary">
            <Video className="w-4 h-4" />
          </span>
          <span className="p-2 rounded-lg bg-surface border border-line text-ink-secondary">
            <MonitorUp className="w-4 h-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* 4. KHALIFA WEAR HOUSE — Interactive Net-Profit & Drop Analytics UI */
function KhalifaMockup() {
  const [selectedDay, setSelectedDay] = useState<number>(5);

  const days = [
    { label: 'Tue', gross: '34k', net: '14.2k EGP', h: 42 },
    { label: 'Wed', gross: '41k', net: '17.8k EGP', h: 54 },
    { label: 'Thu', gross: '58k', net: '25.1k EGP', h: 72 },
    { label: 'Fri', gross: '76k', net: '33.4k EGP', h: 92 },
    { label: 'Sat', gross: '64k', net: '27.9k EGP', h: 78 },
    { label: 'Sun', gross: '82k', net: '36.8k EGP', h: 100 },
  ];

  const active = days[selectedDay];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mockup-stage rounded-2xl p-4 sm:p-6 text-left select-none"
    >
      {/* Top KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-line">
        <div className="p-3.5 rounded-xl bg-surface border border-line">
          <div className="text-[12.5px] font-medium text-ink-muted flex items-center justify-between">
            <span>True Net Profit (After COGS)</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-[18px] font-bold text-ink">155,200 EGP</span>
            <span className="text-[12.5px] text-emerald-600 dark:text-emerald-400 font-semibold">
              +42.8%
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-surface border border-line">
          <div className="text-[12.5px] font-medium text-ink-muted">
            Selected ({active.label}) Margin
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-[18px] font-bold text-ink">{active.net}</span>
            <span className="text-[12.5px] text-ink-muted">/ {active.gross} gross</span>
          </div>
        </div>
      </div>

      {/* Interactive Margin Bar Chart */}
      <div className="mt-5">
        <div className="h-[118px] grid grid-cols-6 gap-3 items-end px-1">
          {days.map((d, idx) => {
            const isSelected = idx === selectedDay;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => setSelectedDay(idx)}
                className="group h-full flex flex-col justify-end items-center gap-2 cursor-pointer focus:outline-none"
              >
                <div className="w-full bg-surface rounded-t-lg border border-line relative overflow-hidden flex items-end h-[92px]">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${d.h}%` }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full rounded-t-md transition-colors ${
                      isSelected
                        ? 'bg-accent'
                        : 'bg-ink/20 group-hover:bg-ink/35'
                    }`}
                  />
                </div>
                <span
                  className={`font-mono text-[12.5px] ${
                    isSelected ? 'text-ink font-bold' : 'text-ink-muted font-medium'
                  }`}
                >
                  {d.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Performing Drop SKU */}
      <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
        <span className="text-ink-secondary">
          Top SKU: <strong className="text-ink font-semibold">Heavyweight Boxy Hoodie</strong>
        </span>
        <span className="font-mono text-[12px] font-medium text-ink-muted">
          Click any bar to inspect daily profit
        </span>
      </div>
    </div>
  );
}

/* 5. AWLAD RIZK MARKET — Concurrency Stock Guard & Live SignalR Order Tracker */
function AwladRizkMockup() {
  const [step, setStep] = useState<number>(2);

  const stages = [
    { label: 'Confirmed', detail: 'ACID checkout committed · Stock locked' },
    { label: 'Picking', detail: 'Picker scanning Aisle 04 (8/8 items)' },
    { label: 'Packed', detail: 'Cold-chain crate sealed · Ready for rider' },
    { label: 'Arriving', detail: 'Courier 350m away · Live SignalR stream' },
  ];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mockup-stage rounded-2xl p-4 sm:p-6 text-left select-none"
    >
      {/* Header with RowVersion Token */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
        <div className="flex items-center gap-2">
          <PackageCheck className="w-4.5 h-4.5 text-emerald-500" strokeWidth={2} />
          <span className="text-[15px] font-bold text-ink">Express Order #AR-2190</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-line font-mono text-[12px] font-medium text-ink-secondary">
          <Lock className="w-3.5 h-3.5 text-amber-500" />
          RowVersion 0x008F4C
        </span>
      </div>

      {/* Interactive SignalR Stage Stepper */}
      <div className="mt-5">
        <div className="grid grid-cols-4 gap-2">
          {stages.map((s, idx) => {
            const completed = idx <= step;
            const current = idx === step;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => setStep(idx)}
                className="text-left group cursor-pointer focus:outline-none"
              >
                <div className="h-2 w-full rounded-full bg-line overflow-hidden mb-2">
                  <motion.div
                    initial={false}
                    animate={{ width: completed ? '100%' : '0%' }}
                    transition={{ duration: 0.25 }}
                    className={`h-full rounded-full ${
                      current ? 'bg-emerald-500' : 'bg-accent'
                    }`}
                  />
                </div>
                <div
                  className={`text-[13px] font-semibold truncate ${
                    completed ? 'text-ink' : 'text-ink-muted group-hover:text-ink-secondary'
                  }`}
                >
                  {s.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live SignalR Event Card */}
        <motion.div
          key={step}
          initial={{ opacity: 0.5, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="mt-4 p-4 rounded-xl bg-surface border border-line flex items-center justify-between gap-3 shadow-2xs"
        >
          <div>
            <div className="text-[14.5px] font-semibold text-ink">{stages[step].detail}</div>
            <div className="mt-1 text-[13px] text-ink-muted flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Zero-oversell optimistic concurrency verified</span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[12.5px] font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
            <Clock className="w-3.5 h-3.5" />
            Live
          </span>
        </motion.div>
      </div>

      <div className="mt-4 pt-3 border-t border-line text-[13px] text-ink-muted">
        Click any fulfillment stage above to test live SignalR broadcast state
      </div>
    </div>
  );
}

/* 6. BOOKSTORE SUITE — Interactive 4-Tier API & DAL Architecture Explorer */
function BookStoreMockup() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<number>(0);

  const endpoints = [
    {
      method: 'GET',
      route: '/api/books?genre=cs',
      status: '200 OK · 12ms',
      dal: 'LINQ: Books.Include(b => b.Author).AsNoTracking()',
      sql: 'SELECT b.Id, b.Title, a.Name FROM Books b JOIN Authors a ...',
    },
    {
      method: 'POST',
      route: '/api/orders/checkout',
      status: '201 Created · 24ms',
      dal: 'EF Core: DbContext.Database.BeginTransactionAsync()',
      sql: 'INSERT INTO Orders ...; UPDATE Books SET Stock = Stock - @Qty',
    },
  ];

  const active = endpoints[selectedEndpoint];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="mockup-stage rounded-2xl p-4 sm:p-6 text-left select-none"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
        <div className="flex items-center gap-2">
          <Server className="w-4.5 h-4.5 text-accent" strokeWidth={2} />
          <span className="text-[15px] font-bold text-ink">Swagger · 4-Tier BookStore API</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-[12.5px] font-mono font-semibold text-emerald-700 dark:text-emerald-300">
          {active.status}
        </span>
      </div>

      {/* Interactive Endpoint Selector */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {endpoints.map((ep, idx) => {
          const isSelected = idx === selectedEndpoint;
          return (
            <button
              key={ep.route}
              type="button"
              onClick={() => setSelectedEndpoint(idx)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                isSelected
                  ? 'bg-surface border-accent ring-1 ring-accent/30 shadow-xs'
                  : 'bg-surface/65 border-line hover:bg-surface'
              }`}
            >
              <span
                className={`px-2 py-0.5 rounded font-mono text-[11.5px] font-bold shrink-0 ${
                  ep.method === 'GET'
                    ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                    : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {ep.method}
              </span>
              <span className="font-mono text-[13px] font-semibold text-ink truncate">
                {ep.route}
              </span>
            </button>
          );
        })}
      </div>

      {/* Multi-Tier Trace Readout */}
      <div className="mt-3.5 space-y-2">
        <div className="p-3 rounded-xl bg-surface border border-line">
          <div className="text-[11.5px] font-mono font-semibold text-accent">
            TIER 02–03 · C# OOP + EF CORE LINQ DAL
          </div>
          <div className="mt-1 font-mono text-[12.5px] text-ink truncate">{active.dal}</div>
        </div>
        <div className="p-3 rounded-xl bg-surface border border-line">
          <div className="text-[11.5px] font-mono font-semibold text-ink-muted">
            TIER 01 · SQL SERVER / T-SQL EXECUTION
          </div>
          <div className="mt-1 font-mono text-[12.5px] text-ink-secondary truncate">
            {active.sql}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisualMockup({ project }: { project: ProjectCaseStudy }) {
  switch (project.schematicType) {
    case 'bidding-cqrs':
      return <RohettaMockup />;
    case 'dispatch-rbac':
      return <NawlyMockup />;
    case 'realtime-ai':
      return <MeetVerseMockup />;
    case 'commerce-ledger':
      return <KhalifaMockup />;
    case 'concurrency-lock':
      return <AwladRizkMockup />;
    case 'multitier-api':
      return <BookStoreMockup />;
  }
}
