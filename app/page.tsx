export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <main style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
          StudyForge AI Monetization Engine
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#666', marginBottom: '2rem' }}>
          Built with AI Studio - The fastest path from prompt to production with Gemini.
        </p>
        <div style={{ 
          padding: '1.5rem', 
          backgroundColor: '#f5f5f5', 
          borderRadius: '8px',
          marginTop: '2rem'
        }}>
          <p style={{ fontSize: '1rem', color: '#333' }}>
            🚀 Vercel Web Analytics is now configured and ready to track your visitors!
          </p>
        </div>
      </main>
    </div>
  );
}
