import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './Topic.css'

const Topic = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  // Sample topic data
  const topicData = {
    1: {
      title: 'Acute Myocardial Infarction',
      category: 'Cardiology',
      lastUpdated: '2024-01-15',
      overview: 'Acute myocardial infarction (AMI), commonly known as a heart attack, is a life-threatening condition characterized by acute myocardial ischemia resulting from atherosclerotic plaque rupture and subsequent thrombosis.',
      definition: 'AMI is defined as myocardial cell death due to prolonged ischemia. It is classified into STEMI (ST-elevation MI) and NSTEMI (non-ST-elevation MI) based on ECG findings.',
      epidemiology: {
        incidence: 'Approximately 550,000 new cases and 200,000 recurrent cases annually in the US',
        mortality: '10-15% in-hospital mortality for STEMI',
        riskFactors: ['Hypertension', 'Dyslipidemia', 'Diabetes', 'Smoking', 'Family history', 'Obesity', 'Sedentary lifestyle']
      },
      clinicalPresentation: {
        symptoms: ['Chest pain or discomfort', 'Shortness of breath', 'Nausea/vomiting', 'Diaphoresis', 'Radiation to arm, jaw, or back'],
        signs: ['Tachycardia or bradycardia', 'Hypertension or hypotension', 'S3 or S4 heart sounds', 'New murmurs', 'Signs of heart failure']
      },
      diagnosis: {
        ecg: 'ST-segment elevation (STEMI) or depression (NSTEMI), T-wave inversion, pathological Q waves',
        biomarkers: 'Troponin I or T elevation (gold standard), CK-MB',
        imaging: 'Echocardiography for wall motion abnormalities, coronary angiography for definitive diagnosis'
      },
      treatment: {
        immediate: ['Aspirin 162-325mg', 'Nitroglycerin', 'Morphine for pain', 'Oxygen if hypoxic', 'Beta-blockers', 'ACE inhibitors'],
        reperfusion: ['PCI (primary treatment for STEMI)', 'Thrombolysis if PCI unavailable within 120 minutes', 'CABG for specific cases'],
        longTerm: ['Dual antiplatelet therapy', 'Statins', 'Beta-blockers', 'ACE inhibitors/ARBs', 'Lifestyle modifications', 'Cardiac rehabilitation']
      },
      complications: ['Arrhythmias', 'Heart failure', 'Cardiogenic shock', 'Mechanical complications', 'Pericarditis', 'Ventricular aneurysm']
    }
  }

  const topic = topicData[id] || topicData[1]

  return (
    <div className="topic-page">
      <div className="topic-container">
        <div className="topic-breadcrumb">
          <span onClick={() => navigate('/library')} className="breadcrumb-link">Library</span>
          <span className="breadcrumb-separator">/</span>
          <span onClick={() => navigate(`/library?category=${topic.category.toLowerCase()}`)} className="breadcrumb-link">{topic.category}</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{topic.title}</span>
        </div>

        <header className="topic-header">
          <div className="topic-header-content">
            <h1 className="topic-main-title">{topic.title}</h1>
            <div className="topic-meta">
              <span className="topic-badge">{topic.category}</span>
              <span className="topic-updated">Last updated: {topic.lastUpdated}</span>
            </div>
          </div>
          <div className="topic-actions">
            <button className="action-btn">
              <span>📌</span> Save
            </button>
            <button className="action-btn">
              <span>🔖</span> Bookmark
            </button>
            <button className="action-btn">
              <span>📤</span> Share
            </button>
          </div>
        </header>

        <div className="topic-tabs">
          <button 
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab ${activeTab === 'diagnosis' ? 'active' : ''}`}
            onClick={() => setActiveTab('diagnosis')}
          >
            Diagnosis
          </button>
          <button 
            className={`tab ${activeTab === 'treatment' ? 'active' : ''}`}
            onClick={() => setActiveTab('treatment')}
          >
            Treatment
          </button>
          <button 
            className={`tab ${activeTab === 'clinical' ? 'active' : ''}`}
            onClick={() => setActiveTab('clinical')}
          >
            Clinical Features
          </button>
        </div>

        <div className="topic-content">
          {activeTab === 'overview' && (
            <div className="content-section">
              <div className="info-box info-box-primary">
                <h2>Definition</h2>
                <p>{topic.definition}</p>
              </div>

              <div className="content-block">
                <h2>Overview</h2>
                <p>{topic.overview}</p>
              </div>

              <div className="content-block">
                <h2>Epidemiology</h2>
                <div className="stat-grid">
                  <div className="stat-card">
                    <div className="stat-label">Incidence</div>
                    <div className="stat-value">{topic.epidemiology.incidence}</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Mortality</div>
                    <div className="stat-value">{topic.epidemiology.mortality}</div>
                  </div>
                </div>
                <h3>Risk Factors</h3>
                <ul className="bullet-list">
                  {topic.epidemiology.riskFactors.map((factor, index) => (
                    <li key={index}>{factor}</li>
                  ))}
                </ul>
              </div>

              <div className="info-box info-box-warning">
                <h3>⚠️ Clinical Pearls</h3>
                <ul>
                  <li>Time is muscle - early reperfusion therapy is crucial</li>
                  <li>Atypical presentations common in elderly, diabetics, and women</li>
                  <li>Always obtain serial ECGs and troponins if initial tests negative</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'diagnosis' && (
            <div className="content-section">
              <div className="content-block">
                <h2>Diagnostic Criteria</h2>
                
                <h3>Electrocardiogram (ECG)</h3>
                <p className="highlight-text">{topic.diagnosis.ecg}</p>
                
                <h3>Cardiac Biomarkers</h3>
                <p className="highlight-text">{topic.diagnosis.biomarkers}</p>
                
                <h3>Imaging Studies</h3>
                <p className="highlight-text">{topic.diagnosis.imaging}</p>
              </div>

              <div className="info-box info-box-info">
                <h3>💡 Diagnostic Algorithm</h3>
                <ol>
                  <li>Obtain 12-lead ECG within 10 minutes of presentation</li>
                  <li>Draw cardiac biomarkers (troponin)</li>
                  <li>Assess for STEMI vs NSTEMI</li>
                  <li>Risk stratification using clinical scores (TIMI, GRACE)</li>
                  <li>Determine need for urgent reperfusion therapy</li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'treatment' && (
            <div className="content-section">
              <div className="content-block">
                <h2>Immediate Management</h2>
                <ul className="bullet-list">
                  {topic.treatment.immediate.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="content-block">
                <h2>Reperfusion Therapy</h2>
                <ul className="bullet-list">
                  {topic.treatment.reperfusion.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="content-block">
                <h2>Long-term Management</h2>
                <ul className="bullet-list">
                  {topic.treatment.longTerm.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="info-box info-box-success">
                <h3>✅ Treatment Goals</h3>
                <ul>
                  <li>Door-to-balloon time &lt; 90 minutes for STEMI</li>
                  <li>Door-to-needle time &lt; 30 minutes for thrombolysis</li>
                  <li>Achieve dual antiplatelet therapy within first hour</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'clinical' && (
            <div className="content-section">
              <div className="content-block">
                <h2>Clinical Presentation</h2>
                
                <h3>Symptoms</h3>
                <ul className="bullet-list">
                  {topic.clinicalPresentation.symptoms.map((symptom, index) => (
                    <li key={index}>{symptom}</li>
                  ))}
                </ul>
                
                <h3>Physical Examination Findings</h3>
                <ul className="bullet-list">
                  {topic.clinicalPresentation.signs.map((sign, index) => (
                    <li key={index}>{sign}</li>
                  ))}
                </ul>
              </div>

              <div className="content-block">
                <h2>Complications</h2>
                <ul className="bullet-list">
                  {topic.complications.map((complication, index) => (
                    <li key={index}>{complication}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="related-topics">
          <h2>Related Topics</h2>
          <div className="related-grid">
            <div className="related-card" onClick={() => navigate('/topic/2')}>
              <h3>Unstable Angina</h3>
              <p>Acute coronary syndrome without myocardial necrosis</p>
            </div>
            <div className="related-card" onClick={() => navigate('/topic/3')}>
              <h3>Heart Failure</h3>
              <p>Chronic condition with reduced cardiac output</p>
            </div>
            <div className="related-card" onClick={() => navigate('/topic/4')}>
              <h3>Cardiac Arrhythmias</h3>
              <p>Abnormal heart rhythms and conduction disorders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Topic
