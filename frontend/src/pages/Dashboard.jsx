import {
    LayoutDashboard,
    Upload,
    FileSearch,
    FileBarChart,
    Settings,
    CheckCircle,
    AlertTriangle,
    Copy,
    FileSpreadsheet
} from "lucide-react";

function Dashboard() {
    return (
        <div className="app-layout">

            <aside className="sidebar">
                <h2 className="logo">DataSure.</h2>

                <p className="menu-label">WORKSPACE</p>

                <nav>
                    <a className="active"><LayoutDashboard size={18} /> Dashboard</a>
                    <a><Upload size={18} /> Upload Data</a>
                    <a><FileSearch size={18} /> Analysis</a>
                    <a><FileBarChart size={18} /> Reports</a>
                </nav>

                <div className="sidebar-bottom">
                    <a><Settings size={18} /> Settings</a>
                </div>
            </aside>

            <main className="main-content">

                <header className="topbar">
                    <div>
                        <h2>Dashboard</h2>
                        <p>Monitor and improve your data quality.</p>
                    </div>
                    <button className="upload-btn">
                        + Upload File
                    </button>
                </header>

                <section className="welcome">
                    <div>
                        <h2>Welcome to DataSure!</h2>
                        <p>
                            Analyze your datasets, identify errors and
                            maintain clean, reliable data.
                        </p>
                    </div>
                    <FileSpreadsheet size={55} />
                </section>

                <h3 className="section-title">Data Overview</h3>

                <section className="stats-grid">

                    <div className="stat-card">
                        <FileSpreadsheet className="stat-icon blue" />
                        <p>Total Files Analyzed</p>
                        <h2>0</h2>
                        <span>No files analyzed yet</span>
                    </div>

                    <div className="stat-card">
                        <CheckCircle className="stat-icon green" />
                        <p>Valid Records</p>
                        <h2>0</h2>
                        <span>Records without errors</span>
                    </div>

                    <div className="stat-card">
                        <AlertTriangle className="stat-icon orange" />
                        <p>Missing Values</p>
                        <h2>0</h2>
                        <span>Empty cells detected</span>
                    </div>

                    <div className="stat-card">
                        <Copy className="stat-icon purple" />
                        <p>Duplicate Records</p>
                        <h2>0</h2>
                        <span>Duplicate entries found</span>
                    </div>

                </section>

                <section className="empty-state">
                    <FileSpreadsheet size={48} />
                    <h3>No Data Available</h3>
                    <p>
                        Upload your first Excel or CSV file to
                        start analyzing data quality.
                    </p>
                    <button className="upload-btn">
                        <Upload size={17} /> Upload Your First File
                    </button>
                </section>

            </main>
        </div>
    );
}

export default Dashboard;