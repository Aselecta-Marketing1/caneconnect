'use client'

import { useState } from 'react'
import { ExternalLink, MapPin, Building2, GraduationCap, Sparkles, ArrowRight, Users, Zap, Search } from 'lucide-react'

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

export default function Home() {
  const [step, setStep] = useState<'hero' | 'form' | 'loading' | 'results'>('hero')
  const [matches, setMatches] = useState<AlumniMatch[]>([])
  const [error, setError] = useState('')
  const [profile, setProfile] = useState<StudentProfile>({
    name: '',
    major: '',
    graduation_year: '',
    career_goals: '',
    industries_of_interest: [],
    skills: [],
    location_preference: '',
    bio: ''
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
      setError(err.message || 'Something went wrong')
      setStep('form')
    }
  }

  const isFormValid = profile.name && profile.major && profile.career_goals && profile.industries_of_interest.length > 0

  return (
    <div style={{ minHeight: '100vh', background: 'var(--um-cream)' }}>
      {/* Nav */}
      <nav style={{
        background: 'var(--um-green)',
        padding: '0 40px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 20px rgba(0,0,0,0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'var(--um-orange)',
            borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Playfair Display, serif',
            fontWeight: '700',
            color: 'white',
            fontSize: '16px'
          }}>U</div>
          <span style={{ color: 'white', fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: '600' }}>
            CaneConnect <span style={{ color: 'var(--um-orange)', fontSize: '12px', fontWeight: '500', fontFamily: 'DM Sans, sans-serif' }}>AI</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {step === 'results' && (
            <button
              onClick={() => setStep('form')}
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: 'none', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}
            >
              ← New Search
            </button>
          )}
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>
            University of Miami
          </div>
        </div>
      </nav>

      {/* Hero */}
      {step === 'hero' && (
        <div>
          {/* Hero Section */}
          <div style={{
            background: `linear-gradient(135deg, var(--um-green-dark) 0%, var(--um-green) 60%, #00703C 100%)`,
            padding: '100px 40px 80px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative elements */}
            <div style={{
              position: 'absolute', top: '-60px', right: '-60px',
              width: '300px', height: '300px',
              borderRadius: '50%',
              background: 'rgba(244,115,33,0.08)',
              pointerEvents: 'none'
            }} />
            <div style={{
              position: 'absolute', bottom: '-40px', left: '-40px',
              width: '200px', height: '200px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.04)',
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(244,115,33,0.2)',
                color: '#F9A96B',
                padding: '6px 16px',
                borderRadius: '100px',
                fontSize: '13px',
                fontWeight: '600',
                marginBottom: '24px',
                border: '1px solid rgba(244,115,33,0.3)'
              }}>
                <Sparkles size={14} />
                Powered by AI
              </div>

              <h1 style={{
                fontSize: 'clamp(36px, 5vw, 56px)',
                fontWeight: '700',
                color: 'white',
                lineHeight: '1.1',
                marginBottom: '20px'
              }}>
                Find Your Perfect<br />
                <span style={{ color: 'var(--um-orange)' }}>Canes Connection</span>
              </h1>

              <p style={{
                fontSize: '18px',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: '1.6',
                marginBottom: '40px',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: '300'
              }}>
                AI-powered matching connects you with the right UM alumni based on your goals,
                industry interests, and career path. No cold emails. No guesswork.
              </p>

              <button className="btn-primary" onClick={() => setStep('form')} style={{
                fontSize: '17px',
                padding: '16px 40px',
                background: 'var(--um-orange)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                borderRadius: '10px'
              }}>
                Get My Matches <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Stats bar */}
          <div style={{
            background: 'white',
            borderBottom: '1px solid var(--um-border)',
            padding: '20px 40px',
            display: 'flex',
            justifyContent: 'center',
            gap: '60px',
            flexWrap: 'wrap'
          }}>
            {[
              { icon: <Users size={20} />, stat: '300,000+', label: 'UM Alumni' },
              { icon: <Zap size={20} />, stat: 'AI-Powered', label: 'Smart Matching' },
              { icon: <Search size={20} />, stat: 'Personalized', label: 'For Every Student' }
            ].map(({ icon, stat, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ color: 'var(--um-green)' }}>{icon}</div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '17px', color: 'var(--um-green)' }}>{stat}</div>
                  <div style={{ fontSize: '13px', color: 'var(--um-gray)' }}>{label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* How it works */}
          <div style={{ maxWidth: '900px', margin: '80px auto', padding: '0 40px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '32px', color: 'var(--um-green)', marginBottom: '12px' }}>How It Works</h2>
            <p style={{ color: 'var(--um-gray)', marginBottom: '50px', fontSize: '16px' }}>Three steps to your ideal mentorship connection</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
              {[
                { step: '01', title: 'Build Your Profile', desc: 'Tell us your major, goals, industries of interest, and what you want from a mentor.' },
                { step: '02', title: 'AI Finds Matches', desc: 'Our RAG engine embeds your profile and finds alumni with the highest semantic similarity.' },
                { step: '03', title: 'Connect & Grow', desc: 'Review AI-generated match explanations and reach out to alumni who fit your path.' }
              ].map(({ step: s, title, desc }) => (
                <div key={s} className="card" style={{ padding: '32px 24px', textAlign: 'left' }}>
                  <div style={{
                    fontSize: '42px',
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: '700',
                    color: 'rgba(0,80,48,0.1)',
                    lineHeight: '1',
                    marginBottom: '12px'
                  }}>{s}</div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#1a1a1a' }}>{title}</h3>
                  <p style={{ color: 'var(--um-gray)', fontSize: '14px', lineHeight: '1.6' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Form */}
      {step === 'form' && (
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '60px 24px' }}>
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '32px', color: 'var(--um-green)', marginBottom: '8px' }}>
              Your Profile
            </h2>
            <p style={{ color: 'var(--um-gray)', fontSize: '16px' }}>
              The more detail you give, the better your matches will be.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Name + Major */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '8px' }}>
                  Full Name *
                </label>
                <input
                  className="input-field"
                  placeholder="e.g. Amare Cole"
                  value={profile.name}
                  onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '8px' }}>
                  Major *
                </label>
                <input
                  className="input-field"
                  placeholder="e.g. Computer Science - Data Science"
                  value={profile.major}
                  onChange={e => setProfile(p => ({ ...p, major: e.target.value }))}
                />
              </div>
            </div>

            {/* Graduation Year + Location */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '8px' }}>
                  Expected Graduation
                </label>
                <input
                  className="input-field"
                  placeholder="e.g. 2028"
                  value={profile.graduation_year}
                  onChange={e => setProfile(p => ({ ...p, graduation_year: e.target.value }))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '8px' }}>
                  Location Preference
                </label>
                <input
                  className="input-field"
                  placeholder="e.g. Miami, FL or Open to anywhere"
                  value={profile.location_preference}
                  onChange={e => setProfile(p => ({ ...p, location_preference: e.target.value }))}
                />
              </div>
            </div>

            {/* Career Goals */}
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '8px' }}>
                Career Goals *
              </label>
              <textarea
                className="input-field"
                placeholder="Describe what you want to do after graduation. Be specific — e.g. 'I want to build AI products at a tech company or start my own AI agency...'"
                rows={3}
                value={profile.career_goals}
                onChange={e => setProfile(p => ({ ...p, career_goals: e.target.value }))}
                style={{ resize: 'vertical' }}
              />
            </div>

            {/* Bio */}
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '8px' }}>
                About You
              </label>
              <textarea
                className="input-field"
                placeholder="Tell us about yourself — your background, projects, what makes you unique..."
                rows={2}
                value={profile.bio}
                onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                style={{ resize: 'vertical' }}
              />
            </div>

            {/* Industries */}
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '12px' }}>
                Industries of Interest * <span style={{ color: 'var(--um-gray)', fontWeight: '400' }}>Select all that apply</span>
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {INDUSTRIES.map(ind => (
                  <button
                    key={ind}
                    onClick={() => toggleItem('industries_of_interest', ind)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '100px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      border: '1.5px solid',
                      transition: 'all 0.15s ease',
                      background: profile.industries_of_interest.includes(ind) ? 'var(--um-green)' : 'white',
                      borderColor: profile.industries_of_interest.includes(ind) ? 'var(--um-green)' : 'var(--um-border)',
                      color: profile.industries_of_interest.includes(ind) ? 'white' : '#555'
                    }}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#1a1a1a', marginBottom: '12px' }}>
                Your Skills <span style={{ color: 'var(--um-gray)', fontWeight: '400' }}>Select all that apply</span>
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {SKILLS.map(skill => (
                  <button
                    key={skill}
                    onClick={() => toggleItem('skills', skill)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '100px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      border: '1.5px solid',
                      transition: 'all 0.15s ease',
                      background: profile.skills.includes(skill) ? 'rgba(244,115,33,0.1)' : 'white',
                      borderColor: profile.skills.includes(skill) ? 'var(--um-orange)' : 'var(--um-border)',
                      color: profile.skills.includes(skill) ? '#c45d18' : '#555'
                    }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div style={{
                background: '#FEF2F2', border: '1px solid #FECACA',
                borderRadius: '8px', padding: '12px 16px',
                color: '#DC2626', fontSize: '14px'
              }}>
                {error}
              </div>
            )}

            <button
              className="btn-primary"
              onClick={handleMatch}
              disabled={!isFormValid}
              style={{ fontSize: '16px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
            >
              <Sparkles size={18} />
              Find My Matches
            </button>
          </div>
        </div>
      )}

      {/* Loading */}
      {step === 'loading' && (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '120px 24px', textAlign: 'center' }}>
          <div style={{
            width: '64px', height: '64px',
            borderRadius: '50%',
            border: '3px solid var(--um-border)',
            borderTopColor: 'var(--um-green)',
            margin: '0 auto 32px',
            animation: 'spin 0.8s linear infinite'
          }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <h2 style={{ fontSize: '26px', color: 'var(--um-green)', marginBottom: '12px' }}>
            Finding Your Matches
          </h2>
          <p style={{ color: 'var(--um-gray)', fontSize: '16px', lineHeight: '1.6' }}>
            Our AI is embedding your profile and searching across the UM alumni network
            to find the most relevant connections for your specific goals...
          </p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '32px' }}>
            {['Analyzing your profile', 'Searching alumni database', 'Generating explanations'].map((label, i) => (
              <div key={label} style={{
                fontSize: '12px', color: 'var(--um-gray)',
                background: 'white', padding: '6px 12px',
                borderRadius: '100px', border: '1px solid var(--um-border)',
                animation: `fadeInUp 0.4s ease ${i * 0.15}s both`
              }}>
                {label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {step === 'results' && (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 24px' }}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ fontSize: '32px', color: 'var(--um-green)', marginBottom: '8px' }}>
                  Your Matches, {profile.name.split(' ')[0]}
                </h2>
                <p style={{ color: 'var(--um-gray)', fontSize: '16px' }}>
                  {matches.length} alumni matched to your profile — ranked by relevance
                </p>
              </div>
              <button
                onClick={() => setStep('form')}
                style={{
                  background: 'white', color: 'var(--um-green)',
                  border: '1.5px solid var(--um-border)',
                  padding: '10px 20px', borderRadius: '8px',
                  cursor: 'pointer', fontSize: '14px', fontWeight: '600',
                  whiteSpace: 'nowrap'
                }}
              >
                Refine Search
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {matches.map((alumni, idx) => (
              <div
                key={alumni.id}
                className="card"
                style={{
                  padding: '28px',
                  animation: `fadeInUp 0.4s ease ${idx * 0.08}s both`
                }}
              >
                {/* Match score indicator */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  marginBottom: '16px'
                }}>
                  <div style={{
                    background: idx === 0 ? 'var(--um-orange)' : 'var(--um-green)',
                    color: 'white',
                    padding: '3px 10px',
                    borderRadius: '100px',
                    fontSize: '11px',
                    fontWeight: '700',
                    letterSpacing: '0.05em'
                  }}>
                    {idx === 0 ? '★ TOP MATCH' : `#${idx + 1} MATCH`}
                  </div>
                  <div style={{
                    height: '4px', flex: 1,
                    background: 'var(--um-border)',
                    borderRadius: '2px', overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.round(alumni.similarity * 100)}%`,
                      background: idx === 0
                        ? 'linear-gradient(90deg, var(--um-green), var(--um-orange))'
                        : 'var(--um-green)',
                      borderRadius: '2px'
                    }} />
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--um-gray)', minWidth: '40px' }}>
                    {Math.round(alumni.similarity * 100)}%
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'start' }}>
                  <div>
                    {/* Name & Role */}
                    <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>{alumni.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                      <Building2 size={14} style={{ color: 'var(--um-gray)' }} />
                      <span style={{ fontSize: '14px', color: 'var(--um-gray)' }}>
                        {alumni.role} · {alumni.company}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'var(--um-gray)' }}>
                        <MapPin size={12} />
                        {alumni.location}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'var(--um-gray)' }}>
                        <GraduationCap size={12} />
                        Class of {alumni.graduation_year} · {alumni.degree}
                      </div>
                    </div>

                    {/* AI Match Explanation */}
                    {alumni.match_explanation && (
                      <div style={{
                        background: 'rgba(0,80,48,0.04)',
                        border: '1px solid rgba(0,80,48,0.12)',
                        borderRadius: '10px',
                        padding: '14px 16px',
                        marginBottom: '16px'
                      }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                          <Sparkles size={14} style={{ color: 'var(--um-green)', marginTop: '2px', flexShrink: 0 }} />
                          <p style={{ fontSize: '14px', color: '#2d5a3d', lineHeight: '1.6', margin: 0 }}>
                            {alumni.match_explanation}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Bio */}
                    <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.6', marginBottom: '12px' }}>
                      {alumni.bio}
                    </p>

                    {/* Skills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                      {alumni.skills?.slice(0, 5).map(skill => (
                        <span key={skill} className="tag" style={{ fontSize: '12px' }}>{skill}</span>
                      ))}
                    </div>

                    {/* Career advice */}
                    {alumni.career_advice && (
                      <div style={{ fontSize: '13px', color: 'var(--um-gray)', fontStyle: 'italic', borderLeft: '2px solid var(--um-orange)', paddingLeft: '12px' }}>
                        "{alumni.career_advice}"
                      </div>
                    )}
                  </div>

                  {/* Right side CTA */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                    {alumni.linkedin_url && (
                      <a
                        href={alumni.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'flex', alignItems: 'center', gap: '6px',
                          background: '#0077B5', color: 'white',
                          padding: '8px 14px', borderRadius: '7px',
                          fontSize: '13px', fontWeight: '600',
                          textDecoration: 'none', whiteSpace: 'nowrap'
                        }}
                      >
                        <ExternalLink size={14} />
                        Connect
                      </a>
                    )}
                    <span style={{
                      fontSize: '11px', color: 'var(--um-gray)',
                      background: 'var(--um-cream)', padding: '4px 8px',
                      borderRadius: '4px', border: '1px solid var(--um-border)',
                      textAlign: 'center'
                    }}>
                      {alumni.industry}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer CTA */}
          <div style={{
            marginTop: '48px',
            textAlign: 'center',
            padding: '40px',
            background: 'var(--um-green)',
            borderRadius: '16px',
            color: 'white'
          }}>
            <h3 style={{ fontSize: '22px', marginBottom: '8px', color: 'white' }}>
              Not finding the right match?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '20px', fontSize: '14px' }}>
              Refine your profile with more detail to get better results.
            </p>
            <button
              className="btn-primary"
              onClick={() => setStep('form')}
              style={{ background: 'var(--um-orange)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              Refine My Profile <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
