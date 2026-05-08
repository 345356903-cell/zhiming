export interface ZAIEvaluateRequest {
  name: string
  birthDate?: string
  bazi?: string
  birthPlace?: string
  platform?: string
  lang?: 'zh' | 'en'
}

export interface ZAIEvaluateResponse {
  overallScore: number
  summary: string
  nameInterpretation: string
  ambiguityCheck: string
  yiXueScore: number
  onlineUsageAnalysis: string
  influencerLevel: number
  acceptanceLevel: number
  viralPotential: string
  renameSuggestions: string
}

export interface ZAIGenerateRequest {
  bazi?: string
  birthPlace?: string
  platform?: string
  requirements: string
  lockedWords?: string
  lang?: 'zh' | 'en'
}

export interface ZAIGenerateResponse {
  names: Array<{
    name: string
    reason: string
    score: number
    style: string
  }>
  yiXueAnalysis?: string
  suggestedIndustries?: string
}
