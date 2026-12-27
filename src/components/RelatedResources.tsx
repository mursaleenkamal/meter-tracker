'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const labels: Record<string, string> = {
  '/tools/read-digital-lcd-meter': 'Read a digital meter',
  '/tools/read-analog-dial-meter': 'Read an analog meter',
  '/tools/read-gas-meter': 'Read a gas meter',
  '/tools/read-water-meter': 'Read a water meter',
  '/tools/appliance-power-cost-calculator': 'Appliance running cost',
  '/tools/ac-electricity-cost-calculator': 'AC electricity cost',
  '/tools/water-pump-electricity-calculator': 'Water pump electricity use',
  '/tools/landlord-submeter-splitter': 'Generate tenant receipts',
  '/tools/solar-system-sizing-calculator': 'Size a solar system',
  '/tools/solar-net-metering-calculator': 'Solar net metering',
  '/tools/battery-backup-calculator': 'Battery backup time',
  '/tools/generator-fuel-cost-calculator': 'Generator fuel cost',
  '/tools/lpg-cylinder-calculator': 'LPG cylinder duration',
  '/tools/ev-charging-cost-calculator': 'EV charging cost',
  '/tools/car-oil-change-calculator': 'Oil change interval',
  '/tools/sub-meter-bill-calculator': 'Compare equal and proportional shared-load splits',
  '/blog/generator-fuel-consumption-calculation-formula-petrol-diesel': 'Generator fuel consumption formula',
  '/blog/how-long-does-lpg-cylinder-last-burn-rate-duration-guide': 'LPG burn rate and cylinder life',
  '/blog/how-long-will-200ah-battery-run-ups-solar-backup-duration-formula': 'Runtime of a 200Ah battery',
  '/blog/how-to-calculate-home-ev-charging-cost-kwh-level-2-charger-guide': 'Home EV charging costs',
  '/blog/winter-peak-hours-timings-tariff-pakistan-2026': 'Winter peak hours',
  '/blog/how-to-split-electric-utility-bills-fairly-between-tenants-submeter-guide-2026': 'Sharing a utility bill fairly',
  '/blog/washing-machine-dryer-electricity-consumption-pakistan-2026': 'Washer and dryer consumption',
  '/blog/solar-system-sizing-inverter-capacity-guide-pakistan-2026': 'Solar panel and inverter sizing',
  '/blog/refrigerator-deep-freezer-electricity-consumption-pakistan-2026': 'Refrigerator and freezer consumption',
  '/blog/single-phase-vs-3-phase-meter-charges-tariff-pakistan-2026': 'Single vs three-phase charges',
  '/blog/water-pump-motor-electricity-units-consumption-pakistan-2026': 'Water pump consumption',
  '/blog/how-to-read-water-meter-dials-leak-detection-guide-2026': 'Water meter dials and leak detection',
  '/blog/electric-bike-car-charging-cost-units-pakistan-2026': 'Electric bike and car charging',
  '/blog/ups-inverter-battery-backup-time-calculation-formula-pakistan-2026': 'UPS backup formula',
  '/blog/how-to-read-analog-dial-digital-electric-meters-kwh-guide': 'Reading kWh meters',
  '/blog/gas-geyser-vs-electric-geyser-bill-consumption-pakistan-2026': 'Gas vs electric water heating',
  '/blog/solar-net-metering-units-calculation-pakistan-2026': 'Net metering calculations',
  '/blog/kelectric-wapda-protected-slab-bill-double-formula-2026': 'Protected slab billing',
  '/blog/october-2026-electricity-bill-saving-hacks-pakistan': 'Electricity savings at home',
  '/blog/nepra-200-units-protected-slab-6-month-rule-pakistan': 'The six-month protection rule',
  '/blog/inverter-ac-electricity-units-consumption-pakistan': 'Inverter AC consumption',
  '/blog/kelectric-peak-hours-timings-bill-saving-guide': 'Peak hours and bill savings',
  '/blog/landlord-tenant-submeter-billing-calculation-formula': 'Tenant billing formula',
}

const topics = [
  [
    '/tools/read-digital-lcd-meter',
    '/tools/read-analog-dial-meter',
    '/blog/how-to-read-analog-dial-digital-electric-meters-kwh-guide',
    '/blog/single-phase-vs-3-phase-meter-charges-tariff-pakistan-2026',
  ],
  [
    '/tools/read-gas-meter',
    '/tools/lpg-cylinder-calculator',
    '/blog/how-long-does-lpg-cylinder-last-burn-rate-duration-guide',
    '/blog/gas-geyser-vs-electric-geyser-bill-consumption-pakistan-2026',
  ],
  [
    '/tools/read-water-meter',
    '/tools/water-pump-electricity-calculator',
    '/blog/how-to-read-water-meter-dials-leak-detection-guide-2026',
    '/blog/water-pump-motor-electricity-units-consumption-pakistan-2026',
  ],
  [
    '/tools/appliance-power-cost-calculator',
    '/tools/ac-electricity-cost-calculator',
    '/blog/washing-machine-dryer-electricity-consumption-pakistan-2026',
    '/blog/refrigerator-deep-freezer-electricity-consumption-pakistan-2026',
    '/blog/inverter-ac-electricity-units-consumption-pakistan',
    '/blog/october-2026-electricity-bill-saving-hacks-pakistan',
  ],
  [
    '/tools/landlord-submeter-splitter',
    '/tools/sub-meter-bill-calculator',
    '/blog/how-to-split-electric-utility-bills-fairly-between-tenants-submeter-guide-2026',
    '/blog/landlord-tenant-submeter-billing-calculation-formula',
  ],
  [
    '/tools/solar-system-sizing-calculator',
    '/tools/solar-net-metering-calculator',
    '/blog/solar-system-sizing-inverter-capacity-guide-pakistan-2026',
    '/blog/solar-net-metering-units-calculation-pakistan-2026',
  ],
  [
    '/tools/battery-backup-calculator',
    '/tools/generator-fuel-cost-calculator',
    '/blog/how-long-will-200ah-battery-run-ups-solar-backup-duration-formula',
    '/blog/ups-inverter-battery-backup-time-calculation-formula-pakistan-2026',
    '/blog/generator-fuel-consumption-calculation-formula-petrol-diesel',
  ],
  [
    '/tools/ev-charging-cost-calculator',
    '/tools/car-oil-change-calculator',
    '/blog/how-to-calculate-home-ev-charging-cost-kwh-level-2-charger-guide',
    '/blog/electric-bike-car-charging-cost-units-pakistan-2026',
  ],
  [
    '/tools/read-digital-lcd-meter',
    '/tools/appliance-power-cost-calculator',
    '/blog/winter-peak-hours-timings-tariff-pakistan-2026',
    '/blog/kelectric-peak-hours-timings-bill-saving-guide',
    '/blog/kelectric-wapda-protected-slab-bill-double-formula-2026',
    '/blog/nepra-200-units-protected-slab-6-month-rule-pakistan',
  ],
]

const featured = [
  '/tools/sub-meter-bill-calculator',
  '/blog/landlord-tenant-submeter-billing-calculation-formula',
  '/tools/ac-electricity-cost-calculator',
  '/blog/inverter-ac-electricity-units-consumption-pakistan',
  '/tools/solar-system-sizing-calculator',
  '/blog/solar-system-sizing-inverter-capacity-guide-pakistan-2026',
]

export default function RelatedResources() {
  const path = usePathname()
  const home = path === '/'
  const pages = home ? featured : [...new Set(topics.filter(group => group.includes(path)).flat())]
    .filter(url => url !== path)
  if (!pages.length) return null

  return (
    <nav aria-label="Tools and reading" style={{ maxWidth: 980, width: '100%', margin: '2rem auto', padding: '1.5rem', borderRadius: 16, background: '#f1f5f9', color: '#0f172a' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: 12 }}>
        {home ? 'Featured calculators and guides' : 'Related tools and guides'}
      </h2>
      <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 12, listStyle: 'none', padding: 0 }}>
        {pages.map(url => (
          <li key={url}><Link prefetch={false} href={url} style={{ color: '#075985', textDecoration: 'underline', textUnderlineOffset: 3 }}>{labels[url]}</Link></li>
        ))}
      </ul>
    </nav>
  )
}
