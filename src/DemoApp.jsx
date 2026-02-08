import React, { useState, useEffect, createContext, useContext } from 'react';
import axios from 'axios';

// This is a comprehensive demo showcasing all features of the UPEBSA platform
// In production, this would be split into multiple component files

// ==========================================
// AUTHENTICATION CONTEXT
// ==========================================

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data } = await axios.get('/api/auth/me');
      setUser(data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data } = await axios.post('/api/auth/login', { email, password });
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    await axios.post('/api/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

// ==========================================
// MAIN NAVIGATION
// ==========================================

const Navbar = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.navContainer}>
        <div style={styles.logo}>
          <h1 style={styles.logoText}>UPEBSA</h1>
          <span style={styles.logoSubtext}>Editorial & Press</span>
        </div>
        
        <div style={styles.navLinks}>
          <a href="/" style={styles.navLink}>Home</a>
          <a href="/articles" style={styles.navLink}>Articles</a>
          <a href="/gallery" style={styles.navLink}>Gallery</a>
          <a href="/about" style={styles.navLink}>About</a>
          <a href="/contact" style={styles.navLink}>Contact</a>
          
          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <a href="/admin" style={{...styles.navLink, ...styles.dashboardLink}}>
                  Admin Dashboard
                </a>
              )}
              {user.role === 'WRITER' && (
                <a href="/writer" style={{...styles.navLink, ...styles.dashboardLink}}>
                  Writer Dashboard
                </a>
              )}
              <button onClick={logout} style={styles.logoutBtn}>
                Logout ({user.name})
              </button>
            </>
          ) : (
            <a href="/login" style={styles.loginBtn}>Login</a>
          )}
        </div>
      </div>
    </nav>
  );
};

// ==========================================
// HOME PAGE
// ==========================================

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const featuredRes = await axios.get('/api/articles?featured=true&limit=3');
      const latestRes = await axios.get('/api/articles?limit=6');
      setFeatured(featuredRes.data.articles);
      setLatest(latestRes.data.articles);
    } catch (error) {
      console.error('Error fetching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <h1 style={styles.heroTitle}>Welcome to UPEBSA</h1>
          <p style={styles.heroSubtitle}>
            Your trusted source for news, insights, and editorial excellence
          </p>
          <div style={styles.heroButtons}>
            <a href="/articles" style={styles.btnPrimary}>Browse Articles</a>
            <a href="/about" style={styles.btnSecondary}>Learn More</a>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featured.length > 0 && (
        <section style={styles.section}>
          <div style={styles.container}>
            <h2 style={styles.sectionTitle}>Featured Articles</h2>
            <div style={styles.articleGrid}>
              {featured.map(article => (
                <ArticleCard key={article._id} article={article} featured />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles */}
      <section style={{...styles.section, background: '#f7f7f5'}}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Latest Articles</h2>
          <div style={styles.articleGrid}>
            {latest.map(article => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={styles.cta}>
        <div style={styles.container}>
          <h2 style={styles.ctaTitle}>Stay Informed</h2>
          <p style={styles.ctaText}>
            Get the latest news and insights delivered to your inbox
          </p>
          <a href="/contact" style={styles.btnPrimary}>Contact Us</a>
        </div>
      </section>
    </div>
  );
};

// ==========================================
// ARTICLE CARD COMPONENT
// ==========================================

const ArticleCard = ({ article, featured }) => {
  const cardStyle = featured ? {...styles.card, ...styles.featuredCard} : styles.card;
  
  return (
    <div style={cardStyle}>
      {article.coverImage && (
        <img 
          src={article.coverImage} 
          alt={article.title}
          style={styles.cardImage}
        />
      )}
      <div style={styles.cardContent}>
        {article.category && (
          <span 
            style={{
              ...styles.badge,
              background: article.category.color || '#6366f1'
            }}
          >
            {article.category.name}
          </span>
        )}
        <h3 style={styles.cardTitle}>
          <a href={`/article/${article.slug}`} style={styles.cardLink}>
            {article.title}
          </a>
        </h3>
        <p style={styles.cardExcerpt}>{article.excerpt}</p>
        <div style={styles.cardMeta}>
          <span>{article.author?.name}</span>
          <span>•</span>
          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
          <span>•</span>
          <span>{article.views} views</span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// LOGIN PAGE
// ==========================================

const LoginPage = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password);
      // Redirect based on role
      if (user.role === 'ADMIN') {
        window.location.href = '/admin';
      } else {
        window.location.href = '/writer';
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.authPage}>
      <div style={styles.authCard}>
        <h2 style={styles.authTitle}>Login to UPEBSA</h2>
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
              placeholder="admin@upebsa.com"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            style={styles.btnSubmit}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={styles.authHint}>
          <p>Default Admin:</p>
          <p>Email: admin@upebsa.com</p>
          <p>Password: Admin@123456</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// ADMIN DASHBOARD
// ==========================================

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingArticles, setPendingArticles] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [analyticsRes, articlesRes] = await Promise.all([
        axios.get('/api/users/admin/analytics'),
        axios.get('/api/articles/admin/all?status=pending')
      ]);
      setStats(analyticsRes.data.analytics);
      setPendingArticles(articlesRes.data.articles);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(`/api/articles/${id}/approve`);
      fetchDashboardData();
      alert('Article approved!');
    } catch (error) {
      alert('Error approving article');
    }
  };

  const handleReject = async (id) => {
    const reason = prompt('Rejection reason:');
    if (!reason) return;

    try {
      await axios.put(`/api/articles/${id}/reject`, { reason });
      fetchDashboardData();
      alert('Article rejected');
    } catch (error) {
      alert('Error rejecting article');
    }
  };

  if (!stats) {
    return <div style={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div style={styles.dashboard}>
      <div style={styles.container}>
        <h1 style={styles.dashboardTitle}>Admin Dashboard</h1>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.totalArticles}</h3>
            <p style={styles.statLabel}>Total Articles</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.publishedArticles}</h3>
            <p style={styles.statLabel}>Published</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.pendingArticles}</h3>
            <p style={styles.statLabel}>Pending Review</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.totalWriters}</h3>
            <p style={styles.statLabel}>Writers</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.totalViews}</h3>
            <p style={styles.statLabel}>Total Views</p>
          </div>
        </div>

        {/* Pending Articles */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Pending Approval ({pendingArticles.length})</h2>
          {pendingArticles.length === 0 ? (
            <p>No articles pending approval</p>
          ) : (
            <div style={styles.articleList}>
              {pendingArticles.map(article => (
                <div key={article._id} style={styles.articleItem}>
                  <div>
                    <h4>{article.title}</h4>
                    <p style={styles.articleMeta}>
                      By {article.author.name} • {article.category.name}
                    </p>
                  </div>
                  <div style={styles.articleActions}>
                    <button 
                      onClick={() => handleApprove(article._id)}
                      style={{...styles.btn, ...styles.btnSuccess}}
                    >
                      Approve
                    </button>
                    <button 
                      onClick={() => handleReject(article._id)}
                      style={{...styles.btn, ...styles.btnDanger}}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div style={styles.quickLinks}>
          <a href="/admin/writers" style={styles.quickLink}>Manage Writers</a>
          <a href="/admin/articles" style={styles.quickLink}>All Articles</a>
          <a href="/admin/categories" style={styles.quickLink}>Categories</a>
          <a href="/admin/gallery" style={styles.quickLink}>Gallery</a>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// WRITER DASHBOARD
// ==========================================

const WriterDashboard = () => {
  const [stats, setStats] = useState(null);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetchWriterData();
  }, []);

  const fetchWriterData = async () => {
    try {
      const [statsRes, articlesRes] = await Promise.all([
        axios.get('/api/users/writer/stats'),
        axios.get('/api/articles/writer/my-articles?limit=5')
      ]);
      setStats(statsRes.data.stats);
      setArticles(articlesRes.data.articles);
    } catch (error) {
      console.error('Error fetching writer data:', error);
    }
  };

  if (!stats) {
    return <div style={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div style={styles.dashboard}>
      <div style={styles.container}>
        <h1 style={styles.dashboardTitle}>Writer Dashboard</h1>

        {/* Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.totalArticles}</h3>
            <p style={styles.statLabel}>Total Articles</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statNumber}>{stats.totalViews}</h3>
            <p style={styles.statLabel}>Total Views</p>
          </div>
          {stats.byStatus.map(stat => (
            <div key={stat._id} style={styles.statCard}>
              <h3 style={styles.statNumber}>{stat.count}</h3>
              <p style={styles.statLabel}>{stat._id}</p>
            </div>
          ))}
        </div>

        {/* Recent Articles */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Recent Articles</h2>
          <div style={styles.articleList}>
            {articles.map(article => (
              <div key={article._id} style={styles.articleItem}>
                <div>
                  <h4>{article.title}</h4>
                  <p style={styles.articleMeta}>
                    <span style={{
                      ...styles.badge,
                      background: getStatusColor(article.status)
                    }}>
                      {article.status}
                    </span>
                    {article.category.name} • {article.views} views
                  </p>
                </div>
                <div style={styles.articleActions}>
                  <a href={`/writer/edit/${article._id}`} style={styles.btn}>
                    Edit
                  </a>
                  {article.status === 'draft' && (
                    <button style={{...styles.btn, ...styles.btnSuccess}}>
                      Submit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.quickLinks}>
          <a href="/writer/create" style={{...styles.quickLink, ...styles.btnPrimary}}>
            Create New Article
          </a>
          <a href="/writer/articles" style={styles.quickLink}>View All My Articles</a>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const getStatusColor = (status) => {
  const colors = {
    draft: '#8e8e8e',
    pending: '#d4af37',
    approved: '#1e3a5f',
    published: '#2d5016',
    rejected: '#c1393d'
  };
  return colors[status] || '#8e8e8e';
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

const App = () => {
  const [currentPage, setCurrentPage] = useState(window.location.pathname);
  const { user, loading } = useAuth();

  useEffect(() => {
    // Simple client-side routing
    const handleNavigation = () => {
      setCurrentPage(window.location.pathname);
    };

    window.addEventListener('popstate', handleNavigation);
    
    // Intercept clicks on links
    document.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && e.target.href.startsWith(window.location.origin)) {
        e.preventDefault();
        window.history.pushState({}, '', e.target.href);
        handleNavigation();
      }
    });

    return () => {
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  // Route rendering
  const renderPage = () => {
    // Protected routes
    if (currentPage.startsWith('/admin')) {
      if (!user || user.role !== 'ADMIN') {
        return <div style={styles.error}>Access denied. Admin only.</div>;
      }
      return <AdminDashboard />;
    }

    if (currentPage.startsWith('/writer')) {
      if (!user || (user.role !== 'WRITER' && user.role !== 'ADMIN')) {
        return <div style={styles.error}>Access denied. Writers only.</div>;
      }
      return <WriterDashboard />;
    }

    // Public routes
    switch (currentPage) {
      case '/':
        return <HomePage />;
      case '/login':
        return user ? <div>Redirecting...</div> : <LoginPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div style={styles.app}>
      <Navbar />
      <main style={styles.main}>
        {renderPage()}
      </main>
      <footer style={styles.footer}>
        <div style={styles.container}>
          <p>© 2024 UPEBSA Editorial & Press. All rights reserved.</p>
          <p>Built with React, Node.js, Express, and MongoDB</p>
        </div>
      </footer>
    </div>
  );
};

// ==========================================
// STYLES
// ==========================================

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    flex: 1,
  },
  nav: {
    background: '#1a1a1a',
    color: 'white',
    padding: '1rem 0',
    borderBottom: '3px solid #c1393d',
  },
  navContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    flexDirection: 'column',
  },
  logoText: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    fontWeight: 900,
    margin: 0,
    color: 'white',
  },
  logoSubtext: {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#c1393d',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: 500,
    transition: 'color 0.3s',
  },
  dashboardLink: {
    color: '#d4af37',
  },
  loginBtn: {
    background: '#c1393d',
    color: 'white',
    padding: '0.5rem 1.5rem',
    borderRadius: '2px',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.9rem',
  },
  logoutBtn: {
    background: '#2d2d2d',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '2px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  hero: {
    background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
    color: 'white',
    padding: '6rem 0',
    textAlign: 'center',
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
    fontWeight: 900,
    marginBottom: '1rem',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
    color: '#e8e8e8',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  btnPrimary: {
    background: '#c1393d',
    color: 'white',
    padding: '0.75rem 2rem',
    borderRadius: '2px',
    textDecoration: 'none',
    fontWeight: 600,
    display: 'inline-block',
  },
  btnSecondary: {
    background: 'transparent',
    color: 'white',
    padding: '0.75rem 2rem',
    borderRadius: '2px',
    textDecoration: 'none',
    fontWeight: 600,
    border: '2px solid white',
    display: 'inline-block',
  },
  section: {
    padding: '4rem 0',
  },
  sectionTitle: {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: '2rem',
    marginBottom: '2rem',
    color: '#1a1a1a',
  },
  articleGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    background: 'white',
    borderRadius: '4px',
    overflow: 'hidden',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    transition: 'box-shadow 0.3s',
  },
  featuredCard: {
    gridColumn: 'span 2',
  },
  cardImage: {
    width: '100%',
    height: '250px',
    objectFit: 'cover',
  },
  cardContent: {
    padding: '1.5rem',
  },
  badge: {
    display: 'inline-block',
    padding: '0.25rem 0.5rem',
    fontSize: '0.75rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    color: 'white',
    borderRadius: '2px',
    marginBottom: '0.5rem',
  },
  cardTitle: {
    fontSize: '1.5rem',
    marginBottom: '0.75rem',
  },
  cardLink: {
    color: '#1a1a1a',
    textDecoration: 'none',
  },
  cardExcerpt: {
    color: '#4a4a4a',
    marginBottom: '1rem',
  },
  cardMeta: {
    fontSize: '0.875rem',
    color: '#8e8e8e',
    display: 'flex',
    gap: '0.5rem',
  },
  cta: {
    background: '#c1393d',
    color: 'white',
    padding: '4rem 0',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  ctaText: {
    fontSize: '1.25rem',
    marginBottom: '2rem',
  },
  footer: {
    background: '#1a1a1a',
    color: '#8e8e8e',
    padding: '2rem 0',
    textAlign: 'center',
  },
  authPage: {
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f7f7f5',
  },
  authCard: {
    background: 'white',
    padding: '3rem',
    borderRadius: '4px',
    maxWidth: '400px',
    width: '100%',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  },
  authTitle: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontWeight: 600,
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #e8e8e8',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  btnSubmit: {
    background: '#c1393d',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '2px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '1rem',
  },
  authHint: {
    marginTop: '2rem',
    padding: '1rem',
    background: '#fffef9',
    border: '1px solid #d4af37',
    borderRadius: '4px',
    fontSize: '0.875rem',
    textAlign: 'center',
  },
  dashboard: {
    background: '#f7f7f5',
    minHeight: '100vh',
    paddingTop: '2rem',
  },
  dashboardTitle: {
    marginBottom: '2rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    background: 'white',
    padding: '2rem',
    borderRadius: '4px',
    textAlign: 'center',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: '#c1393d',
    marginBottom: '0.5rem',
  },
  statLabel: {
    color: '#8e8e8e',
    fontSize: '0.875rem',
    textTransform: 'uppercase',
  },
  articleList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  articleItem: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  articleMeta: {
    color: '#8e8e8e',
    fontSize: '0.875rem',
  },
  articleActions: {
    display: 'flex',
    gap: '0.5rem',
  },
  btn: {
    padding: '0.5rem 1rem',
    borderRadius: '2px',
    textDecoration: 'none',
    fontSize: '0.875rem',
    fontWeight: 600,
    background: '#2d2d2d',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
  },
  btnSuccess: {
    background: '#2d5016',
  },
  btnDanger: {
    background: '#c1393d',
  },
  quickLinks: {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem',
  },
  quickLink: {
    padding: '1rem 2rem',
    background: 'white',
    textDecoration: 'none',
    color: '#1a1a1a',
    borderRadius: '4px',
    fontWeight: 600,
    textAlign: 'center',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '400px',
    fontSize: '1.25rem',
  },
  error: {
    color: '#c1393d',
    padding: '2rem',
    textAlign: 'center',
    fontSize: '1.25rem',
  },
};

// ==========================================
// ROOT COMPONENT WITH PROVIDER
// ==========================================

const Root = () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);

export default Root;
