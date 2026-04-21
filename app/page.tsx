'use client'

import { useState } from 'react'
import { MapPin, Building2, GraduationCap, Sparkles, ArrowRight, Users, ChevronRight, ExternalLink, Search, Award, Network } from 'lucide-react'

type AlumniMatch = {
  id: string
  name: string
  graduation_year: number
  degree: string
  industry: string
  company: string
  role: string
  location: string
  bio: string
  linkedin_url: string
  skills: string[]
  career_advice: string
  similarity: number
  match_explanation: string
}

type StudentProfile = {
  name: string
  major: string
  graduation_year: string
  career_goals: string
  industries_of_interest: string[]
  skills: string[]
  location_preference: string
  bio: string
}

const INDUSTRIES = [
  'Technology', 'Finance', 'Consulting', 'Healthcare',
  'Entrepreneurship', 'Entertainment', 'Real Estate',
  'AI/ML', 'Sports', 'Marketing', 'Law', 'Non-profit'
]

const SKILLS = [
  'Python', 'Data Analysis', 'Financial Modeling', 'Marketing',
  'Product Management', 'Sales', 'Machine Learning', 'Design',
  'Business Development', 'Research', 'Public Speaking', 'Leadership'
]

// Official UM "U" logo as SVG
const UMLogo = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 120 84" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0H24V48C24 62 32 72 60 72C88 72 96 62 96 48V0H120V50C120 72 98 84 60 84C22 84 0 72 0 50V0Z" fill="#F47321"/>
    <path d="M0 0H24V48C24 62 32 72 60 72C88 72 96 62 96 48V0H120V50C120 72 98 84 60 84C22 84 0 72 0 50V0Z" fill="url(#umGrad)"/>
    <defs>
      <linearGradient id="umGrad" x1="0" y1="0" x2="120" y2="0">
        <stop offset="0%" stopColor="#F47321"/>
        <stop offset="50%" stopColor="#F47321"/>
        <stop offset="50%" stopColor="#005030"/>
        <stop offset="100%" stopColor="#005030"/>
      </linearGradient>
    </defs>
  </svg>
)

export default function Home() {
  const [step, setStep] = useState<'hero' | 'form' | 'loading' | 'results'>('hero')
  const [matches, setMatches] = useState<AlumniMatch[]>([])
  const [error, setError] = useState('')
  const [profile, setProfile] = useState<StudentProfile>({
    name: '', major: '', graduation_year: '', career_goals: '',
    industries_of_interest: [], skills: [], location_preference: '', bio: ''
  })

  const toggleItem = (field: 'industries_of_interest' | 'skills', item: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }))
  }

  const handleMatch = async () => {
    setStep('loading')
    setError('')
    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentProfile: profile })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setMatches(data.matches)
      setStep('results')
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
      setStep('form')
    }
  }

  const isFormValid = profile.name && profile.major && profile.career_goals && profile.industries_of_interest.length > 0

  return (
    <div style={{ minHeight: '100vh', background: 'var(--um-cream)' }}>

      {/* NAV */}
      <nav style={{
        background: 'var(--um-green)',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 48px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <UMLogo size={36} />
          <div style={{ borderLeft: '1px solid rgba(255,255,255,0.25)', paddingLeft: '16px' }}>
            <div style={{
              color: 'white',
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '20px',
              fontWeight: '600',
              lineHeight: '1',
              letterSpacing: '0.01em'
            }}>CaneConnect</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '11px', fontFamily: 'Outfit, sans-serif', fontWeight: '500', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '2px' }}>Alumni Network · AI</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {step === 'results' && (
            <button onClick={() => setStep('form')} style={{
              background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)',
              cursor: 'pointer', fontSize: '13px', fontFamily: 'Outfit, sans-serif',
              letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '6px'
            }}>
              ← New Search
            </button>
          )}
          <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', fontFamily: 'Outfit, sans-serif', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            University of Miami
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      {step === 'hero' && (
        <div>
          {/* Hero */}
          <div style={{ position: 'relative', minHeight: '88vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
            {/* Background image - UM campus */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'url(https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center 30%',
              filter: 'brightness(0.35)',
            }} />
            {/* Green overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(0,50,30,0.92) 0%, rgba(0,80,48,0.75) 60%, rgba(0,60,36,0.85) 100%)',
            }} />
            {/* Orange accent line */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--um-orange)' }} />

            <div style={{ position: 'relative', maxWidth: '1100px', margin: '0 auto', padding: '80px 48px', width: '100%' }}>
              <div style={{ maxWidth: '680px' }}>
                <div className="fade-up" style={{ animationDelay: '0.1s' }}>
                  <span className="section-label" style={{ color: 'var(--um-orange)', fontSize: '12px' }}>
                    University of Miami · Alumni Network
                  </span>
                </div>

                <h1 className="fade-up" style={{
                  fontSize: 'clamp(48px, 6vw, 76px)',
                  fontWeight: '700',
                  color: 'white',
                  lineHeight: '1.05',
                  marginTop: '20px',
                  marginBottom: '24px',
                  animationDelay: '0.2s'
                }}>
                  Your Next<br />
                  <span style={{ color: 'var(--um-orange)' }}>Career Move</span><br />
                  Starts Here.
                </h1>

                <p className="fade-up" style={{
                  fontSize: '18px',
                  color: 'rgba(255,255,255,0.78)',
                  lineHeight: '1.7',
                  marginBottom: '40px',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: '300',
                  animationDelay: '0.35s'
                }}>
                  300,000+ Canes alumni have walked the path you're on.
                  Our AI finds the exact ones who can open the right doors for you —
                  by industry, career goal, and lived experience.
                </p>

                <div className="fade-up" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', animationDelay: '0.45s' }}>
                  <button className="btn-primary" onClick={() => setStep('form')} style={{
                    fontSize: '13px', padding: '16px 36px',
                    display: 'flex', alignItems: 'center', gap: '10px',
                    background: 'var(--um-orange)'
                  }}>
                    Find My Matches <ArrowRight size={15} />
                  </button>
                  <button className="btn-ghost" onClick={() => setStep('form')}>
                    Learn How It Works
                  </button>
                </div>

                {/* Stats row */}
                <div className="fade-up" style={{
                  display: 'flex', gap: '40px', marginTop: '64px',
                  paddingTop: '40px',
                  borderTop: '1px solid rgba(255,255,255,0.12)',
                  animationDelay: '0.55s',
                  flexWrap: 'wrap'
                }}>
                  {[
                    { n: '300K+', label: 'Alumni Worldwide' },
                    { n: 'AI-Matched', label: 'By Semantic Relevance' },
                    { n: '160+', label: 'Countries Represented' },
                  ].map(({ n, label }) => (
                    <div key={label}>
                      <div style={{ fontSize: '26px', fontFamily: 'Cormorant Garamond, serif', fontWeight: '700', color: 'white' }}>{n}</div>
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontFamily: 'Outfit, sans-serif', letterSpacing: '0.06em', marginTop: '4px' }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* How it works strip */}
          <div style={{ background: 'white', borderBottom: '1px solid var(--um-border)' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '72px 48px' }}>
              <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                <span className="section-label">How It Works</span>
                <h2 style={{ fontSize: '40px', fontWeight: '700', color: 'var(--um-green)', marginTop: '12px', lineHeight: '1.1' }}>
                  Smarter Than a Directory.<br />More Personal Than LinkedIn.
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2px', background: 'var(--um-border)' }}>
                {[
                  {
                    icon: <Search size={22} />,
                    step: '01',
                    title: 'Tell Us Who You Are',
                    desc: 'Share your major, goals, and the industries you\'re drawn to. The more context you give, the sharper your matches.'
                  },
                  {
                    icon: <Sparkles size={22} />,
                    step: '02',
                    title: 'AI Does the Work',
                    desc: 'Our RAG engine converts your profile into a semantic vector and searches 300,000+ alumni profiles for the highest relevance.'
                  },
                  {
                    icon: <Network size={22} />,
                    step: '03',
                    title: 'Connect With Confidence',
                    desc: 'Every match comes with a personalized AI explanation of why they\'re right for you. No cold emails into the void.'
                  }
                ].map(({ icon, step: s, title, desc }) => (
                  <div key={s} style={{ background: 'white', padding: '48px 40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                      <div style={{ color: 'var(--um-orange)' }}>{icon}</div>
                      <span style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '0.12em', color: '#9CA3AF', textTransform: 'uppercase' }}>{s}</span>
                    </div>
                    <h3 style={{ fontSize: '22px', fontWeight: '600', marginBottom: '12px', color: 'var(--um-green)', lineHeight: '1.2' }}>{title}</h3>
                    <p style={{ color: 'var(--um-gray)', fontSize: '15px', lineHeight: '1.7', fontFamily: 'Outfit, sans-serif' }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Social proof / CTA section */}
          <div style={{
            background: 'var(--um-green)',
            padding: '80px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute', top: '-100px', right: '-100px',
              width: '400px', height: '400px', borderRadius: '50%',
              background: 'rgba(244,115,33,0.06)', pointerEvents: 'none'
            }} />
            <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
              <span className="section-label" style={{ color: 'var(--um-orange)' }}>Ready to Connect?</span>
              <h2 style={{ fontSize: '44px', fontWeight: '700', color: 'white', marginTop: '16px', marginBottom: '20px', lineHeight: '1.1' }}>
                The Right Cane Is<br />Waiting for You.
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '17px', lineHeight: '1.7', marginBottom: '40px', fontFamily: 'Outfit, sans-serif', fontWeight: '300' }}>
                From Google to Goldman Sachs, UM alumni are everywhere.
                Let AI surface the ones that matter most to your specific path.
              </p>
              <button className="btn-primary" onClick={() => setStep('form')} style={{
                background: 'var(--um-orange)', fontSize: '13px',
                padding: '16px 40px', display: 'inline-flex', alignItems: 'center', gap: '10px'
              }}>
                Get Started — It's Free <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Footer */}
          <div style={{ background: 'var(--um-green-dark)', padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <UMLogo size={24} />
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', fontFamily: 'Outfit, sans-serif' }}>© 2025 CaneConnect AI · University of Miami</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', fontFamily: 'Outfit, sans-serif' }}>Coral Gables, FL 33124</span>
          </div>
        </div>
      )}

      {/* ===== FORM ===== */}
      {step === 'form' && (
        <div style={{ maxWidth: '760px', margin: '0 auto', padding: '64px 32px' }}>
          {/* Header */}
          <div style={{ marginBottom: '48px' }}>
            <span className="section-label">Step 1 of 1</span>
            <h2 style={{ fontSize: '44px', fontWeight: '700', color: 'var(--um-green)', marginTop: '12px', lineHeight: '1.1' }}>
              Build Your Profile
            </h2>
            <p style={{ color: 'var(--um-gray)', fontSize: '16px', marginTop: '12px', lineHeight: '1.6', fontFamily: 'Outfit, sans-serif' }}>
              The more specific you are, the more precisely we can match you. Be honest about where you are and where you want to go.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Name + Major */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '8px' }}>Full Name *</label>
                <input className="input-field" placeholder="e.g. Amare Cole" value={profile.name}
                  onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '8px' }}>Major / Field *</label>
                <input className="input-field" placeholder="e.g. Computer Science — Data Science" value={profile.major}
                  onChange={e => setProfile(p => ({ ...p, major: e.target.value }))} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '8px' }}>Expected Graduation</label>
                <input className="input-field" placeholder="e.g. 2028" value={profile.graduation_year}
                  onChange={e => setProfile(p => ({ ...p, graduation_year: e.target.value }))} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '8px' }}>Location Preference</label>
                <input className="input-field" placeholder="e.g. Miami, FL · Remote · Open" value={profile.location_preference}
                  onChange={e => setProfile(p => ({ ...p, location_preference: e.target.value }))} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '8px' }}>Career Goals *</label>
              <textarea className="input-field" rows={4}
                placeholder="Be specific. Where do you want to be in 5 years? What kind of company, role, or impact are you chasing? The more detail, the better your matches..."
                value={profile.career_goals}
                onChange={e => setProfile(p => ({ ...p, career_goals: e.target.value }))}
                style={{ resize: 'vertical' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '8px' }}>About You</label>
              <textarea className="input-field" rows={2}
                placeholder="Your background, projects, what makes you different from every other student in your major..."
                value={profile.bio}
                onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                style={{ resize: 'vertical' }} />
            </div>

            {/* Industries */}
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '4px' }}>
                Industries of Interest *
              </label>
              <p style={{ fontSize: '13px', color: 'var(--um-gray)', marginBottom: '14px' }}>Select all that apply</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {INDUSTRIES.map(ind => (
                  <button key={ind} onClick={() => toggleItem('industries_of_interest', ind)} style={{
                    padding: '9px 18px',
                    borderRadius: '3px',
                    fontSize: '13px', fontWeight: '500',
                    cursor: 'pointer',
                    border: '1.5px solid',
                    transition: 'all 0.15s ease',
                    fontFamily: 'Outfit, sans-serif',
                    background: profile.industries_of_interest.includes(ind) ? 'var(--um-green)' : 'white',
                    borderColor: profile.industries_of_interest.includes(ind) ? 'var(--um-green)' : '#D1D9D5',
                    color: profile.industries_of_interest.includes(ind) ? 'white' : '#4B5563'
                  }}>{ind}</button>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#374151', marginBottom: '4px' }}>Your Skills</label>
              <p style={{ fontSize: '13px', color: 'var(--um-gray)', marginBottom: '14px' }}>Select all that apply</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {SKILLS.map(skill => (
                  <button key={skill} onClick={() => toggleItem('skills', skill)} style={{
                    padding: '9px 18px',
                    borderRadius: '3px',
                    fontSize: '13px', fontWeight: '500',
                    cursor: 'pointer',
                    border: '1.5px solid',
                    transition: 'all 0.15s ease',
                    fontFamily: 'Outfit, sans-serif',
                    background: profile.skills.includes(skill) ? 'rgba(244,115,33,0.1)' : 'white',
                    borderColor: profile.skills.includes(skill) ? 'var(--um-orange)' : '#D1D9D5',
                    color: profile.skills.includes(skill) ? '#c45d18' : '#4B5563'
                  }}>{skill}</button>
                ))}
              </div>
            </div>

            {error && (
              <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '4px', padding: '14px 18px', color: '#DC2626', fontSize: '14px', fontFamily: 'Outfit, sans-serif' }}>
                {error}
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingTop: '8px' }}>
              <button className="btn-primary" onClick={handleMatch} disabled={!isFormValid}
                style={{ flex: 1, fontSize: '13px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: isFormValid ? 'var(--um-green)' : undefined }}>
                <Sparkles size={16} />
                Find My Alumni Matches
              </button>
              <button onClick={() => setStep('hero')} style={{
                background: 'none', border: '1.5px solid #D1D9D5', color: 'var(--um-gray)',
                padding: '16px 24px', borderRadius: '4px', cursor: 'pointer',
                fontSize: '13px', fontFamily: 'Outfit, sans-serif'
              }}>Back</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== LOADING ===== */}
      {step === 'loading' && (
        <div style={{ maxWidth: '560px', margin: '0 auto', padding: '120px 32px', textAlign: 'center' }}>
          <div style={{
            width: '56px', height: '56px',
            border: '2.5px solid var(--um-border)',
            borderTopColor: 'var(--um-green)',
            borderRadius: '50%',
            margin: '0 auto 40px',
            animation: 'spin 0.9s linear infinite'
          }} />
          <span className="section-label" style={{ color: 'var(--um-orange)' }}>Matching in Progress</span>
          <h2 style={{ fontSize: '36px', fontWeight: '700', color: 'var(--um-green)', marginTop: '16px', marginBottom: '16px', lineHeight: '1.1' }}>
            Searching the Canes Network
          </h2>
          <p style={{ color: 'var(--um-gray)', fontSize: '16px', lineHeight: '1.7', fontFamily: 'Outfit, sans-serif', fontWeight: '300' }}>
            Our AI is embedding your profile and running semantic similarity across alumni. Claude is writing personalized match explanations for your top results.
          </p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '40px', flexWrap: 'wrap' }}>
            {['Embedding your profile', 'Scanning alumni', 'Ranking matches', 'Writing explanations'].map((label, i) => (
              <div key={label} style={{
                fontSize: '12px', color: 'var(--um-gray)',
                background: 'white', padding: '6px 14px',
                borderRadius: '2px', border: '1px solid var(--um-border)',
                fontFamily: 'Outfit, sans-serif',
                animation: `fadeUp 0.4s ease ${i * 0.15}s both`
              }}>{label}</div>
            ))}
          </div>
        </div>
      )}

      {/* ===== RESULTS ===== */}
      {step === 'results' && (
        <div style={{ maxWidth: '920px', margin: '0 auto', padding: '64px 32px' }}>
          {/* Results header */}
          <div style={{ marginBottom: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <span className="section-label">Your Results</span>
              <h2 style={{ fontSize: '44px', fontWeight: '700', color: 'var(--um-green)', marginTop: '10px', lineHeight: '1.05' }}>
                {matches.length} Matches Found,<br />{profile.name.split(' ')[0]}.
              </h2>
              <p style={{ color: 'var(--um-gray)', fontSize: '15px', marginTop: '12px', fontFamily: 'Outfit, sans-serif' }}>
                Ranked by AI-calculated relevance to your specific goals and background.
              </p>
            </div>
            <button onClick={() => setStep('form')} style={{
              background: 'white', color: 'var(--um-green)',
              border: '1.5px solid var(--um-border)',
              padding: '12px 22px', borderRadius: '4px',
              cursor: 'pointer', fontSize: '12px',
              fontWeight: '700', letterSpacing: '0.06em',
              textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
              whiteSpace: 'nowrap', boxShadow: 'var(--shadow-sm)'
            }}>Refine Search</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {matches.map((alumni, idx) => (
              <div key={alumni.id} className="card fade-up" style={{ padding: '32px', animationDelay: `${idx * 0.06}s` }}>
                {/* Top row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* Avatar */}
                    <div style={{
                      width: '52px', height: '52px', borderRadius: '50%',
                      background: idx === 0 ? 'var(--um-orange)' : 'var(--um-green)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '22px', fontWeight: '700', flexShrink: 0
                    }}>
                      {alumni.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <h3 style={{ fontSize: '22px', fontWeight: '600', color: 'var(--um-text)', lineHeight: '1' }}>{alumni.name}</h3>
                        <span style={{
                          fontSize: '10px', fontWeight: '700', letterSpacing: '0.1em',
                          textTransform: 'uppercase', padding: '3px 10px', borderRadius: '2px',
                          background: idx === 0 ? 'var(--um-orange)' : 'rgba(0,80,48,0.08)',
                          color: idx === 0 ? 'white' : 'var(--um-green)',
                          fontFamily: 'Outfit, sans-serif'
                        }}>
                          {idx === 0 ? '★ Top Match' : `#${idx + 1}`}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Building2 size={12} style={{ color: 'var(--um-gray)' }} />
                        <span style={{ fontSize: '14px', color: 'var(--um-gray)', fontFamily: 'Outfit, sans-serif' }}>
                          {alumni.role} · <strong style={{ color: '#374151' }}>{alumni.company}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
                    <div style={{ fontSize: '22px', fontFamily: 'Cormorant Garamond, serif', fontWeight: '700', color: 'var(--um-green)' }}>
                      {Math.round(alumni.similarity * 100)}%
                    </div>
                    <div style={{ width: '80px', height: '3px', background: 'var(--um-border)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.round(alumni.similarity * 100)}%`, background: idx === 0 ? 'var(--um-orange)' : 'var(--um-green)', borderRadius: '2px' }} />
                    </div>
                    <span style={{ fontSize: '10px', color: '#9CA3AF', fontFamily: 'Outfit, sans-serif', letterSpacing: '0.06em' }}>MATCH SCORE</span>
                  </div>
                </div>

                {/* Meta row */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'var(--um-gray)', fontFamily: 'Outfit, sans-serif' }}>
                    <MapPin size={11} /> {alumni.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'var(--um-gray)', fontFamily: 'Outfit, sans-serif' }}>
                    <GraduationCap size={11} /> Class of {alumni.graduation_year} · {alumni.degree}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'var(--um-gray)', fontFamily: 'Outfit, sans-serif' }}>
                    <Award size={11} /> {alumni.industry}
                  </div>
                </div>

                {/* AI explanation */}
                {alumni.match_explanation && (
                  <div style={{
                    background: 'rgba(0,80,48,0.03)',
                    border: '1px solid rgba(0,80,48,0.1)',
                    borderLeft: '3px solid var(--um-green)',
                    borderRadius: '0 4px 4px 0',
                    padding: '16px 20px',
                    marginBottom: '18px'
                  }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <Sparkles size={13} style={{ color: 'var(--um-green)', marginTop: '3px', flexShrink: 0 }} />
                      <p style={{ fontSize: '14px', color: '#2d5a3d', lineHeight: '1.7', margin: 0, fontFamily: 'Outfit, sans-serif' }}>
                        {alumni.match_explanation}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bio */}
                <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.7', marginBottom: '16px', fontFamily: 'Outfit, sans-serif' }}>
                  {alumni.bio}
                </p>

                {/* Skills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {alumni.skills?.slice(0, 5).map(skill => (
                    <span key={skill} className="tag" style={{ fontSize: '11px' }}>{skill}</span>
                  ))}
                </div>

                {/* Bottom row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--um-border)' }}>
                  {alumni.career_advice && (
                    <p style={{ fontSize: '13px', color: 'var(--um-gray)', fontStyle: 'italic', borderLeft: '2px solid var(--um-orange)', paddingLeft: '12px', maxWidth: '70%', lineHeight: '1.5', fontFamily: 'Outfit, sans-serif' }}>
                      "{alumni.career_advice}"
                    </p>
                  )}
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '7px',
                    background: 'var(--um-green)', color: 'white',
                    padding: '10px 20px', borderRadius: '3px',
                    fontSize: '12px', fontWeight: '700', border: 'none',
                    cursor: 'pointer', letterSpacing: '0.06em',
                    textTransform: 'uppercase', fontFamily: 'Outfit, sans-serif',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease'
                  }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--um-green-dark)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'var(--um-green)')}
                  >
                    <ExternalLink size={12} />
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div style={{
            marginTop: '48px',
            background: 'var(--um-green)',
            borderRadius: '8px',
            padding: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '32px',
            flexWrap: 'wrap'
          }}>
            <div>
              <h3 style={{ fontSize: '28px', fontWeight: '700', color: 'white', marginBottom: '8px', lineHeight: '1.1' }}>
                Not Finding the Right Fit?
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', fontFamily: 'Outfit, sans-serif', fontWeight: '300' }}>
                Add more detail to your career goals for sharper results.
              </p>
            </div>
            <button className="btn-primary" onClick={() => setStep('form')}
              style={{ background: 'var(--um-orange)', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap' }}>
              Refine My Profile <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
