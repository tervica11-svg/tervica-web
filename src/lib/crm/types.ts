export type LeadSource = 'objektanalyse' | 'navigator' | 'newsletter' | 'contact' | 'partner_referral'
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'customer' | 'lost'
export type PartnerStatus = 'pending' | 'active' | 'suspended'
export type PartnerTier = 'starter' | 'silver' | 'gold' | 'diamond'

export interface Lead {
  id: string
  email: string
  name?: string
  locale: string
  source: LeadSource
  status: LeadStatus
  referralCode?: string        // affiliate who referred this lead
  analyseData?: ObjektAnalyse  // if came from Objektanalyse
  createdAt: Date
  updatedAt: Date
}

export interface ObjektAnalyse {
  id: string
  leadId?: string
  locale: string
  buildingType: 'house' | 'apartment' | 'office' | 'other'
  area: number                 // m²
  floors: number
  stressors: Stressor[]
  symptoms: string[]
  recommendedProducts: ProductRecommendation[]
  navigatorSessionId?: string
  createdAt: Date
}

export interface Stressor {
  type: 'emf_wifi' | 'emf_5g' | 'emf_appliances' | 'geopathic' | 'electrical' | 'neighbour_tech'
  severity: 1 | 2 | 3
}

export interface ProductRecommendation {
  productSlug: string
  productName: string
  priority: 'essential' | 'recommended' | 'optional'
  reason: string
}

export interface Partner {
  id: string
  email: string
  name: string
  locale: string
  status: PartnerStatus
  tier: PartnerTier
  referralCode: string         // unique code e.g. TRV-ABC123
  parentPartnerId?: string     // for multi-level
  commissionRate: number       // % e.g. 15
  totalSales: number
  totalCommission: number
  pendingPayout: number
  createdAt: Date
}

export interface Customer {
  id: string
  email: string
  shopifyCustomerId?: string
  leadId?: string
  partnerId?: string           // which partner referred
  locale: string
  totalOrders: number
  totalSpent: number
  createdAt: Date
}
